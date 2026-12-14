import type { ResolvedSocialFetchConfig } from "./config.js";
import type { SocialFetchSdkError } from "./errors.js";
import { clientError, parseApiErrorJson } from "./errors.js";
import { SDK_USER_AGENT } from "./generated/sdk-version.generated.js";
import type { Result } from "./result.js";
import { err, ok } from "./result.js";
import { maybeWarnDeprecatedEndpoint } from "./sdk-deprecation-warning.js";
import { maybeWarnSdkUpdate } from "./sdk-update-warning.js";

export type RequestJsonOptions = {
	method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
	/** Query parameters; `undefined` entries are omitted. Repeat keys use `string[]`. */
	query?: Record<string, string | number | boolean | string[] | undefined>;
	/** JSON body for non-GET requests. */
	body?: unknown;
	/** Additional request headers, used for idempotency keys and similar API controls. */
	headers?: Record<string, string>;
	/** Narrow endpoint-specific retry for a 503 API error with a Retry-After header. */
	retryTemporarilyUnavailable?: { maxRetries: number; maxWaitMs: number };
};

/**
 * Performs a JSON request with `x-api-key` and returns a Result for all expected failures.
 */
export async function requestJson<T>(
	config: ResolvedSocialFetchConfig,
	path: string,
	options: RequestJsonOptions = {},
): Promise<Result<T, SocialFetchSdkError>> {
	const url = buildUrl(config.baseUrl, path, options.query);
	const method = options.method ?? "GET";
	const headers: Record<string, string> = {
		Accept: "application/json",
		"User-Agent": SDK_USER_AGENT,
		"x-api-key": config.apiKey,
		...options.headers,
	};
	let serializedBody: string | undefined;
	if (method !== "GET" && options.body !== undefined) {
		headers["Content-Type"] = "application/json";
		serializedBody = JSON.stringify(options.body);
	}

	try {
		// Endpoint-specific policy takes precedence so it cannot stack with the
		// client's broader retryOnRetryAfter setting.
		const retryPolicy = options.retryTemporarilyUnavailable;
		const maxAttempts = retryPolicy
			? 1 + retryPolicy.maxRetries
			: config.retryOnRetryAfter.enabled
				? 1 + config.retryOnRetryAfter.maxRetries
				: 1;
		let res: Response | undefined;
		let text = "";

		for (let attempt = 0; attempt < maxAttempts; attempt++) {
			res = await config.fetch(url, {
				method,
				headers,
				body: serializedBody,
			});
			text = await res.text();

			if (attempt >= maxAttempts - 1) {
				break;
			}

			let waitMs: number | null;
			if (retryPolicy) {
				if (
					res.status !== 503 ||
					!hasApiErrorCode(text, "temporarily_unavailable")
				) {
					break;
				}
				waitMs = parseRetryAfterMs(
					res.headers.get("retry-after"),
					retryPolicy.maxWaitMs,
				);
			} else {
				if (
					!config.retryOnRetryAfter.enabled ||
					!shouldRetryAfterStatus(res.status)
				) {
					break;
				}
				waitMs = parseRetryAfterMs(
					res.headers.get("retry-after"),
					config.retryOnRetryAfter.maxWaitMs,
				);
			}
			if (waitMs == null) {
				break;
			}
			await sleep(waitMs);
		}

		if (!res) {
			return err(
				clientError({
					code: "network_error",
					message: "Request produced no response.",
					requestId: "",
					httpStatus: 0,
				}),
			);
		}

		maybeWarnSdkUpdate(res.headers, config.warnOnSdkUpdate);
		maybeWarnDeprecatedEndpoint(
			res.headers,
			method,
			path,
			config.warnOnDeprecatedEndpoints,
		);

		let json: unknown = null;
		if (text.length > 0) {
			try {
				json = JSON.parse(text) as unknown;
			} catch {
				if (!res.ok) {
					return err(
						clientError({
							code: "parse_error",
							message: "Response body was not valid JSON.",
							requestId: "",
							httpStatus: res.status,
						}),
					);
				}
				return err(
					clientError({
						code: "invalid_response",
						message: "Success response was not valid JSON.",
						requestId: "",
						httpStatus: res.status,
					}),
				);
			}
		}

		if (!res.ok) {
			const parsed = parseApiErrorJson(json, res.status);
			if (parsed) {
				return err(parsed);
			}
			return err(
				clientError({
					code: "invalid_response",
					message: fallbackErrorMessage(json, res.status),
					requestId: extractRequestIdFromUnknownBody(json),
					httpStatus: res.status,
				}),
			);
		}

		return ok(json as T);
	} catch (e) {
		const message = e instanceof Error ? e.message : String(e);
		return err(
			clientError({
				code: "network_error",
				message,
				requestId: "",
				httpStatus: 0,
			}),
		);
	}
}

function shouldRetryAfterStatus(status: number): boolean {
	return status === 503 || status === 429;
}

function hasApiErrorCode(text: string, code: string): boolean {
	try {
		const json = JSON.parse(text) as { error?: { code?: unknown } };
		return json?.error?.code === code;
	} catch {
		return false;
	}
}

/**
 * Parse Retry-After (seconds or HTTP-date). Returns null when missing / invalid /
 * above maxWaitMs so callers do not invent backoff.
 */
function parseRetryAfterMs(
	header: string | null,
	maxWaitMs: number,
): number | null {
	if (!header) return null;
	const trimmed = header.trim();
	if (!trimmed) return null;

	const asSeconds = Number(trimmed);
	if (Number.isFinite(asSeconds) && asSeconds >= 0) {
		const ms = Math.ceil(asSeconds * 1000);
		if (ms > maxWaitMs) return null;
		return Math.max(0, ms);
	}

	const asDate = Date.parse(trimmed);
	if (!Number.isFinite(asDate)) return null;
	const ms = Math.max(0, asDate - Date.now());
	if (ms > maxWaitMs) return null;
	return ms;
}

function sleep(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

function fallbackErrorMessage(json: unknown, status: number): string {
	if (
		typeof json === "object" &&
		json !== null &&
		"error" in json &&
		typeof (json as { error?: { message?: unknown } }).error?.message ===
			"string"
	) {
		return (json as { error: { message: string } }).error.message;
	}
	return `Request failed with status ${status}.`;
}

function extractRequestIdFromUnknownBody(json: unknown): string {
	if (
		typeof json === "object" &&
		json !== null &&
		"error" in json &&
		typeof (json as { error?: { requestId?: unknown } }).error?.requestId ===
			"string"
	) {
		return (json as { error: { requestId: string } }).error.requestId;
	}
	return "";
}

function buildUrl(
	baseUrl: string,
	path: string,
	query?: Record<string, string | number | boolean | string[] | undefined>,
): string {
	const normalizedPath = path.startsWith("/") ? path : `/${path}`;
	const url = new URL(normalizedPath, `${baseUrl}/`);
	if (query) {
		for (const [key, value] of Object.entries(query)) {
			if (value === undefined) continue;
			if (Array.isArray(value)) {
				for (const item of value) {
					url.searchParams.append(key, item);
				}
				continue;
			}
			if (typeof value === "boolean") {
				url.searchParams.set(key, value ? "true" : "false");
			} else {
				url.searchParams.set(key, String(value));
			}
		}
	}
	return url.toString();
}

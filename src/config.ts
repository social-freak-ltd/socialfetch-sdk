import { DEFAULT_API_BASE_URL } from "./generated/default-api-base-url.generated.js";

export { DEFAULT_API_BASE_URL };

/** Opt-in 503/429 Retry-After honor for HTTP clients (off by default). */
export type RetryOnRetryAfterConfig = {
	/** Max automatic retries after the first response. Default 3. */
	maxRetries?: number;
	/** Cap honor window for a single Retry-After wait (ms). Default 120_000. */
	maxWaitMs?: number;
};

export type SocialFetchClientConfig = {
	apiKey: string;
	/** API origin without a path, e.g. `https://api.socialfetch.dev`. Defaults to production. */
	baseUrl?: string;
	/** Injected fetch implementation (Node 18+, modern browsers, edge runtimes). */
	fetch?: typeof fetch;
	/**
	 * When true (or an options object), honor `Retry-After` on HTTP 503 / 429
	 * and retry the same request. Default off — existing callers unchanged.
	 * Prefer this for bulk scrapers; turn off for latency-sensitive UIs.
	 */
	retryOnRetryAfter?: boolean | RetryOnRetryAfterConfig;
	/**
	 * When the API reports this SDK is behind, log one `console.warn` per process.
	 * Default on. Set `false` to silence (headers are still returned).
	 */
	warnOnSdkUpdate?: boolean;
	/**
	 * When a call hits a deprecated endpoint, log one `console.warn` per endpoint
	 * per process, naming its replacement. Default on. Set `false` to silence.
	 */
	warnOnDeprecatedEndpoints?: boolean;
};

export type ResolvedRetryOnRetryAfter = {
	enabled: boolean;
	maxRetries: number;
	maxWaitMs: number;
};

export type ResolvedSocialFetchConfig = {
	apiKey: string;
	baseUrl: string;
	fetch: typeof fetch;
	retryOnRetryAfter: ResolvedRetryOnRetryAfter;
	warnOnSdkUpdate: boolean;
	warnOnDeprecatedEndpoints: boolean;
};

const DEFAULT_RETRY_ON_RETRY_AFTER: ResolvedRetryOnRetryAfter = {
	enabled: false,
	maxRetries: 3,
	maxWaitMs: 120_000,
};

export function resolveConfig(
	input: SocialFetchClientConfig,
): ResolvedSocialFetchConfig {
	const baseUrl = normalizeBaseUrl(input.baseUrl ?? DEFAULT_API_BASE_URL);
	const fetchImpl = input.fetch ?? globalThis.fetch;
	if (typeof fetchImpl !== "function") {
		throw new Error(
			"SocialFetchClient: no global fetch — pass `fetch` in the client config.",
		);
	}
	return {
		apiKey: input.apiKey,
		baseUrl,
		fetch: fetchImpl,
		retryOnRetryAfter: resolveRetryOnRetryAfter(input.retryOnRetryAfter),
		warnOnSdkUpdate: input.warnOnSdkUpdate !== false,
		warnOnDeprecatedEndpoints: input.warnOnDeprecatedEndpoints !== false,
	};
}

function resolveRetryOnRetryAfter(
	input: SocialFetchClientConfig["retryOnRetryAfter"],
): ResolvedRetryOnRetryAfter {
	if (input === true) {
		return { ...DEFAULT_RETRY_ON_RETRY_AFTER, enabled: true };
	}
	if (input && typeof input === "object") {
		return {
			enabled: true,
			maxRetries: Math.max(
				0,
				Math.floor(input.maxRetries ?? DEFAULT_RETRY_ON_RETRY_AFTER.maxRetries),
			),
			maxWaitMs: Math.max(
				0,
				Math.floor(input.maxWaitMs ?? DEFAULT_RETRY_ON_RETRY_AFTER.maxWaitMs),
			),
		};
	}
	return { ...DEFAULT_RETRY_ON_RETRY_AFTER };
}

function normalizeBaseUrl(url: string): string {
	const trimmed = url.trim().replace(/\/+$/, "");
	return trimmed.length > 0 ? trimmed : DEFAULT_API_BASE_URL;
}

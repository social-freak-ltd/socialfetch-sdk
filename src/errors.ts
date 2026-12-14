/**
 * SDK error normalization. Public API codes are generated; client-only codes
 * are handwritten below.
 */
import {
	PUBLIC_API_ERROR_CODES,
	type PublicApiErrorCode,
} from "./generated/api-error-codes.generated.js";

export { PUBLIC_API_ERROR_CODES, type PublicApiErrorCode };

function isPublicApiErrorCode(value: unknown): value is PublicApiErrorCode {
	return (
		typeof value === "string" &&
		(PUBLIC_API_ERROR_CODES as readonly string[]).includes(value)
	);
}

/**
 * Normalized SDK failure. Uses the same `{ code, message, requestId }` semantics as HTTP JSON errors,
 * plus `httpStatus` and optional client-only codes.
 */
export type SocialFetchSdkError =
	| {
			kind: "api";
			code: PublicApiErrorCode;
			message: string;
			requestId: string;
			httpStatus: number;
			checkoutUrl?: string;
			/** Present on `insufficient_credits` for subscribers with a higher plan available. */
			upgradeUrl?: string;
			/**
			 * Machine-readable detail on `forbidden` errors, for example `account_suspended` or
			 * `workspace_suspended`. New reasons can appear without a new SDK release, so treat it
			 * as an open string and fall back to `code` when you do not recognise it.
			 */
			reason?: string;
	  }
	| {
			kind: "client";
			code: "network_error" | "parse_error" | "invalid_response";
			message: string;
			requestId: string;
			httpStatus: number;
	  };

export function isSocialFetchSdkError(
	value: unknown,
): value is SocialFetchSdkError {
	if (!value || typeof value !== "object") return false;
	const v = value as SocialFetchSdkError;
	if (v.kind === "api") {
		return (
			isPublicApiErrorCode(v.code) &&
			typeof v.message === "string" &&
			typeof v.requestId === "string" &&
			typeof v.httpStatus === "number"
		);
	}
	if (v.kind === "client") {
		return (
			(v.code === "network_error" ||
				v.code === "parse_error" ||
				v.code === "invalid_response") &&
			typeof v.message === "string" &&
			typeof v.requestId === "string" &&
			typeof v.httpStatus === "number"
		);
	}
	return false;
}

export function apiError(input: {
	code: PublicApiErrorCode;
	message: string;
	requestId: string;
	httpStatus: number;
	checkoutUrl?: string;
	upgradeUrl?: string;
	reason?: string;
}): SocialFetchSdkError {
	return { kind: "api", ...input };
}

export function clientError(input: {
	code: "network_error" | "parse_error" | "invalid_response";
	message: string;
	requestId: string;
	httpStatus: number;
}): SocialFetchSdkError {
	return { kind: "client", ...input };
}

export function parseApiErrorJson(
	body: unknown,
	httpStatus: number,
): SocialFetchSdkError | null {
	if (!body || typeof body !== "object") return null;
	const err = (body as { error?: unknown }).error;
	if (!err || typeof err !== "object") return null;
	const code = (err as { code?: unknown }).code;
	const message = (err as { message?: unknown }).message;
	const requestId = (err as { requestId?: unknown }).requestId;
	const checkoutUrl = (err as { checkoutUrl?: unknown }).checkoutUrl;
	const upgradeUrl = (err as { upgradeUrl?: unknown }).upgradeUrl;
	const reason = (err as { reason?: unknown }).reason;
	if (!isPublicApiErrorCode(code)) return null;
	if (typeof message !== "string") return null;
	if (typeof requestId !== "string") return null;
	return apiError({
		checkoutUrl: typeof checkoutUrl === "string" ? checkoutUrl : undefined,
		code,
		upgradeUrl: typeof upgradeUrl === "string" ? upgradeUrl : undefined,
		reason:
			typeof reason === "string" && reason.length > 0 ? reason : undefined,
		message,
		requestId,
		httpStatus,
	});
}

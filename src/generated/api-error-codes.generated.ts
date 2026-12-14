// Generated from the public Social Fetch API contract. Do not edit by hand.

/** Every error code the public API can return. */
export const PUBLIC_API_ERROR_CODES = [
	"bad_request",
	"unauthorized",
	"insufficient_credits",
	"payment_required",
	"payment_settlement_failed",
	"lookup_failed",
	"transcript_target_not_video",
	"video_too_long_for_transcription",
	"temporarily_unavailable",
	"internal_error",
	"not_found",
	"forbidden",
	"payment_history_required",
	"response_too_large",
	"endpoint_retired",
	"idempotency_conflict",
	"idempotency_key_mismatch",
] as const;

export type PublicApiErrorCode = (typeof PUBLIC_API_ERROR_CODES)[number];

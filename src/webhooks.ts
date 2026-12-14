/**
 * Monitors webhook verification. Pure Web Crypto — no Node-only APIs — so this module works
 * unmodified in Node >=18.10, browsers, and edge runtimes (Vercel Edge,
 * Cloudflare Workers, Deno, Bun). The signing scheme mirrors Stripe's
 * `t=...,v1=...` header exactly and is byte-for-byte compatible with the
 * server's HMAC-SHA256 signatures.
 */
import type { MonitorEvent } from "./generated/monitor-events.generated.js";

export type {
	AdTrackerAdsEventData,
	AdTrackerBriefReadyEventData,
	AdTrackerDigestEventData,
	AdTrackerEvent,
	AdTrackerEventAd,
	AdTrackerEventCompetitor,
	AdTrackerEventEnvelopeBase,
	AdTrackerLibrary,
	WebhookEvent,
} from "./ad-tracker-events.js";
export { AD_TRACKER_EVENT_TYPES } from "./ad-tracker-events.js";
export type {
	MonitorEvent,
	MonitorEventEnvelopeBase,
	MonitorNewItemsEventData,
	MonitorStatusChangedEventData,
	WebhookEndpointTestEventData,
} from "./generated/monitor-events.generated.js";
export { MONITOR_EVENT_TYPES } from "./generated/monitor-events.generated.js";

export interface MonitorEventEnvelope<TData = unknown> {
	id: string;
	apiVersion: string;
	type: string;
	createdAt: string;
	monitor: { id: string; name: string };
	source: { operationId: string; params: Record<string, unknown> };
	data: TData;
	billing: { creditsCharged: number };
}

export type WebhookVerifyFailureReason =
	| "malformed_header"
	| "stale_timestamp"
	| "signature_mismatch";

export type WebhookVerifyResult =
	| { ok: true }
	| { ok: false; reason: WebhookVerifyFailureReason };

/** Replay-protection window, matching the server default. */
export const DEFAULT_SIGNATURE_TOLERANCE_SECONDS = 300;

function getWebCrypto(): Crypto {
	const candidate = (globalThis as { crypto?: Crypto }).crypto;
	if (!candidate?.subtle) {
		throw new Error(
			"Web Crypto API is not available in this runtime. SocialFetch webhook " +
				"verification requires Node.js 18.10+, a browser, or an edge runtime " +
				"(Vercel Edge, Cloudflare Workers, Deno, Bun).",
		);
	}
	return candidate;
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
	const webCrypto = getWebCrypto();
	const encoder = new TextEncoder();
	const key = await webCrypto.subtle.importKey(
		"raw",
		encoder.encode(secret),
		{ name: "HMAC", hash: "SHA-256" },
		false,
		["sign"],
	);
	const signature = await webCrypto.subtle.sign(
		"HMAC",
		key,
		encoder.encode(message),
	);
	return Array.from(new Uint8Array(signature))
		.map((byte) => byte.toString(16).padStart(2, "0"))
		.join("");
}

/**
 * Constant-time-ish string compare (no Web Crypto equivalent to Node's
 * `crypto.timingSafeEqual` exists) — accumulates XOR differences across the
 * whole string rather than short-circuiting, the standard portable pattern
 * for HMAC comparisons in JS without a native constant-time primitive.
 */
function timingSafeEqualHex(a: string, b: string): boolean {
	if (a.length !== b.length) {
		return false;
	}
	let diff = 0;
	for (let i = 0; i < a.length; i++) {
		diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
	}
	return diff === 0;
}

interface ParsedSignatureHeader {
	timestampSeconds: number;
	signatures: string[];
}

function parseSignatureHeader(header: string): ParsedSignatureHeader | null {
	let timestampSeconds: number | null = null;
	const signatures: string[] = [];

	for (const rawPart of header.split(",")) {
		const part = rawPart.trim();
		const eq = part.indexOf("=");
		if (eq === -1) continue;
		const key = part.slice(0, eq);
		const value = part.slice(eq + 1);
		if (key === "t") {
			const parsed = Number.parseInt(value, 10);
			if (Number.isNaN(parsed)) return null;
			timestampSeconds = parsed;
		} else if (key === "v1" && value.length > 0) {
			signatures.push(value);
		}
	}

	if (timestampSeconds === null || signatures.length === 0) {
		return null;
	}
	return { timestampSeconds, signatures };
}

export interface VerifySignatureInput {
	/** The exact raw request body bytes (as a string) — never a re-serialized object. */
	payload: string;
	/** The `socialfetch-signature` header value. */
	signatureHeader: string;
	/** Your webhook endpoint's signing secret (`sfwh_...`). */
	secret: string;
	toleranceSeconds?: number;
}

/** Verifies a webhook's signature. Never throws for a bad signature — check `.ok`. */
export async function verifySignature(
	input: VerifySignatureInput,
): Promise<WebhookVerifyResult> {
	const parsed = parseSignatureHeader(input.signatureHeader);
	if (!parsed) {
		return { ok: false, reason: "malformed_header" };
	}

	const tolerance =
		input.toleranceSeconds ?? DEFAULT_SIGNATURE_TOLERANCE_SECONDS;
	const nowSeconds = Math.floor(Date.now() / 1000);
	if (Math.abs(nowSeconds - parsed.timestampSeconds) > tolerance) {
		return { ok: false, reason: "stale_timestamp" };
	}

	const signedPayload = `${parsed.timestampSeconds}.${input.payload}`;
	const expected = await hmacSha256Hex(input.secret, signedPayload);
	const matched = parsed.signatures.some((candidate) =>
		timingSafeEqualHex(candidate, expected),
	);

	return matched ? { ok: true } : { ok: false, reason: "signature_mismatch" };
}

export class SocialFetchWebhookVerificationError extends Error {
	reason: WebhookVerifyFailureReason;

	constructor(reason: WebhookVerifyFailureReason) {
		super(`SocialFetch webhook signature verification failed: ${reason}`);
		this.name = "SocialFetchWebhookVerificationError";
		this.reason = reason;
	}
}

export interface ConstructEventInput extends VerifySignatureInput {}

/**
 * Verifies the signature, then parses and returns the event, typed as the
 * generated {@link MonitorEvent} discriminated union by default — narrow on
 * `event.type` to get a typed `data.items`. Throws
 * {@link SocialFetchWebhookVerificationError} on a bad signature — use this
 * (rather than `verifySignature` + manual `JSON.parse`) whenever an invalid
 * signature should abort request handling outright.
 *
 * Pass an explicit type parameter to override the return type, e.g.
 * `constructEvent<WebhookEvent>(...)` for an endpoint that also gets Ad Tracker events, or
 * `constructEvent<MonitorEventEnvelope<MyCustomData>>(...)`.
 */
export async function constructEvent<TEvent = MonitorEvent>(
	input: ConstructEventInput,
): Promise<TEvent> {
	const result = await verifySignature(input);
	if (!result.ok) {
		throw new SocialFetchWebhookVerificationError(result.reason);
	}
	return JSON.parse(input.payload) as TEvent;
}

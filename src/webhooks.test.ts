import crypto from "node:crypto";
import { readFileSync } from "node:fs";

import { afterEach, describe, expect, it, vi } from "vitest";

import {
	constructEvent,
	SocialFetchWebhookVerificationError,
	verifySignature,
} from "./webhooks.js";

const SECRET = "sfwh_test_secret_abc123";
const PAYLOAD = JSON.stringify({
	id: "evt_1",
	apiVersion: "2026-08-01",
	type: "twitter.profile.tweets.list.new_items",
	createdAt: "2026-08-01T00:00:00.000Z",
	monitor: { id: "mon_1", name: "@elonmusk tweets" },
	source: {
		operationId: "twitter.profile.tweets.list",
		params: { handle: "elonmusk" },
	},
	data: { items: [{ id: "1" }], count: 1, truncated: false },
	billing: { creditsCharged: 2 },
});

/** Independent reference implementation (Node's built-in crypto, not Web Crypto) — proves the shipped
 * Web-Crypto-based verifier is byte-for-byte compatible with the server's Node-crypto signer, without
 * the SDK depending on any workspace package at runtime. */
function referenceSignatureHeader(
	secret: string,
	timestampSeconds: number,
	payload: string,
): string {
	const signedPayload = `${timestampSeconds}.${payload}`;
	const v1 = crypto
		.createHmac("sha256", secret)
		.update(signedPayload)
		.digest("hex");
	return `t=${timestampSeconds},v1=${v1}`;
}

describe("verifySignature", () => {
	it("verifies a signature produced by an independent Node-crypto HMAC implementation", async () => {
		const now = Math.floor(Date.now() / 1000);
		const header = referenceSignatureHeader(SECRET, now, PAYLOAD);
		const result = await verifySignature({
			payload: PAYLOAD,
			signatureHeader: header,
			secret: SECRET,
		});
		expect(result).toEqual({ ok: true });
	});

	it("rejects a tampered payload", async () => {
		const now = Math.floor(Date.now() / 1000);
		const header = referenceSignatureHeader(SECRET, now, PAYLOAD);
		const result = await verifySignature({
			payload: PAYLOAD.replace("elonmusk", "someoneelse"),
			signatureHeader: header,
			secret: SECRET,
		});
		expect(result).toEqual({ ok: false, reason: "signature_mismatch" });
	});

	it("rejects the wrong secret", async () => {
		const now = Math.floor(Date.now() / 1000);
		const header = referenceSignatureHeader(SECRET, now, PAYLOAD);
		const result = await verifySignature({
			payload: PAYLOAD,
			signatureHeader: header,
			secret: "sfwh_wrong",
		});
		expect(result).toEqual({ ok: false, reason: "signature_mismatch" });
	});

	it("rejects a stale timestamp outside the tolerance window", async () => {
		const staleTimestamp = Math.floor(Date.now() / 1000) - 10 * 60;
		const header = referenceSignatureHeader(SECRET, staleTimestamp, PAYLOAD);
		const result = await verifySignature({
			payload: PAYLOAD,
			signatureHeader: header,
			secret: SECRET,
		});
		expect(result).toEqual({ ok: false, reason: "stale_timestamp" });
	});

	it("accepts a custom (looser) tolerance window", async () => {
		const staleTimestamp = Math.floor(Date.now() / 1000) - 10 * 60;
		const header = referenceSignatureHeader(SECRET, staleTimestamp, PAYLOAD);
		const result = await verifySignature({
			payload: PAYLOAD,
			signatureHeader: header,
			secret: SECRET,
			toleranceSeconds: 3600,
		});
		expect(result).toEqual({ ok: true });
	});

	it("rejects a malformed header", async () => {
		const result = await verifySignature({
			payload: PAYLOAD,
			signatureHeader: "not-a-real-header",
			secret: SECRET,
		});
		expect(result).toEqual({ ok: false, reason: "malformed_header" });
	});

	it("verifies against a rotation header carrying two v1 signatures (either secret works)", async () => {
		const now = Math.floor(Date.now() / 1000);
		const signedPayload = `${now}.${PAYLOAD}`;
		const oldSecret = "sfwh_old";
		const v1New = crypto
			.createHmac("sha256", SECRET)
			.update(signedPayload)
			.digest("hex");
		const v1Old = crypto
			.createHmac("sha256", oldSecret)
			.update(signedPayload)
			.digest("hex");
		const header = `t=${now},v1=${v1New},v1=${v1Old}`;

		const withNewSecret = await verifySignature({
			payload: PAYLOAD,
			signatureHeader: header,
			secret: SECRET,
		});
		const withOldSecret = await verifySignature({
			payload: PAYLOAD,
			signatureHeader: header,
			secret: oldSecret,
		});
		expect(withNewSecret.ok).toBe(true);
		expect(withOldSecret.ok).toBe(true);
	});
});

describe("constructEvent", () => {
	it("returns the parsed, typed event on a valid signature", async () => {
		const now = Math.floor(Date.now() / 1000);
		const header = referenceSignatureHeader(SECRET, now, PAYLOAD);
		const event = await constructEvent({
			payload: PAYLOAD,
			signatureHeader: header,
			secret: SECRET,
		});
		expect(event.id).toBe("evt_1");
		expect(event.monitor.name).toBe("@elonmusk tweets");
		expect(event.billing.creditsCharged).toBe(2);
	});

	it("throws SocialFetchWebhookVerificationError on an invalid signature", async () => {
		const now = Math.floor(Date.now() / 1000);
		const header = referenceSignatureHeader("sfwh_wrong", now, PAYLOAD);
		await expect(
			constructEvent({
				payload: PAYLOAD,
				signatureHeader: header,
				secret: SECRET,
			}),
		).rejects.toThrow(SocialFetchWebhookVerificationError);
	});
});

/** The signatures our delivery code was recorded making, which customers verify with this code. */
describe("the recorded webhook signatures", () => {
	const recorded: {
		secret: string;
		previousSecret: string;
		timestampSeconds: number;
		headers: { rawBody: string; header: string }[];
	} = JSON.parse(
		readFileSync(
			new URL("../test/fixtures/webhook-signatures.json", import.meta.url),
			"utf8",
		),
	);

	afterEach(() => {
		vi.useRealTimers();
	});

	it.each(recorded.headers)("verifies $header", async ({ rawBody, header }) => {
		vi.useFakeTimers({ now: recorded.timestampSeconds * 1000 });
		await expect(
			verifySignature({
				payload: rawBody,
				signatureHeader: header,
				secret: recorded.secret,
			}),
		).resolves.toEqual({ ok: true });
	});
});

import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubClient() {
	const fetchImpl = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data: { lookupStatus: "not_found" },
				meta: { requestId: "req_sdk", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	const client = new SocialFetchClient({
		apiKey: "sk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchImpl,
	});
	return { client, fetchImpl };
}

describe("SocialFetchKomiResource", () => {
	it("calls GET /v1/komi/profiles/{handle}", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.komi.getProfile({ handle: "kimkardashian" });
		expect(result.ok).toBe(true);
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/komi/profiles/kimkardashian");
		expect(url).not.toContain("handle=");
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});
});

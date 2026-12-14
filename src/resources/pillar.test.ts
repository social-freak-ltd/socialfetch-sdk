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

describe("SocialFetchPillarResource", () => {
	it("calls GET /v1/pillar/profiles/{handle}", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.pillar.getProfile({ handle: "angelstrife" });
		expect(result.ok).toBe(true);
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/pillar/profiles/angelstrife");
		expect(url).not.toContain("handle=");
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});
});

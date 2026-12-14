import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

describe("SocialFetchLinktreeResource", () => {
	it("calls GET /v1/linktree/profiles/{handle}", async () => {
		const fetchImpl = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						profile: {
							platform: "linktree",
							handle: "linktree",
							displayName: "@linktree",
							bio: null,
							avatarUrl: null,
							profileUrl: "https://linktr.ee/linktree",
							verified: true,
						},
						links: [],
						socials: [],
					},
					meta: {
						requestId: "req_sdk",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);

		const client = new SocialFetchClient({
			apiKey: "sk_test",
			baseUrl: "https://api.example.com",
			fetch: fetchImpl,
		});

		const result = await client.linktree.getProfile({ handle: "linktree" });
		expect(result.ok).toBe(true);
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/linktree/profiles/");
		expect(url).toContain("linktree");
	});
});

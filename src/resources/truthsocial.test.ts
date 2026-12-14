import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

describe("SocialFetchTruthSocialResource", () => {
	it("calls GET /v1/truthsocial/profiles/{handle}", async () => {
		const fetchImpl = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						profile: {
							platform: "truthsocial",
							id: "1",
							handle: "realDonaldTrump",
							displayName: "Donald J. Trump",
							bio: null,
							profileUrl: "https://truthsocial.com/@realDonaldTrump",
							avatarUrl: null,
							headerUrl: null,
							websiteUrl: null,
							location: null,
							createdAt: null,
							lastStatusAt: null,
							isVerified: true,
							isLocked: false,
							isBot: false,
							metrics: { followers: 1, following: 0, posts: 1 },
						},
					},
					meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);

		const client = new SocialFetchClient({
			apiKey: "sfk_test",
			baseUrl: "https://api.example.test",
			fetch: fetchImpl,
		});

		const result = await client.truthsocial.getProfile({
			handle: "realDonaldTrump",
		});

		expect(result.ok).toBe(true);
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/truthsocial/profiles/");
		expect(url).toContain("realDonaldTrump");
	});

	it("calls GET /v1/truthsocial/profiles/{handle}/posts", async () => {
		const fetchImpl = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						profile: null,
						posts: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: { requestId: "req_2", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);

		const client = new SocialFetchClient({
			apiKey: "sfk_test",
			baseUrl: "https://api.example.test",
			fetch: fetchImpl,
		});

		const result = await client.truthsocial.getProfilePosts({
			handle: "realDonaldTrump",
			limit: 10,
		});

		expect(result.ok).toBe(true);
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/truthsocial/profiles/realDonaldTrump/posts");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/truthsocial/posts?url=", async () => {
		const fetchImpl = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", post: null },
					meta: { requestId: "req_3", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);

		const client = new SocialFetchClient({
			apiKey: "sfk_test",
			baseUrl: "https://api.example.test",
			fetch: fetchImpl,
		});

		const postUrl = "https://truthsocial.com/@justthenews/116972401572691045";
		const result = await client.truthsocial.getPost({ url: postUrl });

		expect(result.ok).toBe(true);
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/truthsocial/posts");
		expect(url).toContain(encodeURIComponent(postUrl));
	});
});

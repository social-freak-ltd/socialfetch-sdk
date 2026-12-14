import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

describe("SocialFetchHackernewsResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/hackernews/search", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { query: "Dropbox", hits: [], page: {} },
					meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.hackernews.search({ query: "Dropbox" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/hackernews/search");
		expect(url).toContain("query=Dropbox");
	});

	it("calls GET /v1/hackernews/stories/{id}", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found", story: { id: 8863 } },
					meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.hackernews.getStory({ id: 8863 });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/hackernews/stories/8863");
	});

	it("calls GET /v1/hackernews/stories/{id}/comments", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						story: { id: 8863 },
						rootCommentIds: [],
						comments: [],
						page: { hasMore: false, nextCursor: null },
						traversal: {
							returnedNodes: 0,
							discoveredNodes: 0,
							snapshotAt: "2026-08-03T17:09:09.041Z",
						},
					},
					meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.hackernews.getStoryComments({
			id: 8863,
			limit: 50,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/hackernews/stories/8863/comments");
		expect(url).toContain("limit=50");
	});

	it("calls GET /v1/hackernews/users/{username}", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found", profile: { username: "jl" } },
					meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.hackernews.getUserProfile({ username: "jl" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/hackernews/users/jl");
	});

	it("calls GET /v1/hackernews/items/{id}", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found", item: { id: 8863, type: "story" } },
					meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.hackernews.getItem({ id: 8863 });
		expect(result.ok).toBe(true);
		expect(String(fetchMock.mock.calls[0]?.[0])).toContain(
			"/v1/hackernews/items/8863",
		);
	});

	it("calls GET /v1/hackernews/feeds/{feed}", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { feed: "top", items: [], page: {} },
					meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.hackernews.listFeed({
			feed: "top",
			pageSize: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/hackernews/feeds/top");
		expect(url).toContain("pageSize=10");
	});

	it("calls GET /v1/hackernews/jobs/who-is-hiring", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found", thread: { id: 1 }, items: [] },
					meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.hackernews.listWhoIsHiring({ pageSize: 10 });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/hackernews/jobs/who-is-hiring");
		expect(url).toContain("pageSize=10");
	});
});

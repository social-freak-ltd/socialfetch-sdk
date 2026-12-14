import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch() {
	return vi.fn(
		async () =>
			new Response(JSON.stringify({ data: {}, meta: { requestId: "req_1" } }), {
				status: 200,
				headers: { "content-type": "application/json" },
			}),
	);
}

function clientWith(fetchMock: ReturnType<typeof stubFetch>) {
	return new SocialFetchClient({
		apiKey: "sfk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchMock as unknown as typeof fetch,
	});
}

function requestUrl(fetchMock: ReturnType<typeof stubFetch>): URL {
	return new URL(String(fetchMock.mock.calls[0]?.[0]));
}

const POST = "https://gab.com/a/posts/117618813576291643";

describe("SocialFetchGabResource", () => {
	it("gets a profile at GET /v1/gab/profiles/{handle}", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).gab.getProfile({ handle: "a" });
		expect(result.ok).toBe(true);
		expect(requestUrl(fetchMock).pathname).toBe("/v1/gab/profiles/a");
	});

	it("lists a profile's posts with its filters and cursor", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).gab.listProfilePosts({
			handle: "a",
			onlyMedia: true,
			cursor: "c1",
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/gab/profiles/a/posts");
		expect(url.searchParams.get("onlyMedia")).toBe("true");
		expect(url.searchParams.get("cursor")).toBe("c1");
		expect(url.searchParams.has("handle")).toBe(false);
	});

	it("gets a post by link at GET /v1/gab/posts", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).gab.getPost({ url: POST });
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/gab/posts");
		expect(url.searchParams.get("url")).toBe(POST);
	});

	it("lists comments with a sort at GET /v1/gab/posts/comments", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).gab.listPostComments({
			url: POST,
			sort: "newest",
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/gab/posts/comments");
		expect(url.searchParams.get("sort")).toBe("newest");
	});

	it("searches posts, profiles and groups", async () => {
		for (const [method, path] of [
			["searchPosts", "/v1/gab/search/posts"],
			["searchProfiles", "/v1/gab/search/profiles"],
			["searchGroups", "/v1/gab/search/groups"],
		] as const) {
			const fetchMock = stubFetch();
			await clientWith(fetchMock).gab[method]({ query: "news" });
			const url = requestUrl(fetchMock);
			expect(url.pathname).toBe(path);
			expect(url.searchParams.get("query")).toBe("news");
		}
	});
});

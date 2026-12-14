import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch(data: unknown) {
	const fetchMock = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data,
				meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

describe("SocialFetchMediumResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/medium/tags/{tag}/posts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.medium.listTagPosts({ tag: "javascript" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/medium/tags/javascript/posts");
	});

	it("calls GET /v1/medium/authors/{username}/posts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.medium.listAuthorPosts({ username: "ev" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/medium/authors/ev/posts");
	});

	it("passes the domain and tag to GET /v1/medium/publications/{slug}/posts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.medium.listPublicationPosts({
			slug: "netflix-techblog",
			tag: "ios",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/medium/publications/netflix-techblog/posts");
		expect(url).toContain("tag=ios");
	});

	it("passes the date and limit to GET /v1/medium/posts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", entries: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.medium.listSitemapPosts({
			date: "2011-06-29",
			limit: 100,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/medium/posts");
		expect(url).toContain("date=2011-06-29");
		expect(url).toContain("limit=100");
	});

	it("puts kind in the path of GET /v1/medium/discover/{kind}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", entries: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.medium.listSitemapEntities({
			kind: "users",
			date: "2018-04-12",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/medium/discover/users");
		expect(url).toContain("date=2018-04-12");
	});

	it("passes kind to GET /v1/medium/sitemap", async () => {
		const fetchMock = stubFetch({ kind: "posts", files: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.medium.getSitemapIndex({ kind: "posts" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/medium/sitemap");
		expect(url).toContain("kind=posts");
	});
});

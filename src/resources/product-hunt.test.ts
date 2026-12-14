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

function client() {
	return new SocialFetchClient({ apiKey: "sfk_test" });
}

function calledUrl(fetchMock: ReturnType<typeof stubFetch>) {
	return String(fetchMock.mock.calls[0]?.[0]);
}

describe("SocialFetchProductHuntResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/product-hunt/posts with the topic filter", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const result = await client().productHunt.listPosts({
			topic: "artificial-intelligence",
		});
		expect(result.ok).toBe(true);
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/posts");
		expect(url).toContain("topic=artificial-intelligence");
	});

	it("calls GET /v1/product-hunt/products/{slug}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", product: null });
		await client().productHunt.getProduct({ slug: "notion" });
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/products/notion");
	});

	it("calls GET /v1/product-hunt/products/{slug}/reviews with order and cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			reviews: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().productHunt.listProductReviews({
			slug: "notion",
			order: "highest_rated",
			cursor: "eyJuIjoxfQ",
		});
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/products/notion/reviews");
		expect(url).toContain("order=highest_rated");
		expect(url).toContain("cursor=eyJuIjoxfQ");
	});

	it("calls GET /v1/product-hunt/posts/{slug}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", post: null });
		await client().productHunt.getPost({ slug: "teamily-ai" });
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/posts/teamily-ai");
	});

	it("calls GET /v1/product-hunt/posts/{slug}/comments with the cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			comments: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().productHunt.listPostComments({
			slug: "teamily-ai",
			cursor: "eyJuIjoyfQ",
		});
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/posts/teamily-ai/comments");
		expect(url).toContain("cursor=eyJuIjoyfQ");
	});

	it("calls GET /v1/product-hunt/users/{username}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", user: null });
		await client().productHunt.getUser({ username: "rrhoover" });
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/users/rrhoover");
	});

	it("calls GET /v1/product-hunt/users/{username}/posts with kind and cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			username: "rajiv_ayyangar",
			kind: "submitted",
			posts: [],
			totalCount: 354,
			page: { hasMore: true, nextCursor: "next" },
		});
		await client().productHunt.listUserPosts({
			username: "rajiv_ayyangar",
			kind: "submitted",
			cursor: "eyJuIjoyfQ",
		});
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/users/rajiv_ayyangar/posts");
		expect(url).toContain("kind=submitted");
		expect(url).toContain("cursor=eyJuIjoyfQ");
	});

	it("calls GET /v1/product-hunt/search with the query", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			type: "all",
			results: [],
			totalCount: 0,
			page: { hasMore: false, nextCursor: null },
		});
		await client().productHunt.search({ query: "notion", type: "all" });
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/search");
		expect(url).toContain("query=notion");
	});

	it("calls GET /v1/product-hunt/launches with a period", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			launches: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().productHunt.listLaunches({
			year: 2026,
			month: 10,
			day: 1,
		});
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/launches");
		expect(url).toContain("year=2026");
		expect(url).toContain("month=10");
		expect(url).toContain("day=1");
	});

	it("calls GET /v1/product-hunt/leaderboard with a week", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			posts: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().productHunt.listLeaderboard({ year: 2026, week: 40 });
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/leaderboard");
		expect(url).toContain("year=2026");
		expect(url).toContain("week=40");
	});

	it("calls GET /v1/product-hunt/topics with the cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			topics: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().productHunt.listTopics({ cursor: "eyJuIjozfQ" });
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/topics");
		expect(url).toContain("cursor=eyJuIjozfQ");
	});

	it("calls GET /v1/product-hunt/topics/{slug}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", topic: null });
		await client().productHunt.getTopic({ slug: "artificial-intelligence" });
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/topics/artificial-intelligence");
	});

	it("calls GET /v1/product-hunt/topics/{slug}/posts with order and cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			posts: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().productHunt.listTopicPosts({
			slug: "fintech",
			order: "VOTES",
			cursor: "eyJuIjo0fQ",
		});
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/topics/fintech/posts");
		expect(url).toContain("order=VOTES");
		expect(url).toContain("cursor=eyJuIjo0fQ");
	});

	it("calls GET /v1/product-hunt/categories/{slug}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			category: null,
			products: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().productHunt.getCategory({ slug: "design-creative" });
		const url = calledUrl(fetchMock);
		expect(url).toContain("/v1/product-hunt/categories/design-creative");
	});
});

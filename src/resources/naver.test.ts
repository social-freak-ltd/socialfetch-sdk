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

describe("SocialFetchNaverResource", () => {
	it("searchBlogs calls GET /search/blogs", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.searchBlogs({
			query: "손흥민",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/blogs");
		expect(url.searchParams.get("query")).toBe("손흥민");
	});

	it("searchNews calls GET /search/news", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.searchNews({
			query: "손흥민",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/news");
		expect(url.searchParams.get("query")).toBe("손흥민");
	});

	it("searchCafes calls GET /search/cafes", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.searchCafes({
			query: "손흥민",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/cafes");
		expect(url.searchParams.get("query")).toBe("손흥민");
	});

	it("searchKin calls GET /search/kin", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.searchKin({
			query: "손흥민",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/kin");
		expect(url.searchParams.get("query")).toBe("손흥민");
	});

	it("searchImages calls GET /search/images", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.searchImages({
			query: "손흥민",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/images");
		expect(url.searchParams.get("query")).toBe("손흥민");
	});

	it("searchEncyclopedia calls GET /search/encyclopedia", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.searchEncyclopedia({
			query: "손흥민",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/encyclopedia");
		expect(url.searchParams.get("query")).toBe("손흥민");
	});

	it("searchWeb calls GET /search/web", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.searchWeb({
			query: "손흥민",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/web");
		expect(url.searchParams.get("query")).toBe("손흥민");
	});

	it("searchPlaces calls GET /search/places", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.searchPlaces({
			query: "강남역 맛집",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/places");
		expect(url.searchParams.get("query")).toBe("강남역 맛집");
	});

	it("getSearchBrief calls GET /search/brief", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.getSearchBrief({
			query: "손흥민",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/brief");
		expect(url.searchParams.get("query")).toBe("손흥민");
	});

	it("checkTypo calls GET /search/typo", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.checkTypo({
			query: "dkdlvhs",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/typo");
		expect(url.searchParams.get("query")).toBe("dkdlvhs");
	});

	it("checkAdultTerm calls GET /search/adult", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.checkAdultTerm({
			query: "김치찌개 레시피",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/search/adult");
		expect(url.searchParams.get("query")).toBe("김치찌개 레시피");
	});

	it("getPlace calls GET /places/{placeId}", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.getPlace({
			placeId: "1195271893",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/places/1195271893");
	});

	it("listPlaceReviews calls GET /places/{placeId}/reviews", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.listPlaceReviews({
			placeId: "1195271893",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/places/1195271893/reviews");
	});

	it("getPlaceRank calls GET /places/{placeId}/rank", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.getPlaceRank({
			placeId: "1195271893",
			query: "제주 족발",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/places/1195271893/rank");
		expect(url.searchParams.get("query")).toBe("제주 족발");
	});

	it("getBlog calls GET /blogs/{blogId}", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.getBlog({
			blogId: "bit024",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/blogs/bit024");
	});

	it("listBlogPosts calls GET /blogs/{blogId}/posts", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.listBlogPosts({
			blogId: "bit024",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/blogs/bit024/posts");
	});

	it("getSearchTrend calls GET /trends/search", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.getSearchTrend({
			query: "아이폰,갤럭시",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/trends/search");
		expect(url.searchParams.get("query")).toBe("아이폰,갤럭시");
	});

	it("getShoppingCategoryTrend calls GET /trends/shopping-category", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.getShoppingCategoryTrend({
			category: "50000000",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/trends/shopping-category");
		expect(url.searchParams.get("category")).toBe("50000000");
	});

	it("getShoppingKeywordTrend calls GET /trends/shopping-keywords", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.getShoppingKeywordTrend({
			category: "50000000",
			query: "원피스,코트",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/trends/shopping-keywords");
		expect(url.searchParams.get("category")).toBe("50000000");
		expect(url.searchParams.get("query")).toBe("원피스,코트");
	});

	it("listShoppingCategories calls GET /trends/shopping-categories", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).naver.listShoppingCategories({
			parent: "50000000",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/naver/trends/shopping-categories");
		expect(url.searchParams.get("parent")).toBe("50000000");
	});
});

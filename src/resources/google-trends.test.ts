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

function queryOf(fetchMock: ReturnType<typeof stubFetch>) {
	const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
	return url;
}

describe("SocialFetchGoogleTrendsResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/google-trends/trending with place, window and paging", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", trends: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleTrends.listTrending({
			geo: "US",
			hours: 24,
			limit: 10,
			sort: "volume",
			cursor: "eyJ2IjoxfQ",
		});
		const url = queryOf(fetchMock);
		expect(url.pathname).toBe("/v1/google-trends/trending");
		expect(url.searchParams.get("geo")).toBe("US");
		expect(url.searchParams.get("hours")).toBe("24");
		expect(url.searchParams.get("limit")).toBe("10");
		expect(url.searchParams.get("sort")).toBe("volume");
		expect(url.searchParams.get("cursor")).toBe("eyJ2IjoxfQ");
	});

	it("calls GET /v1/google-trends/trending/headlines with a geo", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", trends: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleTrends.listTrendingHeadlines({ geo: "GB" });
		const url = queryOf(fetchMock);
		expect(url.pathname).toBe("/v1/google-trends/trending/headlines");
		expect(url.searchParams.get("geo")).toBe("GB");
	});

	it("calls GET /v1/google-trends/suggestions with text and language", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", topics: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleTrends.listSuggestions({
			query: "coffee",
			language: "en-US",
		});
		const url = queryOf(fetchMock);
		expect(url.pathname).toBe("/v1/google-trends/suggestions");
		expect(url.searchParams.get("query")).toBe("coffee");
		expect(url.searchParams.get("language")).toBe("en-US");
	});

	it("calls GET /v1/google-trends/geos with a country and level", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", geos: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleTrends.listGeos({
			country: "US",
			level: "metro",
			language: "en-US",
		});
		const url = queryOf(fetchMock);
		expect(url.pathname).toBe("/v1/google-trends/geos");
		expect(url.searchParams.get("country")).toBe("US");
		expect(url.searchParams.get("level")).toBe("metro");
		expect(url.searchParams.get("language")).toBe("en-US");
	});

	it("calls GET /v1/google-trends/categories with a language", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", categories: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleTrends.listCategories({ language: "de" });
		const url = queryOf(fetchMock);
		expect(url.pathname).toBe("/v1/google-trends/categories");
		expect(url.searchParams.get("language")).toBe("de");
	});

	it("calls GET /v1/google-trends/interest-over-time with a term list", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", points: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleTrends.getInterestOverTime({
			query: ["coffee", "tea"],
			geo: "US",
			time: ["today 12-m"],
		});
		const url = queryOf(fetchMock);
		expect(url.pathname).toBe("/v1/google-trends/interest-over-time");
		expect(url.searchParams.get("query")).toBe("coffee,tea");
		expect(url.searchParams.get("geo")).toBe("US");
		expect(url.searchParams.get("time")).toBe("today 12-m");
	});

	it("calls GET /v1/google-trends/interest-by-region with a resolution", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", regions: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleTrends.getInterestByRegion({
			query: ["coffee"],
			geo: "US-CA",
			time: "today 12-m",
			resolution: "city",
		});
		const url = queryOf(fetchMock);
		expect(url.pathname).toBe("/v1/google-trends/interest-by-region");
		expect(url.searchParams.get("query")).toBe("coffee");
		expect(url.searchParams.get("resolution")).toBe("city");
	});

	it("calls GET /v1/google-trends/related-queries with one term", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", top: [], rising: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleTrends.getRelatedQueries({
			query: "sourdough starter hydration",
			geo: "US-WY",
			time: "today 12-m",
		});
		const url = queryOf(fetchMock);
		expect(url.pathname).toBe("/v1/google-trends/related-queries");
		expect(url.searchParams.get("query")).toBe("sourdough starter hydration");
		expect(url.searchParams.get("geo")).toBe("US-WY");
	});

	it("calls GET /v1/google-trends/report with one term and a range", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			timeSeries: { points: [] },
			regions: { regions: [] },
			relatedQueries: { top: [], rising: [] },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleTrends.getReport({
			query: "coffee",
			geo: "US",
			time: "today 12-m",
			source: "news",
		});
		const url = queryOf(fetchMock);
		expect(url.pathname).toBe("/v1/google-trends/report");
		expect(url.searchParams.get("query")).toBe("coffee");
		expect(url.searchParams.get("source")).toBe("news");
	});
});

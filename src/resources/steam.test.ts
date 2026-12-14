import { describe, expect, it, vi } from "vitest";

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
	return fetchMock;
}

function clientWith(fetchMock: ReturnType<typeof stubFetch>) {
	return new SocialFetchClient({
		apiKey: "sfk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchMock,
	});
}

describe("SocialFetchSteamResource", () => {
	it("calls GET /v1/steam/apps/{appId} with country and language", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", app: null });
		const result = await clientWith(fetchMock).steam.getApp({
			appId: 620,
			country: "de",
			language: "de",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/620");
		expect(url).toContain("country=de");
		expect(url).toContain("language=de");
	});

	it("calls GET /v1/steam/apps with a comma-separated id list", async () => {
		const fetchMock = stubFetch({ apps: [] });
		await clientWith(fetchMock).steam.getAppsBatch({
			ids: "620,570,730",
			fields: "full",
			country: "us",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps");
		expect(url).toContain("ids=620%2C570%2C730");
		expect(url).toContain("fields=full");
	});

	it("calls GET /v1/steam/apps/search with store filters", async () => {
		const fetchMock = stubFetch({ results: [] });
		await clientWith(fetchMock).steam.searchApps({
			query: "portal",
			category: "games",
			tags: "1684,19",
			onSale: true,
			limit: 10,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/search");
		expect(url).toContain("query=portal");
		expect(url).toContain("tags=1684%2C19");
		expect(url).toContain("onSale=true");
	});

	it("calls GET /v1/steam/apps/browse with a tag filter and ids only", async () => {
		const fetchMock = stubFetch({ ids: [], apps: [] });
		await clientWith(fetchMock).steam.browseApps({
			tags: "492",
			fields: "ids",
			sort: "appid",
			limit: 1000,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/browse");
		expect(url).toContain("tags=492");
		expect(url).toContain("fields=ids");
		expect(url).toContain("sort=appid");
	});

	it("calls GET /v1/steam/apps/suggest with a query", async () => {
		const fetchMock = stubFetch({ results: [] });
		await clientWith(fetchMock).steam.suggestApps({ query: "portal" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/suggest");
		expect(url).toContain("query=portal");
	});

	it("calls GET /v1/steam/apps/{appId}/players", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", playerCount: 633619 });
		await clientWith(fetchMock).steam.getAppPlayers({ appId: 570 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/570/players");
	});

	it("calls GET /v1/steam/apps/{appId}/news with a limit and full", async () => {
		const fetchMock = stubFetch({ news: [] });
		await clientWith(fetchMock).steam.getAppNews({
			appId: 730,
			limit: 20,
			full: true,
			feeds: "steam_community_announcements",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/730/news");
		expect(url).toContain("limit=20");
		expect(url).toContain("full=true");
		expect(url).toContain("feeds=steam_community_announcements");
	});

	it("calls GET /v1/steam/apps/{appId}/achievements with a language", async () => {
		const fetchMock = stubFetch({ achievements: [] });
		await clientWith(fetchMock).steam.getAppAchievements({
			appId: 620,
			language: "de",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/620/achievements");
		expect(url).toContain("language=de");
	});

	it("calls GET /v1/steam/apps/{appId}/reviews with review filters", async () => {
		const fetchMock = stubFetch({ reviews: [] });
		await clientWith(fetchMock).steam.getAppReviews({
			appId: 570,
			language: "english",
			sentiment: "positive",
			sort: "helpful",
			limit: 50,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/570/reviews");
		expect(url).toContain("language=english");
		expect(url).toContain("sentiment=positive");
		expect(url).toContain("sort=helpful");
	});

	it("calls GET /v1/steam/apps/{appId}/reviews/summary with all languages", async () => {
		const fetchMock = stubFetch({ summary: null });
		await clientWith(fetchMock).steam.getAppReviewsSummary({
			appId: 570,
			language: "all",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/570/reviews/summary");
		expect(url).toContain("language=all");
	});

	it("calls GET /v1/steam/apps/{appId}/reviews/histogram", async () => {
		const fetchMock = stubFetch({ periods: [], recentDays: [] });
		await clientWith(fetchMock).steam.getAppReviewsHistogram({
			appId: 3516590,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/3516590/reviews/histogram");
	});

	it("calls GET /v1/steam/charts with top sellers and a week", async () => {
		const fetchMock = stubFetch({ entries: [] });
		await clientWith(fetchMock).steam.getCharts({
			chart: "top_sellers",
			country: "jp",
			week: "2026-10-20",
			limit: 50,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/charts");
		expect(url).toContain("chart=top_sellers");
		expect(url).toContain("country=jp");
		expect(url).toContain("week=2026-10-20");
	});

	it("calls GET /v1/steam/tags with popular", async () => {
		const fetchMock = stubFetch({ tags: [] });
		await clientWith(fetchMock).steam.listTags({
			popular: true,
			language: "de",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/tags");
		expect(url).toContain("popular=true");
		expect(url).toContain("language=de");
	});

	it("calls GET /v1/steam/featured with a country", async () => {
		const fetchMock = stubFetch({ specials: [] });
		await clientWith(fetchMock).steam.getFeatured({ country: "de" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/featured");
		expect(url).toContain("country=de");
	});

	it("calls GET /v1/steam/apps/{appId}/community", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", hubAccess: "open" });
		await clientWith(fetchMock).steam.getAppCommunity({ appId: 570 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/apps/570/community");
	});

	it("calls GET /v1/steam/market/items with a query and app id", async () => {
		const fetchMock = stubFetch({ items: [] });
		await clientWith(fetchMock).steam.searchMarketItems({
			query: "ak-47",
			appId: 730,
			page: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/market/items");
		expect(url).toContain("query=ak-47");
		expect(url).toContain("appId=730");
		expect(url).toContain("page=2");
	});

	it("calls GET /v1/steam/market/item with a hash name and currency", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			lowestPrice: "$31.40",
		});
		await clientWith(fetchMock).steam.getMarketItemPrice({
			appId: 730,
			name: "AK-47 | Redline (Field-Tested)",
			currency: 1,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/market/item");
		expect(url).toContain("appId=730");
		expect(url).toContain("currency=1");
	});

	it("calls GET /v1/steam/groups/{name}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", group: null });
		await clientWith(fetchMock).steam.getGroup({ name: "SteamDB" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/groups/SteamDB");
	});

	it("calls GET /v1/steam/hardware-survey", async () => {
		const fetchMock = stubFetch({ month: "2026-10-01", categories: [] });
		const result = await clientWith(fetchMock).steam.getHardwareSurvey();
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/steam/hardware-survey");
	});
});

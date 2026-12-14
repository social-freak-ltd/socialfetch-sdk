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

describe("SocialFetchPolymarketResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("listEvents calls GET /v1/polymarket/events", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listEvents({
			status: "open",
			limit: 5,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/events");
	});

	it("getEvent calls GET /v1/polymarket/events/30829", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getEvent({ eventIdOrSlug: "30829" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/events/30829");
	});

	it("getEventInsights calls GET /v1/polymarket/events/30829/insights", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getEventInsights({
			eventIdOrSlug: "30829",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/events/30829/insights");
	});

	it("listEventAnnotations calls GET /v1/polymarket/events/democratic-presidential-nominee-2028/annotations", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listEventAnnotations({
			eventIdOrSlug: "democratic-presidential-nominee-2028",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/events/democratic-presidential-nominee-2028/annotations",
		);
	});

	it("listEventComments calls GET /v1/polymarket/events/30829/comments", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listEventComments({
			eventId: "30829",
			limit: 20,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/events/30829/comments");
	});

	it("listMarkets calls GET /v1/polymarket/markets", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listMarkets({
			status: "open",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/markets");
	});

	it("getMarketsBatch calls GET /v1/polymarket/markets/batch", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getMarketsBatch({
			conditionIds: [
				"0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75",
			],
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/markets/batch");
	});

	it("getMarket calls GET /v1/polymarket/markets/will-gavin-newsom-win-the-2028-democratic-presidential-nomination-568", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getMarket({
			marketIdSlugOrConditionId:
				"will-gavin-newsom-win-the-2028-democratic-presidential-nomination-568",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/markets/will-gavin-newsom-win-the-2028-democratic-presidential-nomination-568",
		);
	});

	it("getMarketResolution calls GET /v1/polymarket/markets/0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75/resolution", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getMarketResolution({
			conditionId:
				"0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/markets/0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75/resolution",
		);
	});

	it("getMarketStats calls GET /v1/polymarket/markets/0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75/stats", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getMarketStats({
			conditionId:
				"0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/markets/0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75/stats",
		);
	});

	it("listMarketHolders calls GET /v1/polymarket/markets/0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75/holders", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listMarketHolders({
			conditionId:
				"0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75",
			includePnl: true,
			limit: 5,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/markets/0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75/holders",
		);
	});

	it("listMarketTrades calls GET /v1/polymarket/markets/0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75/trades", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listMarketTrades({
			conditionId:
				"0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/markets/0x0f49db97f71c68b1e42a6d16e3de93d85dbf7d4148e3f018eb79e88554be9f75/trades",
		);
	});

	it("getBooks calls GET /v1/polymarket/books", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getBooks({
			tokenIds: [
				"54533043819946592547517511176940999955633860128497669742211153063842200957669",
			],
			depth: 5,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/books");
	});

	it("getPrices calls GET /v1/polymarket/prices", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getPrices({
			tokenIds: [
				"54533043819946592547517511176940999955633860128497669742211153063842200957669",
			],
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/prices");
	});

	it("listPriceHistory calls GET /v1/polymarket/tokens/54533043819946592547517511176940999955633860128497669742211153063842200957669/price-history", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listPriceHistory({
			tokenId:
				"54533043819946592547517511176940999955633860128497669742211153063842200957669",
			interval: "1w",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/tokens/54533043819946592547517511176940999955633860128497669742211153063842200957669/price-history",
		);
	});

	it("listTrades calls GET /v1/polymarket/trades", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listTrades({ limit: 10 });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/trades");
	});

	it("listTags calls GET /v1/polymarket/tags", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listTags({ limit: 10 });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/tags");
	});

	it("getTag calls GET /v1/polymarket/tags/politics", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getTag({
			idOrSlug: "politics",
			include: "related",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/tags/politics");
	});

	it("listSeries calls GET /v1/polymarket/series", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listSeries({ limit: 10 });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/series");
	});

	it("getSeries calls GET /v1/polymarket/series/us-to-invade-iran", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getSeries({
			idOrSlug: "us-to-invade-iran",
			includeEvents: true,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/series/us-to-invade-iran");
	});

	it("listSports calls GET /v1/polymarket/sports", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listSports({ sport: "nfl" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/sports");
	});

	it("listTeams calls GET /v1/polymarket/teams", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listTeams({ league: "nfl" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/teams");
	});

	it("search calls GET /v1/polymarket/search", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.search({
			query: "bitcoin",
			types: ["events", "tags"],
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/search");
	});

	it("listMovers calls GET /v1/polymarket/movers", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listMovers({ category: "politics" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/movers");
	});

	it("getUser calls GET /v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getUser({
			walletOrUsername: "0x56687bf447db6ffa42ffe2204a05edaa20f55839",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839",
		);
	});

	it("searchUsers calls GET /v1/polymarket/users", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.searchUsers({
			query: "theo4",
			limit: 5,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/users");
	});

	it("listUserPositions calls GET /v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839/positions", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listUserPositions({
			wallet: "0x56687bf447db6ffa42ffe2204a05edaa20f55839",
			status: "open",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839/positions",
		);
	});

	it("listUserActivity calls GET /v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839/activity", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listUserActivity({
			wallet: "0x56687bf447db6ffa42ffe2204a05edaa20f55839",
			type: "TRADE",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839/activity",
		);
	});

	it("getUserStats calls GET /v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839/stats", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getUserStats({
			wallet: "0x56687bf447db6ffa42ffe2204a05edaa20f55839",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839/stats",
		);
	});

	it("listUserPnl calls GET /v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839/pnl", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listUserPnl({
			wallet: "0x56687bf447db6ffa42ffe2204a05edaa20f55839",
			interval: "1m",
			fidelity: "1d",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/users/0x56687bf447db6ffa42ffe2204a05edaa20f55839/pnl",
		);
	});

	it("listLeaderboard calls GET /v1/polymarket/leaderboard", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listLeaderboard({
			window: "week",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/leaderboard");
	});

	it("listBiggestWins calls GET /v1/polymarket/biggest-wins", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listBiggestWins({
			window: "month",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/biggest-wins");
	});

	it("listPerpsInstruments calls GET /v1/polymarket/perps/instruments", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listPerpsInstruments({
			category: "index",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/perps/instruments");
	});

	it("listPerpsTickers calls GET /v1/polymarket/perps/tickers", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listPerpsTickers({
			instrumentId: "1",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/perps/tickers");
	});

	it("listPerpsKlines calls GET /v1/polymarket/perps/instruments/1/klines", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listPerpsKlines({
			instrumentId: "1",
			interval: "1h",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/perps/instruments/1/klines");
	});

	it("getPerpsBook calls GET /v1/polymarket/perps/instruments/1/book", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getPerpsBook({
			instrumentId: "1",
			depth: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/perps/instruments/1/book");
	});

	it("listPerpsTrades calls GET /v1/polymarket/perps/instruments/1/trades", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listPerpsTrades({
			instrumentId: "1",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/perps/instruments/1/trades");
	});

	it("listPerpsLeaderboard calls GET /v1/polymarket/perps/leaderboard", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listPerpsLeaderboard({
			window: "week",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/perps/leaderboard");
	});

	it("listUsEvents calls GET /v1/polymarket/us/events", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listUsEvents({
			status: "open",
			limit: 5,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/us/events");
	});

	it("getUsEvent calls GET /v1/polymarket/us/events/f1-cc-2026-12-06-w", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getUsEvent({
			idOrSlug: "f1-cc-2026-12-06-w",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/us/events/f1-cc-2026-12-06-w");
	});

	it("getUsMarket calls GET /v1/polymarket/us/markets/tec-f1-cc-2026-12-06-w-merce", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.getUsMarket({
			idOrSlug: "tec-f1-cc-2026-12-06-w-merce",
			include: ["book"],
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/polymarket/us/markets/tec-f1-cc-2026-12-06-w-merce",
		);
	});

	it("listUsSeries calls GET /v1/polymarket/us/series", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.polymarket.listUsSeries({ limit: 10 });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/polymarket/us/series");
	});
});

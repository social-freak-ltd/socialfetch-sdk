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

function urlOf(fetchMock: ReturnType<typeof stubFetch>, index = 0) {
	return String(fetchMock.mock.calls[index]?.[0]);
}

function initOf(fetchMock: ReturnType<typeof stubFetch>, index = 0) {
	return fetchMock.mock.calls[index]?.[1] as RequestInit | undefined;
}

describe("SocialFetchYahooFinanceResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", instrument: null });
		await client().yahooFinance.getInstrument({
			symbol: "AAPL",
			region: "US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/instruments/AAPL");
		expect(url).toContain("region=US");
		expect(url).not.toContain("symbol=");
	});

	it("calls GET /v1/yahoo-finance/quotes", async () => {
		const fetchMock = stubFetch({ results: [], summary: {} });
		await client().yahooFinance.listQuotes({
			symbols: "AAPL,MSFT",
			language: "en-US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/quotes");
		expect(url).toContain("symbols=AAPL%2CMSFT");
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/chart", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", chart: null });
		await client().yahooFinance.getChart({
			symbol: "AAPL",
			range: "1y",
			interval: "1d",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/instruments/AAPL/chart");
		expect(url).toContain("range=1y");
		expect(url).toContain("interval=1d");
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/profile", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", assetProfile: null });
		await client().yahooFinance.getProfile({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/profile",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/statistics", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			defaultKeyStatistics: null,
		});
		await client().yahooFinance.getStatistics({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/statistics",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/financials", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", series: [] });
		await client().yahooFinance.listFinancials({
			symbol: "AAPL",
			statement: "income",
			period: "annual",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/instruments/AAPL/financials");
		expect(url).toContain("statement=income");
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/fundamentals", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", series: [] });
		await client().yahooFinance.listFundamentals({
			symbol: "AAPL",
			metrics: "TotalRevenue,FreeCashFlow",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/instruments/AAPL/fundamentals");
		expect(url).toContain("metrics=TotalRevenue%2CFreeCashFlow");
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/earnings", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", earnings: null });
		await client().yahooFinance.getEarnings({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/earnings",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/analyst", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", insights: null });
		await client().yahooFinance.getAnalyst({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/analyst",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/holders", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			institutionOwnership: null,
		});
		await client().yahooFinance.getHolders({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/holders",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/insiders", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			insiderHolders: null,
		});
		await client().yahooFinance.getInsiders({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/insiders",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/options", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", expirations: [] });
		await client().yahooFinance.getOptions({
			symbol: "SPY",
			expiration: "2027-01-15",
			straddle: true,
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/instruments/SPY/options");
		expect(url).toContain("expiration=2027-01-15");
		expect(url).toContain("straddle=true");
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/fund", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", fundProfile: null });
		await client().yahooFinance.getFund({ symbol: "SPY" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/SPY/fund",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/filings", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", filings: [] });
		await client().yahooFinance.listFilings({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/filings",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/insights", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", insights: null });
		await client().yahooFinance.getInsights({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/insights",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/related", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			recommendations: [],
		});
		await client().yahooFinance.listRelated({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/related",
		);
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/news", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", items: [] });
		await client().yahooFinance.listNews({
			symbol: "AAPL",
			region: "US",
			language: "en-US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/instruments/AAPL/news");
		expect(url).toContain("language=en-US");
	});

	it("calls GET /v1/yahoo-finance/instruments/{symbol}/transcripts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", transcripts: [] });
		await client().yahooFinance.listTranscripts({ symbol: "AAPL" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/transcripts",
		);
	});

	it("puts both path params into GET /v1/yahoo-finance/instruments/{symbol}/transcripts/{eventId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", transcript: null });
		await client().yahooFinance.getTranscript({
			symbol: "AAPL",
			eventId: 702819,
		});
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/instruments/AAPL/transcripts/702819",
		);
	});

	it("calls GET /v1/yahoo-finance/search", async () => {
		const fetchMock = stubFetch({ query: "apple", quotes: [] });
		await client().yahooFinance.search({
			query: "apple",
			region: "US",
			language: "en-US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/search");
		expect(url).toContain("query=apple");
	});

	it("calls GET /v1/yahoo-finance/lookup", async () => {
		const fetchMock = stubFetch({ query: "apple", documents: [] });
		await client().yahooFinance.lookup({
			query: "apple",
			type: "equity",
			limit: 10,
			offset: 5,
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/lookup");
		expect(url).toContain("type=equity");
		expect(url).toContain("offset=5");
	});

	it("calls GET /v1/yahoo-finance/screeners", async () => {
		const fetchMock = stubFetch({ screeners: [], count: 0 });
		await client().yahooFinance.listScreeners();
		expect(urlOf(fetchMock)).toContain("/v1/yahoo-finance/screeners");
	});

	it("calls GET /v1/yahoo-finance/screeners/{screenerId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", quotes: [] });
		await client().yahooFinance.getScreener({
			screenerId: "equity",
			limit: 10,
			sort: "intradaymarketcap",
			order: "desc",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/screeners/equity");
		expect(url).toContain("sort=intradaymarketcap");
		expect(url).not.toContain("screenerId=");
	});

	it("sends a JSON body to POST /v1/yahoo-finance/screener", async () => {
		const fetchMock = stubFetch({ instrumentType: "equity", quotes: [] });
		await client().yahooFinance.searchScreener({
			instrumentType: "equity",
			filters: [{ field: "intradaymarketcap", operator: "GT", value: 1000000 }],
			limit: 10,
		});
		expect(urlOf(fetchMock)).toContain("/v1/yahoo-finance/screener");
		const init = initOf(fetchMock);
		expect(init?.method).toBe("POST");
		expect(JSON.parse(String(init?.body))).toMatchObject({
			instrumentType: "equity",
			limit: 10,
			filters: [{ field: "intradaymarketcap", operator: "GT" }],
		});
	});

	it("calls GET /v1/yahoo-finance/screener/fields", async () => {
		const fetchMock = stubFetch({ instrumentType: "equity", fields: [] });
		await client().yahooFinance.listScreenerFields({
			instrumentType: "equity",
			includePremium: false,
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/screener/fields");
		expect(url).toContain("includePremium=false");
	});

	it("calls GET /v1/yahoo-finance/calendar", async () => {
		const fetchMock = stubFetch({ type: "earnings", events: [] });
		await client().yahooFinance.listCalendar({
			type: "earnings",
			from: "2026-11-03",
			to: "2026-11-05",
			limit: 10,
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/calendar");
		expect(url).toContain("type=earnings");
		expect(url).toContain("from=2026-11-03");
	});

	it("calls GET /v1/yahoo-finance/sectors/{sector}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", data: null });
		await client().yahooFinance.getSector({ sector: "technology" });
		expect(urlOf(fetchMock)).toContain("/v1/yahoo-finance/sectors/technology");
	});

	it("calls GET /v1/yahoo-finance/industries/{industry}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", data: null });
		await client().yahooFinance.getIndustry({
			industry: "software-infrastructure",
		});
		expect(urlOf(fetchMock)).toContain(
			"/v1/yahoo-finance/industries/software-infrastructure",
		);
	});

	it("calls GET /v1/yahoo-finance/trending", async () => {
		const fetchMock = stubFetch({ region: "US", symbols: [] });
		await client().yahooFinance.listTrending({ region: "US", limit: 10 });
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/trending");
		expect(url).toContain("region=US");
	});

	it("calls GET /v1/yahoo-finance/markets", async () => {
		const fetchMock = stubFetch({ region: "US", summary: [] });
		await client().yahooFinance.getMarket({
			region: "US",
			language: "en-US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/yahoo-finance/markets");
		expect(url).toContain("region=US");
	});
});

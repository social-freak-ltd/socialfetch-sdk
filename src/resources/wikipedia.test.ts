import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function testClient() {
	const calls: string[] = [];
	const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
		calls.push(String(input));
		return new Response(
			JSON.stringify({
				data: {},
				meta: { requestId: "req_sdk", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		);
	});
	const client = new SocialFetchClient({
		apiKey: "sk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchImpl,
	});
	return { calls, client };
}

function expectUrl(calls: string[], path: string) {
	const url = calls[0] ?? "";
	expect(url).toContain(`/v1/wikipedia${path}`);
	return url;
}

describe("SocialFetchWikipediaResource", () => {
	it("calls GET /v1/wikipedia/pages/{title}", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.getPage({
			title: "Albert Einstein",
			lang: "en",
		});
		expect(result.ok).toBe(true);
		expectUrl(calls, "/pages/Albert%20Einstein");
	});

	it("calls GET /v1/wikipedia/pages", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.getPages({
			titles: "Albert Einstein|Barack Obama",
			lang: "en",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/pages");
		expect(url).toContain("titles=Albert");
	});

	it("calls GET /v1/wikipedia/pages/{title}/content", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.getPageContent({
			title: "Albert Einstein",
			format: "text",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/pages/Albert%20Einstein/content");
		expect(url).toContain("format=text");
	});

	it("calls GET /v1/wikipedia/pages/{title}/revisions", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listPageRevisions({
			title: "Albert Einstein",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/pages/Albert%20Einstein/revisions");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/wikipedia/pages/{title}/history-stats", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.getPageHistoryStats({
			title: "Albert Einstein",
		});
		expect(result.ok).toBe(true);
		expectUrl(calls, "/pages/Albert%20Einstein/history-stats");
	});

	it("calls GET /v1/wikipedia/pages/{title}/backlinks", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listPageBacklinks({
			title: "Albert Einstein",
			type: "links",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/pages/Albert%20Einstein/backlinks");
		expect(url).toContain("type=links");
	});

	it("calls GET /v1/wikipedia/pages/{title}/links", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listPageLinks({
			title: "Albert Einstein",
			type: "internal",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/pages/Albert%20Einstein/links");
		expect(url).toContain("type=internal");
	});

	it("calls GET /v1/wikipedia/pages/{title}/languages", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listPageLanguages({
			title: "Albert Einstein",
		});
		expect(result.ok).toBe(true);
		expectUrl(calls, "/pages/Albert%20Einstein/languages");
	});

	it("calls GET /v1/wikipedia/pages/{title}/media", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listPageMedia({
			title: "Albert Einstein",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/pages/Albert%20Einstein/media");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/wikipedia/pages/{title}/pageviews", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.getPagePageviews({
			title: "Albert Einstein",
			granularity: "daily",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/pages/Albert%20Einstein/pageviews");
		expect(url).toContain("granularity=daily");
	});

	it("calls GET /v1/wikipedia/pageviews/top", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listPageviewsTop({
			date: "2026-11-02",
			mode: "articles",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/pageviews/top");
		expect(url).toContain("date=2026-11-02");
	});

	it("calls GET /v1/wikipedia/pageviews/site", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.getSitePageviews({
			from: "2026-10-01",
			to: "2026-10-31",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/pageviews/site");
		expect(url).toContain("from=2026-10-01");
	});

	it("calls GET /v1/wikipedia/search", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.search({
			query: "einstein",
			lang: "en",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/search");
		expect(url).toContain("query=einstein");
	});

	it("calls GET /v1/wikipedia/search/suggest", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.suggestTitles({
			q: "Albert",
			lang: "en",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/search/suggest");
		expect(url).toContain("q=Albert");
	});

	it("calls GET /v1/wikipedia/categories/{title}/members", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listCategoryMembers({
			title: "Category:Living people",
			type: "page",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(
			calls,
			"/categories/Category%3ALiving%20people/members",
		);
		expect(url).toContain("type=page");
	});

	it("calls GET /v1/wikipedia/geosearch", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listNearbyPages({
			lat: 51.5074,
			lon: -0.1278,
			radius: 2000,
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/geosearch");
		expect(url).toContain("lat=51.5074");
	});

	it("calls GET /v1/wikipedia/feed", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.getFeed({ date: "2026-11-02" });
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/feed");
		expect(url).toContain("date=2026-11-02");
	});

	it("calls GET /v1/wikipedia/on-this-day", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listOnThisDay({
			month: 11,
			day: 2,
			type: "all",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/on-this-day");
		expect(url).toContain("month=11");
	});

	it("calls GET /v1/wikipedia/recent-changes", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listRecentChanges({ limit: 10 });
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/recent-changes");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/wikipedia/logs", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listLogs({ type: "delete" });
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/logs");
		expect(url).toContain("type=delete");
	});

	it("calls GET /v1/wikipedia/users/{name}", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.getUser({ name: "Jimbo Wales" });
		expect(result.ok).toBe(true);
		expectUrl(calls, "/users/Jimbo%20Wales");
	});

	it("calls GET /v1/wikipedia/users/{name}/contributions", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listUserContributions({
			name: "Jimbo Wales",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/users/Jimbo%20Wales/contributions");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/wikipedia/wikidata/entities/{id}", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.getWikidataEntity({ id: "Q937" });
		expect(result.ok).toBe(true);
		expectUrl(calls, "/wikidata/entities/Q937");
	});

	it("calls GET /v1/wikipedia/wikidata/search", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.searchWikidata({ query: "einstein" });
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/wikidata/search");
		expect(url).toContain("query=einstein");
	});

	it("calls GET /v1/wikipedia/wikidata/query", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.runWikidataQuery({
			sparql: "SELECT ?item WHERE { ?item wdt:P31 wd:Q5 } LIMIT 1",
		});
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/wikidata/query");
		expect(url).toContain("sparql=SELECT");
	});

	it("calls GET /v1/wikipedia/random", async () => {
		const { calls, client } = testClient();
		const result = await client.wikipedia.listRandomPages({ limit: 5 });
		expect(result.ok).toBe(true);
		const url = expectUrl(calls, "/random");
		expect(url).toContain("limit=5");
	});
});

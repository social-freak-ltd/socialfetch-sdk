import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubClient() {
	const fetchImpl = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data: { lookupStatus: "found" },
				meta: { requestId: "req_sdk", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	const client = new SocialFetchClient({
		apiKey: "sk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchImpl,
	});
	return { client, fetchImpl };
}

describe("SocialFetchBingResource", () => {
	it("searchWeb calls GET /v1/bing/search", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.bing.searchWeb({
			query: "marathon training plan",
		});
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/bing/search");
		expect(url.searchParams.get("query")).toBe("marathon training plan");
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("checkRank calls GET /v1/bing/rank", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.bing.checkRank({
			query: "marathon training plan",
			domain: "halhigdon.com",
		});
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/bing/rank");
		expect(url.searchParams.get("query")).toBe("marathon training plan");
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("searchVideos calls GET /v1/bing/videos", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.bing.searchVideos({
			query: "marathon training plan",
		});
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/bing/videos");
		expect(url.searchParams.get("query")).toBe("marathon training plan");
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("suggestSearches calls GET /v1/bing/search/suggest", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.bing.suggestSearches({ query: "marat" });
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/bing/search/suggest");
		expect(url.searchParams.get("query")).toBe("marat");
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("passes the market, the rank's domain and depth, and leaves out unset params", async () => {
		const { client, fetchImpl } = stubClient();
		await client.bing.checkRank({
			query: "marathon training plan",
			domain: "halhigdon.com",
			depth: 50,
			country: "CH",
			language: "fr",
		});
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.searchParams.get("domain")).toBe("halhigdon.com");
		expect(url.searchParams.get("depth")).toBe("50");
		expect(url.searchParams.get("country")).toBe("CH");
		expect(url.searchParams.get("language")).toBe("fr");
		expect(url.searchParams.has("time")).toBe(false);
	});

	it("passes the videos time filter and cursor", async () => {
		const { client, fetchImpl } = stubClient();
		await client.bing.searchVideos({
			query: "marathon training plan",
			time: "week",
			cursor: "eyJvIjo5MCwiZiI6IjAwMDAifQ",
		});
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.searchParams.get("time")).toBe("week");
		expect(url.searchParams.get("cursor")).toBe("eyJvIjo5MCwiZiI6IjAwMDAifQ");
	});
});

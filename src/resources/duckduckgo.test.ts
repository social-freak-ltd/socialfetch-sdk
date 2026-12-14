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

describe("SocialFetchDuckduckgoResource", () => {
	it("searchWeb calls GET /v1/duckduckgo/search", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.duckduckgo.searchWeb({
			query: "marathon training plan",
		});
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/duckduckgo/search");
		expect(url.searchParams.get("query")).toBeTruthy();
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("checkRank calls GET /v1/duckduckgo/rank", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.duckduckgo.checkRank({
			query: "marathon training plan",
			domain: "halhigdon.com",
		});
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/duckduckgo/rank");
		expect(url.searchParams.get("query")).toBeTruthy();
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("searchNews calls GET /v1/duckduckgo/news", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.duckduckgo.searchNews({
			query: "electric cars",
		});
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/duckduckgo/news");
		expect(url.searchParams.get("query")).toBeTruthy();
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("searchVideos calls GET /v1/duckduckgo/videos", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.duckduckgo.searchVideos({
			query: "marathon training plan",
		});
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/duckduckgo/videos");
		expect(url.searchParams.get("query")).toBeTruthy();
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("searchImages calls GET /v1/duckduckgo/images with its filters", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.duckduckgo.searchImages({
			query: "eiffel tower",
			size: "large",
			safeSearch: "off",
		});
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/duckduckgo/images");
		expect(url.searchParams.get("query")).toBe("eiffel tower");
		expect(url.searchParams.get("size")).toBe("large");
		expect(url.searchParams.get("safeSearch")).toBe("off");
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("getInstantAnswer calls GET /v1/duckduckgo/instant-answer", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.duckduckgo.getInstantAnswer({
			query: "Albert Einstein",
		});
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/duckduckgo/instant-answer");
		expect(url.searchParams.get("query")).toBeTruthy();
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("suggestSearches calls GET /v1/duckduckgo/search/suggest", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.duckduckgo.suggestSearches({ query: "marat" });
		expect(result.ok).toBe(true);
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.pathname).toBe("/v1/duckduckgo/search/suggest");
		expect(url.searchParams.get("query")).toBeTruthy();
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("passes the region and the rank's domain", async () => {
		const { client, fetchImpl } = stubClient();
		await client.duckduckgo.checkRank({
			query: "marathon training plan",
			domain: "halhigdon.com",
			depth: 50,
			country: "GB",
		});
		const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
		expect(url.searchParams.get("domain")).toBe("halhigdon.com");
		expect(url.searchParams.get("depth")).toBe("50");
		expect(url.searchParams.get("country")).toBe("GB");
	});
});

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

function calledUrl(fetchImpl: ReturnType<typeof vi.fn>): URL {
	return new URL(String(fetchImpl.mock.calls[0]?.[0]));
}

const SELLER = "025e99f5bb366d130f2e02f5b7adab9a";

describe("SocialFetchGumtreeResource", () => {
	it("searchListings calls GET /v1/gumtree/search with the filters", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.gumtree.searchListings({
			query: "road bike",
			location: "london",
			distance: 10,
			minPrice: 100,
			sort: "date",
		});
		expect(result.ok).toBe(true);
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/gumtree/search");
		expect(url.searchParams.get("query")).toBe("road bike");
		expect(url.searchParams.get("distance")).toBe("10");
		expect(url.searchParams.get("minPrice")).toBe("100");
		expect(url.searchParams.has("maxPrice")).toBe(false);
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("getListing calls GET /v1/gumtree/listings/{listingId}", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.getListing({ listingId: "1495075116" });
		expect(calledUrl(fetchImpl).pathname).toBe(
			"/v1/gumtree/listings/1495075116",
		);
	});

	it("listSimilarListings calls GET /v1/gumtree/listings/{listingId}/similar", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.listSimilarListings({ listingId: "1495075116" });
		expect(calledUrl(fetchImpl).pathname).toBe(
			"/v1/gumtree/listings/1495075116/similar",
		);
	});

	it("getSeller calls GET /v1/gumtree/sellers/{sellerId}", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.getSeller({ sellerId: SELLER });
		expect(calledUrl(fetchImpl).pathname).toBe(`/v1/gumtree/sellers/${SELLER}`);
	});

	it("listSellerListings calls GET /v1/gumtree/sellers/{sellerId}/listings with the cursor", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.listSellerListings({
			sellerId: SELLER,
			cursor: "abc",
		});
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe(`/v1/gumtree/sellers/${SELLER}/listings`);
		expect(url.searchParams.get("cursor")).toBe("abc");
		expect(url.searchParams.has("sellerId")).toBe(false);
	});

	it("suggestSearches calls GET /v1/gumtree/search/suggestions", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.suggestSearches({ query: "bik" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/gumtree/search/suggestions");
		expect(url.searchParams.get("query")).toBe("bik");
	});

	it("listTrendingSearches calls GET /v1/gumtree/trending", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.listTrendingSearches({ locationId: "10000352" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/gumtree/trending");
		expect(url.searchParams.get("locationId")).toBe("10000352");
	});

	it("listCategories calls GET /v1/gumtree/categories", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.listCategories({ categoryId: "2549" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/gumtree/categories");
		expect(url.searchParams.get("categoryId")).toBe("2549");
	});

	it("getFilters calls GET /v1/gumtree/filters", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.getFilters({ category: "cars" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/gumtree/filters");
		expect(url.searchParams.get("category")).toBe("cars");
	});

	it("searchLocations calls GET /v1/gumtree/locations", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.searchLocations({ query: "manch" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/gumtree/locations");
		expect(url.searchParams.get("query")).toBe("manch");
	});

	it("listLocationAreas calls GET /v1/gumtree/locations/children", async () => {
		const { client, fetchImpl } = stubClient();
		await client.gumtree.listLocationAreas();
		expect(calledUrl(fetchImpl).pathname).toBe(
			"/v1/gumtree/locations/children",
		);
	});
});

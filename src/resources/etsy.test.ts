import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function clientWithFetch() {
	const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(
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

function requestedUrl(
	fetchImpl: ReturnType<typeof clientWithFetch>["fetchImpl"],
) {
	return new URL(String(fetchImpl.mock.calls[0]?.[0]));
}

describe("SocialFetchEtsyResource", () => {
	it("getListing calls GET /v1/etsy/listing with the listing id", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.etsy.getListing({ listing: 1136507412 });
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/etsy/listing");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			listing: "1136507412",
		});
	});

	it("listSimilarListings calls GET /v1/etsy/listing/similar", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.etsy.listSimilarListings({ listing: "1136507412" });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/etsy/listing/similar");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			listing: "1136507412",
		});
	});

	it("listShopListings calls GET /v1/etsy/shop/listings with sort and cursor", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.etsy.listShopListings({
			shop: "PlanetJune",
			sort: "newest",
			cursor: "next",
		});
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/etsy/shop/listings");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			shop: "PlanetJune",
			sort: "newest",
			cursor: "next",
		});
	});

	it("listShopListings leaves out the parameters not given", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.etsy.listShopListings({ shop: "PlanetJune" });
		const url = requestedUrl(fetchImpl);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			shop: "PlanetJune",
		});
	});

	it("listSearchSuggestions calls GET /v1/etsy/search/suggestions", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.etsy.listSearchSuggestions({ query: "soap" });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/etsy/search/suggestions");
		expect(Object.fromEntries(url.searchParams)).toEqual({ query: "soap" });
	});
});

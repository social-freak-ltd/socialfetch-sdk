import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch() {
	return vi.fn(
		async () =>
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found" },
					meta: { requestId: "req_1" },
				}),
				{
					status: 200,
					headers: { "content-type": "application/json" },
				},
			),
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

describe("SocialFetchWalmartResource", () => {
	it("getProduct calls GET /v1/walmart/product with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).walmart.getProduct({
			productId: "16101019327",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/walmart/product");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "16101019327",
		});
	});

	it("getProductReviews calls GET /v1/walmart/product/reviews with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).walmart.getProductReviews({
			productId: "16101019327",
			sort: "newest",
			rating: 1,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/walmart/product/reviews");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "16101019327",
			sort: "newest",
			rating: "1",
		});
	});

	it("search calls GET /v1/walmart/search with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).walmart.search({
			query: "air fryer",
			sort: "price_low_to_high",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/walmart/search");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "air fryer",
			sort: "price_low_to_high",
		});
	});

	it("getCategoryProducts calls GET /v1/walmart/category/products with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).walmart.getCategoryProducts({
			category: "5427_486190",
			cursor: "abc",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/walmart/category/products");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			category: "5427_486190",
			cursor: "abc",
		});
	});
});

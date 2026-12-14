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

describe("SocialFetchKlarnaResource", () => {
	it("getProduct calls GET /v1/klarna/product with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getProduct({
			productId: "3211644574",
			country: "DE",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/product");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "3211644574",
			country: "DE",
		});
	});

	it("getProductOffers calls GET /v1/klarna/product/offers with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getProductOffers({
			productId: "3211644574",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/product/offers");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "3211644574",
		});
	});

	it("getProductPriceHistory calls GET /v1/klarna/product/price-history with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getProductPriceHistory({
			productId: "3211644574",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/product/price-history");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "3211644574",
		});
	});

	it("getSimilarProducts calls GET /v1/klarna/product/similar with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getSimilarProducts({
			productId: "3211644574",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/product/similar");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "3211644574",
			limit: "10",
		});
	});

	it("getProductReviews calls GET /v1/klarna/product/reviews with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getProductReviews({
			productId: "3607137046",
			type: "pro",
			limit: 20,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/product/reviews");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "3607137046",
			type: "pro",
			limit: "20",
		});
	});

	it("getProductReviewSummary calls GET /v1/klarna/product/reviews/summary with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getProductReviewSummary({
			productId: "3607137046",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/product/reviews/summary");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "3607137046",
		});
	});

	it("searchProducts calls GET /v1/klarna/search with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.searchProducts({
			query: "toaster",
			country: "US",
			exact: "true",
			limit: 48,
			cursor: "abc",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/search");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "toaster",
			country: "US",
			exact: "true",
			limit: "48",
			cursor: "abc",
		});
	});

	it("getSearchSuggestions calls GET /v1/klarna/search/suggestions with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getSearchSuggestions({
			query: "iphone",
			country: "GB",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/search/suggestions");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "iphone",
			country: "GB",
		});
	});

	it("listDeals calls GET /v1/klarna/deals with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.listDeals({
			category: "cl52",
			minDiscount: "25",
			sort: "biggest_drop",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/deals");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			category: "cl52",
			minDiscount: "25",
			sort: "biggest_drop",
		});
	});

	it("getDealFilters calls GET /v1/klarna/deals/filters with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getDealFilters({
			storeId: "252237",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/deals/filters");
		expect(Object.fromEntries(url.searchParams)).toEqual({ storeId: "252237" });
	});

	it("listStores calls GET /v1/klarna/stores with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.listStores({
			query: "best",
			limit: 100,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/stores");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "best",
			limit: "100",
		});
	});

	it("getStoreProducts calls GET /v1/klarna/store/products with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getStoreProducts({
			storeId: "252237",
			limit: 30,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/store/products");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			storeId: "252237",
			limit: "30",
		});
	});

	it("listCategoryProducts calls GET /v1/klarna/category with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.listCategoryProducts({
			category: "cl52",
			brandId: "25",
			sort: "price_low_to_high",
			limit: 24,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/category");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			category: "cl52",
			brandId: "25",
			sort: "price_low_to_high",
			limit: "24",
		});
	});

	it("getCategoryFilters calls GET /v1/klarna/category/filters with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getCategoryFilters({
			category: "cl52",
			filterId: "BRAND",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/category/filters");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			category: "cl52",
			filterId: "BRAND",
		});
	});

	it("getCategoryGuide calls GET /v1/klarna/category/guide with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.getCategoryGuide({
			category: "cl52",
			country: "DE",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/category/guide");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			category: "cl52",
			country: "DE",
		});
	});

	it("listCategoryChildren calls GET /v1/klarna/categories/children with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.listCategoryChildren({
			category: "t19",
			country: "GB",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/categories/children");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			category: "t19",
			country: "GB",
		});
	});

	it("listCategoryKeywords calls GET /v1/klarna/category/keywords with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).klarna.listCategoryKeywords({
			category: "t19",
			country: "SE",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/klarna/category/keywords");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			category: "t19",
			country: "SE",
		});
	});
});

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

describe("SocialFetchSephoraResource", () => {
	it("getProduct calls GET /v1/sephora/product with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.getProduct({
			productId: "P442563",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/product");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "P442563",
		});
	});

	it("getProductReviews calls GET /v1/sephora/product/reviews with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.getProductReviews({
			productId: "P442563",
			limit: 30,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/product/reviews");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "P442563",
			limit: "30",
		});
	});

	it("getProductQuestions calls GET /v1/sephora/product/questions with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.getProductQuestions({
			productId: "P442563",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/product/questions");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "P442563",
		});
	});

	it("search calls GET /v1/sephora/search with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.search({
			query: "vitamin c serum",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/search");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "vitamin c serum",
		});
	});

	it("getSearchSuggestions calls GET /v1/sephora/search/suggestions with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.getSearchSuggestions({
			query: "lip",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/search/suggestions");
		expect(Object.fromEntries(url.searchParams)).toEqual({ query: "lip" });
	});

	it("listCategories calls GET /v1/sephora/categories with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.listCategories({
			depth: 1,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/categories");
		expect(Object.fromEntries(url.searchParams)).toEqual({ depth: "1" });
	});

	it("getCategory calls GET /v1/sephora/category with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.getCategory({
			category: "cat150006",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/category");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			category: "cat150006",
		});
	});

	it("getCategoryProducts calls GET /v1/sephora/category/products with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.getCategoryProducts({
			category: "cat150006",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/category/products");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			category: "cat150006",
		});
	});

	it("listBrands calls GET /v1/sephora/brands with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.listBrands();
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/brands");
		expect(Object.fromEntries(url.searchParams)).toEqual({});
	});

	it("getBrandProducts calls GET /v1/sephora/brand/products with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.getBrandProducts({
			brand: "The Ordinary",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/brand/products");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			brand: "The Ordinary",
		});
	});

	it("listStores calls GET /v1/sephora/stores with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.listStores({
			country: "US",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/stores");
		expect(Object.fromEntries(url.searchParams)).toEqual({ country: "US" });
	});

	it("getStore calls GET /v1/sephora/store with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).sephora.getStore({
			store: "centerra",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/sephora/store");
		expect(Object.fromEntries(url.searchParams)).toEqual({ store: "centerra" });
	});

	it("leaves out parameters that are not set", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).sephora.search({
			query: "lipstick",
			cursor: undefined,
		});
		expect(requestUrl(fetchMock).searchParams.has("cursor")).toBe(false);
	});
});

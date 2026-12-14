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

describe("SocialFetchHomeDepotResource", () => {
	it("getProductReviews calls GET /v1/home-depot/product/reviews with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).homeDepot.getProductReviews({
			productId: "100497597",
			sort: "most_helpful",
			rating: 1,
			limit: 30,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/home-depot/product/reviews");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "100497597",
			sort: "most_helpful",
			rating: "1",
			limit: "30",
		});
	});

	it("getProductQuestions calls GET /v1/home-depot/product/questions with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).homeDepot.getProductQuestions({
			productId: "100497597",
			cursor: "abc",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/home-depot/product/questions");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "100497597",
			cursor: "abc",
		});
	});

	it("getProduct calls GET /v1/home-depot/product with the item id", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).homeDepot.getProduct({
			productId: "100497597",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/home-depot/product");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "100497597",
		});
	});

	it("search calls GET /v1/home-depot/search with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).homeDepot.search({
			query: "cordless drill",
			sort: "top_rated",
			cursor: "abc",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/home-depot/search");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "cordless drill",
			sort: "top_rated",
			cursor: "abc",
		});
	});

	it("listStores calls GET /v1/home-depot/stores with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).homeDepot.listStores({
			zipCode: "30339",
			radius: 25,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/home-depot/stores");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			zipCode: "30339",
			radius: "25",
		});
	});
});

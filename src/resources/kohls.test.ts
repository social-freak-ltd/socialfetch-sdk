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

describe("SocialFetchKohlsResource", () => {
	it("getProductReviews calls GET /v1/kohls/product/reviews with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).kohls.getProductReviews({
			productId: "1695762",
			sort: "most_helpful",
			rating: 1,
			limit: 30,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kohls/product/reviews");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "1695762",
			sort: "most_helpful",
			rating: "1",
			limit: "30",
		});
	});

	it("getProductQuestions calls GET /v1/kohls/product/questions with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).kohls.getProductQuestions({
			productId: "1695762",
			cursor: "abc",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kohls/product/questions");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: "1695762",
			cursor: "abc",
		});
	});

	it("search calls GET /v1/kohls/search with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).kohls.search({
			query: "air fryer",
			sort: "price_low_to_high",
			cursor: "abc",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kohls/search");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "air fryer",
			sort: "price_low_to_high",
			cursor: "abc",
		});
	});
});

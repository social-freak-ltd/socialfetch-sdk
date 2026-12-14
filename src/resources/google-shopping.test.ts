import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const PRODUCT_ID =
	"eyJ2IjoxLCJrIjoiYzU1MzE3OTM0Njk1Njc1Njc0MzEiLCJxIjoic3RhbmRpbmcgZGVzayIsImdsIjoidXMiLCJobCI6ImVuIiwicyI6MCwidCI6IlZpdm8gRWxlY3RyaWMgU3RhbmQgVXAgRGVzayJ9";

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

describe("SocialFetchGoogleShoppingResource", () => {
	it("search calls GET /v1/google-shopping/search with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).googleShopping.search({
			query: "standing desk",
			country: "GB",
			language: "en",
			cursor: "abc",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/google-shopping/search");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "standing desk",
			country: "GB",
			language: "en",
			cursor: "abc",
		});
	});

	it("search leaves out parameters it was not given", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).googleShopping.search({ query: "air fryer" });
		expect(Object.fromEntries(requestUrl(fetchMock).searchParams)).toEqual({
			query: "air fryer",
		});
	});

	it.each([
		["getProduct", "/v1/google-shopping/product"],
		["getProductSellers", "/v1/google-shopping/product/sellers"],
		["getProductReviews", "/v1/google-shopping/product/reviews"],
		["getProductPriceHistory", "/v1/google-shopping/product/price-history"],
	] as const)("%s calls GET %s with the productId", async (method, path) => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).googleShopping[method]({
			productId: PRODUCT_ID,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe(path);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			productId: PRODUCT_ID,
		});
	});
});

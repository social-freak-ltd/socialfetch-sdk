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

describe("SocialFetchHmResource", () => {
	it("searchProducts calls GET /v1/hm/search with the query", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.hm.searchProducts({
			query: "jeans",
			country: "GB",
			sort: "newest",
			limit: 36,
		});
		expect(result.ok).toBe(true);
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/hm/search");
		expect(url.searchParams.get("query")).toBe("jeans");
		expect(url.searchParams.get("country")).toBe("GB");
		expect(url.searchParams.get("sort")).toBe("newest");
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("suggestSearches calls GET /v1/hm/search/suggest", async () => {
		const { client, fetchImpl } = stubClient();
		await client.hm.suggestSearches({ query: "dre" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/hm/search/suggest");
		expect(url.searchParams.get("query")).toBe("dre");
	});

	it("listStores calls GET /v1/hm/stores", async () => {
		const { client, fetchImpl } = stubClient();
		await client.hm.listStores({ country: "IE", limit: 50 });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/hm/stores");
		expect(url.searchParams.get("country")).toBe("IE");
		expect(url.searchParams.get("limit")).toBe("50");
	});

	it("listCountries calls GET /v1/hm/countries", async () => {
		const { client, fetchImpl } = stubClient();
		await client.hm.listCountries();
		expect(calledUrl(fetchImpl).pathname).toBe("/v1/hm/countries");
	});

	it("listCategories calls GET /v1/hm/categories", async () => {
		const { client, fetchImpl } = stubClient();
		await client.hm.listCategories({ country: "DE" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/hm/categories");
		expect(url.searchParams.get("country")).toBe("DE");
	});

	it("getProduct puts the id in the path and the market in the query", async () => {
		const { client, fetchImpl } = stubClient();
		await client.hm.getProduct({ id: "1240531009", country: "GB" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/hm/products/1240531009");
		expect(url.searchParams.get("country")).toBe("GB");
		expect(url.searchParams.has("id")).toBe(false);
	});

	it("listProductReviews calls GET /v1/hm/products/{id}/reviews", async () => {
		const { client, fetchImpl } = stubClient();
		await client.hm.listProductReviews({
			id: "1240531009",
			sort: "lowest_rating",
			limit: 50,
			cursor: "c1",
		});
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/hm/products/1240531009/reviews");
		expect(url.searchParams.get("sort")).toBe("lowest_rating");
		expect(url.searchParams.get("limit")).toBe("50");
		expect(url.searchParams.get("cursor")).toBe("c1");
		expect(url.searchParams.has("id")).toBe(false);
	});

	it("getProductSuppliers puts the id in the path", async () => {
		const { client, fetchImpl } = stubClient();
		await client.hm.getProductSuppliers({ id: "1337544001" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/hm/products/1337544001/suppliers");
		expect(url.search).toBe("");
	});
});

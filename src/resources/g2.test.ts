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

describe("SocialFetchG2Resource", () => {
	it("getProduct calls GET /v1/g2/products/{slug}", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.g2.getProduct({ slug: "slack" });
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/g2/products/slack");
		expect([...url.searchParams]).toEqual([]);
		expect(fetchImpl.mock.calls[0]?.[1]?.method).toBe("GET");
	});

	it("getProduct encodes a G2 page URL passed as the slug", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.g2.getProduct({
			slug: "https://www.g2.com/products/slack/reviews",
		});
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe(
			`/v1/g2/products/${encodeURIComponent("https://www.g2.com/products/slack/reviews")}`,
		);
	});

	it("listProductReviews sends sort, stars, query and cursor", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.g2.listProductReviews({
			slug: "hubspot-marketing-hub",
			sort: "recency",
			stars: 2,
			query: "pricing",
			cursor: "abc",
		});
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/g2/products/hubspot-marketing-hub/reviews");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			sort: "recency",
			stars: "2",
			query: "pricing",
			cursor: "abc",
		});
	});

	it("getCategory calls GET /v1/g2/categories/{slug} with the cursor", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.g2.getCategory({ slug: "crm", cursor: "abc" });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/g2/categories/crm");
		expect(Object.fromEntries(url.searchParams)).toEqual({ cursor: "abc" });
	});

	it("getCategory passes a parent category's sub-categories through", async () => {
		const data = {
			lookupStatus: "found",
			slug: "agentic-ai",
			kind: "parent",
			products: [],
			subcategories: [
				{
					slug: "ai-agents",
					name: "AI Agents",
					url: "https://www.g2.com/categories/ai-agents",
				},
			],
		};
		const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(
			new Response(
				JSON.stringify({
					data,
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
		const result = await client.g2.getCategory({ slug: "agentic-ai" });
		expect(result.ok && result.value.data).toEqual(data);
	});

	it("listCategories calls GET /v1/g2/categories with no query", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.g2.listCategories();
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/g2/categories");
		expect([...url.searchParams]).toEqual([]);
	});

	it("getSeller calls GET /v1/g2/sellers/{slug}", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.g2.getSeller({ slug: "atlassian" });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/g2/sellers/atlassian");
		expect([...url.searchParams]).toEqual([]);
	});

	it("listSellerProducts calls GET /v1/g2/sellers/{slug}/products", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.g2.listSellerProducts({ slug: "atlassian", cursor: "abc" });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/g2/sellers/atlassian/products");
		expect(Object.fromEntries(url.searchParams)).toEqual({ cursor: "abc" });
	});

	it("listProducts calls GET /v1/g2/products with limit and cursor", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.g2.listProducts({ limit: 500, cursor: "abc" });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/g2/products");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			limit: "500",
			cursor: "abc",
		});
	});

	it("listProducts works without parameters", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.g2.listProducts();
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/g2/products");
		expect([...url.searchParams]).toEqual([]);
	});

	it("returns the API error as a failed result", async () => {
		const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(
			new Response(
				JSON.stringify({
					error: { code: "invalid_request", message: "Bad slug." },
					meta: { requestId: "req_err", version: "v1" },
				}),
				{ status: 400, headers: { "content-type": "application/json" } },
			),
		);
		const client = new SocialFetchClient({
			apiKey: "sk_test",
			baseUrl: "https://api.example.com",
			fetch: fetchImpl,
		});
		const result = await client.g2.getSeller({ slug: "atlassian" });
		expect(result.ok).toBe(false);
	});
});

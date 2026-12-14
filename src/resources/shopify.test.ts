import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch(data: unknown) {
	const fetchMock = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data,
				meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

describe("SocialFetchShopifyResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/shopify/store through getStore", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getStore({ store: "allbirds.com" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/store");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/store/policies through getStorePolicies", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getStorePolicies({
			store: "allbirds.com",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/store/policies");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/store/locations through listStoreLocations", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listStoreLocations({
			store: "allbirds.com",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/store/locations");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/store/menus/main-menu through getStoreMenu", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getStoreMenu({
			store: "allbirds.com",
			handle: "main-menu",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/store/menus/main-menu");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/store/redirects through listStoreRedirects", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listStoreRedirects({
			store: "allbirds.com",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/store/redirects");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/store/sitemap through listStoreSitemap", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listStoreSitemap({
			store: "allbirds.com",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/store/sitemap");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/products through listProducts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listProducts({ store: "allbirds.com" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/products");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/products/batch through getProductsBatch", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getProductsBatch({
			store: "allbirds.com",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/products/batch");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/products/mens-wool-runners through getProduct", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getProduct({
			store: "allbirds.com",
			handle: "mens-wool-runners",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/products/mens-wool-runners");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/products/mens-wool-runners/recommendations through listProductRecommendations", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listProductRecommendations({
			store: "allbirds.com",
			handle: "mens-wool-runners",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/shopify/products/mens-wool-runners/recommendations",
		);
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/products/mens-wool-runners/reviews through listProductReviews", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listProductReviews({
			store: "allbirds.com",
			handle: "mens-wool-runners",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/products/mens-wool-runners/reviews");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/products/mens-wool-runners/reviews/summary through getProductReviewSummary", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getProductReviewSummary({
			store: "allbirds.com",
			handle: "mens-wool-runners",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/shopify/products/mens-wool-runners/reviews/summary",
		);
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/products/mens-wool-runners/metafields through getProductMetafields", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getProductMetafields({
			store: "allbirds.com",
			handle: "mens-wool-runners",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/products/mens-wool-runners/metafields");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/products/mens-wool-runners/availability through listProductAvailability", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listProductAvailability({
			store: "allbirds.com",
			handle: "mens-wool-runners",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/shopify/products/mens-wool-runners/availability",
		);
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/collections through listCollections", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listCollections({
			store: "allbirds.com",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/collections");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/collections/general-clothes-example-products through getCollection", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getCollection({
			store: "allbirds.com",
			handle: "general-clothes-example-products",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/shopify/collections/general-clothes-example-products",
		);
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/collections/general-clothes-example-products/products through listCollectionProducts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listCollectionProducts({
			store: "allbirds.com",
			handle: "general-clothes-example-products",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/shopify/collections/general-clothes-example-products/products",
		);
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/search through search", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.search({ store: "allbirds.com" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/search");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/search/suggest through suggestSearch", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.suggestSearch({
			store: "allbirds.com",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/search/suggest");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/pages through listPages", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listPages({ store: "allbirds.com" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/pages");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/pages/contact through getPage", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getPage({
			store: "allbirds.com",
			handle: "contact",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/pages/contact");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/blogs through listBlogs", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listBlogs({ store: "allbirds.com" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/blogs");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/blogs/news/articles through listArticles", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listArticles({
			store: "allbirds.com",
			blogHandle: "news",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/blogs/news/articles");
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/blogs/news/articles/setting-up-your-pedalboard through getArticle", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.getArticle({
			store: "allbirds.com",
			blogHandle: "news",
			handle: "setting-up-your-pedalboard",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/shopify/blogs/news/articles/setting-up-your-pedalboard",
		);
		expect(url).toContain("store=allbirds.com");
	});

	it("calls GET /v1/shopify/store/reviews through listStoreReviews", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.shopify.listStoreReviews({
			store: "allbirds.com",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/shopify/store/reviews");
		expect(url).toContain("store=allbirds.com");
	});
});

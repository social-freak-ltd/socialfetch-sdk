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

function lastUrl(fetchMock: ReturnType<typeof stubFetch>): string {
	return String(fetchMock.mock.calls.at(-1)?.[0]);
}

describe("SocialFetchGumroadResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/gumroad/product with a bare permalink", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", product: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.gumroad.getProduct({ permalink: "latonc" });
		expect(result.ok).toBe(true);
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/product");
		expect(url).toContain("permalink=latonc");
	});

	it("calls GET /v1/gumroad/product/details with creator and permalink", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", details: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.getProductDetails({
			creator: "meshhouse",
			permalink: "tracktools",
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/product/details");
		expect(url).toContain("creator=meshhouse");
		expect(url).toContain("permalink=tracktools");
	});

	it("calls GET /v1/gumroad/product/reviews with a product id and page", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			productId: "bwnHm1v-yDVdtDf4fXYfvg==",
			reviews: [],
			page: { hasMore: false, nextCursor: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.listProductReviews({
			productId: "bwnHm1v-yDVdtDf4fXYfvg==",
			page: 2,
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/product/reviews");
		expect(url).toContain("productId=bwnHm1v-yDVdtDf4fXYfvg%3D%3D");
		expect(url).toContain("page=2");
	});

	it("joins repeated product ids for GET /v1/gumroad/product/related", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			productIds: [],
			limit: 8,
			products: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.listProductRelated({
			productIds: ["F9k-0y8z_OY4e2xkKADcow==", "bwnHm1v-yDVdtDf4fXYfvg=="],
			limit: 8,
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/product/related");
		expect(url).toContain(
			"productIds=F9k-0y8z_OY4e2xkKADcow%3D%3D%2CbwnHm1v-yDVdtDf4fXYfvg%3D%3D",
		);
		expect(url).toContain("limit=8");
	});

	it("calls GET /v1/gumroad/product/call-slots with a creator", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			creator: "clifhuman",
			permalink: "latonc",
			slots: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.listProductCallSlots({
			creator: "clifhuman",
			permalink: "latonc",
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/product/call-slots");
		expect(url).toContain("creator=clifhuman");
		expect(url).toContain("permalink=latonc");
	});

	it("calls GET /v1/gumroad/search with filters", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			products: [],
			page: { hasMore: false, nextCursor: null, truncated: false },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.search({
			query: "notion",
			sort: "highest_rated",
			tags: ["design", "template"],
			minPrice: 500,
			limit: 10,
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/search");
		expect(url).toContain("query=notion");
		expect(url).toContain("sort=highest_rated");
		expect(url).toContain("tags=design%2Ctemplate");
		expect(url).toContain("minPrice=500");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/gumroad/search/suggestions with a query", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			query: "notion",
			products: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.listSearchSuggestions({ query: "notion" });
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/search/suggestions");
		expect(url).toContain("query=notion");
	});

	it("calls GET /v1/gumroad/categories with no query", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			categories: [],
			roots: [],
			total: 0,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.listCategories();
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/categories");
	});

	it("calls GET /v1/gumroad/tags with a prefix", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			query: "design",
			tags: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.searchTags({ query: "design" });
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/tags");
		expect(url).toContain("query=design");
	});

	it("calls GET /v1/gumroad/creator with a storefront URL", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", creator: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.getCreator({
			creator: "https://clifhuman.gumroad.com/",
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/creator");
		expect(url).toContain("creator=https%3A%2F%2Fclifhuman.gumroad.com%2F");
	});

	it("calls GET /v1/gumroad/creator/products with a section", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			creator: null,
			products: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.listCreatorProducts({
			creator: "lianxp",
			sectionId: "default-products",
			limit: 9,
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/creator/products");
		expect(url).toContain("creator=lianxp");
		expect(url).toContain("sectionId=default-products");
		expect(url).toContain("limit=9");
	});

	it("calls GET /v1/gumroad/creator/posts with a creator", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			creator: null,
			posts: [],
			truncated: false,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.listCreatorPosts({ creator: "clifhuman" });
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/creator/posts");
		expect(url).toContain("creator=clifhuman");
	});

	it("calls GET /v1/gumroad/post with creator and slug", async () => {
		const fetchMock = stubFetch({ lookupStatus: "not_found", post: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.getPost({ creator: "clifhuman", slug: "some-post" });
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/post");
		expect(url).toContain("creator=clifhuman");
		expect(url).toContain("slug=some-post");
	});

	it("calls GET /v1/gumroad/post/comments with post id and creator", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			postId: "AAAA",
			creator: "clifhuman",
			comments: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.listPostComments({
			postId: "AAAA",
			creator: "clifhuman",
			page: 1,
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/post/comments");
		expect(url).toContain("postId=AAAA");
		expect(url).toContain("creator=clifhuman");
		expect(url).toContain("page=1");
	});

	it("calls GET /v1/gumroad/wishlist with a public URL", async () => {
		const fetchMock = stubFetch({ lookupStatus: "not_found", wishlist: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.getWishlist({
			url: "https://clifhuman.gumroad.com/wishlists/some-list",
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/wishlist");
		expect(url).toContain(
			"url=https%3A%2F%2Fclifhuman.gumroad.com%2Fwishlists%2Fsome-list",
		);
	});

	it("calls GET /v1/gumroad/wishlist/items with id and owner", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			wishlistId: "AAAA",
			owner: "clifhuman",
			items: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.gumroad.listWishlistItems({
			wishlistId: "AAAA",
			owner: "clifhuman",
			page: 2,
		});
		const url = lastUrl(fetchMock);
		expect(url).toContain("/v1/gumroad/wishlist/items");
		expect(url).toContain("wishlistId=AAAA");
		expect(url).toContain("owner=clifhuman");
		expect(url).toContain("page=2");
	});
});

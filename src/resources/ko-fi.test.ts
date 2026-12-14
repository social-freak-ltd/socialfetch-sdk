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

const POST_SLUG = "Shipping-profiles-digital-variants-and-more-D0K429XOFY";

describe("SocialFetchKoFiResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/ko-fi/profiles/{handle}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", profile: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.getProfile({ handle: "ligianunes" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/profiles/ligianunes");
		expect(url).not.toContain("handle=");
	});

	it("calls GET /v1/ko-fi/profiles/{handle}/tiers", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", tiers: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.listTiers({ handle: "ligianunes" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/profiles/ligianunes/tiers");
	});

	it("calls GET /v1/ko-fi/profiles/{handle}/supporters", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", supporters: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.listSupporters({ handle: "ligianunes" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/profiles/ligianunes/supporters");
	});

	it("passes filters through GET /v1/ko-fi/profiles/{handle}/posts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.listPosts({
			handle: "almostzelma",
			type: "images",
			tag: "Art",
			page: 0,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/profiles/almostzelma/posts");
		expect(url).toContain("type=images");
		expect(url).toContain("tag=Art");
		expect(url).toContain("page=0");
		expect(url).not.toContain("handle=");
	});

	it("calls GET /v1/ko-fi/posts/{slug}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", post: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.getPost({ slug: POST_SLUG });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(`/v1/ko-fi/posts/${POST_SLUG}`);
	});

	it("passes the cursor through GET /v1/ko-fi/posts/{slug}/comments", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", comments: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.listComments({
			slug: POST_SLUG,
			cursor: "eyJrIjoib2Zmc2V0In0",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(`/v1/ko-fi/posts/${POST_SLUG}/comments`);
		expect(url).toContain("cursor=eyJrIjoib2Zmc2V0In0");
		expect(url).not.toContain("slug=");
	});

	it("passes category and paging through GET /v1/ko-fi/profiles/{handle}/shop", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", items: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.listShopItems({
			handle: "araneasadopts",
			category: 165096,
			limit: 12,
			page: 0,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/profiles/araneasadopts/shop");
		expect(url).toContain("category=165096");
		expect(url).toContain("limit=12");
		expect(url).toContain("page=0");
	});

	it("calls GET /v1/ko-fi/shop-items/{alias}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", item: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.getShopItem({ alias: "25d06ddd2a" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/shop-items/25d06ddd2a");
	});

	it("passes limit and page through GET /v1/ko-fi/profiles/{handle}/commissions", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", items: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.listCommissions({
			handle: "ligianunes",
			limit: 6,
			page: 0,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/profiles/ligianunes/commissions");
		expect(url).toContain("limit=6");
		expect(url).toContain("page=0");
	});

	it("calls GET /v1/ko-fi/profiles/{handle}/gallery", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", items: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.listGallery({ handle: "almostzelma" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/profiles/almostzelma/gallery");
	});

	it("calls GET /v1/ko-fi/gallery-items/{id}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", item: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.getGalleryItem({ id: "IN3G429XO7C" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/gallery-items/IN3G429XO7C");
	});

	it("calls GET /v1/ko-fi/profiles/{handle}/albums", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", albums: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.listAlbums({ handle: "ligianunes" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/profiles/ligianunes/albums");
		expect(url).not.toContain("handle=");
	});
	it("calls GET /v1/ko-fi/albums/{slug} with a cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			album: null,
			page: { number: 1, hasMore: false, nextCursor: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.koFi.getAlbum({ slug: "Skyrim-WIP-V7V02GMLO", cursor: "abc" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/ko-fi/albums/Skyrim-WIP-V7V02GMLO");
		expect(url).toContain("cursor=abc");
		expect(url).not.toContain("slug=");
	});
});

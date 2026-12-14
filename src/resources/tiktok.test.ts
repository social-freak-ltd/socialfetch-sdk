import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalProfileJson = {
	data: {
		lookup: { status: "found" },
		profile: {
			platform: "tiktok",
			handle: "h",
			displayName: "D",
			bio: null,
			avatarUrl: null,
			verified: false,
			profileUrl: "https://www.tiktok.com/@h",
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchTikTokResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getProfile encodes handle in path", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalProfileJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.tiktok.getProfile({ handle: "user@name" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/profiles/");
		expect(url).toContain(encodeURIComponent("user@name"));
	});

	it("getProfileRegion encodes handle in path", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						profile: {
							platform: "tiktok",
							handle: "user@name",
							profileUrl: "https://www.tiktok.com/@user%40name",
						},
						region: "US",
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.tiktok.getProfileRegion({
			handle: "user@name",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/profiles/");
		expect(url).toContain("/region");
		expect(url).toContain(encodeURIComponent("user@name"));
	});

	it("getProfileAudience encodes handle in path", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						profile: {
							platform: "tiktok",
							handle: "user@name",
							profileUrl: "https://www.tiktok.com/@user%40name",
						},
						audienceLocations: [
							{
								country: "Mexico",
								countryCode: "MX",
								count: 83,
								percentage: "15.96%",
							},
						],
					},
					meta: {
						requestId: "r",
						creditsCharged: 30,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.tiktok.getProfileAudience({
			handle: "user@name",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/profiles/");
		expect(url).toContain("/audience");
		expect(url).toContain(encodeURIComponent("user@name"));
	});

	it("getProfileLive encodes handle in path", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						liveStatus: "offline",
						profile: {
							platform: "tiktok",
							handle: "user@name",
							displayName: "D",
							avatarUrl: null,
							verified: false,
							profileUrl: "https://www.tiktok.com/@user%40name",
						},
						live: null,
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.tiktok.getProfileLive({ handle: "user@name" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/profiles/");
		expect(url).toContain("/live");
		expect(url).toContain(encodeURIComponent("user@name"));
	});

	it("getLiveInfo sends the room and owner IDs as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", live: null },
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.tiktok.getLiveInfo({
			roomId: "7523685855395842871",
			userId: "6742945285876515845",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/tiktok/live");
		expect(url.searchParams.get("roomId")).toBe("7523685855395842871");
		expect(url.searchParams.get("userId")).toBe("6742945285876515845");
	});

	it("getVideo sends url and optional flags as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", video: null },
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const videoUrl = "https://www.tiktok.com/@x/video/123";
		await client.tiktok.getVideo({
			url: videoUrl,
			downloadMedia: true,
			getTranscript: false,
			region: "US",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/videos");
		expect(url).toContain(`url=${encodeURIComponent(videoUrl)}`);
		expect(url).toContain("downloadMedia=true");
		expect(url).toContain("getTranscript=false");
		expect(url).toContain("region=US");
	});

	it("getSong sends id as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", song: null },
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.getSong({ id: "7439295283975702544" });

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/songs");
		expect(url).toContain("id=7439295283975702544");
	});

	it("getAdLibraryAd sends adId as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", ad: null },
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.getAdLibraryAd({ adId: "7646829987799334920" });

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/ad-library/ads");
		expect(url).toContain("adId=7646829987799334920");
	});

	it("searchAdLibraryAds sends query filters", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "spotify",
						advertiserName: null,
						ads: [],
						page: { nextCursor: null, hasMore: false, totalResultsEstimate: 0 },
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.searchAdLibraryAds({
			query: "spotify",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/ad-library/ads/search");
		expect(url).toContain("query=spotify");
	});

	it("getVideoComments sends comments query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						comments: [],
						page: { nextCursor: null, hasMore: false },
						totalComments: 0,
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const videoUrl = "https://www.tiktok.com/@x/video/123";
		await client.tiktok.getVideoComments({
			url: videoUrl,
			cursor: "20",
			trim: true,
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/videos/comments");
		expect(url).toContain(`url=${encodeURIComponent(videoUrl)}`);
		expect(url).toContain("cursor=20");
		expect(url).toContain("trim=true");
	});

	it("getVideoCommentReplies sends commentId, url, and cursor", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						replies: [],
						page: { nextCursor: null, hasMore: false },
						totalReplies: 0,
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const videoUrl = "https://www.tiktok.com/@x/video/123";
		await client.tiktok.getVideoCommentReplies({
			commentId: "7623828115408274207",
			url: videoUrl,
			cursor: "6",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/videos/comments/replies");
		expect(url).toContain("commentId=7623828115408274207");
		expect(url).toContain(`url=${encodeURIComponent(videoUrl)}`);
		expect(url).toContain("cursor=6");
	});

	it("getVideoTranscript sends transcript query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						video: { id: "1", url: "https://www.tiktok.com/@x/video/1" },
						transcript: { format: "webvtt", content: "WEBVTT\n\nHi" },
					},
					meta: {
						requestId: "r",
						creditsCharged: 11,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const videoUrl = "https://www.tiktok.com/@x/video/123";
		await client.tiktok.getVideoTranscript({
			url: videoUrl,
			language: "en",
			useAiFallback: true,
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/videos/transcript");
		expect(url).toContain(`url=${encodeURIComponent(videoUrl)}`);
		expect(url).toContain("language=en");
		expect(url).toContain("useAiFallback=true");
	});

	it("listShopProducts sends url, cursor, and region", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						shop: null,
						products: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const storeUrl =
			"https://www.tiktok.com/shop/store/goli-nutrition/7495794203056835079";
		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.listShopProducts({
			url: storeUrl,
			cursor: "next",
			region: "US",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/shop/products");
		expect(url).toContain(`url=${encodeURIComponent(storeUrl)}`);
		expect(url).toContain(`cursor=${encodeURIComponent("next")}`);
		expect(url).toContain("region=US");
	});

	it("getProduct sends url and region", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { product: { product_id: "1" } },
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const pdpUrl =
			"https://www.tiktok.com/shop/pdp/goli-ashwagandha/1729587769570529799";
		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.getProduct({ url: pdpUrl, region: "US" });

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/products");
		expect(url).toContain(`url=${encodeURIComponent(pdpUrl)}`);
		expect(url).toContain("region=US");
	});

	it("getProductReviews sends url, productId, region, and page", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						reviews: [],
						summary: {
							totalReviews: 0,
							averageRating: null,
							ratingDistribution: {
								oneStar: null,
								twoStar: null,
								threeStar: null,
								fourStar: null,
								fiveStar: null,
							},
						},
						page: {
							currentPage: 1,
							nextPage: null,
							hasMore: false,
						},
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const pdpUrl =
			"https://www.tiktok.com/shop/pdp/goli-ashwagandha/1729587769570529799";
		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.getProductReviews({
			url: pdpUrl,
			productId: "1729587769570529799",
			region: "US",
			page: 2,
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/products/reviews");
		expect(url).toContain(`url=${encodeURIComponent(pdpUrl)}`);
		expect(url).toContain(
			`productId=${encodeURIComponent("1729587769570529799")}`,
		);
		expect(url).toContain("region=US");
		expect(url).toContain("page=2");
	});

	it("searchHashtags sends query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						hashtag: "fyp",
						region: null,
						videos: [],
						totalVideos: 0,
						page: {
							nextCursor: null,
							hasMore: false,
						},
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.tiktok.searchHashtags({
			hashtag: "#fyp",
			region: "US",
			cursor: "20",
			trim: true,
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/search/hashtags");
		expect(url).toContain("hashtag=");
		expect(url).toContain("region=US");
		expect(url).toContain("cursor=20");
		expect(url).toContain("trim=true");
	});

	it("searchUsers sends query and cursor", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "taylor",
						totalUsers: 0,
						users: [],
						page: {
							nextCursor: null,
							hasMore: false,
						},
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.searchUsers({
			query: "taylor",
			cursor: "30",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/users/search");
		expect(url).toContain("query=taylor");
		expect(url).toContain("cursor=30");
	});

	it("searchVideos sends query and optional filters", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "web scraping",
						videos: [],
						page: {
							nextCursor: null,
							hasMore: false,
						},
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.searchVideos({
			query: "web scraping",
			datePosted: "this-month",
			sortBy: "most-liked",
			region: "GB",
			trim: true,
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/search");
		expect(url).toContain("query=web");
		expect(url).toContain("datePosted=this-month");
		expect(url).toContain("sortBy=most-liked");
		expect(url).toContain("region=GB");
		expect(url).toContain("trim=true");
	});

	it("searchTop sends query and optional filters", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "funny",
						items: [],
						page: {
							nextCursor: null,
							hasMore: false,
						},
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.searchTop({
			query: "funny",
			datePosted: "this-month",
			sortBy: "most-liked",
			region: "GB",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/search/top");
		expect(url).toContain("query=funny");
		expect(url).toContain("datePosted=this-month");
		expect(url).toContain("sortBy=most-liked");
		expect(url).toContain("region=GB");
		expect(url).not.toContain("trim=");
	});

	it("searchShopProducts sends query, page, and region", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "shoes",
						totalProducts: 0,
						products: [],
						page: {
							currentPage: 1,
							nextPage: null,
							hasMore: false,
						},
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.searchShopProducts({
			query: "shoes",
			page: 2,
			region: "US",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/shop/products/search");
		expect(url).toContain("query=shoes");
		expect(url).toContain("page=2");
		expect(url).toContain("region=US");
	});

	it("searchSuggestions sends query and region", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { query: "dogs", totalSuggestions: 0, suggestions: [] },
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.searchSuggestions({ query: "dogs", region: "US" });

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/search/suggestions");
		expect(url).toContain("query=dogs");
		expect(url).toContain("region=US");
	});

	it("getProfileFollowers adds query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						followers: [],
						page: { hasMore: false, nextCursor: null },
						totalFollowers: 0,
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.getProfileFollowers({
			handle: "h",
			cursor: "c1",
			userId: "123",
			trim: true,
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/profiles/h/followers");
		expect(url).toContain("cursor=c1");
		expect(url).toContain("userId=123");
		expect(url).toContain("trim=true");
	});

	it("getProfileFollowing adds query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						accounts: [],
						page: { hasMore: false, nextCursor: null },
						totalAccounts: 0,
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.getProfileFollowing({
			handle: "h",
			cursor: "1742744536",
			trim: true,
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/profiles/");
		expect(url).toContain("/following");
		expect(url).toContain("cursor=1742744536");
		expect(url).toContain("trim=true");
	});

	it("listTrendingFeed hits /v1/tiktok/feed/trending with region and trim", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { items: [], totalResults: 0 },
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.listTrendingFeed({ region: "US", trim: true });

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/feed/trending");
		expect(url).toContain("region=US");
		expect(url).toContain("trim=true");
	});

	it("getProfileVideos adds query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						videos: [],
						nextCursor: null,
						hasMore: false,
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.getProfileVideos({
			handle: "h",
			sortBy: "latest",
			cursor: "c1",
			trim: true,
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("sortBy=latest");
		expect(url).toContain("cursor=c1");
		expect(url).toContain("trim=true");
	});

	it("listMusicVideos builds path and query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						clipId: "7439295283975702544",
						videos: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.listMusicVideos({
			clipId: "7439295283975702544",
			cursor: "12",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/music/7439295283975702544/videos");
		expect(url).toContain("cursor=12");
	});

	it("listCollectionVideos builds path and query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						collectionId: "7665668414573546258",
						videos: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.listCollectionVideos({
			url: "https://www.tiktok.com/@kibblemaster808/collection/Want-to-go-7665668414573546258",
			cursor: "5",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/collections/videos");
		expect(url).toContain("cursor=5");
		expect(url).toContain("url=");
	});

	it("getProfileShowcaseProducts adds query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						products: [],
						page: { hasMore: false, nextCursor: null },
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.tiktok.getProfileShowcaseProducts({
			handle: "h",
			cursor: "c1",
			region: "US",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/tiktok/profiles/");
		expect(url).toContain("/showcase-products");
		expect(url).toContain("cursor=c1");
		expect(url).toContain("region=US");
	});

	it("maps insufficient_credits to api error", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(
				new Response(
					JSON.stringify({
						error: {
							code: "insufficient_credits",
							message: "Not enough credits.",
							requestId: "req_402",
						},
					}),
					{ status: 402 },
				),
			),
		);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.tiktok.getProfile({ handle: "x" });

		expect(result.ok).toBe(false);
		if (!result.ok && result.error.kind === "api") {
			expect(result.error.code).toBe("insufficient_credits");
			expect(result.error.httpStatus).toBe(402);
		}
	});
});

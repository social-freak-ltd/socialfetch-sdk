import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

/** Minimal `GET /v1/facebook/posts` success envelope (shape matches public contract). */
const minimalFacebookPostJson = {
	data: {
		lookupStatus: "found" as const,
		post: {
			platform: "facebook" as const,
			postId: "10162952105911701",
			url: "https://www.facebook.com/reel/823172974137208",
			description: null,
			publishedAt: null,
			feedbackId: null,
		},
		author: null,
		metrics: null,
		media: null,
		music: null,
		comments: [],
		transcript: null,
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1" as const,
	},
};

const minimalFacebookPostCommentsJson = {
	data: {
		lookupStatus: "found" as const,
		comments: [
			{
				id: "Y29tbWVudDox",
				text: "Great post.",
				createdAt: "2026-04-20T05:10:39.000Z",
				replyCount: 0,
				reactionCount: 10,
				author: {
					name: "Example User",
					platformUserId: "100012345678901",
					shortName: "Example",
				},
			},
		],
		page: {
			nextCursor: "opaque-next-page-cursor",
			hasMore: true,
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1" as const,
	},
};

const minimalFacebookAdLibraryAdsSearchJson = {
	data: {
		query: "running",
		ads: [],
		page: {
			nextCursor: null,
			hasMore: false,
			totalResultsEstimate: 0,
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1" as const,
	},
};

const minimalFacebookJson = {
	data: {
		lookupStatus: "found",
		profile: {
			platform: "facebook",
			profileType: "business",
			displayName: "Mantraindian",
			profileUrl: "https://www.facebook.com/mantraindianfolsom",
			avatarUrl: "https://example.com/avatar.jpg",
			coverImageUrl: "https://example.com/cover.jpg",
			platformUserId: "100088017857524",
			gender: "unknown",
		},
		metrics: {
			likes: 4228,
			followers: 4200,
			ratingCount: null,
			talkingAboutCount: 63,
		},
		contact: {
			address: "1870 Prairie City Rd",
			email: "contact@mantraindian.com",
			phone: "+1 916-999-1749",
			website: "https://www.mantraindian.com/",
		},
		business: {
			intro: "Indian Vegan & Vegetarian Restaurant",
			category: "Restaurant",
			services: "Delivery · Takeaway · Dine in…",
			priceRange: "$$",
			ratingText: "Not yet rated (1 review)",
			isActive: false,
			createdDateText: "November 25, 2022",
			adLibraryStatus: "This Page is currently running ads.",
			adLibraryPageId: "104359362513119",
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchFacebookResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getProfileReels sends url and cursor as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						reels: [],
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
		const result = await client.facebook.getProfileReels({
			url: "https://www.facebook.com/foo",
			cursor: "opaque",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/profiles/reels");
		expect(url.searchParams.get("url")).toBe("https://www.facebook.com/foo");
		expect(url.searchParams.get("cursor")).toBe("opaque");
	});

	it("getProfileEvents sends url and cursor as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						events: [],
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
		const result = await client.facebook.getProfileEvents({
			url: "https://www.facebook.com/foo",
			cursor: "opaque",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/profiles/events");
		expect(url.searchParams.get("url")).toBe("https://www.facebook.com/foo");
		expect(url.searchParams.get("cursor")).toBe("opaque");
	});

	it("getProfilePhotos sends url and cursor as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						photos: [],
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
		const result = await client.facebook.getProfilePhotos({
			url: "https://www.facebook.com/foo",
			cursor: "opaque",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/profiles/photos");
		expect(url.searchParams.get("url")).toBe("https://www.facebook.com/foo");
		expect(url.searchParams.get("cursor")).toBe("opaque");
	});

	it("getProfilePosts sends url, pageId, and cursor as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { posts: [], page: { nextCursor: null, hasMore: false } },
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
		const result = await client.facebook.getProfilePosts({
			url: "https://www.facebook.com/foo",
			pageId: "p1",
			cursor: "c1",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/profiles/posts");
		expect(url.searchParams.get("url")).toBe("https://www.facebook.com/foo");
		expect(url.searchParams.get("pageId")).toBe("p1");
		expect(url.searchParams.get("cursor")).toBe("c1");
	});

	it("getGroup sends url and groupId as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						group: {
							platform: "facebook",
							id: "366190054572553",
							url: "https://www.facebook.com/groups/366190054572553",
							name: "Python Programming",
							description: null,
							createdAt: null,
							historySummary: null,
							privacy: { label: null, description: null },
							visibility: { label: null, description: null },
							categories: [],
							memberCount: null,
							administratorCount: null,
							moderatorCount: null,
							administrators: [],
							moderators: [],
							activity: {
								postsLastDay: null,
								postsLastMonth: null,
								newMembersText: null,
							},
							rules: [],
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
		const result = await client.facebook.getGroup({
			url: "https://www.facebook.com/groups/example",
			groupId: "366190054572553",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/groups");
		expect(url.searchParams.get("url")).toBe(
			"https://www.facebook.com/groups/example",
		);
		expect(url.searchParams.get("groupId")).toBe("366190054572553");
	});

	it("listGroupPosts sends url, sortBy, and cursor as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						posts: [],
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
		const result = await client.facebook.listGroupPosts({
			url: "https://www.facebook.com/groups/example",
			sortBy: "chronological",
			cursor: "abc",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/groups/posts");
		expect(url.searchParams.get("url")).toBe(
			"https://www.facebook.com/groups/example",
		);
		expect(url.searchParams.get("sortBy")).toBe("chronological");
		expect(url.searchParams.get("cursor")).toBe("abc");
	});

	it("listCompanyAds sends pageId and filters as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						ads: [],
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
		const result = await client.facebook.listCompanyAds({
			pageId: "367152833370567",
			status: "active",
			mediaType: "video",
			sortBy: "most-recent",
			cursor: "abc",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/ad-library/companies/ads");
		expect(url.searchParams.get("pageId")).toBe("367152833370567");
		expect(url.searchParams.get("status")).toBe("active");
		expect(url.searchParams.get("mediaType")).toBe("video");
		expect(url.searchParams.get("sortBy")).toBe("most-recent");
		expect(url.searchParams.get("cursor")).toBe("abc");
	});

	it("searchAdLibraryAds sends filters as query params by default", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalFacebookAdLibraryAdsSearchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.facebook.searchAdLibraryAds({
			query: "running",
			mediaType: "video",
			sortBy: "most-recent",
			cursor: "opaque",
			trim: true,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		const init = fetchMock.mock.calls[0]?.[1] as RequestInit;
		expect(url.pathname).toBe("/v1/facebook/ad-library/ads/search");
		expect(url.searchParams.get("query")).toBe("running");
		expect(url.searchParams.get("mediaType")).toBe("video");
		expect(url.searchParams.get("sortBy")).toBe("most-recent");
		expect(url.searchParams.get("cursor")).toBe("opaque");
		expect(url.searchParams.get("trim")).toBe("true");
		expect(init.method).toBe("GET");
		expect(init.body).toBeUndefined();
	});

	it("searchMarketplaceLocations sends query as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "Austin",
						locations: [
							{
								name: "Austin, Texas",
								subtitle: "City",
								multiLineAddress: [],
								pageId: "106224666074625",
								latitude: 30.2677,
								longitude: -97.7475,
								city: "Austin",
								postalCode: "78701",
							},
						],
						totalLocations: 1,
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
		const result = await client.facebook.searchMarketplaceLocations({
			query: "Austin",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/marketplace/locations/search");
		expect(url.searchParams.get("query")).toBe("Austin");
	});

	it("searchVideos sends query and cursor to /v1/facebook/videos/search", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "dogs",
						videos: [],
						totalVideos: 0,
						page: { hasMore: false, nextCursor: null },
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.facebook.searchVideos({
			query: "dogs",
			cursor: "opaque",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/videos/search");
		expect(url.searchParams.get("query")).toBe("dogs");
		expect(url.searchParams.get("cursor")).toBe("opaque");
	});

	it("searchEvents sends query and optional cursor as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "dogs",
						events: [],
						totalEvents: 0,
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
		const result = await client.facebook.searchEvents({
			query: "dogs",
			cursor: "opaque",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/events/search");
		expect(url.searchParams.get("query")).toBe("dogs");
		expect(url.searchParams.get("cursor")).toBe("opaque");
	});

	it("searchMarketplace sends query, lat, lng, and optional filters as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "bike",
						location: { lat: 30.2677, lng: -97.7475, radiusKm: null },
						listings: [],
						totalListings: 0,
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
		const result = await client.facebook.searchMarketplace({
			query: "bike",
			lat: 30.2677,
			lng: -97.7475,
			radiusKm: 65,
			sortBy: "creationTimeDescend",
			cursor: "opaque",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/marketplace/search");
		expect(url.searchParams.get("query")).toBe("bike");
		expect(url.searchParams.get("lat")).toBe("30.2677");
		expect(url.searchParams.get("lng")).toBe("-97.7475");
		expect(url.searchParams.get("radiusKm")).toBe("65");
		expect(url.searchParams.get("sortBy")).toBe("creationTimeDescend");
		expect(url.searchParams.get("cursor")).toBe("opaque");
	});

	it("getProfile sends url and includeBusinessHours as query params", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalFacebookJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.facebook.getProfile({
			url: "https://www.facebook.com/mantraindianfolsom",
			includeBusinessHours: true,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/profiles");
		expect(url.searchParams.get("url")).toBe(
			"https://www.facebook.com/mantraindianfolsom",
		);
		expect(url.searchParams.get("includeBusinessHours")).toBe("true");
	});

	it("getPost sends url and optional flags as query params", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalFacebookPostJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const postUrl = "https://www.facebook.com/reel/823172974137208";
		const result = await client.facebook.getPost({
			url: postUrl,
			includeComments: true,
			includeTranscript: true,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/posts");
		expect(url.searchParams.get("url")).toBe(postUrl);
		expect(url.searchParams.get("includeComments")).toBe("true");
		expect(url.searchParams.get("includeTranscript")).toBe("true");
	});

	it("getPostComments sends url, cursor, and feedbackId as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalFacebookPostCommentsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const postUrl = "https://www.facebook.com/reel/823172974137208";
		const result = await client.facebook.getPostComments({
			url: postUrl,
			cursor: "opaque-next-page-cursor",
			feedbackId: "ZmVlZGJhY2s6MTAxNjI5NTIxMDU5MTE3MDE=",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/posts/comments");
		expect(url.searchParams.get("url")).toBe(postUrl);
		expect(url.searchParams.get("cursor")).toBe("opaque-next-page-cursor");
		expect(url.searchParams.get("feedbackId")).toBe(
			"ZmVlZGJhY2s6MTAxNjI5NTIxMDU5MTE3MDE=",
		);
	});

	it("getPostComments can send feedbackId without url", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalFacebookPostCommentsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.facebook.getPostComments({
			feedbackId: "ZmVlZGJhY2s6MTAxNjI5NTIxMDU5MTE3MDE=",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/posts/comments");
		expect(url.searchParams.get("url")).toBeNull();
		expect(url.searchParams.get("feedbackId")).toBe(
			"ZmVlZGJhY2s6MTAxNjI5NTIxMDU5MTE3MDE=",
		);
	});

	it("getMarketplaceItem sends itemId and url as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						item: {
							platform: "facebook",
							itemId: "1656586118821988",
							url: "https://www.facebook.com/marketplace/item/1656586118821988/",
							title: "Vintage bicycle",
							description: null,
							createdAt: null,
							categoryId: null,
							shareUrl:
								"https://www.facebook.com/marketplace/item/1656586118821988/",
						},
						price: null,
						location: null,
						attributes: [],
						photos: [],
						seller: null,
						availability: null,
						deliveryTypes: [],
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
		const itemUrl =
			"https://www.facebook.com/marketplace/item/1656586118821988/";
		const result = await client.facebook.getMarketplaceItem({
			itemId: "1656586118821988",
			url: itemUrl,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/marketplace/items");
		expect(url.searchParams.get("itemId")).toBe("1656586118821988");
		expect(url.searchParams.get("url")).toBe(itemUrl);
	});

	it("listCityEvents sends url, time, and cursor as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						url: "https://www.facebook.com/events/explore/saint-petersburg-florida/111326725552547",
						time: "thisWeek",
						events: [],
						totalEvents: 0,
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
		const result = await client.facebook.listCityEvents({
			url: "https://www.facebook.com/events/explore/saint-petersburg-florida/111326725552547",
			time: "thisWeek",
			cursor: "opaque",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/events");
		expect(url.searchParams.get("url")).toBe(
			"https://www.facebook.com/events/explore/saint-petersburg-florida/111326725552547",
		);
		expect(url.searchParams.get("time")).toBe("thisWeek");
		expect(url.searchParams.get("cursor")).toBe("opaque");
	});

	it("getEvent sends eventId and url as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						event: {
							platform: "facebook",
							eventId: "2219404332228026",
							url: "https://www.facebook.com/events/2219404332228026/",
							name: "Understanding Dogs - 6 weeks to better know your dog",
							description: null,
							coverPhotoUrl: null,
							category: null,
							categories: [],
							kind: "public",
							privacy: "public",
							isOnline: false,
							isPast: false,
							isCanceled: false,
							hostContextText: null,
							rsvpStyle: null,
							dayTimeSentence: null,
							startAt: null,
						},
						schedule: null,
						location: null,
						attendance: null,
						tickets: null,
						hosts: [],
						creator: null,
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
		const eventUrl = "https://www.facebook.com/events/2219404332228026/";
		const result = await client.facebook.getEvent({
			eventId: "2219404332228026",
			url: eventUrl,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/events/details");
		expect(url.searchParams.get("eventId")).toBe("2219404332228026");
		expect(url.searchParams.get("url")).toBe(eventUrl);
	});

	it("getAdLibraryAd sends adId and includeTranscript as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						ad: {
							id: "902134546059754",
							adId: null,
							url: "https://www.facebook.com/ads/library?id=902134546059754",
							page: {
								id: "170229159669841",
								name: "Zomato",
								url: null,
								isDeleted: false,
								profilePictureUrl: null,
								likeCount: null,
								categories: [],
							},
							campaign: {
								collationId: null,
								collationCount: null,
							},
							isActive: true,
							publisherPlatforms: ["facebook"],
							startedAt: null,
							endedAt: null,
							categories: ["UNKNOWN"],
							countries: [],
							impressions: null,
							spend: null,
							creative: {
								bodyText: null,
								title: null,
								caption: null,
								linkUrl: null,
								linkDescription: null,
								callToAction: null,
								callToActionType: null,
								displayFormat: null,
								images: [],
								videos: [],
								cards: [],
							},
						},
						transcript: null,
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
		const result = await client.facebook.getAdLibraryAd({
			adId: "902134546059754",
			includeTranscript: true,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/ad-library/ads");
		expect(url.searchParams.get("adId")).toBe("902134546059754");
		expect(url.searchParams.get("includeTranscript")).toBe("true");
	});

	it("searchAdLibraryCompanies sends query as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "nike",
						companies: [],
						totalCompanies: 0,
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
		const result = await client.facebook.searchAdLibraryCompanies({
			query: "nike",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/ad-library/companies/search");
		expect(url.searchParams.get("query")).toBe("nike");
	});

	it("getPostTranscript sends url as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						post: {
							url: "https://www.facebook.com/reel/1535656380759655",
						},
						transcript: "hello",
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
		const result = await client.facebook.getPostTranscript({
			url: "https://www.facebook.com/reel/1535656380759655",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/facebook/posts/transcript");
		expect(url.searchParams.get("url")).toBe(
			"https://www.facebook.com/reel/1535656380759655",
		);
	});
});

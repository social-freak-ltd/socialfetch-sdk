import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalTwitterProfileJson = {
	data: {
		lookupStatus: "found",
		profile: {
			platform: "twitter",
			handle: "x",
			displayName: "X",
			bio: null,
			avatarUrl: null,
			verified: false,
			blueVerified: false,
			profileUrl: "https://x.com/x",
			privateAccount: false,
		},
		metrics: {
			followers: 1,
			following: 0,
			tweets: 0,
			favourites: 0,
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchTwitterResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getProfile encodes handle in path", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalTwitterProfileJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitter.getProfile({ handle: "some_handle" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/twitter/profiles/");
		expect(url).toContain("some_handle");
	});

	it("getProfileTweets passes handle and list query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						profile: null,
						tweets: [],
						page: {
							nextCursor: null,
							hasMore: false,
						},
					},
					meta: {
						requestId: "r",
						creditsCharged: 2,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitter.getProfileTweets({
			handle: "some_handle",
			limit: 40,
			includeReplies: true,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toContain("/v1/twitter/profiles/");
		expect(url.pathname).toContain("some_handle");
		expect(url.pathname).toContain("/tweets");
		expect(url.searchParams.get("limit")).toBe("40");
		expect(url.searchParams.get("includeReplies")).toBe("true");
	});

	it("getTweet passes url and trim query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", tweet: null },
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
		const tweetUrl = "https://x.com/elonmusk/status/123";
		const result = await client.twitter.getTweet({
			url: tweetUrl,
			trim: true,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/tweets");
		expect(url.searchParams.get("url")).toBe(tweetUrl);
		expect(url.searchParams.get("trim")).toBe("true");
	});

	it("getTweetsBatch repeats url query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						results: [],
						summary: { requested: 2, found: 0, notFound: 2 },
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
		const tweetUrl = "https://x.com/jack/status/20";
		const result = await client.twitter.getTweetsBatch({
			url: [tweetUrl, "1604617643973124097"],
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/tweets/batch");
		expect(url.searchParams.getAll("url")).toEqual([
			tweetUrl,
			"1604617643973124097",
		]);
	});

	it("search passes query and cursor filters", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						tweets: [],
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
		const result = await client.twitter.search({
			query: "python",
			section: "latest",
			cursor: "opaque_cursor",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/search");
		expect(url.searchParams.get("query")).toBe("python");
		expect(url.searchParams.get("section")).toBe("latest");
		expect(url.searchParams.get("cursor")).toBe("opaque_cursor");
	});

	it("searchHashtags passes hashtag and cursor query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						tweets: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: {
						requestId: "r",
						creditsCharged: 2,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitter.searchHashtags({
			hashtag: "python",
			limit: 10,
			cursor: "opaque_cursor",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/hashtags");
		expect(url.searchParams.get("hashtag")).toBe("python");
		expect(url.searchParams.get("limit")).toBe("10");
		expect(url.searchParams.get("cursor")).toBe("opaque_cursor");
	});

	it("getCommunity passes url query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", community: null },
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
		const communityUrl = "https://x.com/i/communities/1493446837214187523";
		const result = await client.twitter.getCommunity({ url: communityUrl });

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/communities");
		expect(url.searchParams.get("url")).toBe(communityUrl);
	});

	it("getCommunityTweets passes url query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found", tweets: [] },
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
		const communityUrl = "https://x.com/i/communities/1493446837214187523";
		const result = await client.twitter.getCommunityTweets({
			url: communityUrl,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/communities/tweets");
		expect(url.searchParams.get("url")).toBe(communityUrl);
	});

	it("listTweetReplies passes url and cursor query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						replies: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: {
						requestId: "r",
						creditsCharged: 2,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const tweetUrl = "https://x.com/teslaownersSV/status/1924684020107116709";
		const result = await client.twitter.listTweetReplies({
			url: tweetUrl,
			cursor: "opaque_cursor",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/tweets/replies");
		expect(url.searchParams.get("url")).toBe(tweetUrl);
		expect(url.searchParams.get("cursor")).toBe("opaque_cursor");
	});

	it("listTweetQuotes passes url and cursor query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						tweets: [],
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
		const tweetUrl = "https://x.com/jack/status/20";
		const result = await client.twitter.listTweetQuotes({
			url: tweetUrl,
			cursor: "opaque_cursor",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/tweets/quotes");
		expect(url.searchParams.get("url")).toBe(tweetUrl);
		expect(url.searchParams.get("cursor")).toBe("opaque_cursor");
	});

	it("getList passes list url query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", list: null },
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
		const listUrl = "https://x.com/i/lists/9";
		const result = await client.twitter.getList({ url: listUrl });

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/lists");
		expect(url.searchParams.get("url")).toBe(listUrl);
	});

	it("getSpace passes space url query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found", space: { id: "1YGNrbYyLROGw" } },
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
		const spaceUrl = "https://x.com/i/spaces/1YGNrbYyLROGw";
		const result = await client.twitter.getSpace({
			url: spaceUrl,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/spaces");
		expect(url.searchParams.get("url")).toBe(spaceUrl);
	});

	it("getSpaceStream passes space url query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found", streamUrl: "https://example.com" },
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
		const spaceUrl = "https://x.com/i/spaces/1YGNrbYyLROGw";
		const result = await client.twitter.getSpaceStream({
			url: spaceUrl,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/spaces/stream");
		expect(url.searchParams.get("url")).toBe(spaceUrl);
	});

	it("getTweetTranscript sends url as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						tweet: {
							url: "https://x.com/TheoVon/status/1916982720317821050",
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
		const tweetUrl = "https://x.com/TheoVon/status/1916982720317821050";
		const result = await client.twitter.getTweetTranscript({ url: tweetUrl });

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/tweets/transcript");
		expect(url.searchParams.get("url")).toBe(tweetUrl);
	});

	it("exposes TweetAPI-owned resource methods", () => {
		const client = new SocialFetchClient({ apiKey: "k" });
		const methods = [
			"getProfile",
			"getProfileTweets",
			"getProfilesBatch",
			"getProfileAbout",
			"listProfileFollowers",
			"listProfileVerifiedFollowers",
			"listProfileFollowerIds",
			"listProfileFollowing",
			"listProfileFollowingIds",
			"listProfileSubscriptions",
			"getFriendship",
			"getTweetsBatch",
			"getTweet",
			"listTweetReplies",
			"listTweetQuotes",
			"listTweetRetweeters",
			"search",
			"searchHashtags",
			"getCommunity",
			"getCommunityTweets",
			"listCommunityMembers",
			"searchCommunities",
			"getList",
			"listListTweets",
			"listListMembers",
			"listListFollowers",
			"getSpace",
			"getSpaceStream",
			"getTweetTranscript",
		] as const;
		for (const method of methods) {
			expect(typeof client.twitter[method]).toBe("function");
		}
	});

	it("listProfileFollowers encodes handle and cursor", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						users: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitter.listProfileFollowers({
			handle: "nasa",
			cursor: "opaque_cursor",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/profiles/nasa/followers");
		expect(url.searchParams.get("cursor")).toBe("opaque_cursor");
	});

	it("getProfilesBatch passes handle query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { profiles: [] },
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitter.getProfilesBatch({
			handles: ["nasa"],
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/profiles");
		expect(url.searchParams.get("handle")).toBe("nasa");
	});

	it("getFriendship passes source and target", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found" },
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitter.getFriendship({
			source: "nasa",
			target: "elonmusk",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/friendships");
		expect(url.searchParams.get("source")).toBe("nasa");
		expect(url.searchParams.get("target")).toBe("elonmusk");
	});
});

describe("SocialFetchTwitterResource.listProfileMedia", () => {
	it("sends the handle in the path and type as a query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						profile: null,
						tweets: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);
		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitter.listProfileMedia({
			handle: "NASA",
			type: "videos",
		});
		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitter/profiles/NASA/media");
		expect(url.searchParams.get("type")).toBe("videos");
		vi.unstubAllGlobals();
	});
});

import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalSearchJson = {
	data: {
		query: "webscraping",
		posts: [],
		totalResults: 0,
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
};

const minimalSubredditJson = {
	data: {
		lookupStatus: "found",
		subreddit: {
			platform: "reddit",
			name: "AbsoluteUnits",
			url: "https://www.reddit.com/r/AbsoluteUnits/",
			description: null,
			rules: null,
			iconUrl: null,
			bannerUrl: null,
			createdAt: null,
		},
		metrics: {
			subscribers: 1,
			weeklyActiveUsers: null,
			weeklyContributions: null,
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchRedditResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("search sends query and optional sort params", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalSearchJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.reddit.search({
			query: "webscraping",
			sortBy: "top",
			timeframe: "week",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/reddit/search");
		expect(url).toContain("query=webscraping");
		expect(url).toContain("sortBy=top");
		expect(url).toContain("timeframe=week");
	});

	it("getSubreddit sends subreddit query param", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalSubredditJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.reddit.getSubreddit({
			subreddit: "AbsoluteUnits",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/reddit/subreddits");
		expect(url).toContain("subreddit=AbsoluteUnits");
	});

	it("listSubredditPosts sends path and query params", async () => {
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
		const result = await client.reddit.listSubredditPosts({
			subreddit: "AskReddit",
			sort: "hot",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/reddit/subreddits/AskReddit/posts");
		expect(url).toContain("sort=hot");
	});

	it("getPost sends url query param", async () => {
		const postUrl =
			"https://www.reddit.com/r/coingecko/comments/1sgke73/coingecko_2026_spot_cex_report/";
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						post: {
							id: "1sgke73",
							fullId: "t3_1sgke73",
							title: "CoinGecko 2026 Spot CEX Report",
							text: "In 2025 alone, the top 12 CEXs processed ~$21T in spot trading volume.",
							url: postUrl,
							permalink:
								"/r/coingecko/comments/1sgke73/coingecko_2026_spot_cex_report/",
							subreddit: "coingecko",
							subredditNamePrefixed: "r/coingecko",
							author: "coingecko",
							subredditSubscribers: null,
							score: 1,
							upvoteRatio: 1,
							commentCount: 0,
							awardCount: 0,
							createdAt: "2026-04-09T09:05:30.000Z",
							isVideo: false,
							archived: false,
							locked: false,
							over18: false,
							spoiler: false,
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
		const result = await client.reddit.getPost({ url: postUrl });

		expect(result.ok).toBe(true);
		const requestUrl = fetchMock.mock.calls[0]?.[0] as string;
		expect(requestUrl).toContain("/v1/reddit/posts");
		expect(requestUrl).not.toContain("/v1/reddit/posts/comments");
		expect(requestUrl).toContain(encodeURIComponent(postUrl));
	});

	it("listPostComments sends url and optional cursor and trim", async () => {
		const postUrl =
			"https://www.reddit.com/r/gadgets/comments/1tgimff/aura_displays_debuts_new_portable_monitor_with/";
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						post: null,
						comments: [],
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
		const result = await client.reddit.listPostComments({
			url: postUrl,
			cursor: "abc",
			trim: true,
		});

		expect(result.ok).toBe(true);
		const requestUrl = fetchMock.mock.calls[0]?.[0] as string;
		expect(requestUrl).toContain("/v1/reddit/posts/comments");
		expect(requestUrl).toContain(encodeURIComponent(postUrl));
		expect(requestUrl).toContain("cursor=abc");
		expect(requestUrl).toContain("trim=true");
	});

	it("getPostTranscript sends url and optional language", async () => {
		const postUrl =
			"https://www.reddit.com/r/youseeingthisshit/comments/1oiu9xm/example/";
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						post: {
							id: "1oiu9xm",
							url: postUrl,
							videoId: "eflpgc6r0zxf1",
						},
						transcript: {
							plainText: "Example transcript",
							language: "en",
							segments: [],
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
		const result = await client.reddit.getPostTranscript({
			url: postUrl,
			language: "en",
		});

		expect(result.ok).toBe(true);
		const requestUrl = fetchMock.mock.calls[0]?.[0] as string;
		expect(requestUrl).toContain("/v1/reddit/posts/transcript");
		expect(requestUrl).toContain(encodeURIComponent(postUrl));
		expect(requestUrl).toContain("language=en");
	});

	it("searchSubreddit sends subreddit and query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						subreddit: "Fitness",
						query: "push ups",
						sort: "relevance",
						timeframe: "all",
						posts: [],
						totalResults: 0,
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
		const result = await client.reddit.searchSubreddit({
			subreddit: "Fitness",
			query: "push ups",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/reddit/subreddits/search");
		expect(url).toContain("subreddit=Fitness");
		expect(url).toContain("query=push");
	});

	it("getSubreddit sends url query param", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalSubredditJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const testUrl = "https://www.reddit.com/r/AbsoluteUnits/";
		const result = await client.reddit.getSubreddit({ url: testUrl });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/reddit/subreddits");
		expect(url).toContain(encodeURIComponent(testUrl));
	});
});

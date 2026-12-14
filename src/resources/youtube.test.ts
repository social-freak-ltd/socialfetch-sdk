import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalYouTubeJson = {
	data: {
		lookupStatus: "found",
		channel: {
			platform: "youtube",
			handle: "h",
			displayName: "H",
			bio: null,
			avatarUrl: null,
			bannerUrl: null,
			verified: false,
			profileUrl: "https://www.youtube.com/@h",
			platformUserId: "UCx",
		},
		metrics: { subscribers: 1, videos: 2, views: 3 },
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalYouTubeShortsJson = {
	data: {
		lookupStatus: "found",
		shorts: [
			{
				id: "abc",
				url: "https://www.youtube.com/watch?v=abc",
				title: "Short",
				description: null,
				viewCount: 1,
				viewCountText: "1",
			},
		],
		page: { nextCursor: null, hasMore: false },
	},
	meta: {
		requestId: "r3",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalYouTubeTranscriptJson = {
	data: {
		lookupStatus: "found" as const,
		video: {
			id: "vid",
			url: "https://www.youtube.com/watch?v=vid",
		},
		transcript: {
			segments: [{ text: "Hi", startMs: 0, endMs: 500 }],
			plainText: "Hi",
			language: "English",
		},
	},
	meta: {
		requestId: "r4",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalYouTubePlaylistJson = {
	data: {
		lookupStatus: "found" as const,
		playlist: {
			id: "PLP32wGpgzmIlInfgKVFfCwVsxgGqZNIiS",
			title: "Example playlist",
			owner: {
				platform: "youtube" as const,
				platformUserId: "UC0-wiBH12UgtWqLjo-EvpOw",
				handle: "lovelytunes7622",
				displayName: "Lovely Tunes",
				profileUrl: "https://www.youtube.com/@lovelytunes7622",
			},
			totalVideos: 1,
		},
		videos: [
			{
				id: "AdBzzpq3xV4",
				title: "Example video",
				url: "https://www.youtube.com/watch?v=AdBzzpq3xV4",
				thumbnailUrl: "https://i.ytimg.com/vi/AdBzzpq3xV4/hqdefault.jpg",
				durationSeconds: 255,
				durationText: "4:15",
				channelTitle: "LatinHype",
				channelUrl: "https://www.youtube.com/@LatinHype",
			},
		],
	},
	meta: {
		requestId: "rp",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalYouTubeHashtagSearchJson = {
	data: {
		hashtag: "funny",
		type: "all" as const,
		results: [
			{
				id: "jXMISgQq9MM",
				kind: "video" as const,
				url: "https://www.youtube.com/watch?v=jXMISgQq9MM",
				title: "Funny clip",
				thumbnailUrl: null,
				channel: null,
				viewCount: 1000,
				viewCountText: "1,000 views",
				publishedAt: null,
				publishedTimeText: null,
				durationSeconds: 60,
				durationText: "1:00",
				badges: [],
			},
		],
		totalResults: 1,
		page: { nextCursor: "next", hasMore: true },
	},
	meta: {
		requestId: "r_hashtag",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalYouTubeSearchJson = {
	data: {
		query: "running",
		videos: [
			{
				id: "ehPHNMQEO5M",
				url: "https://www.youtube.com/watch?v=ehPHNMQEO5M",
				title: "Example video",
				thumbnailUrl: "https://example.com/thumb.jpg",
				viewCount: 617,
				viewCountText: "617 views",
				publishedAt: "2026-04-12T15:07:20.873Z",
				publishedTimeText: "6 days ago",
				durationSeconds: 795,
				durationText: "13:15",
				channelTitle: null,
				channelThumbnailUrl: null,
			},
		],
		shorts: [],
		channels: [],
		playlists: [],
		shelves: [],
		liveStreams: [],
		totalResults: 1,
		page: { nextCursor: null, hasMore: false },
	},
	meta: {
		requestId: "rs",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalYouTubeVideosJson = {
	data: {
		lookupStatus: "found",
		videos: [
			{
				id: "ehPHNMQEO5M",
				url: "https://www.youtube.com/watch?v=ehPHNMQEO5M",
				title: "Example video",
				thumbnailUrl: "https://example.com/thumb.jpg",
				viewCount: 617,
				viewCountText: "617 views",
				publishedAt: "2026-04-12T15:07:20.873Z",
				publishedTimeText: "6 days ago",
				durationSeconds: 795,
				durationText: "13:15",
				channelTitle: null,
				channelThumbnailUrl: null,
			},
		],
		page: {
			nextCursor: null,
			hasMore: false,
		},
	},
	meta: {
		requestId: "r2",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchYouTubeResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getChannel sends handle as query param", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalYouTubeJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getChannel({ handle: "user@name" });

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/youtube/channel");
		expect(url.searchParams.get("handle")).toBe("user@name");
	});

	it("getVideo sends url and optional language", async () => {
		const minimalVideo = {
			data: {
				lookupStatus: "found",
				video: {
					id: "abc",
					url: "https://www.youtube.com/watch?v=abc",
					title: "Example",
					description: null,
					descriptionLinks: [],
					thumbnailUrl: "https://img.youtube.com/vi/abc/hqdefault.jpg",
					publishedAt: null,
					publishDateText: null,
					durationMs: null,
					durationFormatted: null,
					keywords: [],
					genre: null,
					isPaidPromotion: false,
				},
				channel: {
					platform: "youtube",
					handle: "channel",
					displayName: "Channel",
					profileUrl: "https://www.youtube.com/@channel",
				},
				metrics: { views: null, likes: null, comments: null },
				chapters: [],
				captions: [],
				relatedVideos: [],
			},
			meta: {
				requestId: "rv",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalVideo), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getVideo({
			url: "https://www.youtube.com/watch?v=abc",
			language: "en",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/videos");
		expect(url).toContain("language=en");
		expect(url).toContain("url=");
	});

	it("getChannelVideos sends query params", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalYouTubeVideosJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getChannelVideos({
			handle: "MrBeast",
			sortBy: "popular",
			cursor: "next-token",
			includeExtras: true,
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/channels/videos");
		expect(url).toContain("handle=MrBeast");
		expect(url).toContain("sortBy=popular");
		expect(url).toContain("cursor=next-token");
		expect(url).toContain("includeExtras=true");
	});

	it("getVideoTranscript sends url and optional language", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalYouTubeTranscriptJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getVideoTranscript({
			url: "https://www.youtube.com/watch?v=vid",
			language: "en",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/videos/transcript");
		expect(url).toContain("language=en");
		expect(url).toContain("url=");
	});

	it("searchHashtag sends query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalYouTubeHashtagSearchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.searchHashtag({
			hashtag: "#funny",
			type: "shorts",
			cursor: "next-page",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/search/hashtags");
		expect(url).toContain("hashtag=");
		expect(url).toContain("type=shorts");
		expect(url).toContain("cursor=next-page");
	});

	it("search sends query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalYouTubeSearchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.search({
			query: "running",
			sortBy: "views",
			type: "video",
			cursor: "next-token",
			includeExtras: true,
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/search");
		expect(url).toContain("query=running");
		expect(url).toContain("sortBy=views");
		expect(url).toContain("type=video");
		expect(url).toContain("cursor=next-token");
		expect(url).toContain("includeExtras=true");
	});

	it("getTrendingShorts hits /v1/youtube/shorts/trending with no query", async () => {
		const minimalYouTubeTrendingShortsJson = {
			data: {
				shorts: [
					{
						id: "abc",
						url: "https://www.youtube.com/watch?v=abc",
						title: "Trending short",
						description: null,
						thumbnailUrl: "https://img.youtube.com/vi/abc/hqdefault.jpg",
						viewCount: 1,
						viewCountText: "1",
						likeCount: null,
						likeCountText: null,
						commentCount: null,
						commentCountText: null,
						publishedAt: null,
						publishedDateText: null,
						channel: null,
						keywords: [],
						durationMs: null,
						durationText: null,
					},
				],
				totalResults: 1,
			},
			meta: {
				requestId: "r_trending",
				creditsCharged: 1,
				version: "v1",
			},
		};

		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalYouTubeTrendingShortsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getTrendingShorts();

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/shorts/trending");
		expect(url).not.toContain("?");
	});

	it("getPlaylist sends playlistId query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalYouTubePlaylistJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getPlaylist({
			playlistId: "PLP32wGpgzmIlInfgKVFfCwVsxgGqZNIiS",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/playlists");
		expect(url).toContain("playlistId=PLP32wGpgzmIlInfgKVFfCwVsxgGqZNIiS");
	});

	it("getCommunityPost sends url query param", async () => {
		const minimalYouTubeCommunityPostJson = {
			data: {
				lookupStatus: "found",
				post: {
					id: "Ugkxvj2KoApYAXoqLWnKVr6zZe5JjeHrQeP8",
					url: "https://www.youtube.com/post/Ugkxvj2KoApYAXoqLWnKVr6zZe5JjeHrQeP8",
					text: "How to build something meaningful",
					publishedAt: "2025-11-07T18:49:57.492Z",
					publishedTimeText: "5 days ago",
				},
				channel: {
					platform: "youtube",
					platformUserId: "UChhw6DlKKTQ9mYSpTfXUYqA",
					handle: "starterstory",
					displayName: "Starter Story",
					profileUrl: "https://www.youtube.com/@starterstory",
				},
				media: { imageUrls: [], linkedVideo: null },
				metrics: { likes: 759 },
			},
			meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalYouTubeCommunityPostJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const postUrl =
			"https://www.youtube.com/post/Ugkxvj2KoApYAXoqLWnKVr6zZe5JjeHrQeP8";
		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getCommunityPost({ url: postUrl });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/community-posts");
		expect(url).toContain(encodeURIComponent(postUrl));
	});

	it("getPlaylist forwards a full playlist URL as playlistId", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalYouTubePlaylistJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const playlistUrl =
			"https://www.youtube.com/playlist?list=PLP32wGpgzmIlInfgKVFfCwVsxgGqZNIiS";
		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getPlaylist({
			playlistId: playlistUrl,
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("playlistId=");
		expect(url).toContain(
			encodeURIComponent(
				"https://www.youtube.com/playlist?list=PLP32wGpgzmIlInfgKVFfCwVsxgGqZNIiS",
			),
		);
	});

	it("getVideoComments sends url, cursor, and order query params", async () => {
		const minimalYouTubeVideoCommentsJson = {
			data: {
				lookupStatus: "found",
				comments: [
					{
						id: "comment_1",
						text: "Nice video",
						createdAt: "2025-05-19T04:37:01.166Z",
						publishedTimeText: "1 year ago",
						likeCount: 3,
						replyCount: 0,
						repliesCursor: null,
						author: {
							handle: "viewer1",
							displayName: "@viewer1",
							platformUserId: "UC123",
							verified: false,
							creator: false,
							avatarUrl: null,
							channelUrl: "https://youtube.com/@viewer1",
						},
					},
				],
				page: { nextCursor: "next-page", hasMore: true },
			},
			meta: {
				requestId: "r_comments",
				creditsCharged: 1,
				version: "v1",
			},
		};

		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalYouTubeVideoCommentsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getVideoComments({
			url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
			cursor: "page-2",
			order: "newest",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/videos/comments");
		expect(url).toContain("url=");
		expect(url).toContain("cursor=page-2");
		expect(url).toContain("order=newest");
	});

	it("getVideoCommentReplies sends cursor query param", async () => {
		const minimalYouTubeCommentRepliesJson = {
			data: {
				replies: [
					{
						id: "reply_1",
						text: "Nice",
						publishedAt: "2025-05-19T04:38:01.460Z",
						publishedTimeText: "1 year ago",
						replyLevel: 1,
						likes: 1,
						replyCount: 0,
						author: {
							name: "@viewer",
							channelId: "UC123",
							channelUrl: "https://youtube.com/@viewer",
							avatarUrl: null,
							isVerified: false,
							isCreator: false,
						},
					},
				],
				page: { nextCursor: null, hasMore: false },
			},
			meta: {
				requestId: "r_replies",
				creditsCharged: 1,
				version: "v1",
			},
		};

		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalYouTubeCommentRepliesJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getVideoCommentReplies({
			cursor: "reply_cursor",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/videos/comments/replies");
		expect(url).toContain("cursor=reply_cursor");
	});

	it("searchChannel sends handle, query and cursor", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(new Response(JSON.stringify({}), { status: 200 }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.searchChannel({
			handle: "MrBeast",
			query: "lamborghini",
			cursor: "next-token",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/youtube/channels/search");
		expect(url.searchParams.get("handle")).toBe("MrBeast");
		expect(url.searchParams.get("query")).toBe("lamborghini");
		expect(url.searchParams.get("cursor")).toBe("next-token");
	});

	it("getChannelCommunityPosts sends the channel and cursor", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(new Response(JSON.stringify({}), { status: 200 }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getChannelCommunityPosts({
			channelId: "UCHnyfMqiRRG1u-2MsSQLbXA",
			cursor: "next-token",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/youtube/channels/community-posts");
		expect(url.searchParams.get("channelId")).toBe("UCHnyfMqiRRG1u-2MsSQLbXA");
		expect(url.searchParams.get("cursor")).toBe("next-token");
	});

	it("getChannelShorts sends query params", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalYouTubeShortsJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getChannelShorts({
			handle: "MrBeast",
			sortBy: "popular",
			cursor: "next-token",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/youtube/channels/shorts");
		expect(url).toContain("handle=MrBeast");
		expect(url).toContain("sortBy=popular");
		expect(url).toContain("cursor=next-token");
	});
	it.each([
		[
			"getChannelPlaylists",
			"/v1/youtube/channels/playlists",
			{ handle: "veritasium", cursor: "next-token" },
		],
		[
			"getChannelLiveStreams",
			"/v1/youtube/channels/live-streams",
			{ channelId: "UCWsDFcIhY2DBi3GB5uykGXA" },
		],
		[
			"getVideoSponsors",
			"/v1/youtube/videos/sponsors",
			{ url: "https://www.youtube.com/watch?v=AVO0ifle-OU", language: "en" },
		],
		[
			"searchSuggestions",
			"/v1/youtube/search/suggestions",
			{ query: "mr beast" },
		],
	] as const)("%s calls %s with its params", async (method, path, params) => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(new Response(JSON.stringify({}), { status: 200 }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const call = client.youtube[method] as (
			p: Record<string, string>,
		) => Promise<{ ok: boolean }>;
		const result = await call.call(client.youtube, params);

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(path);
		for (const [key, value] of Object.entries(params)) {
			expect(url.searchParams.get(key)).toBe(value);
		}
	});

	it("getVideoSponsors returns an API error as Result.err", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(
				new Response(
					JSON.stringify({
						error: { code: "bad_request", message: "Bad.", requestId: "r" },
					}),
					{ status: 400 },
				),
			),
		);
		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.youtube.getVideoSponsors({ url: "x" });
		expect(result.ok).toBe(false);
	});
});

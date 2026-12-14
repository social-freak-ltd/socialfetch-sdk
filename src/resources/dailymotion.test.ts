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

describe("SocialFetchDailymotionResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/dailymotion/videos/{videoId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", video: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.dailymotion.getVideo({ videoId: "x9hffw2" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/videos/x9hffw2");
	});

	it("passes the search term and filters to GET /v1/dailymotion/videos/search", async () => {
		const fetchMock = stubFetch({
			videos: [],
			total: 0,
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.searchVideos({
			query: "news",
			sort: "recent",
			category: "news",
			limit: 10,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/videos/search");
		expect(url).toContain("query=news");
		expect(url).toContain("sort=recent");
		expect(url).toContain("category=news");
		expect(url).toContain("limit=10");
	});

	it("passes source to GET /v1/dailymotion/videos/{videoId}/related", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			source: "api",
			videos: [],
			total: 0,
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.listRelatedVideos({
			videoId: "x9hffw2",
			source: "api",
			limit: 5,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/videos/x9hffw2/related");
		expect(url).toContain("source=api");
		expect(url).toContain("limit=5");
	});

	it("calls GET /v1/dailymotion/videos/{videoId}/subtitles", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			subtitles: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.getVideoSubtitles({ videoId: "x9hffw2" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/videos/x9hffw2/subtitles");
	});

	it("passes paging to GET /v1/dailymotion/videos/{videoId}/comments", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			comments: [],
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.listVideoComments({
			videoId: "x9hffw2",
			page: 1,
			limit: 10,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/videos/x9hffw2/comments");
		expect(url).toContain("limit=10");
	});

	it("puts both path params into GET /v1/dailymotion/videos/{videoId}/comments/{commentId}/replies", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			replies: [],
			page: { page: 2, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const commentId = "Q29tbWVudDo2YTVlYWRkNWNhMWU1ZTMzYzdmNzQ2OGI=";
		await client.dailymotion.listCommentReplies({
			videoId: "x9hffw2",
			commentId,
			page: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			`/v1/dailymotion/videos/x9hffw2/comments/${encodeURIComponent(commentId)}/replies`,
		);
		expect(url).toContain("page=2");
	});

	it("calls GET /v1/dailymotion/videos/{videoId}/transcript", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			hasTranscript: true,
			lines: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.getVideoTranscript({ videoId: "x8twfvi" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/videos/x8twfvi/transcript");
	});

	it("calls GET /v1/dailymotion/users/{user}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", user: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.getUser({ user: "abinashkathariya" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/users/abinashkathariya");
	});

	it("passes filters to GET /v1/dailymotion/users/search", async () => {
		const fetchMock = stubFetch({
			users: [],
			total: 0,
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.searchUsers({
			query: "news",
			verified: "true",
			limit: 5,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/users/search");
		expect(url).toContain("query=news");
		expect(url).toContain("verified=true");
	});

	it("passes sort to GET /v1/dailymotion/users/{user}/videos", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			videos: [],
			total: 0,
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.listUserVideos({
			user: "abinashkathariya",
			sort: "visited",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/users/abinashkathariya/videos");
		expect(url).toContain("sort=visited");
	});

	it("passes paging to GET /v1/dailymotion/users/{user}/followers", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			users: [],
			total: null,
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.listUserFollowers({
			user: "abinashkathariya",
			limit: 50,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/users/abinashkathariya/followers");
		expect(url).toContain("limit=50");
	});

	it("passes paging to GET /v1/dailymotion/users/{user}/following", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			users: [],
			total: 0,
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.listUserFollowing({
			user: "x1gwqxx",
			limit: 50,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/users/x1gwqxx/following");
		expect(url).toContain("limit=50");
	});

	it("passes paging to GET /v1/dailymotion/users/{user}/playlists", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			playlists: [],
			total: 0,
			page: { page: 2, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.listUserPlaylists({
			user: "x1gwqxx",
			page: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/users/x1gwqxx/playlists");
		expect(url).toContain("page=2");
	});

	it("puts the playlist id into GET /v1/dailymotion/playlists/{playlistId}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			playlist: null,
			videos: [],
			total: 0,
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.getPlaylist({ playlistId: "x3q6vw", limit: 5 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/playlists/x3q6vw");
		expect(url).toContain("limit=5");
	});

	it("calls GET /v1/dailymotion/channels", async () => {
		const fetchMock = stubFetch({ channels: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.listChannels();
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/channels");
	});

	it("puts the category id into GET /v1/dailymotion/categories/{categoryId}/videos", async () => {
		const fetchMock = stubFetch({
			categoryId: "news",
			videos: [],
			total: 0,
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.listCategoryVideos({
			categoryId: "news",
			page: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/categories/news/videos");
		expect(url).toContain("page=2");
	});

	it("puts the hashtag into GET /v1/dailymotion/hashtags/{hashtag}/videos", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			hashtag: "#news",
			videos: [],
			total: 0,
			page: { page: 1, hasMore: false, nextPage: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.listHashtagVideos({ hashtag: "news" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/hashtags/news/videos");
	});

	it("passes country to GET /v1/dailymotion/feed/shorts", async () => {
		const fetchMock = stubFetch({ country: "GB", videos: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.dailymotion.getShortsFeed({ country: "GB" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dailymotion/feed/shorts");
		expect(url).toContain("country=GB");
	});
});

import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch() {
	return vi.fn(
		async () =>
			new Response(JSON.stringify({ data: {}, meta: { requestId: "req_1" } }), {
				status: 200,
				headers: { "content-type": "application/json" },
			}),
	);
}

function clientWith(fetchMock: ReturnType<typeof stubFetch>) {
	return new SocialFetchClient({
		apiKey: "sfk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchMock as unknown as typeof fetch,
	});
}

function requestUrl(fetchMock: ReturnType<typeof stubFetch>): URL {
	return new URL(String(fetchMock.mock.calls[0]?.[0]));
}

describe("SocialFetchKickResource", () => {
	it("gets a channel by slug at GET /v1/kick/channels/{slug}", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).kick.getChannel({ slug: "xqc" });
		expect(result.ok).toBe(true);
		expect(requestUrl(fetchMock).pathname).toBe("/v1/kick/channels/xqc");
	});

	it("lists a channel's videos at GET /v1/kick/channels/{slug}/videos", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listChannelVideos({
			slug: "trainwreckstv",
		});
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kick/channels/trainwreckstv/videos",
		);
	});

	it("passes slug, sort, time and cursor to GET /v1/kick/channels/{slug}/clips", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listChannelClips({
			slug: "xqc",
			sort: "date",
			time: "week",
			cursor: "eyJ2IjoxfQ",
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kick/channels/xqc/clips");
		expect(url.searchParams.get("sort")).toBe("date");
		expect(url.searchParams.get("time")).toBe("week");
		expect(url.searchParams.get("cursor")).toBe("eyJ2IjoxfQ");
		expect(url.searchParams.has("slug")).toBe(false);
	});

	it("gets a gifter leaderboard at GET /v1/kick/channels/{slug}/leaderboard", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.getChannelLeaderboard({ slug: "xqc" });
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kick/channels/xqc/leaderboard",
		);
	});

	it("lists channel-point rewards at GET /v1/kick/channels/{slug}/rewards", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listChannelRewards({ slug: "xqc" });
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kick/channels/xqc/rewards",
		);
	});

	it("lists a channel's goals at GET /v1/kick/channels/{slug}/goals", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listChannelGoals({ slug: "xqc" });
		expect(requestUrl(fetchMock).pathname).toBe("/v1/kick/channels/xqc/goals");
	});

	it("lists a channel's emotes at GET /v1/kick/channels/{slug}/emotes", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listChannelEmotes({ slug: "xqc" });
		expect(requestUrl(fetchMock).pathname).toBe("/v1/kick/channels/xqc/emotes");
	});

	it("checks live status at GET /v1/kick/channels/{slug}/livestream", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.getChannelLivestream({ slug: "xqc" });
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kick/channels/xqc/livestream",
		);
	});

	it("gets a VOD by UUID at GET /v1/kick/videos/{videoId}", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.getVideo({
			videoId: "5b15049f-26ec-4ebe-9c65-c1719760b933",
		});
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kick/videos/5b15049f-26ec-4ebe-9c65-c1719760b933",
		);
	});

	it("gets a clip by id at GET /v1/kick/clips/{clipId}", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.getClip({
			clipId: "clip_01M6J22MWRBCFBQWNNWP4T6166",
		});
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kick/clips/clip_01M6J22MWRBCFBQWNNWP4T6166",
		);
	});

	it("gets a clip transcript at GET /v1/kick/clips/{clipId}/transcript", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.getClipTranscript({
			clipId: "clip_01M7FKTPTNYPWEXS45AP6EXD2M",
			allowLongTranscription: true,
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe(
			"/v1/kick/clips/clip_01M7FKTPTNYPWEXS45AP6EXD2M/transcript",
		);
		expect(url.searchParams.get("allowLongTranscription")).toBe("true");
	});

	it("passes filters to GET /v1/kick/clips", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listClips({
			sort: "view",
			time: "all",
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kick/clips");
		expect(url.searchParams.get("sort")).toBe("view");
		expect(url.searchParams.get("time")).toBe("all");
	});

	it("gets a user by username at GET /v1/kick/users/{username}", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.getUser({ username: "jamshiddo" });
		expect(requestUrl(fetchMock).pathname).toBe("/v1/kick/users/jamshiddo");
	});

	it("passes directory filters to GET /v1/kick/livestreams", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listLivestreams({
			sort: "viewers",
			language: "en",
			limit: 50,
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kick/livestreams");
		expect(url.searchParams.get("sort")).toBe("viewers");
		expect(url.searchParams.get("language")).toBe("en");
		expect(url.searchParams.get("limit")).toBe("50");
	});

	it("passes the query to GET /v1/kick/search", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.search({ query: "xqc" });
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kick/search");
		expect(url.searchParams.get("query")).toBe("xqc");
	});

	it("passes the page to GET /v1/kick/categories", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listCategories({ page: 3 });
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kick/categories");
		expect(url.searchParams.get("page")).toBe("3");
	});

	it("gets a category by slug at GET /v1/kick/categories/{slug}", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.getCategory({ slug: "rust" });
		expect(requestUrl(fetchMock).pathname).toBe("/v1/kick/categories/rust");
	});

	it("passes a limit to GET /v1/kick/top-channels", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listTopChannels({
			limit: 10,
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kick/top-channels");
		expect(url.searchParams.get("limit")).toBe("10");
		expect(url.searchParams.has("language")).toBe(false);
	});

	it("lists language codes at GET /v1/kick/livestreams/languages", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listLanguageCodes();
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kick/livestreams/languages",
		);
	});

	it("lists top gifted streams at GET /v1/kick/livestreams/top-gifted", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listTopGiftedLivestreams();
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kick/livestreams/top-gifted",
		);
	});

	it("lists category groups at GET /v1/kick/category-groups", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listCategoryGroups();
		expect(requestUrl(fetchMock).pathname).toBe("/v1/kick/category-groups");
	});

	it("passes a limit to GET /v1/kick/top-categories", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listTopCategories({ limit: 20 });
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kick/top-categories");
		expect(url.searchParams.get("limit")).toBe("20");
	});

	it("passes event and include to GET /v1/kick/events", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listEvents({
			event: "nopixel-v",
			include: ["streams"],
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kick/events");
		expect(url.searchParams.get("event")).toBe("nopixel-v");
		expect(url.searchParams.get("include")).toBe("streams");
	});

	it("lists drop campaigns at GET /v1/kick/drops", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listDrops();
		expect(requestUrl(fetchMock).pathname).toBe("/v1/kick/drops");
	});

	it("lists active chatters at GET /v1/kick/channels/{slug}/chatters", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kick.listChannelChatters({ slug: "xqc" });
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kick/channels/xqc/chatters",
		);
	});
});

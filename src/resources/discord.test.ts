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

describe("SocialFetchDiscordResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/discord/invites/{code}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			reason: "unknown_or_expired",
			invite: null,
			server: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.getInvite({ code: "PYTHON" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/invites/PYTHON");
		expect(url).not.toContain("code=");
	});

	it("calls GET /v1/discord/servers/{serverId} with include and announcements", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			reason: "not_listed",
			listed: false,
			server: null,
			invite: null,
			subscriptions: null,
			announcements: null,
			widget: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.getServer({
			serverId: "267624335836053506",
			include: "widget",
			announcements: false,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/servers/267624335836053506");
		expect(url).toContain("include=widget");
		expect(url).toContain("announcements=false");
	});

	it("calls GET /v1/discord/servers with the category and cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			category: "gaming",
			results: [],
			page: { page: 2, hasMore: false, nextCursor: null },
			reachableSoFar: 24,
			limitReached: false,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.listServers({
			category: "gaming",
			page: 2,
			cursor: "eyJwIjoyfQ",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/servers");
		expect(url).toContain("category=gaming");
		expect(url).toContain("page=2");
		expect(url).toContain("cursor=eyJwIjoyfQ");
	});

	it("calls GET /v1/discord/servers/search with the query", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			query: "python",
			category: null,
			results: [],
			page: { page: 1, hasMore: false, nextCursor: null },
			reachableSoFar: 0,
			limitReached: false,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.searchServers({ query: "python", category: "gaming" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/servers/search");
		expect(url).toContain("query=python");
		expect(url).toContain("category=gaming");
	});

	it("calls GET /v1/discord/servers/{serverId}/widget", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "restricted",
			server: { id: "613425648685547541", name: null },
			online: null,
			invite: null,
			voiceChannels: [],
			onlineSampleSize: 0,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.getServerWidget({
			serverId: "613425648685547541",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/servers/613425648685547541/widget");
	});

	it("calls GET /v1/discord/servers/index with the page", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			generatedAt: null,
			sourceFile: null,
			ids: [],
			totalIds: 0,
			page: { page: 2, hasMore: false, nextCursor: null },
			limitReached: false,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.listServerIndex({ page: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/servers/index");
		expect(url).toContain("page=2");
	});

	it("calls GET /v1/discord/games/trending with a week and category", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			requestedWeek: "2026-10-29",
			category: "rpg",
			week: null,
			weekFallback: false,
			games: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.listTrendingGames({
			week: "2026-10-29",
			category: "rpg",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/games/trending");
		expect(url).toContain("week=2026-10-29");
		expect(url).toContain("category=rpg");
	});

	it("calls GET /v1/discord/games/{applicationId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "not_found", game: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.getGame({ applicationId: "356870460914319360" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/games/356870460914319360");
	});

	it("calls GET /v1/discord/applications/{applicationId}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			application: null,
			directoryStatus: "not_checked",
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.getApplication({
			applicationId: "936929561302675456",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/applications/936929561302675456");
	});

	it("calls GET /v1/discord/applications/{applicationId}/similar", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			applicationId: "1217877285923979415",
			applications: [],
			numPages: 0,
			truncated: false,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.listSimilarApplications({
			applicationId: "1217877285923979415",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/discord/applications/1217877285923979415/similar",
		);
	});

	it("calls GET /v1/discord/applications/collections", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			collections: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.listApplicationCollections();
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/applications/collections");
	});

	it("calls GET /v1/discord/templates/{code}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			template: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.getTemplate({ code: "hgM48av5Q69A" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/templates/hgM48av5Q69A");
	});

	it("calls GET /v1/discord/announcement-channels/{channelId}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			channel: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.listAnnouncements({
			channelId: "267631170882240512",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/discord/announcement-channels/267631170882240512",
		);
	});

	it("calls GET /v1/discord/announcement-channels/{channelId}/posts/{messageId}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "not_found",
			channelId: "267631170882240512",
			server: null,
			channel: null,
			post: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.getAnnouncement({
			channelId: "267631170882240512",
			messageId: "267624335836053506",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/discord/announcement-channels/267631170882240512/posts/267624335836053506",
		);
	});
	it("calls GET /v1/discord/games/index with the page", async () => {
		const fetchMock = stubFetch({ lookupStatus: "not_found", ids: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.listGameIndex({ page: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/games/index");
		expect(url).toContain("page=2");
	});

	it("calls GET /v1/discord/applications/index with the page", async () => {
		const fetchMock = stubFetch({ lookupStatus: "not_found", ids: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.listApplicationIndex({ page: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/applications/index");
		expect(url).toContain("page=2");
	});

	it("calls GET /v1/discord/announcements/index with the page", async () => {
		const fetchMock = stubFetch({ lookupStatus: "not_found", ids: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.discord.listAnnouncementIndex({ page: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/discord/announcements/index");
		expect(url).toContain("page=2");
	});
});

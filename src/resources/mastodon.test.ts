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

function requestedUrl(fetchMock: ReturnType<typeof stubFetch>): URL {
	return new URL(String(fetchMock.mock.calls[0]?.[0]));
}

describe("SocialFetchMastodonResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/mastodon/profiles/{handle} with the handle encoded", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", profile: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.getProfile({
			handle: "Gargron@mastodon.social",
			include: "featuredTags",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe(
			"/v1/mastodon/profiles/Gargron%40mastodon.social",
		);
		expect(url.searchParams.get("include")).toBe("featuredTags");
	});

	it("calls GET /v1/mastodon/profiles/{handle}/posts with a filter", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listProfilePosts({
			handle: "Gargron@mastodon.social",
			filter: "media",
			limit: 5,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe(
			"/v1/mastodon/profiles/Gargron%40mastodon.social/posts",
		);
		expect(url.searchParams.get("filter")).toBe("media");
		expect(url.searchParams.get("limit")).toBe("5");
		expect(url.searchParams.has("handle")).toBe(false);
	});

	it("calls GET /v1/mastodon/profiles/{handle}/followers", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", accounts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listProfileFollowers({
			handle: "Gargron@mastodon.social",
			limit: 80,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe(
			"/v1/mastodon/profiles/Gargron%40mastodon.social/followers",
		);
		expect(url.searchParams.get("limit")).toBe("80");
	});

	it("calls GET /v1/mastodon/profiles/{handle}/following with a cursor", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", accounts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listProfileFollowing({
			handle: "Gargron@mastodon.social",
			cursor: "eyJtIjoiMSJ9",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe(
			"/v1/mastodon/profiles/Gargron%40mastodon.social/following",
		);
		expect(url.searchParams.get("cursor")).toBe("eyJtIjoiMSJ9");
	});

	it("calls GET /v1/mastodon/profiles/{handle}/collections", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", collections: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listProfileCollections({
			handle: "Gargron@mastodon.social",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe(
			"/v1/mastodon/profiles/Gargron%40mastodon.social/collections",
		);
	});

	it("joins ids for GET /v1/mastodon/profiles/batch", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", accounts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.getProfilesBatch({
			host: "mastodon.social",
			ids: ["1", "13179"],
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/profiles/batch");
		expect(url.searchParams.get("host")).toBe("mastodon.social");
		expect(url.searchParams.get("ids")).toBe("1,13179");
	});

	it("passes the post URL to GET /v1/mastodon/posts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", post: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.getPost({
			url: "https://mastodon.social/@Gargron/1",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/posts");
		expect(url.searchParams.get("url")).toBe(
			"https://mastodon.social/@Gargron/1",
		);
	});

	it("calls GET /v1/mastodon/posts/context", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			ancestors: [],
			descendants: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.getPostContext({
			url: "https://mastodon.social/@Gargron/1",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/posts/context");
		expect(url.searchParams.get("url")).toBe(
			"https://mastodon.social/@Gargron/1",
		);
	});

	it("calls GET /v1/mastodon/posts/edits", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", edits: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listPostEdits({
			url: "https://mastodon.social/@Gargron/1",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/posts/edits");
		expect(url.searchParams.get("url")).toBe(
			"https://mastodon.social/@Gargron/1",
		);
	});

	it("calls GET /v1/mastodon/posts/reactions with kind and limit", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			kind: "favourites",
			accounts: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listPostReactions({
			url: "https://mastodon.social/@Gargron/1",
			kind: "favourites",
			limit: 10,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/posts/reactions");
		expect(url.searchParams.get("kind")).toBe("favourites");
		expect(url.searchParams.get("limit")).toBe("10");
	});

	it("joins ids for GET /v1/mastodon/posts/batch", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.getPostsBatch({
			host: "mastodon.social",
			ids: ["1", "2"],
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/posts/batch");
		expect(url.searchParams.get("host")).toBe("mastodon.social");
		expect(url.searchParams.get("ids")).toBe("1,2");
	});

	it("calls GET /v1/mastodon/timelines/hashtags/{tag} with filters", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listHashtagTimeline({
			host: "mastodon.social",
			tag: "photography",
			scope: "local",
			mediaOnly: true,
			any: ["photography", "film"],
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/timelines/hashtags/photography");
		expect(url.searchParams.get("host")).toBe("mastodon.social");
		expect(url.searchParams.get("scope")).toBe("local");
		expect(url.searchParams.get("mediaOnly")).toBe("true");
		expect(url.searchParams.get("any")).toBe("photography,film");
	});

	it("calls GET /v1/mastodon/timelines/public", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listPublicTimeline({
			host: "mastodon.social",
			scope: "remote",
			mediaOnly: true,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/timelines/public");
		expect(url.searchParams.get("host")).toBe("mastodon.social");
		expect(url.searchParams.get("scope")).toBe("remote");
		expect(url.searchParams.get("mediaOnly")).toBe("true");
	});

	it("calls GET /v1/mastodon/hashtags/{tag}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", hashtag: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.getHashtag({
			host: "mastodon.social",
			tag: "photography",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/hashtags/photography");
		expect(url.searchParams.get("host")).toBe("mastodon.social");
	});

	it("calls GET /v1/mastodon/trends/posts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listTrendingPosts({
			host: "mastodon.social",
			limit: 5,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/trends/posts");
		expect(url.searchParams.get("limit")).toBe("5");
	});

	it("calls GET /v1/mastodon/trends/hashtags with a cursor", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", hashtags: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listTrendingHashtags({
			host: "mastodon.social",
			cursor: 20,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/trends/hashtags");
		expect(url.searchParams.get("cursor")).toBe("20");
	});

	it("calls GET /v1/mastodon/trends/links", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", links: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listTrendingLinks({
			host: "mastodon.social",
			limit: 5,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/trends/links");
		expect(url.searchParams.get("limit")).toBe("5");
	});

	it("calls GET /v1/mastodon/directory with order and scope", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", accounts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listDirectory({
			host: "mastodon.social",
			order: "new",
			scope: "local",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/directory");
		expect(url.searchParams.get("order")).toBe("new");
		expect(url.searchParams.get("scope")).toBe("local");
	});

	it("calls GET /v1/mastodon/search with a type", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			accounts: [],
			hashtags: [],
			posts: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.search({
			host: "mastodon.social",
			query: "Gargron",
			type: "accounts",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/search");
		expect(url.searchParams.get("query")).toBe("Gargron");
		expect(url.searchParams.get("type")).toBe("accounts");
	});

	it("calls GET /v1/mastodon/servers/{host} with include", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", server: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.getServer({
			host: "mastodon.social",
			include: ["rules", "about"],
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/servers/mastodon.social");
		expect(url.searchParams.get("include")).toBe("rules,about");
	});

	it("calls GET /v1/mastodon/servers/{host}/activity", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", weeks: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listServerActivity({ host: "mastodon.social" });
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/servers/mastodon.social/activity");
	});

	it("calls GET /v1/mastodon/servers/{host}/peers with a filter", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", peers: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listServerPeers({
			host: "mastodon.social",
			q: "photography",
			limit: 500,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/servers/mastodon.social/peers");
		expect(url.searchParams.get("q")).toBe("photography");
		expect(url.searchParams.get("limit")).toBe("500");
	});

	it("calls GET /v1/mastodon/servers/{host}/emojis with its page", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			totalEmojis: 0,
			emojis: [],
			page: { hasMore: false, nextCursor: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listServerEmojis({
			host: "mastodon.social",
			limit: 50,
			cursor: "eyJvIjo1MCwiZCI6InBhcnR5In0",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/servers/mastodon.social/emojis");
		expect(url.searchParams.get("limit")).toBe("50");
		expect(url.searchParams.get("cursor")).toBe("eyJvIjo1MCwiZCI6InBhcnR5In0");
	});

	it("calls GET /v1/mastodon/servers/{host}/blocks", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", blocks: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.mastodon.listServerBlocks({ host: "mastodon.social" });
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/mastodon/servers/mastodon.social/blocks");
	});
});

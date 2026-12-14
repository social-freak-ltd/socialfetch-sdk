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

function urlOf(fetchMock: ReturnType<typeof vi.fn>): string {
	return String(fetchMock.mock.calls[0]?.[0]);
}

describe("SocialFetchDevToResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/dev-to/article with an id", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", article: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.getArticle({ id: 207638 });
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/article?id=207638");
	});

	it("calls GET /v1/dev-to/articles with a tag", async () => {
		const fetchMock = stubFetch({ articles: [], page: {} });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listArticles({ tag: "rust", limit: 5 });
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/dev-to/articles?");
		expect(url).toContain("tag=rust");
		expect(url).toContain("limit=5");
	});

	it("calls GET /v1/dev-to/articles/search with the query", async () => {
		const fetchMock = stubFetch({
			query: "typescript",
			articles: [],
			page: {},
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.searchArticles({ query: "typescript", top: 7 });
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/dev-to/articles/search?");
		expect(url).toContain("query=typescript");
		expect(url).toContain("top=7");
	});

	it("calls GET /v1/dev-to/article/comments with an article id", async () => {
		const fetchMock = stubFetch({
			comments: [],
			topLevelCount: 0,
			page: {},
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listArticleComments({ articleId: 207638 });
		expect(urlOf(fetchMock)).toContain(
			"/v1/dev-to/article/comments?articleId=207638",
		);
	});

	it("calls GET /v1/dev-to/comment with a comment id", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			comment: null,
			replies: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.getComment({ id: "3jnm7" });
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/comment?id=3jnm7");
	});

	it("calls GET /v1/dev-to/article/details with a URL", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			listedOnSite: true,
			details: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.getArticleDetails({
			url: "https://dev.to/lydiahallie/javascript-visualized-event-loop-3dif",
		});
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/article/details?");
		expect(urlOf(fetchMock)).toContain("url=https%3A%2F%2Fdev.to%2F");
	});

	it("calls GET /v1/dev-to/user with a username", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", user: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.getUser({ username: "ben" });
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/user?username=ben");
	});

	it("calls GET /v1/dev-to/user/profile with a username", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			listedOnSite: true,
			profile: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.getUserProfile({ username: "heyitsjem" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/dev-to/user/profile?username=heyitsjem",
		);
	});

	it("calls GET /v1/dev-to/organization with a username", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			organization: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.getOrganization({ username: "devteam" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/dev-to/organization?username=devteam",
		);
	});

	it("calls GET /v1/dev-to/organization/members with a username", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			members: [],
			page: {},
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listOrganizationMembers({
			username: "mlh",
			limit: 10,
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/dev-to/organization/members?");
		expect(url).toContain("username=mlh");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/dev-to/organizations with a page", async () => {
		const fetchMock = stubFetch({ organizations: [], page: {} });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listOrganizations({ page: 2 });
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/organizations?page=2");
	});

	it("calls GET /v1/dev-to/tags with a page", async () => {
		const fetchMock = stubFetch({ tags: [], page: {} });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listTags({ page: 2 });
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/tags?page=2");
	});

	it("calls GET /v1/dev-to/tag with a name", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", tag: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.getTag({ name: "javascript" });
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/tag?name=javascript");
	});

	it("calls GET /v1/dev-to/podcast/episodes with a podcast", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			episodes: [],
			page: {},
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listPodcastEpisodes({ podcast: "codenewbie" });
		expect(urlOf(fetchMock)).toContain(
			"/v1/dev-to/podcast/episodes?podcast=codenewbie",
		);
	});

	it("calls GET /v1/dev-to/podcast/episode with a path", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			episode: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.getPodcastEpisode({
			path: "/codenewbie/s27e8-learning-ai-matt-eland",
		});
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/podcast/episode?");
		expect(urlOf(fetchMock)).toContain(
			"path=%2Fcodenewbie%2Fs27e8-learning-ai-matt-eland",
		);
	});

	it("calls GET /v1/dev-to/videos with a page", async () => {
		const fetchMock = stubFetch({ videos: [], page: {} });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listVideos({ page: 2 });
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/videos?page=2");
	});

	it("calls GET /v1/dev-to/trends with a page", async () => {
		const fetchMock = stubFetch({ trends: [], page: {} });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listTrends({ page: 2 });
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/trends?page=2");
	});

	it("calls GET /v1/dev-to/trend with an id and include", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			trend: null,
			articles: null,
			page: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.getTrend({
			id: 243,
			include: "articles",
			page: 2,
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/dev-to/trend?");
		expect(url).toContain("id=243");
		expect(url).toContain("include=articles");
		expect(url).toContain("page=2");
	});

	it("calls GET /v1/dev-to/events with a type", async () => {
		const fetchMock = stubFetch({ events: [], total: 0 });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listEvents({ type: "live_stream" });
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/events?type=live_stream");
	});

	it("calls GET /v1/dev-to/feed with a window", async () => {
		const fetchMock = stubFetch({ window: "week", cards: [], page: {} });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listFeed({ window: "week", page: 2 });
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/dev-to/feed?");
		expect(url).toContain("window=week");
		expect(url).toContain("page=2");
	});

	it("calls GET /v1/dev-to/communities without params", async () => {
		const fetchMock = stubFetch({ communities: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.devTo.listCommunities();
		expect(urlOf(fetchMock)).toContain("/v1/dev-to/communities");
		expect(urlOf(fetchMock)).not.toContain("?");
	});
});

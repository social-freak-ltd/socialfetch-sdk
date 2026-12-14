import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const WORLD_TOPIC_ID =
	"CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx1YlY4U0FtVnVHZ0pWVXlnQVAB";
const WORLD_STORY_ID =
	"CAAqNggKIjBDQklTSGpvSmMzUnZjbmt0TXpZd1NoRUtEd2ktbmFDbUVoSGxXMm5nd1dFN2ZDZ0FQAQ";
const REUTERS_PUBLICATION_ID =
	"CAAqJQgKIh9DQklTRVFnTWFnMEtDM0psZFhSbGNuTXVZMjl0S0FBUAE";
const OPENAI_ARTICLE_ID =
	"CBMitgFBVV95cUxPY0RKYkJfbFhrMGhDQlhSMHlxUEF6dGdjbDZPc0tYeU9hNEZGQVlEeXZuTlZZa1hFM0hwcE9ZUmFNUFd0ZERES1hkQjJkU0J4OF9WdmJ4dU5mY2xpM3kzWkYxbmFCNDQ0amVYTUdZakdCYkRLaFF3TnV3UERrVTFIYWRCUUNJV2NuOVlRRTZmd2MwSFdFd0JZejhoaWczQno0emxKVFBFSFNYR0h5ODktNHZyOEU3UQ";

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

function urlOf(fetchMock: ReturnType<typeof stubFetch>): string {
	return String(fetchMock.mock.calls[0]?.[0]);
}

describe("SocialFetchGoogleNewsResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/google-news/search with the query, window and edition", async () => {
		const fetchMock = stubFetch({ articles: [], page: { hasMore: false } });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.googleNews.search({
			query: "openai",
			when: "7d",
			language: "en-US",
			country: "US",
		});
		expect(result.ok).toBe(true);
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/google-news/search");
		expect(url).toContain("query=openai");
		expect(url).toContain("when=7d");
		expect(url).toContain("language=en-US");
		expect(url).toContain("country=US");
	});

	it("calls GET /v1/google-news/top-stories with the edition", async () => {
		const fetchMock = stubFetch({ articles: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.listTopStories({
			language: "en-GB",
			country: "GB",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/google-news/top-stories");
		expect(url).toContain("language=en-GB");
		expect(url).toContain("country=GB");
	});

	it("puts the topic id in GET /v1/google-news/topics/{topicId} and passes the tab", async () => {
		const fetchMock = stubFetch({ articles: [], topic: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.listTopicArticles({
			topicId: WORLD_TOPIC_ID,
			tab: "CAQqKggAKiYICiIgQ0JBU0Vnb0lMMjB2TURsdWJWOFNBbVZ1R2dKVlV5Z0FQAQ",
			language: "en-US",
			country: "US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain(`/v1/google-news/topics/${WORLD_TOPIC_ID}`);
		expect(url).toContain(
			"tab=CAQqKggAKiYICiIgQ0JBU0Vnb0lMMjB2TURsdWJWOFNBbVZ1R2dKVlV5Z0FQAQ",
		);
		expect(url).not.toContain("topicId=");
	});

	it("calls GET /v1/google-news/topics/resolve with a place and edition", async () => {
		const fetchMock = stubFetch({ resolved: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.resolveTopic({
			place: "London",
			language: "en-GB",
			country: "GB",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/google-news/topics/resolve");
		expect(url).toContain("place=London");
		expect(url).toContain("language=en-GB");
		expect(url).toContain("country=GB");
	});

	it("puts the story id in GET /v1/google-news/stories/{storyId}", async () => {
		const fetchMock = stubFetch({ story: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.getStory({
			storyId: WORLD_STORY_ID,
			language: "en-US",
			country: "US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain(`/v1/google-news/stories/${WORLD_STORY_ID}`);
		expect(url).toContain("country=US");
		expect(url).not.toContain("storyId=");
	});

	it("puts the publication id in GET /v1/google-news/publishers/{publicationId}", async () => {
		const fetchMock = stubFetch({ publisher: null, articles: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.listPublisherArticles({
			publicationId: REUTERS_PUBLICATION_ID,
			language: "en-US",
			country: "US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain(
			`/v1/google-news/publishers/${REUTERS_PUBLICATION_ID}`,
		);
		expect(url).not.toContain("publicationId=");
	});

	it("calls GET /v1/google-news/sections with the edition", async () => {
		const fetchMock = stubFetch({ sections: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.listSections({
			language: "de",
			country: "DE",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/google-news/sections");
		expect(url).toContain("language=de");
		expect(url).toContain("country=DE");
	});

	it("calls GET /v1/google-news/home with the edition", async () => {
		const fetchMock = stubFetch({ articles: [], sections: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.getHome({ language: "ja", country: "JP" });
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/google-news/home");
		expect(url).toContain("language=ja");
		expect(url).toContain("country=JP");
	});

	it("passes the article ids to GET /v1/google-news/articles/resolve", async () => {
		const fetchMock = stubFetch({ results: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.resolveArticles({
			ids: OPENAI_ARTICLE_ID,
			language: "en-US",
			country: "US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/google-news/articles/resolve");
		expect(url).toContain(`ids=${OPENAI_ARTICLE_ID}`);
	});

	it("calls GET /v1/google-news/suggest with the name", async () => {
		const fetchMock = stubFetch({ top: null, topics: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.suggest({
			query: "Taylor Swift",
			language: "en-US",
			country: "US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/google-news/suggest");
		expect(url).toContain("query=Taylor");
		expect(url).toContain("country=US");
	});

	it("calls GET /v1/google-news/headlines with the edition", async () => {
		const fetchMock = stubFetch({ groups: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.googleNews.listHeadlines({
			language: "en-US",
			country: "US",
		});
		const url = urlOf(fetchMock);
		expect(url).toContain("/v1/google-news/headlines");
		expect(url).toContain("language=en-US");
		expect(url).toContain("country=US");
	});
});

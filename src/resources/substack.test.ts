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

function urlOf(fetchMock: ReturnType<typeof stubFetch>): URL {
	return new URL(String(fetchMock.mock.calls[0]?.[0]));
}

function pathOf(fetchMock: ReturnType<typeof stubFetch>): string {
	return decodeURIComponent(urlOf(fetchMock).pathname);
}

describe("SocialFetchSubstackResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/substack/publications/{publication}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", publication: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.getPublication({ publication: "astralcodexten" });
		expect(pathOf(fetchMock)).toBe("/v1/substack/publications/astralcodexten");
		expect(urlOf(fetchMock).search).toBe("");
	});

	it("calls GET /v1/substack/publications/{publication}/posts with filters", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listPublicationPosts({
			publication: "astralcodexten",
			sort: "top",
			page: 1,
			limit: 5,
		});
		expect(pathOf(fetchMock)).toBe(
			"/v1/substack/publications/astralcodexten/posts",
		);
		expect(urlOf(fetchMock).searchParams.get("sort")).toBe("top");
		expect(urlOf(fetchMock).searchParams.get("page")).toBe("1");
		expect(urlOf(fetchMock).searchParams.get("limit")).toBe("5");
	});

	it("calls GET /v1/substack/publications/{publication}/posts/bodies with a cursor", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listPublicationPostBodies({
			publication: "on",
			limit: 10,
			cursor: "eyJuIjoxfQ",
		});
		expect(pathOf(fetchMock)).toBe("/v1/substack/publications/on/posts/bodies");
		expect(urlOf(fetchMock).searchParams.get("limit")).toBe("10");
		expect(urlOf(fetchMock).searchParams.get("cursor")).toBe("eyJuIjoxfQ");
	});

	it("calls GET /v1/substack/publications/{publication}/posts/index", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listPublicationPostIndex({
			publication: "www.astralcodexten.com",
		});
		expect(pathOf(fetchMock)).toBe(
			"/v1/substack/publications/www.astralcodexten.com/posts/index",
		);
	});

	it("calls GET /v1/substack/publications/{publication}/posts/search", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			results: [],
			publications: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.searchPublicationPosts({
			publication: "www.astralcodexten.com",
			query: "climate",
			page: 1,
		});
		expect(pathOf(fetchMock)).toBe(
			"/v1/substack/publications/www.astralcodexten.com/posts/search",
		);
		expect(urlOf(fetchMock).searchParams.get("query")).toBe("climate");
		expect(urlOf(fetchMock).searchParams.get("page")).toBe("1");
	});

	it("calls GET /v1/substack/publications/{publication}/recommendations", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			recommendations: [],
			top: null,
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listPublicationRecommendations({
			publication: "89120",
			limit: 5,
		});
		expect(pathOf(fetchMock)).toBe(
			"/v1/substack/publications/89120/recommendations",
		);
		expect(urlOf(fetchMock).searchParams.get("limit")).toBe("5");
	});

	it("calls GET /v1/substack/publications/{publication}/feed", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", feed: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.getPublicationFeed({ publication: "smegenavimai" });
		expect(pathOf(fetchMock)).toBe(
			"/v1/substack/publications/smegenavimai/feed",
		);
	});

	it("calls GET /v1/substack/posts/{post} with a post URL", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", post: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.getPost({
			post: "https://www.astralcodexten.com/p/holy-sht-its-real-eab",
		});
		expect(pathOf(fetchMock)).toBe(
			"/v1/substack/posts/https://www.astralcodexten.com/p/holy-sht-its-real-eab",
		);
	});

	it("calls GET /v1/substack/posts/{post}/comments with a sort", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			comments: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listPostComments({
			post: "223208969",
			sort: "newest",
		});
		expect(pathOf(fetchMock)).toBe("/v1/substack/posts/223208969/comments");
		expect(urlOf(fetchMock).searchParams.get("sort")).toBe("newest");
	});

	it("calls GET /v1/substack/posts/{post}/reactors", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			reactors: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listPostReactors({ post: "43667275" });
		expect(pathOf(fetchMock)).toBe("/v1/substack/posts/43667275/reactors");
	});

	it("calls GET /v1/substack/posts/{post}/restackers", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			restackers: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listPostRestackers({ post: "222767287" });
		expect(pathOf(fetchMock)).toBe("/v1/substack/posts/222767287/restackers");
	});

	it("calls GET /v1/substack/profiles/{handle}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", profile: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.getProfile({ handle: "dieworkwear" });
		expect(pathOf(fetchMock)).toBe("/v1/substack/profiles/dieworkwear");
	});

	it("calls GET /v1/substack/profiles/{handle}/posts with a cursor", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listProfilePosts({
			handle: "dieworkwear",
			limit: 5,
			cursor: "eyJuIjoyfQ",
		});
		expect(pathOf(fetchMock)).toBe("/v1/substack/profiles/dieworkwear/posts");
		expect(urlOf(fetchMock).searchParams.get("limit")).toBe("5");
		expect(urlOf(fetchMock).searchParams.get("cursor")).toBe("eyJuIjoyfQ");
	});

	it("calls GET /v1/substack/profiles/{handle}/notes with a type", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", items: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listProfileNotes({
			handle: "dieworkwear",
			type: "notes",
		});
		expect(pathOf(fetchMock)).toBe("/v1/substack/profiles/dieworkwear/notes");
		expect(urlOf(fetchMock).searchParams.get("type")).toBe("notes");
	});

	it("calls GET /v1/substack/profiles/{handle}/subscriptions", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			subscriptions: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listProfileSubscriptions({
			handle: "dieworkwear",
			cursor: "eyJuIjozfQ",
		});
		expect(pathOf(fetchMock)).toBe(
			"/v1/substack/profiles/dieworkwear/subscriptions",
		);
		expect(urlOf(fetchMock).searchParams.get("cursor")).toBe("eyJuIjozfQ");
	});

	it("calls GET /v1/substack/notes/{noteId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", note: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.getNote({ noteId: "378007586" });
		expect(pathOf(fetchMock)).toBe("/v1/substack/notes/378007586");
	});

	it("calls GET /v1/substack/notes/{noteId}/replies", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			replies: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listNoteReplies({ noteId: "378007586" });
		expect(pathOf(fetchMock)).toBe("/v1/substack/notes/378007586/replies");
	});

	it("calls GET /v1/substack/notes/{noteId}/restacks with a cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			restacks: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listNoteRestacks({
			noteId: "378007586",
			cursor: "eyJuIjo0fQ",
		});
		expect(pathOf(fetchMock)).toBe("/v1/substack/notes/378007586/restacks");
		expect(urlOf(fetchMock).searchParams.get("cursor")).toBe("eyJuIjo0fQ");
	});

	it("calls GET /v1/substack/search/profiles", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			profiles: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.searchProfiles({ query: "李", page: 1 });
		expect(pathOf(fetchMock)).toBe("/v1/substack/search/profiles");
		expect(urlOf(fetchMock).searchParams.get("query")).toBe("李");
		expect(urlOf(fetchMock).searchParams.get("page")).toBe("1");
	});

	it("calls GET /v1/substack/search with a cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			items: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.searchTop({
			query: "climate",
			cursor: "eyJuIjo1fQ",
		});
		expect(pathOf(fetchMock)).toBe("/v1/substack/search");
		expect(urlOf(fetchMock).searchParams.get("query")).toBe("climate");
		expect(urlOf(fetchMock).searchParams.has("dateRange")).toBe(false);
		expect(urlOf(fetchMock).searchParams.has("language")).toBe(false);
		expect(urlOf(fetchMock).searchParams.get("cursor")).toBe("eyJuIjo1fQ");
	});

	it("calls GET /v1/substack/search/publications", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			publications: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.searchPublications({
			query: "newsletter",
			page: 0,
		});
		expect(pathOf(fetchMock)).toBe("/v1/substack/search/publications");
		expect(urlOf(fetchMock).searchParams.get("query")).toBe("newsletter");
	});

	it("calls GET /v1/substack/search/podcasts", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			shows: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.searchPodcasts({
			query: "history",
			cursor: "eyJuIjo2fQ",
		});
		expect(pathOf(fetchMock)).toBe("/v1/substack/search/podcasts");
		expect(urlOf(fetchMock).searchParams.get("query")).toBe("history");
		expect(urlOf(fetchMock).searchParams.get("cursor")).toBe("eyJuIjo2fQ");
	});

	it("calls GET /v1/substack/categories with no parameters", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", categories: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listCategories();
		expect(pathOf(fetchMock)).toBe("/v1/substack/categories");
		expect(urlOf(fetchMock).search).toBe("");
	});

	it("calls GET /v1/substack/categories/{categoryId}/publications", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			publications: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listCategoryPublications({
			categoryId: 4,
			ranking: "trending",
			page: 2,
		});
		expect(pathOf(fetchMock)).toBe("/v1/substack/categories/4/publications");
		expect(urlOf(fetchMock).searchParams.get("ranking")).toBe("trending");
		expect(urlOf(fetchMock).searchParams.get("page")).toBe("2");
	});

	it("calls GET /v1/substack/notes/explore with a cursor", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			items: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listExploreNotes({ cursor: "eyJuIjo3fQ" });
		expect(pathOf(fetchMock)).toBe("/v1/substack/notes/explore");
		expect(urlOf(fetchMock).searchParams.get("cursor")).toBe("eyJuIjo3fQ");
	});

	it("calls GET /v1/substack/directory with file and page", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			entries: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.substack.listDirectory({ file: 2, page: 3, limit: 5 });
		expect(pathOf(fetchMock)).toBe("/v1/substack/directory");
		expect(urlOf(fetchMock).searchParams.get("file")).toBe("2");
		expect(urlOf(fetchMock).searchParams.get("page")).toBe("3");
		expect(urlOf(fetchMock).searchParams.get("limit")).toBe("5");
	});
});

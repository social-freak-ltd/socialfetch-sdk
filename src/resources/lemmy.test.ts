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

function firstUrl(fetchMock: ReturnType<typeof stubFetch>): string {
	return String(fetchMock.mock.calls[0]?.[0]);
}

describe("SocialFetchLemmyResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/lemmy/instance with the instance host", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", site: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.lemmy.getInstance({
			instance: "lemmy.world",
		});
		expect(result.ok).toBe(true);
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/instance");
		expect(url).toContain("instance=lemmy.world");
	});

	it("calls GET /v1/lemmy/instances with source and software", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			instances: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.listInstances({
			source: "lemmy.ur.mk",
			software: "all",
			limit: 2,
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/instances");
		expect(url).toContain("source=lemmy.ur.mk");
		expect(url).toContain("software=all");
		expect(url).toContain("limit=2");
	});

	it("calls GET /v1/lemmy/communities with scope and sort", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", communities: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.listCommunities({
			instance: "lemmy.world",
			scope: "local",
			sort: "TopAll",
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/communities");
		expect(url).toContain("instance=lemmy.world");
		expect(url).toContain("scope=local");
		expect(url).toContain("sort=TopAll");
	});

	it("calls GET /v1/lemmy/community by name", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", community: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.getCommunity({
			instance: "lemmy.world",
			name: "technology",
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/community");
		expect(url).toContain("name=technology");
	});

	it("calls GET /v1/lemmy/posts with a community filter", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.listPosts({
			instance: "lemmy.world",
			community: "technology",
			sort: "New",
			limit: 20,
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/posts");
		expect(url).toContain("community=technology");
		expect(url).toContain("sort=New");
		expect(url).toContain("limit=20");
	});

	it("calls GET /v1/lemmy/post by id", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", post: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.getPost({
			instance: "lemmy.world",
			id: 53_910_627,
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/post");
		expect(url).toContain("id=53910627");
	});

	it("calls GET /v1/lemmy/post/comments with a post id and sort", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", comments: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.listPostComments({
			instance: "lemmy.world",
			postId: 53_910_627,
			sort: "Top",
			limit: 5,
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/post/comments");
		expect(url).toContain("postId=53910627");
		expect(url).toContain("sort=Top");
	});

	it("calls GET /v1/lemmy/comments with scope and sort", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", comments: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.listComments({
			instance: "lemmy.world",
			scope: "local",
			sort: "New",
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/comments");
		expect(url).toContain("scope=local");
		expect(url).toContain("sort=New");
	});

	it("calls GET /v1/lemmy/comment by id", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", comment: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.getComment({ instance: "lemmy.ml", id: 1000 });
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/comment");
		expect(url).toContain("instance=lemmy.ml");
		expect(url).toContain("id=1000");
	});

	it("calls GET /v1/lemmy/user by username", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", user: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.getUser({
			instance: "lemmy.ml",
			username: "dessalines",
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/user");
		expect(url).toContain("username=dessalines");
	});

	it("calls GET /v1/lemmy/user/posts with a username and sort", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.listUserPosts({
			instance: "lemmy.ml",
			username: "dessalines",
			sort: "New",
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/user/posts");
		expect(url).toContain("username=dessalines");
		expect(url).toContain("sort=New");
	});

	it("calls GET /v1/lemmy/user/comments with a username and sort", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", comments: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.listUserComments({
			instance: "lemmy.world",
			username: "Rooki",
			sort: "New",
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/user/comments");
		expect(url).toContain("username=Rooki");
		expect(url).toContain("sort=New");
	});

	it("calls GET /v1/lemmy/search with query and type", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", posts: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.search({
			instance: "lemmy.world",
			query: "linux",
			type: "Posts",
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/search");
		expect(url).toContain("query=linux");
		expect(url).toContain("type=Posts");
	});

	it("calls GET /v1/lemmy/modlog with a kind", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", entries: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.lemmy.listModlog({
			instance: "lemmy.world",
			kind: "ModRemovePost",
		});
		const url = firstUrl(fetchMock);
		expect(url).toContain("/v1/lemmy/modlog");
		expect(url).toContain("kind=ModRemovePost");
	});
});

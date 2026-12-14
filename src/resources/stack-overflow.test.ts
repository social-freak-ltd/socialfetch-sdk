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

function client() {
	return new SocialFetchClient({ apiKey: "sfk_test" });
}

describe("SocialFetchStackOverflowResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/stack-overflow/questions/{questionId} with the site", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", question: null });
		const result = await client().stackOverflow.getQuestion({
			questionId: 11,
			site: "askubuntu",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/questions/11");
		expect(url).toContain("site=askubuntu");
	});

	it("passes sort and limit through GET /v1/stack-overflow/questions", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			questions: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().stackOverflow.listQuestions({
			sort: "creation",
			limit: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/questions");
		expect(url).toContain("sort=creation");
		expect(url).toContain("limit=2");
	});

	it("passes ids through GET /v1/stack-overflow/questions/batch", async () => {
		const fetchMock = stubFetch({ questions: [] });
		await client().stackOverflow.getQuestionsBatch({
			ids: "11227809,11",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/questions/batch");
		expect(url).toContain("ids=11227809");
	});

	it("passes the search filters through GET /v1/stack-overflow/questions/search", async () => {
		const fetchMock = stubFetch({
			questions: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().stackOverflow.searchQuestions({
			q: "segfault",
			limit: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/questions/search");
		expect(url).toContain("q=segfault");
		expect(url).toContain("limit=2");
	});

	it("passes the title through GET /v1/stack-overflow/questions/title-search", async () => {
		const fetchMock = stubFetch({ matches: [] });
		await client().stackOverflow.searchTitles({
			title: "parse json python",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/questions/title-search");
		expect(url).toContain("title=parse");
	});

	it("puts the question id into GET /v1/stack-overflow/questions/{questionId}/answers", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", answers: [] });
		await client().stackOverflow.listQuestionAnswers({
			questionId: 11,
			limit: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/questions/11/answers");
		expect(url).toContain("limit=2");
	});

	it("puts the post id into GET /v1/stack-overflow/posts/{postId}/comments", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", comments: [] });
		await client().stackOverflow.listPostComments({ postId: 11227902 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/posts/11227902/comments");
	});

	it("passes ids through GET /v1/stack-overflow/posts/comments", async () => {
		const fetchMock = stubFetch({ posts: [] });
		await client().stackOverflow.getPostsComments({ ids: "11,11227902" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/posts/comments");
		expect(url).toContain("ids=11");
	});

	it("puts the post id into GET /v1/stack-overflow/posts/{postId}/revisions", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", revisions: [] });
		await client().stackOverflow.listPostRevisions({ postId: 11, limit: 1 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/posts/11/revisions");
		expect(url).toContain("limit=1");
	});

	it("passes event types through GET /v1/stack-overflow/posts/{postId}/timeline", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", events: [] });
		await client().stackOverflow.listPostTimeline({
			postId: 11227902,
			types: ["history", "vote"],
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/posts/11227902/timeline");
		expect(url).toContain("types=history");
	});

	it("puts the post id into GET /v1/stack-overflow/posts/{postId}/citation", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", bibtex: null });
		await client().stackOverflow.getPostCitation({ postId: 11227809 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/posts/11227809/citation");
	});

	it("puts the member id into GET /v1/stack-overflow/users/{memberId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", user: null });
		await client().stackOverflow.getUser({ memberId: 22656 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/users/22656");
	});

	it("passes ids through GET /v1/stack-overflow/users/batch", async () => {
		const fetchMock = stubFetch({ users: [] });
		await client().stackOverflow.getUsersBatch({ ids: "22656,1" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/users/batch");
		expect(url).toContain("ids=22656");
	});

	it("passes the name through GET /v1/stack-overflow/users/search", async () => {
		const fetchMock = stubFetch({
			users: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().stackOverflow.searchUsers({ name: "skeet", limit: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/users/search");
		expect(url).toContain("name=skeet");
	});

	it("puts the member id into GET /v1/stack-overflow/users/{memberId}/answers", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", answers: [] });
		await client().stackOverflow.listUserAnswers({
			memberId: 22656,
			limit: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/users/22656/answers");
		expect(url).toContain("limit=2");
	});

	it("puts the member id into GET /v1/stack-overflow/users/{memberId}/questions", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", questions: [] });
		await client().stackOverflow.listUserQuestions({
			memberId: 22656,
			limit: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/users/22656/questions");
		expect(url).toContain("limit=2");
	});

	it("puts the member id into GET /v1/stack-overflow/users/{memberId}/comments", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", comments: [] });
		await client().stackOverflow.listUserComments({
			memberId: 22656,
			limit: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/users/22656/comments");
		expect(url).toContain("limit=2");
	});

	it("puts the member id into GET /v1/stack-overflow/users/{memberId}/tags", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", tags: [] });
		await client().stackOverflow.listUserTags({ memberId: 22656, limit: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/users/22656/tags");
		expect(url).toContain("limit=2");
	});

	it("passes the sort through GET /v1/stack-overflow/users/{memberId}/badges", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", badges: [] });
		await client().stackOverflow.listUserBadges({
			memberId: 22656,
			sort: "awarded",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/users/22656/badges");
		expect(url).toContain("sort=awarded");
	});

	it("puts the member id into GET /v1/stack-overflow/users/{memberId}/reputation", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", events: [] });
		await client().stackOverflow.listUserReputation({
			memberId: 22656,
			limit: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/users/22656/reputation");
		expect(url).toContain("limit=2");
	});

	it("passes the sort through GET /v1/stack-overflow/tags", async () => {
		const fetchMock = stubFetch({
			tags: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().stackOverflow.listTags({ sort: "name", limit: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/tags");
		expect(url).toContain("sort=name");
		expect(url).toContain("limit=2");
	});

	it("puts the tag into GET /v1/stack-overflow/tags/{tag} and passes include", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", tag: null });
		await client().stackOverflow.getTag({ tag: "python", include: ["wiki"] });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/tags/python");
		expect(url).toContain("include=wiki");
	});

	it("passes limit through GET /v1/stack-overflow/sites", async () => {
		const fetchMock = stubFetch({
			sites: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().stackOverflow.listSites({ limit: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stack-overflow/sites");
		expect(url).toContain("limit=2");
	});
});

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

const ACCOUNT = "1195230310";
const POST = "5365286204084354";
const COMMENT = "5365287278876193";

describe("SocialFetchWeiboResource", () => {
	it("gets a profile at GET /v1/weibo/profiles/{profileId}", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).weibo.getProfile({
			profileId: ACCOUNT,
		});
		expect(result.ok).toBe(true);
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/weibo/profiles/${ACCOUNT}`,
		);
	});

	it("lists a profile's posts", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).weibo.listProfilePosts({ profileId: ACCOUNT });
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/weibo/profiles/${ACCOUNT}/posts`,
		);
	});

	it("gets a post, encoding a link passed as the id", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).weibo.getPost({ postId: POST });
		expect(requestUrl(fetchMock).pathname).toBe(`/v1/weibo/posts/${POST}`);
		const link = "https://weibo.com/1195230310/Rrookh8wG";
		const linkMock = stubFetch();
		await clientWith(linkMock).weibo.getPost({ postId: link });
		expect(requestUrl(linkMock).pathname).toBe(
			`/v1/weibo/posts/${encodeURIComponent(link)}`,
		);
	});

	it("lists a post's comments", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).weibo.listPostComments({ postId: POST });
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/weibo/posts/${POST}/comments`,
		);
	});

	it("lists a comment's replies", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).weibo.listCommentReplies({
			commentId: COMMENT,
		});
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/weibo/comments/${COMMENT}/replies`,
		);
	});

	it("searches posts with Chinese text intact, sending sort only when given", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).weibo.searchPosts({
			query: "苹果",
			sort: "recent",
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/weibo/search/posts");
		expect(url.searchParams.get("query")).toBe("苹果");
		expect(url.searchParams.get("sort")).toBe("recent");
		const bare = stubFetch();
		await clientWith(bare).weibo.searchPosts({ query: "苹果" });
		expect(requestUrl(bare).searchParams.has("sort")).toBe(false);
	});

	it("searches accounts", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).weibo.searchProfiles({ query: "NASA" });
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/weibo/search/profiles");
		expect(url.searchParams.get("query")).toBe("NASA");
	});

	it("lists the hot-search topics with no parameters", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).weibo.listTrending();
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/weibo/trending");
		expect(url.search).toBe("");
	});
});

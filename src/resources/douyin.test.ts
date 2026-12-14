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

const SEC_UID = "MS4wLjABAAAA5LE5fb8MvFq4oU8t-ZA4ENG2fLsaSUvkWu16F9MeGkw";
const VIDEO = "https://www.douyin.com/video/7687419490820295970";

describe("SocialFetchDouyinResource", () => {
	it("gets a profile at GET /v1/douyin/profiles/{secUid}", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).douyin.getProfile({
			secUid: SEC_UID,
		});
		expect(result.ok).toBe(true);
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/douyin/profiles/${SEC_UID}`,
		);
	});

	it("lists a creator's videos", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).douyin.listProfileVideos({ secUid: SEC_UID });
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/douyin/profiles/${SEC_UID}/videos`,
		);
	});

	it("gets a video by link at GET /v1/douyin/videos", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).douyin.getVideo({ url: VIDEO });
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/douyin/videos");
		expect(url.searchParams.get("url")).toBe(VIDEO);
	});

	it("lists a video's comments with its cursor", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).douyin.listVideoComments({
			url: VIDEO,
			cursor: "c1",
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/douyin/videos/comments");
		expect(url.searchParams.get("url")).toBe(VIDEO);
		expect(url.searchParams.get("cursor")).toBe("c1");
	});

	it("gets the hot search board at GET /v1/douyin/trending", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).douyin.getTrending();
		expect(requestUrl(fetchMock).pathname).toBe("/v1/douyin/trending");
	});
});

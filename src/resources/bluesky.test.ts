import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalBlueskyProfileJson = {
	data: {
		lookupStatus: "found",
		profile: {
			platform: "bluesky",
			handle: "espn.com",
			displayName: "ESPN",
			bio: null,
			avatarUrl: null,
			verified: false,
			profileUrl: "https://bsky.app/profile/espn.com",
			platformUserId: "did:plc:x7d6j54pm22ufehkes6jo4jf",
			createdAt: null,
		},
		metrics: { followers: 1, following: 0, posts: 0 },
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchBlueskyResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getProfile encodes handle in path", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalBlueskyProfileJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.bluesky.getProfile({ handle: "espn.com" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/bluesky/profiles/");
		expect(url).toContain(encodeURIComponent("espn.com"));
	});

	it("getProfilePosts encodes handle and optional query", async () => {
		const minimalPostsJson = {
			data: {
				lookupStatus: "found",
				posts: [],
				page: { nextCursor: null, hasMore: false },
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalPostsJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.bluesky.getProfilePosts({
			handle: "espn.com",
			cursor: "abc",
			userId: "did:plc:x7d6j54pm22ufehkes6jo4jf",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/bluesky/profiles/");
		expect(url).toContain("/posts");
		expect(url).toContain("cursor=abc");
		expect(url).toContain("userId=");
	});

	it("getPost sends url query", async () => {
		const minimalPostJson = {
			data: {
				lookupStatus: "found",
				post: {
					id: "at://did:plc:x/app.bsky.feed.post/abc",
					cid: null,
					url: "https://bsky.app/profile/espn.com/post/abc",
					text: "hi",
					createdAt: null,
					indexedAt: null,
				},
				author: null,
				metrics: null,
				embed: null,
				replies: [],
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalPostJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.bluesky.getPost({
			url: "https://bsky.app/profile/espn.com/post/abc",
		});

		expect(result.ok).toBe(true);
		const reqUrl = fetchMock.mock.calls[0]?.[0] as string;
		expect(reqUrl).toContain("/v1/bluesky/posts");
		expect(reqUrl).toContain("url=");
	});
});

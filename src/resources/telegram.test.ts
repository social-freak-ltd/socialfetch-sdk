import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalChannelJson = {
	data: {
		lookupStatus: "found",
		entity: {
			entityType: "channel",
			title: "Test",
			description: null,
			subscriberCount: 100,
			memberCount: null,
			onlineCount: null,
			avatarUrl: null,
			isVerified: false,
			handle: "durov",
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchTelegramResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getChannel encodes handle in path", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalChannelJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.telegram.getChannel({ handle: "durov" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/telegram/channels/");
		expect(url).toContain("durov");
	});

	it("getChannelPost encodes handle and postId in path", async () => {
		const minimalPostJson = {
			data: {
				lookupStatus: "found",
				post: {
					postId: "93",
					text: "hi",
					date: null,
					views: null,
					forwardedFrom: null,
					replyTo: null,
					photoUrls: [],
					videoUrl: null,
					reactions: [],
				},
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
		const result = await client.telegram.getChannelPost({
			handle: "Premiumoji",
			postId: "93",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/telegram/channels/Premiumoji/posts/93");
	});

	it("getChannelPosts encodes handle and optional cursor query", async () => {
		const minimalPostsJson = {
			data: {
				lookupStatus: "found",
				posts: [],
				page: { hasMore: false, nextCursor: null },
				nextCursor: null,
				hasMore: false,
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
		const result = await client.telegram.getChannelPosts({
			handle: "durov",
			cursor: "abc",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/telegram/channels/durov/posts");
		expect(url).toContain("cursor=abc");
	});
});

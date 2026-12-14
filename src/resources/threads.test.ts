import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalThreadsJson = {
	data: {
		lookupStatus: "found",
		profile: {
			platform: "threads",
			handle: "h",
			displayName: "D",
			bio: null,
			avatarUrl: null,
			verified: false,
			profileUrl: "https://www.threads.net/@h",
			privateAccount: false,
		},
		metrics: { followers: 1 },
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchThreadsResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getProfile encodes handle in path", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalThreadsJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.threads.getProfile({ handle: "user@name" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/threads/profiles/");
		expect(url).toContain(encodeURIComponent("user@name"));
	});

	it("getProfilePosts encodes handle and optional trim query", async () => {
		const minimalPostsJson = {
			data: {
				lookupStatus: "found",
				posts: [],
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
		const result = await client.threads.getProfilePosts({
			handle: "user@name",
			trim: true,
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/threads/profiles/");
		expect(url).toContain(encodeURIComponent("user@name"));
		expect(url).toContain("/posts");
		expect(url).toContain("trim=true");
	});

	it("getPost sends url and optional trim as query params", async () => {
		const minimalPostJson = {
			data: {
				lookupStatus: "found",
				post: {
					id: "1",
					shortcode: "ABC",
					url: "https://www.threads.net/@z/post/ABC",
					caption: null,
					createdAt: "1970-01-01T00:00:01.000Z",
					takenAt: 1,
				},
				author: {
					platform: "threads",
					handle: "z",
					verified: false,
				},
				metrics: null,
				media: null,
				threadItems: [],
				replies: [],
				relatedPosts: [],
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
		const postUrl = "https://www.threads.net/@z/post/ABC";
		const result = await client.threads.getPost({
			url: postUrl,
			trim: true,
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/threads/posts");
		expect(url).toContain(`url=${encodeURIComponent(postUrl)}`);
		expect(url).toContain("trim=true");
	});

	it("searchUsers sends query as a query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "shams",
						totalUsers: 0,
						users: [],
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.threads.searchUsers({ query: "shams test" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/threads/users/search");
		const parsed = new URL(url);
		expect(parsed.searchParams.get("query")).toBe("shams test");
	});

	it("search sends query, dates, and trim as query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "basketball",
						totalResults: 0,
						posts: [],
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.threads.search({
			query: "basketball",
			startDate: "2026-01-01",
			endDate: "2026-01-01",
			trim: true,
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/threads/search");
		const parsed = new URL(url);
		expect(parsed.searchParams.get("query")).toBe("basketball");
		expect(parsed.searchParams.get("startDate")).toBe("2026-01-01");
		expect(parsed.searchParams.get("endDate")).toBe("2026-01-01");
		expect(parsed.searchParams.get("trim")).toBe("true");
	});
});

import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalInstagramPostsJson = {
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

const minimalInstagramJson = {
	data: {
		lookupStatus: "found",
		profile: {
			platform: "instagram",
			handle: "h",
			displayName: "D",
			bio: null,
			avatarUrl: null,
			verified: false,
			profileUrl: "https://www.instagram.com/h/",
			privateAccount: false,
		},
		metrics: { followers: 1, following: 2, posts: 3 },
		recentPosts: [],
		relatedProfiles: [],
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalInstagramBasicJson = {
	data: {
		lookupStatus: "found",
		profile: {
			platform: "instagram",
			platformUserId: "314216",
			handle: "zuck",
			displayName: "Mark Zuckerberg",
			bio: null,
			avatarUrl: null,
			verified: true,
			profileUrl: "https://www.instagram.com/zuck/",
			privateAccount: false,
		},
		metrics: { followers: 1, following: 2, posts: 3 },
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchInstagramResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getProfile encodes handle in path", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalInstagramJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getProfile({ handle: "user@name" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/profiles/");
		expect(url).toContain(encodeURIComponent("user@name"));
	});

	it("getBasicProfile encodes userId in path", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalInstagramBasicJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getBasicProfile({ userId: "314216" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/profiles/");
		expect(url).toContain("314216");
		expect(url).toContain("/basic");
	});

	it("getProfilePosts encodes handle and passes cursor query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalInstagramPostsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getProfilePosts({
			handle: "user@name",
			cursor: "next-page-token",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/profiles/");
		expect(url).toContain(encodeURIComponent("user@name"));
		expect(url).toContain("/posts");
		expect(url).toContain("cursor=next-page-token");
	});

	it("getProfileTaggedPosts encodes userId and passes cursor query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalInstagramPostsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getProfileTaggedPosts({
			userId: "325734299",
			cursor: "next-page-token",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/profiles/");
		expect(url).toContain("325734299");
		expect(url).toContain("/tagged-posts");
		expect(url).toContain("cursor=next-page-token");
	});

	it("getProfileHighlights encodes handle in path", async () => {
		const minimalHighlightsJson = {
			data: {
				lookupStatus: "found" as const,
				highlights: [],
				page: { nextCursor: null, hasMore: false },
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalHighlightsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getProfileHighlights({
			handle: "user@name",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/profiles/");
		expect(url).toContain(encodeURIComponent("user@name"));
		expect(url).toContain("/highlights");
		expect(url).not.toContain("cursor=");
	});

	it("getProfileHighlightsV2 calls /v2/instagram/profiles/{profile}/highlights with the profile encoded and no query", async () => {
		const highlightsJson = {
			data: {
				lookupStatus: "found" as const,
				highlights: [],
				page: {
					kind: "cursor",
					nextCursor: null,
					hasMore: false,
					returnedCount: 0,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(highlightsJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getProfileHighlightsV2({
			profile: "@nasa",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.highlights).toEqual([]);
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/profiles/${encodeURIComponent("@nasa")}/highlights`,
		);
		expect(url.search).toBe("");
	});

	it("getProfileStoriesV2 calls /v2/instagram/profiles/{profile}/stories and returns the stories as media", async () => {
		const storiesJson = {
			data: {
				lookupStatus: "found" as const,
				media: [],
				page: {
					kind: "cursor",
					nextCursor: null,
					hasMore: false,
					returnedCount: 0,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(storiesJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getProfileStoriesV2({
			profile: "528817151",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.media).toEqual([]);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/profiles/528817151/stories");
		expect(url.search).toBe("");
	});

	it("getHighlightV2 calls /v2/instagram/highlights/{highlightId} and returns the highlight with its media", async () => {
		const highlightJson = {
			data: { lookupStatus: "not_found" as const, highlight: null, media: [] },
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(highlightJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getHighlightV2({
			highlightId: "17929440964811872",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.highlight).toBeNull();
		expect(result.value.data.media).toEqual([]);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/highlights/17929440964811872");
		expect(url.search).toBe("");
	});

	it("getProfileV2 calls /v2/instagram/profiles/{profile} with the include list", async () => {
		const profileJson = {
			data: {
				lookupStatus: "not_found" as const,
				profile: null,
				recentMedia: null,
				about: null,
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(profileJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getProfileV2({
			profile: "@nike",
			include: ["recentMedia", "about"],
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("not_found");
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/profiles/${encodeURIComponent("@nike")}`,
		);
		expect(url.searchParams.get("include")).toBe("recentMedia,about");
	});

	it("getProfileV2 sends no include when none is asked for", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "not_found",
						profile: null,
						recentMedia: null,
						about: null,
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.instagram.getProfileV2({ profile: "13460080" });
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/profiles/13460080");
		expect(url.search).toBe("");
	});

	it("getMediaV2 calls /v2/instagram/media/{media} with the identifier encoded and no query", async () => {
		const mediaJson = {
			data: { lookupStatus: "not_found" as const, media: null, files: null },
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(mediaJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getMediaV2({
			media: "https://www.instagram.com/reel/DePzV26vLFB/",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("not_found");
		expect(result.value.data.media).toBeNull();
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/media/${encodeURIComponent("https://www.instagram.com/reel/DePzV26vLFB/")}`,
		);
		expect(url.search).toBe("");
	});

	it("getMediaV2 sends include=files and reads the hosted files", async () => {
		const mediaJson = {
			data: {
				lookupStatus: "not_found" as const,
				media: null,
				files: [
					{
						url: "https://media.example.com/m/a.jpg",
						type: "image" as const,
						expiresAt: "2027-01-13T09:12:44.000Z",
					},
				],
			},
			meta: { requestId: "r", creditsCharged: 11, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(mediaJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getMediaV2({
			media: "DePzV26vLFB",
			include: ["files"],
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.files?.[0]?.type).toBe("image");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/media/DePzV26vLFB");
		expect(url.searchParams.get("include")).toBe("files");
	});

	it("listMediaCommentsV2 calls /v2/instagram/media/{media}/comments with the identifier encoded and sort and cursor as query", async () => {
		const commentsJson = {
			data: {
				lookupStatus: "found" as const,
				comments: [
					{
						id: "18062038283402944",
						text: "Nice one",
						createdAt: "2026-10-14T16:38:43.000Z",
						author: null,
						likeCount: 4,
						replyCount: null,
						isPinned: null,
						isByOwner: null,
						isLikedByOwner: null,
					},
				],
				page: {
					kind: "cursor" as const,
					nextCursor: "c2",
					hasMore: true,
					start: null,
					page: null,
					count: null,
					returnedCount: 1,
					total: null,
					totalPages: null,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(commentsJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.listMediaCommentsV2({
			media: "https://www.instagram.com/reel/DePzV26vLFB/",
			sort: "newest",
			cursor: "c1",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.comments[0]?.id).toBe("18062038283402944");
		expect(result.value.data.page.nextCursor).toBe("c2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/media/${encodeURIComponent("https://www.instagram.com/reel/DePzV26vLFB/")}/comments`,
		);
		expect(url.searchParams.get("sort")).toBe("newest");
		expect(url.searchParams.get("cursor")).toBe("c1");
	});

	it("listMediaCommentsV2 sends no query for a first page in the default order", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "not_found",
						comments: [],
						page: {
							kind: "cursor",
							nextCursor: null,
							hasMore: false,
							start: null,
							page: null,
							count: null,
							returnedCount: 0,
							total: null,
							totalPages: null,
						},
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.listMediaCommentsV2({
			media: "DePzV26vLFB",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("not_found");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/media/DePzV26vLFB/comments");
		expect(url.search).toBe("");
	});

	it("listCommentRepliesV2 calls /v2/instagram/media/{media}/comments/{commentId}/replies and passes the cursor", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						comments: [],
						page: {
							kind: "cursor",
							nextCursor: null,
							hasMore: false,
							start: null,
							page: null,
							count: null,
							returnedCount: 0,
							total: null,
							totalPages: null,
						},
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.listCommentRepliesV2({
			media: "DePzV26vLFB",
			commentId: "18357739894223089",
			cursor: "c1",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("found");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			"/v2/instagram/media/DePzV26vLFB/comments/18357739894223089/replies",
		);
		expect(url.searchParams.get("cursor")).toBe("c1");
		expect(url.searchParams.get("commentId")).toBeNull();
	});

	it("getMediaTranscriptV2 calls /v2/instagram/media/{media}/transcript with the identifier encoded and no query", async () => {
		const transcriptJson = {
			data: {
				lookupStatus: "found" as const,
				transcript: {
					language: null,
					text: "I see the trolls. I hear the chatter.",
					segments: null,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(transcriptJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getMediaTranscriptV2({
			media: "https://www.instagram.com/reel/DePzV26vLFB/",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("found");
		expect(result.value.data.transcript?.text).toBe(
			"I see the trolls. I hear the chatter.",
		);
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/media/${encodeURIComponent("https://www.instagram.com/reel/DePzV26vLFB/")}/transcript`,
		);
		expect(url.search).toBe("");
	});

	it("getMediaTranscriptV2 returns a null transcript for a post that was not found", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", transcript: null },
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getMediaTranscriptV2({
			media: "DePzV26vLFB",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.transcript).toBeNull();
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/media/DePzV26vLFB/transcript");
	});

	it("listProfileMediaV2 calls /v2/instagram/profiles/{profile}/media with the tab and cursor", async () => {
		const pageJson = {
			data: {
				lookupStatus: "found" as const,
				media: [],
				page: {
					kind: "cursor" as const,
					nextCursor: null,
					hasMore: false,
					start: null,
					page: null,
					count: null,
					returnedCount: 0,
					total: null,
					totalPages: null,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(pageJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.listProfileMediaV2({
			profile: "@nike",
			tab: "reels",
			cursor: "h1.abc",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("found");
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/profiles/${encodeURIComponent("@nike")}/media`,
		);
		expect(url.searchParams.get("tab")).toBe("reels");
		expect(url.searchParams.get("cursor")).toBe("h1.abc");
	});

	it("listProfileMediaV2 sends no query when only the profile is given", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", media: [], page: {} },
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.instagram.listProfileMediaV2({ profile: "13460080" });
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/profiles/13460080/media");
		expect(url.search).toBe("");
	});

	it("listProfileFollowersV2 calls /v2/instagram/profiles/{profile}/followers with the cursor", async () => {
		const pageJson = {
			data: {
				lookupStatus: "found" as const,
				accounts: [],
				sampled: false,
				page: {
					kind: "cursor" as const,
					nextCursor: null,
					hasMore: false,
					start: null,
					page: null,
					count: null,
					returnedCount: 0,
					total: null,
					totalPages: null,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(pageJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.listProfileFollowersV2({
			profile: "@nike",
			cursor: "h1.abc",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.accounts).toEqual([]);
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/profiles/${encodeURIComponent("@nike")}/followers`,
		);
		expect(url.searchParams.get("cursor")).toBe("h1.abc");
	});

	it("listProfileFollowersV2 sends no query when only the profile is given", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "not_found",
						accounts: [],
						sampled: false,
						page: {},
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.instagram.listProfileFollowersV2({ profile: "13460080" });
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/profiles/13460080/followers");
		expect(url.search).toBe("");
	});

	it("searchProfileFollowersV2 calls /v2/instagram/profiles/{profile}/followers/search with the query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "not_found",
						accounts: [],
						sampled: false,
						page: {},
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.instagram.searchProfileFollowersV2({
			profile: "@nike",
			query: "cristiano",
		});
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/profiles/${encodeURIComponent("@nike")}/followers/search`,
		);
		expect(url.searchParams.get("query")).toBe("cristiano");
	});

	it("searchProfileFollowingV2 calls /v2/instagram/profiles/{profile}/following/search with the query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", accounts: [], page: {} },
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.instagram.searchProfileFollowingV2({
			profile: "@nike",
			query: "nikefootball",
		});
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/profiles/${encodeURIComponent("@nike")}/following/search`,
		);
		expect(url.searchParams.get("query")).toBe("nikefootball");
	});

	it("listMediaLikersV2 calls /v2/instagram/media/{media}/likers with no query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", accounts: [], page: {} },
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.instagram.listMediaLikersV2({ media: "DePzV26vLFB" });
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/media/DePzV26vLFB/likers");
		expect(url.search).toBe("");
	});

	it("listCommentLikersV2 calls /v2/instagram/media/{media}/comments/{commentId}/likers and passes the cursor", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found", accounts: [], page: {} },
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.listCommentLikersV2({
			media: "DePzV26vLFB",
			commentId: "18357739894223089",
			cursor: "h1.c",
		});
		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("found");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			"/v2/instagram/media/DePzV26vLFB/comments/18357739894223089/likers",
		);
		expect(url.searchParams.get("cursor")).toBe("h1.c");
		expect(url.searchParams.get("commentId")).toBeNull();

		await client.instagram.listCommentLikersV2({
			media: "DePzV26vLFB",
			commentId: "18357739894223089",
		});
		expect(new URL(fetchMock.mock.calls[1]?.[0] as string).search).toBe("");
	});

	it("listSimilarProfilesV2 calls /v2/instagram/profiles/{profile}/similar with no query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", accounts: [], page: {} },
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.instagram.listSimilarProfilesV2({ profile: "instagram" });
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/profiles/instagram/similar");
		expect(url.search).toBe("");
	});

	it("getStoryV2 calls /v2/instagram/stories/{storyId} with a story URL encoded", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", media: null },
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getStoryV2({
			storyId: "https://www.instagram.com/stories/natgeo/4031625382102038479/",
		});
		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.media).toBeNull();
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/stories/${encodeURIComponent("https://www.instagram.com/stories/natgeo/4031625382102038479/")}`,
		);
	});

	it("listProfileFollowingV2 calls /v2/instagram/profiles/{profile}/following with the cursor", async () => {
		const pageJson = {
			data: {
				lookupStatus: "found" as const,
				accounts: [],
				page: {
					kind: "cursor" as const,
					nextCursor: null,
					hasMore: false,
					start: null,
					page: null,
					count: null,
					returnedCount: 0,
					total: null,
					totalPages: null,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(pageJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.listProfileFollowingV2({
			profile: "@nike",
			cursor: "h1.abc",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.accounts).toEqual([]);
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/profiles/${encodeURIComponent("@nike")}/following`,
		);
		expect(url.searchParams.get("cursor")).toBe("h1.abc");
	});

	it("listProfileFollowingV2 sends no query when only the profile is given", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", accounts: [], page: {} },
					meta: { requestId: "r", creditsCharged: 1, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.instagram.listProfileFollowingV2({ profile: "13460080" });
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/profiles/13460080/following");
		expect(url.search).toBe("");
	});

	it("getProfileEngagementV2 calls /v2/instagram/profiles/{profile}/engagement with the profile encoded and no query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", profile: null, audit: {} },
					meta: { requestId: "r", creditsCharged: 5, version: "v2" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getProfileEngagementV2({
			profile: "@nike",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("not_found");
		expect(result.value.meta.creditsCharged).toBe(5);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/profiles/${encodeURIComponent("@nike")}/engagement`,
		);
		expect(url.search).toBe("");
	});

	it("getHighlight encodes highlight id in path", async () => {
		const minimalHighlightJson = {
			data: {
				lookupStatus: "found" as const,
				highlight: {
					id: "17929440964811872",
					title: "GRWM chats",
					createdAt: "2026-08-01T00:00:01.000Z",
					createdAtUnix: 1,
					latestItemAt: "2026-08-01T00:00:01.000Z",
					latestItemAtUnix: 1,
					mediaCount: 1,
					cover: null,
					owner: null,
				},
				items: [],
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalHighlightJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getHighlight({
			highlightId: "17929440964811872",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/highlights/");
		expect(url).toContain("17929440964811872");
	});

	it("search calls /v1/instagram/search with query", async () => {
		const minimalSearchJson = {
			data: {
				query: "nike",
				users: [],
				hashtags: [],
				places: [],
				keywords: [],
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalSearchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.search({ query: "nike" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/search");
		expect(url).toContain("query=nike");
		expect(url).not.toContain("/search/profiles");
	});

	it("searchProfiles calls /v1/instagram/search/profiles with query and cursor", async () => {
		const minimalSearchJson = {
			data: {
				query: "fitness coach",
				profiles: [],
				totalProfiles: 0,
				page: { nextCursor: null, hasMore: false },
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalSearchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.searchProfiles({
			query: "fitness coach",
			cursor: "2",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/search/profiles");
		expect(url).toContain("query=fitness");
		expect(url).toContain("cursor=2");
	});

	it("searchReels calls /v1/instagram/search/reels with query and page", async () => {
		const minimalSearchJson = {
			data: {
				query: "dogs",
				reels: [],
				page: { currentPage: 1, nextPage: null, hasMore: false },
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalSearchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.searchReels({
			query: "dogs",
			page: 2,
			datePosted: "last-week",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/search/reels");
		expect(url).toContain("query=dogs");
		expect(url).toContain("page=2");
		expect(url).toContain("datePosted=last-week");
	});

	it("searchReelsV2 calls /v2/instagram/reels/search with query and cursor", async () => {
		const minimalSearchJson = {
			data: {
				media: [],
				page: {
					kind: "cursor",
					hasMore: false,
					nextCursor: null,
					start: null,
					page: null,
					count: null,
					returnedCount: 0,
					total: null,
					totalPages: null,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalSearchJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.searchReelsV2({
			query: "dogs",
			cursor: "h1.abc",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.page.hasMore).toBe(false);
		expect(result.value.meta.version).toBe("v2");
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v2/instagram/reels/search");
		expect(url).not.toContain("/search/reels");
		expect(url).toContain("query=dogs");
		expect(url).toContain("cursor=h1.abc");
		expect(url).not.toContain("page=");
	});

	it("searchProfilesV2 calls /v2/instagram/profiles/search with query and cursor", async () => {
		const minimalSearchJson = {
			data: {
				accounts: [
					{
						id: "13460080",
						handle: "nike",
						displayName: "Nike",
						avatarUrl: null,
						verified: true,
						privateAccount: false,
					},
				],
				page: {
					kind: "cursor",
					hasMore: false,
					nextCursor: null,
					start: null,
					page: null,
					count: null,
					returnedCount: 1,
					total: null,
					totalPages: null,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalSearchJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.searchProfilesV2({
			query: "nike",
			cursor: "h1.abc",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.accounts[0]?.handle).toBe("nike");
		expect(result.value.meta.version).toBe("v2");
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v2/instagram/profiles/search");
		expect(url).toContain("query=nike");
		expect(url).toContain("cursor=h1.abc");
	});

	it("getLocationV2 calls /v2/instagram/locations/{locationId} with the id encoded and no query", async () => {
		const locationJson = {
			data: {
				lookupStatus: "found" as const,
				location: {
					id: "3001476",
					name: "Café Du Monde",
					lat: 29.95,
					lng: -90.06,
					category: "Cafe",
					address: null,
					city: null,
					url: "https://www.instagram.com/explore/locations/3001476/",
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(locationJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getLocationV2({
			locationId: "https://www.instagram.com/explore/locations/3001476/",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.location?.name).toBe("Café Du Monde");
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe(
			`/v2/instagram/locations/${encodeURIComponent("https://www.instagram.com/explore/locations/3001476/")}`,
		);
		expect(url.search).toBe("");
	});

	it("listLocationMediaV2 calls /v2/instagram/locations/{locationId}/media with the tab and cursor", async () => {
		const pageJson = {
			data: {
				lookupStatus: "found" as const,
				media: [],
				page: {
					kind: "cursor" as const,
					nextCursor: null,
					hasMore: false,
					start: null,
					page: null,
					count: null,
					returnedCount: 0,
					total: null,
					totalPages: null,
				},
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockImplementation(
				async () => new Response(JSON.stringify(pageJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.listLocationMediaV2({
			locationId: "3001476",
			tab: "recent",
			cursor: "h1.abc",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("found");
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/locations/3001476/media");
		expect(url.searchParams.get("tab")).toBe("recent");
		expect(url.searchParams.get("cursor")).toBe("h1.abc");

		await client.instagram.listLocationMediaV2({ locationId: "3001476" });
		const bare = new URL(fetchMock.mock.calls[1]?.[0] as string);
		expect(bare.pathname).toBe("/v2/instagram/locations/3001476/media");
		expect(bare.search).toBe("");
	});

	it("searchLocationsV2 calls /v2/instagram/locations/search with the query and returns the places", async () => {
		const searchJson = {
			data: {
				locations: [
					{
						id: "384695225271379",
						name: "Times Square",
						lat: 40.75,
						lng: -73.98,
						category: null,
						address: null,
						city: "New York, New York",
						url: "https://www.instagram.com/explore/locations/384695225271379/",
					},
				],
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v2" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(searchJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.searchLocationsV2({
			query: "times square",
		});

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.locations[0]?.id).toBe("384695225271379");
		expect(result.value.meta.version).toBe("v2");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/instagram/locations/search");
		expect(url.searchParams.get("query")).toBe("times square");
	});

	it("getTrendingReels hits /v1/instagram/reels/trending with no query", async () => {
		const minimalTrendingJson = {
			data: {
				reels: [
					{
						id: "3659267353687104516",
						shortcode: "DYt13O8gLoE",
						url: "https://www.instagram.com/reel/DYt13O8gLoE/",
						caption: null,
						createdAt: "2026-01-02T18:12:11.000Z",
						takenAt: 1_767_377_531,
						thumbnailUrl: null,
						displayUrl: null,
						videoUrl: null,
						hasAudio: null,
						metrics: null,
						dimensions: null,
						owner: null,
					},
				],
				totalResults: 1,
			},
			meta: {
				requestId: "r_trending",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalTrendingJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getTrendingReels();

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/reels/trending");
		expect(url).not.toContain("?");
	});

	it("listAudioReels builds path and query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						audioId: "1392969992841787",
						reels: [],
						page: { nextCursor: null, hasMore: false },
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
		await client.instagram.listAudioReels({
			audioId: "1392969992841787",
			cursor: "12",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/audio/1392969992841787/reels");
		expect(url).toContain("cursor=12");
	});

	it.each([
		[
			"getHashtagV2",
			{ hashtag: "#coffee" },
			"/v2/instagram/hashtags/%23coffee",
			[],
		],
		[
			"listHashtagMediaV2",
			{ hashtag: "coffee", tab: "recent", cursor: "h1.abc" },
			"/v2/instagram/hashtags/coffee/media",
			["tab=recent", "cursor=h1.abc"],
		],
		[
			"searchHashtagsV2",
			{ query: "nike" },
			"/v2/instagram/hashtags/search",
			["query=nike"],
		],
		[
			"searchAudioV2",
			{ query: "espresso" },
			"/v2/instagram/audio/search",
			["query=espresso"],
		],
		[
			"getAudioV2",
			{ audioId: "29040682308951909" },
			"/v2/instagram/audio/29040682308951909",
			[],
		],
		[
			"listAudioMediaV2",
			{ audioId: "29040682308951909", cursor: "h1.abc" },
			"/v2/instagram/audio/29040682308951909/media",
			["cursor=h1.abc"],
		],
		["listTrendingReelsV2", {}, "/v2/instagram/reels/trending", []],
		[
			"getTopicV2",
			{ topic: "harry potter", cursor: "abc" },
			"/v2/instagram/topics/harry%20potter",
			["cursor=abc"],
		],
		["getTopicV2", { topic: "music" }, "/v2/instagram/topics/music", []],
	] as const)(
		"%s builds the path and query",
		async (method, params, path, query) => {
			const fetchMock = vi.fn().mockResolvedValue(
				new Response(
					JSON.stringify({
						data: {},
						meta: { requestId: "r", creditsCharged: 1, version: "v1" },
					}),
					{ status: 200 },
				),
			);
			vi.stubGlobal("fetch", fetchMock);

			const client = new SocialFetchClient({ apiKey: "k" });
			const call = client.instagram[method] as (p: unknown) => Promise<unknown>;
			await call.call(client.instagram, params);

			const url = fetchMock.mock.calls[0]?.[0] as string;
			expect(url).toContain(path);
			for (const fragment of query) expect(url).toContain(fragment);
			if (query.length === 0) expect(url).not.toContain("?");
		},
	);

	it("searchHashtags calls /v1/instagram/search/hashtags with hashtag filters", async () => {
		const minimalSearchJson = {
			data: {
				hashtag: "makeup",
				mediaType: "all",
				posts: [],
				page: { nextCursor: null, hasMore: false },
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalSearchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.searchHashtags({
			hashtag: "makeup",
			datePosted: "last-week",
			mediaType: "reels",
			cursor: "2",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/search/hashtags");
		expect(url).toContain("hashtag=makeup");
		expect(url).toContain("datePosted=last-week");
		expect(url).toContain("mediaType=reels");
		expect(url).toContain("cursor=2");
	});

	it("searchPopular calls /v1/instagram/search/popular with query and cursor", async () => {
		const minimalSearchJson = {
			data: {
				query: "basketball",
				title: null,
				totalMediaCount: null,
				description: null,
				suggestedTerms: null,
				posts: [],
				page: { nextCursor: null, hasMore: false },
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalSearchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.searchPopular({
			query: "basketball",
			cursor: "abc",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/search/popular");
		expect(url).toContain("query=basketball");
		expect(url).toContain("cursor=abc");
	});

	it("getProfileReels encodes handle and passes cursor query", async () => {
		const minimalInstagramReelsJson = {
			data: {
				lookupStatus: "found" as const,
				reels: [],
				page: { nextCursor: null, hasMore: false },
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalInstagramReelsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getProfileReels({
			handle: "user@name",
			cursor: "next-page-token",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/instagram/profiles/");
		expect(url).toContain(encodeURIComponent("user@name"));
		expect(url).toContain("/reels");
		expect(url).toContain("cursor=next-page-token");
	});

	it("getPostComments calls /v1/instagram/posts/comments with url and cursor", async () => {
		const minimalCommentsJson = {
			data: {
				lookupStatus: "found" as const,
				comments: [],
				page: { nextCursor: null, hasMore: false },
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalCommentsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const igUrl = "https://www.instagram.com/p/AbCdEfGhIjK/";
		const result = await client.instagram.getPostComments({
			url: igUrl,
			cursor: "next-cursor-token",
		});

		expect(result.ok).toBe(true);
		const requestUrl = fetchMock.mock.calls[0]?.[0] as string;
		expect(requestUrl).toContain("/v1/instagram/posts/comments");
		expect(requestUrl).toContain(`url=${encodeURIComponent(igUrl)}`);
		expect(requestUrl).toContain("cursor=next-cursor-token");
	});

	it("getPostCommentReplies calls /v1/instagram/posts/comments/replies with commentId, url, and cursor", async () => {
		const minimalRepliesJson = {
			data: {
				lookupStatus: "found" as const,
				replies: [],
				page: { nextCursor: null, hasMore: false },
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalRepliesJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const igUrl = "https://www.instagram.com/p/AbCdEfGhIjK/";
		const result = await client.instagram.getPostCommentReplies({
			commentId: "18038110327814211",
			url: igUrl,
			cursor: "next-cursor-token",
		});

		expect(result.ok).toBe(true);
		const requestUrl = fetchMock.mock.calls[0]?.[0] as string;
		expect(requestUrl).toContain("/v1/instagram/posts/comments/replies");
		expect(requestUrl).toContain(`url=${encodeURIComponent(igUrl)}`);
		expect(requestUrl).toContain("commentId=18038110327814211");
		expect(requestUrl).toContain("cursor=next-cursor-token");
	});

	it("getPostTranscript calls /v1/instagram/posts/transcript with url", async () => {
		const minimalTranscriptJson = {
			data: {
				lookupStatus: "found" as const,
				post: { url: "https://www.instagram.com/reel/DHsD6HGqJhp/" },
				transcripts: [
					{ id: "3597267389859272809", shortcode: "DHsD6HGqJhp", text: null },
				],
			},
			meta: {
				requestId: "r",
				creditsCharged: 1,
				version: "v1",
			},
		};
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalTranscriptJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const igUrl = "https://www.instagram.com/reel/DHsD6HGqJhp/";
		const result = await client.instagram.getPostTranscript({
			url: igUrl,
		});

		expect(result.ok).toBe(true);
		const requestUrl = fetchMock.mock.calls[0]?.[0] as string;
		expect(requestUrl).toContain("/v1/instagram/posts/transcript");
		expect(requestUrl).toContain(`url=${encodeURIComponent(igUrl)}`);
	});

	it("getPost calls /v1/instagram/posts with url and optional query flags", async () => {
		const minimalPostJson = {
			data: {
				lookupStatus: "not_found",
				post: null,
				owner: null,
				metrics: null,
				media: null,
				downloads: [],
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

		const igUrl = "https://www.instagram.com/p/AbCdEfGhIjK/";
		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.instagram.getPost({
			url: igUrl,
			region: "US",
			downloadMedia: true,
		});

		expect(result.ok).toBe(true);
		const requestUrl = fetchMock.mock.calls[0]?.[0] as string;
		expect(requestUrl).toContain("/v1/instagram/posts");
		expect(requestUrl).toContain(`url=${encodeURIComponent(igUrl)}`);
		expect(requestUrl).toContain("region=US");
		expect(requestUrl).toContain("downloadMedia=true");
	});
});

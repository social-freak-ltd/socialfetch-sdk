import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalTwitchProfileJson = {
	data: {
		lookupStatus: "found",
		profile: {
			platform: "twitch",
			handle: "h",
			displayName: "D",
			bio: null,
			avatarUrl: null,
			profileUrl: "https://www.twitch.tv/h",
			verified: false,
		},
		metrics: { followers: 1 },
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchTwitchResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getProfile encodes handle in path", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalTwitchProfileJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitch.getProfile({ handle: "user_name" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/twitch/profiles/");
		expect(url).toContain("user_name");
	});

	it("listProfileVideos encodes handle and optional query params", async () => {
		const minimalVideosJson = {
			data: {
				lookupStatus: "found",
				videos: [],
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
				new Response(JSON.stringify(minimalVideosJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitch.listProfileVideos({
			handle: "user_name",
			filterBy: "archive",
			sortBy: "views",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/twitch/profiles/");
		expect(url).toContain("user_name");
		expect(url).toContain("/videos");
		expect(url).toContain("filterBy=archive");
		expect(url).toContain("sortBy=views");
	});

	it("getProfileSchedule encodes handle in path", async () => {
		const minimalScheduleJson = {
			data: {
				lookupStatus: "found",
				segments: [],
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
				new Response(JSON.stringify(minimalScheduleJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.twitch.getProfileSchedule({
			handle: "user_name",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/twitch/profiles/");
		expect(url).toContain("user_name");
		expect(url).toContain("/schedule");
	});

	it("getClip sends url as a query param", async () => {
		const minimalClipJson = {
			data: {
				lookupStatus: "found",
				clip: {
					id: "1",
					url: "https://clips.twitch.tv/ExampleClip",
					title: null,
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
				new Response(JSON.stringify(minimalClipJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const clipUrl = "https://clips.twitch.tv/ExampleClip";
		const result = await client.twitch.getClip({ url: clipUrl });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/twitch/clips");
		expect(url).toContain(`url=${encodeURIComponent(clipUrl)}`);
	});
	it("getClipTranscript sends url and the AI flags to /v1/twitch/clips/transcript", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						clip: { id: "1", url: "https://clips.twitch.tv/ExampleClip" },
						transcript: "hello",
						transcriptSource: "ai",
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const clipUrl = "https://clips.twitch.tv/ExampleClip";
		const result = await client.twitch.getClipTranscript({
			url: clipUrl,
			useAiFallback: true,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/twitch/clips/transcript");
		expect(url.searchParams.get("url")).toBe(clipUrl);
		expect(url.searchParams.get("useAiFallback")).toBe("true");
	});
});

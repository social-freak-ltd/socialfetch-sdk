import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalSpotifyArtistJson = {
	data: {
		lookupStatus: "found",
		artist: {
			platform: "spotify",
			artistId: "1uNFoZAHBGtllmzznpCI3s",
			displayName: "Example Artist",
			bio: null,
			avatarUrl: null,
			profileUrl: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
			verified: false,
		},
		metrics: {
			followers: 1,
		},
		relatedArtists: [],
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchSpotifyResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	const minimalSpotifyAlbumJson = {
		data: {
			lookupStatus: "found",
			album: {
				platform: "spotify",
				albumId: "0pgrg7phBbnwGJ2HBEl9EG",
				title: "Example Album",
				albumType: "single",
				label: null,
				releaseDate: "2025-03-16T00:00:00Z",
				coverArtUrl: null,
				albumUrl: "https://open.spotify.com/album/0pgrg7phBbnwGJ2HBEl9EG",
				playable: true,
				copyright: [],
				artists: [
					{
						artistId: "14xRX3JR8H4RWh8R7V3fvZ",
						displayName: "Example Artist",
						profileUrl:
							"https://open.spotify.com/artist/14xRX3JR8H4RWh8R7V3fvZ",
					},
				],
				trackCount: 1,
				tracks: [
					{
						trackId: "abc123",
						title: "Track 1",
						trackNumber: 1,
						discNumber: 1,
						durationMs: 180000,
						explicit: false,
						artists: [
							{
								artistId: "14xRX3JR8H4RWh8R7V3fvZ",
								displayName: "Example Artist",
							},
						],
					},
				],
			},
		},
		meta: {
			requestId: "r",
			creditsCharged: 1,
			version: "v1",
		},
	};

	const minimalSpotifyTrackJson = {
		data: {
			lookupStatus: "found",
			track: {
				platform: "spotify",
				trackId: "1ITJflybJsfarsUtiBvkfK",
				title: "Example Track",
				durationMs: 180000,
				playable: true,
				trackUrl: "https://open.spotify.com/track/1ITJflybJsfarsUtiBvkfK",
			},
			album: null,
			artists: [],
		},
		meta: {
			requestId: "r",
			creditsCharged: 1,
			version: "v1",
		},
	};

	it("getArtist sends artistId as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalSpotifyArtistJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.spotify.getArtist({
			artistId: "1uNFoZAHBGtllmzznpCI3s",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/spotify/artist");
		expect(url.searchParams.get("artistId")).toBe("1uNFoZAHBGtllmzznpCI3s");
	});

	it("getAlbum sends albumId as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalSpotifyAlbumJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.spotify.getAlbum({
			albumId: "0pgrg7phBbnwGJ2HBEl9EG",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/spotify/album");
		expect(url.searchParams.get("albumId")).toBe("0pgrg7phBbnwGJ2HBEl9EG");
	});

	it("getTrack sends trackId as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalSpotifyTrackJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.spotify.getTrack({
			trackId: "1ITJflybJsfarsUtiBvkfK",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/spotify/track");
		expect(url.searchParams.get("trackId")).toBe("1ITJflybJsfarsUtiBvkfK");
	});

	it.each([
		{
			method: "search" as const,
			params: { query: "my first million" },
			path: "/v1/spotify/search",
			expected: { query: "my first million" },
		},
		{
			method: "getPodcast" as const,
			params: { podcastId: "3mliji9352UAk3XnWElnDV" },
			path: "/v1/spotify/podcast",
			expected: { podcastId: "3mliji9352UAk3XnWElnDV" },
		},
		{
			method: "listPodcastEpisodes" as const,
			params: { podcastId: "3mliji9352UAk3XnWElnDV", cursor: "50" },
			path: "/v1/spotify/podcast/episodes",
			expected: { podcastId: "3mliji9352UAk3XnWElnDV", cursor: "50" },
		},
		{
			method: "getPlaylist" as const,
			params: {
				url: "https://open.spotify.com/playlist/37i9dQZF1DX4UtSsGT1Sbe",
				cursor: undefined,
			},
			path: "/v1/spotify/playlist",
			expected: {
				url: "https://open.spotify.com/playlist/37i9dQZF1DX4UtSsGT1Sbe",
			},
		},
	])(
		"$method calls $path with its query",
		async ({ method, params, path, expected }) => {
			const fetchMock = vi.fn().mockResolvedValue(
				new Response(
					JSON.stringify({
						data: { lookupStatus: "found" },
						meta: { requestId: "r", creditsCharged: 1, version: "v1" },
					}),
					{ status: 200 },
				),
			);
			vi.stubGlobal("fetch", fetchMock);

			const client = new SocialFetchClient({ apiKey: "k" });
			const call = client.spotify[method] as (
				p: Record<string, string | undefined>,
			) => ReturnType<typeof client.spotify.search>;
			const result = await call.call(client.spotify, params);

			expect(result.ok).toBe(true);
			const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
			expect(url.pathname).toBe(path);
			expect(Object.fromEntries(url.searchParams)).toEqual(expected);
		},
	);

	it("returns an error result for a failed request", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(
				new Response(
					JSON.stringify({
						error: {
							code: "bad_request",
							message: "One of podcastId or url is required.",
							requestId: "r",
						},
					}),
					{ status: 400 },
				),
			),
		);
		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.spotify.getPodcast({});
		expect(result.ok).toBe(false);
	});
});

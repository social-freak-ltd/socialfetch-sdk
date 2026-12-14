import { afterEach, describe, expect, it, vi } from "vitest";
import appleMusicSearchOpenApi200Example from "../../test/fixtures/apple-music-search.json" with {
	type: "json",
};

import { SocialFetchClient } from "../client.js";

const minimalAppleMusicArtistJson = {
	data: {
		lookupStatus: "found",
		artist: {
			platform: "apple_music",
			artistId: "159260351",
			displayName: "Taylor Swift",
			profileUrl: "https://music.apple.com/us/artist/taylor-swift/159260351",
			artworkUrl: null,
			editorialNotes: null,
		},
		topSongs: [],
		albums: [],
		musicVideos: [],
		playlists: [],
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalAppleMusicAlbumJson = {
	data: {
		lookupStatus: "found",
		album: {
			platform: "apple_music",
			albumId: "1468058165",
			title: "Lover",
			coverArtUrl: null,
			albumUrl: "https://music.apple.com/us/album/lover/1468058165",
			artists: [
				{
					artistId: "159260351",
					displayName: "Taylor Swift",
					profileUrl:
						"https://music.apple.com/us/artist/taylor-swift/159260351",
				},
			],
			trackCount: 18,
			releaseInfo: "August 23, 2019",
			tracks: [],
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalAppleMusicTrackJson = {
	data: {
		lookupStatus: "found",
		track: {
			platform: "apple_music",
			trackId: "1468058169",
			title: "I Forgot That You Existed",
			durationMs: null,
			trackNumber: null,
			explicit: false,
			artistName: "Taylor Swift",
			albumTitle: "Lover",
			artworkUrl: null,
			previewUrl: null,
			trackUrl:
				"https://music.apple.com/us/album/i-forgot-that-you-existed/1468058165?i=1468058169",
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchAppleMusicResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getArtist sends artistId as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalAppleMusicArtistJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.appleMusic.getArtist({
			artistId: "159260351",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/apple-music/artist");
		expect(url.searchParams.get("artistId")).toBe("159260351");
	});

	it("search sends query as a query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(appleMusicSearchOpenApi200Example), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.appleMusic.search({
			query: "taylor swift",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/apple-music/search");
		expect(url.searchParams.get("query")).toBe("taylor swift");
	});

	it("getAlbum sends albumId as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalAppleMusicAlbumJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.appleMusic.getAlbum({
			albumId: "1468058165",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/apple-music/album");
		expect(url.searchParams.get("albumId")).toBe("1468058165");
	});

	it("getTrack sends trackId as query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalAppleMusicTrackJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.appleMusic.getTrack({
			trackId: "1833328840",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/apple-music/track");
		expect(url.searchParams.get("trackId")).toBe("1833328840");
	});
});

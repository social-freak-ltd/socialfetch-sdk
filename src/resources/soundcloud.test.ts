import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";
import {
	GET_v1_soundcloud_profiles_handle,
	GET_v1_soundcloud_profiles_handle_tracks,
	GET_v1_soundcloud_tracks,
	sdkOperationList,
} from "../generated/operation-registry.generated.js";

const TRACK_URL = "https://soundcloud.com/kehlanimusic/lights-on-feat-big-sean";

const minimalProfileJson = {
	data: {
		lookupStatus: "found",
		profile: {
			platform: "soundcloud",
			handle: "kehlanimusic",
			platformUserId: "51562330",
			displayName: "Kehlani",
			bio: null,
			avatarUrl: null,
			bannerUrl: null,
			profileUrl: "https://soundcloud.com/kehlanimusic",
			verified: true,
			city: null,
			countryCode: null,
			createdAt: null,
		},
		metrics: {
			followers: 1,
			following: 0,
			tracks: 0,
			playlists: 0,
			likes: 0,
			comments: 0,
			reposts: null,
		},
	},
	meta: { requestId: "r", creditsCharged: 1, version: "v1" },
};

function stubFetch(body: unknown, status = 200) {
	const fetchMock = vi
		.fn()
		.mockResolvedValue(new Response(JSON.stringify(body), { status }));
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

describe("SocialFetchSoundcloudResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("registers the SoundCloud operations", () => {
		const keys = sdkOperationList.map((op) => op.operationKey);
		expect(keys).toContain("GET /v1/soundcloud/profiles/{handle}");
		expect(keys).toContain("GET /v1/soundcloud/profiles/{handle}/tracks");
		expect(keys).toContain("GET /v1/soundcloud/tracks");
		expect(GET_v1_soundcloud_profiles_handle.method).toBe("GET");
		expect(GET_v1_soundcloud_profiles_handle_tracks.method).toBe("GET");
		expect(GET_v1_soundcloud_tracks.method).toBe("GET");
	});

	it("getProfile encodes handle in path", async () => {
		const fetchMock = stubFetch(minimalProfileJson);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.soundcloud.getProfile({
			handle: "kehlanimusic",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/soundcloud/profiles/kehlanimusic");
	});

	it("listProfileTracks builds path and cursor query", async () => {
		const fetchMock = stubFetch({
			data: {
				lookupStatus: "found",
				tracks: [],
				page: { nextCursor: null, hasMore: false },
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v1" },
		});

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.soundcloud.listProfileTracks({
			handle: "kehlanimusic",
			cursor: "abc",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/soundcloud/profiles/kehlanimusic/tracks");
		expect(url).toContain("cursor=abc");
	});

	it("listProfileTracks omits the cursor on the first page", async () => {
		const fetchMock = stubFetch({
			data: {
				lookupStatus: "found",
				tracks: [],
				page: { nextCursor: null, hasMore: false },
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v1" },
		});

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.soundcloud.listProfileTracks({ handle: "kehlanimusic" });

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).not.toContain("cursor=");
	});

	it("getTrack sends the url query", async () => {
		const fetchMock = stubFetch({
			data: { lookupStatus: "not_found", track: null },
			meta: { requestId: "r", creditsCharged: 1, version: "v1" },
		});

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.soundcloud.getTrack({ url: TRACK_URL });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/soundcloud/tracks");
		expect(url).toContain(`url=${encodeURIComponent(TRACK_URL)}`);
	});

	it("returns Result.err on an API failure", async () => {
		stubFetch(
			{
				error: {
					code: "lookup_failed",
					message: "Could not complete this lookup.",
					requestId: "r",
				},
			},
			502,
		);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.soundcloud.getProfile({
			handle: "kehlanimusic",
		});

		expect(result.ok).toBe(false);
	});
});

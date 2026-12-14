import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch(data: unknown) {
	const fetchMock = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data,
				meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

describe("SocialFetchDeezerResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/deezer/tracks/3135556 through getTrack", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getTrack({
			trackId: "3135556",
			language: "fr",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/tracks/3135556");
		expect(url).toContain("language=fr");
	});

	it("calls GET /v1/deezer/tracks/isrc/GBDUW0000059 through getTrackByIsrc", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getTrackByIsrc({ isrc: "GBDUW0000059" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/tracks/isrc/GBDUW0000059");
	});

	it("calls GET /v1/deezer/tracks through getTracks", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getTracks({ ids: "3135556,3135553" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/tracks");
		expect(url).toContain("ids=3135556");
	});

	it("calls GET /v1/deezer/tracks/3135556/lyrics through getTrackLyrics", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getTrackLyrics({ trackId: "3135556" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/tracks/3135556/lyrics");
	});

	it("calls GET /v1/deezer/albums/302127 through getAlbum", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getAlbum({
			albumId: "302127",
			language: "fr",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/albums/302127");
		expect(url).toContain("language=fr");
	});

	it("calls GET /v1/deezer/albums/upc/724384960650 through getAlbumByUpc", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getAlbumByUpc({ upc: "724384960650" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/albums/upc/724384960650");
	});

	it("calls GET /v1/deezer/albums through getAlbums", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getAlbums({ ids: "302127,6575789" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/albums");
		expect(url).toContain("ids=302127");
	});

	it("calls GET /v1/deezer/artists/27 through getArtist", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getArtist({ artistId: "27" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/artists/27");
	});

	it("calls GET /v1/deezer/artists through getArtists", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getArtists({ ids: "27,1" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/artists");
		expect(url).toContain("ids=27");
	});

	it("calls GET /v1/deezer/artists/27/top-tracks through listArtistTopTracks", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listArtistTopTracks({
			artistId: "27",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/artists/27/top-tracks");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/deezer/artists/27/albums through listArtistAlbums", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listArtistAlbums({
			artistId: "27",
			role: "main",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/artists/27/albums");
		expect(url).toContain("role=main");
	});

	it("calls GET /v1/deezer/artists/27/related through listRelatedArtists", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listRelatedArtists({ artistId: "27" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/artists/27/related");
	});

	it("calls GET /v1/deezer/artists/27/playlists through listArtistPlaylists", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listArtistPlaylists({
			artistId: "27",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/artists/27/playlists");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/deezer/artists/27/mix through getArtistMix", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getArtistMix({ artistId: "27" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/artists/27/mix");
	});

	it("calls GET /v1/deezer/artists/27/events through listArtistEvents", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listArtistEvents({
			artistId: "27",
			type: "concert",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/artists/27/events");
		expect(url).toContain("type=concert");
	});

	it("calls GET /v1/deezer/events/10980581 through getEvent", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getEvent({ eventId: "10980581" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/events/10980581");
	});

	it("calls GET /v1/deezer/events through listEvents", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listEvents({
			query: "London",
			type: "festival",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/events");
		expect(url).toContain("query=London");
	});

	it("calls GET /v1/deezer/playlists/908622995 through getPlaylist", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getPlaylist({ playlistId: "908622995" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/playlists/908622995");
	});

	it("calls GET /v1/deezer/playlists through getPlaylists", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getPlaylists({ ids: "908622995" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/playlists");
		expect(url).toContain("ids=908622995");
	});

	it("calls GET /v1/deezer/playlists/908622995/tracks through listPlaylistTracks", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listPlaylistTracks({
			playlistId: "908622995",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/playlists/908622995/tracks");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/deezer/search through search", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.search({
			query: "Daft Punk",
			type: "artist",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/search");
		expect(url).toContain("query=Daft");
	});

	it("calls GET /v1/deezer/charts through getCharts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getCharts({
			type: "tracks",
			genreId: "132",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/charts");
		expect(url).toContain("type=tracks");
	});

	it("calls GET /v1/deezer/genres through listGenres", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listGenres({ language: "fr" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/genres");
		expect(url).toContain("language=fr");
	});

	it("calls GET /v1/deezer/genres/132/artists through listGenreArtists", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listGenreArtists({ genreId: "132" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/genres/132/artists");
	});

	it("calls GET /v1/deezer/radios through listRadios", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listRadios({ genreId: "132" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/radios");
		expect(url).toContain("genreId=132");
	});

	it("calls GET /v1/deezer/radios/38305/tracks through listRadioTracks", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listRadioTracks({ radioId: "38305" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/radios/38305/tracks");
	});

	it("calls GET /v1/deezer/shows/1000702442 through getShow", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getShow({ showId: "1000702442" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/shows/1000702442");
	});

	it("calls GET /v1/deezer/shows/1000702442/episodes through listShowEpisodes", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listShowEpisodes({
			showId: "1000702442",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/shows/1000702442/episodes");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/deezer/episodes/871770701 through getEpisode", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getEpisode({ episodeId: "871770701" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/episodes/871770701");
	});

	it("calls GET /v1/deezer/stations/15202 through getStation", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getStation({ stationId: "15202" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/stations/15202");
	});

	it("calls GET /v1/deezer/pages through getPages", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getPages({ path: "channels/charts" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/pages");
		expect(url).toContain("path=channels");
	});

	it("calls GET /v1/deezer/users/753546365 through getUser", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getUser({ userId: "753546365" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/users/753546365");
	});

	it("calls GET /v1/deezer/users/753546365/playlists through listUserPlaylists", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listUserPlaylists({
			userId: "753546365",
			limit: 10,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/users/753546365/playlists");
		expect(url).toContain("limit=10");
	});

	it("calls GET /v1/deezer/users/753546365/library through listUserLibrary", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listUserLibrary({
			userId: "753546365",
			kind: "tracks",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/users/753546365/library");
		expect(url).toContain("kind=tracks");
	});

	it("calls GET /v1/deezer/users/753546365/connections through listUserConnections", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.listUserConnections({
			userId: "753546365",
			kind: "following",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/users/753546365/connections");
		expect(url).toContain("kind=following");
	});

	it("calls GET /v1/deezer/oembed through getOembed", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.deezer.getOembed({
			url: "https://www.deezer.com/track/3135556",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/deezer/oembed");
		expect(url).toContain("url=https");
	});
});

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_spotify_album_Query,
	GET_v1_spotify_album_Response,
	GET_v1_spotify_artist_Query,
	GET_v1_spotify_artist_Response,
	GET_v1_spotify_track_Query,
	GET_v1_spotify_track_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_spotify_album,
	GET_v1_spotify_artist,
	GET_v1_spotify_track,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type SpotifyArtistResponse = GET_v1_spotify_artist_Response;
export type GetSpotifyArtistParams = GET_v1_spotify_artist_Query;
export type SpotifyAlbumResponse = GET_v1_spotify_album_Response;
export type GetSpotifyAlbumParams = GET_v1_spotify_album_Query;
export type SpotifyTrackResponse = GET_v1_spotify_track_Response;
export type GetSpotifyTrackParams = GET_v1_spotify_track_Query;

const SPOTIFY_OPERATIONS = {
	search: { method: "GET", path: "/v1/spotify/search" },
	podcast: { method: "GET", path: "/v1/spotify/podcast" },
	podcastEpisodes: { method: "GET", path: "/v1/spotify/podcast/episodes" },
	playlist: { method: "GET", path: "/v1/spotify/playlist" },
} as const;

type SpotifyRecord = Record<string, unknown>;

/** The `{ data, meta }` envelope the Spotify routes answer with. */
export type SpotifyResponse<TData extends SpotifyRecord = SpotifyRecord> = {
	data: TData;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type SpotifyLookupStatus = { lookupStatus: "found" | "not_found" };
type SpotifyCursorPage = { hasMore: boolean; nextCursor: string | null };

export type SearchSpotifyParams = { query: string };
export type SpotifySearchResponse = SpotifyResponse<{
	query: string;
	tracks: SpotifyRecord[];
	artists: SpotifyRecord[];
	albums: SpotifyRecord[];
	playlists: SpotifyRecord[];
	podcasts: SpotifyRecord[];
	episodes: SpotifyRecord[];
	audiobooks: SpotifyRecord[];
}>;

export type GetSpotifyPodcastParams = { podcastId?: string; url?: string };
export type SpotifyPodcastResponse = SpotifyResponse<
	SpotifyLookupStatus & { podcast: SpotifyRecord | null }
>;

export type ListSpotifyPodcastEpisodesParams = {
	podcastId?: string;
	url?: string;
	cursor?: string;
};
export type SpotifyPodcastEpisodesResponse = SpotifyResponse<
	SpotifyLookupStatus & {
		podcastId: string | null;
		totalCount: number | null;
		episodes: SpotifyRecord[];
		page: SpotifyCursorPage;
	}
>;

export type GetSpotifyPlaylistParams = {
	playlistId?: string;
	url?: string;
	cursor?: string;
};
export type SpotifyPlaylistResponse = SpotifyResponse<
	SpotifyLookupStatus & {
		playlist: SpotifyRecord | null;
		items: SpotifyRecord[];
		page: SpotifyCursorPage;
	}
>;

function definedQuery(
	params: Record<string, string | number | boolean | undefined>,
): Record<string, string | number | boolean> {
	const query: Record<string, string | number | boolean> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value;
	}
	return query;
}

export class SocialFetchSpotifyResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getArtist(
		params: GetSpotifyArtistParams,
	): Promise<Result<SpotifyArtistResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<SpotifyArtistResponse>(
			this.config,
			GET_v1_spotify_artist.path,
			{
				method: GET_v1_spotify_artist.method,
				query,
			},
		);
	}

	getAlbum(
		params: GetSpotifyAlbumParams,
	): Promise<Result<SpotifyAlbumResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<SpotifyAlbumResponse>(
			this.config,
			GET_v1_spotify_album.path,
			{
				method: GET_v1_spotify_album.method,
				query,
			},
		);
	}

	getTrack(
		params: GetSpotifyTrackParams,
	): Promise<Result<SpotifyTrackResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<SpotifyTrackResponse>(
			this.config,
			GET_v1_spotify_track.path,
			{
				method: GET_v1_spotify_track.method,
				query,
			},
		);
	}

	/** Search Spotify for tracks, artists, albums, playlists, podcasts, episodes and audiobooks. */
	search(
		params: SearchSpotifyParams,
	): Promise<Result<SpotifySearchResponse, SocialFetchSdkError>> {
		return requestJson<SpotifySearchResponse>(
			this.config,
			SPOTIFY_OPERATIONS.search.path,
			{ method: SPOTIFY_OPERATIONS.search.method, query: definedQuery(params) },
		);
	}

	/** Get a Spotify podcast by id or podcast URL. */
	getPodcast(
		params: GetSpotifyPodcastParams,
	): Promise<Result<SpotifyPodcastResponse, SocialFetchSdkError>> {
		return requestJson<SpotifyPodcastResponse>(
			this.config,
			SPOTIFY_OPERATIONS.podcast.path,
			{
				method: SPOTIFY_OPERATIONS.podcast.method,
				query: definedQuery(params),
			},
		);
	}

	/** List a Spotify podcast's episodes; pass `page.nextCursor` as `cursor` for the next page. */
	listPodcastEpisodes(
		params: ListSpotifyPodcastEpisodesParams,
	): Promise<Result<SpotifyPodcastEpisodesResponse, SocialFetchSdkError>> {
		return requestJson<SpotifyPodcastEpisodesResponse>(
			this.config,
			SPOTIFY_OPERATIONS.podcastEpisodes.path,
			{
				method: SPOTIFY_OPERATIONS.podcastEpisodes.method,
				query: definedQuery(params),
			},
		);
	}

	/** Get a Spotify playlist and a page of its items; pass `page.nextCursor` as `cursor` for the next page. */
	getPlaylist(
		params: GetSpotifyPlaylistParams,
	): Promise<Result<SpotifyPlaylistResponse, SocialFetchSdkError>> {
		return requestJson<SpotifyPlaylistResponse>(
			this.config,
			SPOTIFY_OPERATIONS.playlist.path,
			{
				method: SPOTIFY_OPERATIONS.playlist.method,
				query: definedQuery(params),
			},
		);
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_deezer_albums_albumId_PathParams,
	GET_v1_deezer_albums_albumId_Query,
	GET_v1_deezer_albums_albumId_Response,
	GET_v1_deezer_albums_Query,
	GET_v1_deezer_albums_Response,
	GET_v1_deezer_albums_upc_upc_PathParams,
	GET_v1_deezer_albums_upc_upc_Query,
	GET_v1_deezer_albums_upc_upc_Response,
	GET_v1_deezer_artists_artistId_albums_PathParams,
	GET_v1_deezer_artists_artistId_albums_Query,
	GET_v1_deezer_artists_artistId_albums_Response,
	GET_v1_deezer_artists_artistId_events_PathParams,
	GET_v1_deezer_artists_artistId_events_Query,
	GET_v1_deezer_artists_artistId_events_Response,
	GET_v1_deezer_artists_artistId_mix_PathParams,
	GET_v1_deezer_artists_artistId_mix_Query,
	GET_v1_deezer_artists_artistId_mix_Response,
	GET_v1_deezer_artists_artistId_PathParams,
	GET_v1_deezer_artists_artistId_playlists_PathParams,
	GET_v1_deezer_artists_artistId_playlists_Query,
	GET_v1_deezer_artists_artistId_playlists_Response,
	GET_v1_deezer_artists_artistId_Query,
	GET_v1_deezer_artists_artistId_Response,
	GET_v1_deezer_artists_artistId_related_PathParams,
	GET_v1_deezer_artists_artistId_related_Query,
	GET_v1_deezer_artists_artistId_related_Response,
	GET_v1_deezer_artists_artistId_top_tracks_PathParams,
	GET_v1_deezer_artists_artistId_top_tracks_Query,
	GET_v1_deezer_artists_artistId_top_tracks_Response,
	GET_v1_deezer_artists_Query,
	GET_v1_deezer_artists_Response,
	GET_v1_deezer_charts_Query,
	GET_v1_deezer_charts_Response,
	GET_v1_deezer_episodes_episodeId_PathParams,
	GET_v1_deezer_episodes_episodeId_Query,
	GET_v1_deezer_episodes_episodeId_Response,
	GET_v1_deezer_events_eventId_PathParams,
	GET_v1_deezer_events_eventId_Query,
	GET_v1_deezer_events_eventId_Response,
	GET_v1_deezer_events_Query,
	GET_v1_deezer_events_Response,
	GET_v1_deezer_genres_genreId_artists_PathParams,
	GET_v1_deezer_genres_genreId_artists_Query,
	GET_v1_deezer_genres_genreId_artists_Response,
	GET_v1_deezer_genres_Query,
	GET_v1_deezer_genres_Response,
	GET_v1_deezer_oembed_Query,
	GET_v1_deezer_oembed_Response,
	GET_v1_deezer_pages_Query,
	GET_v1_deezer_pages_Response,
	GET_v1_deezer_playlists_playlistId_PathParams,
	GET_v1_deezer_playlists_playlistId_Query,
	GET_v1_deezer_playlists_playlistId_Response,
	GET_v1_deezer_playlists_playlistId_tracks_PathParams,
	GET_v1_deezer_playlists_playlistId_tracks_Query,
	GET_v1_deezer_playlists_playlistId_tracks_Response,
	GET_v1_deezer_playlists_Query,
	GET_v1_deezer_playlists_Response,
	GET_v1_deezer_radios_Query,
	GET_v1_deezer_radios_Response,
	GET_v1_deezer_radios_radioId_tracks_PathParams,
	GET_v1_deezer_radios_radioId_tracks_Query,
	GET_v1_deezer_radios_radioId_tracks_Response,
	GET_v1_deezer_search_Query,
	GET_v1_deezer_search_Response,
	GET_v1_deezer_shows_showId_episodes_PathParams,
	GET_v1_deezer_shows_showId_episodes_Query,
	GET_v1_deezer_shows_showId_episodes_Response,
	GET_v1_deezer_shows_showId_PathParams,
	GET_v1_deezer_shows_showId_Query,
	GET_v1_deezer_shows_showId_Response,
	GET_v1_deezer_stations_stationId_PathParams,
	GET_v1_deezer_stations_stationId_Query,
	GET_v1_deezer_stations_stationId_Response,
	GET_v1_deezer_tracks_isrc_isrc_PathParams,
	GET_v1_deezer_tracks_isrc_isrc_Query,
	GET_v1_deezer_tracks_isrc_isrc_Response,
	GET_v1_deezer_tracks_Query,
	GET_v1_deezer_tracks_Response,
	GET_v1_deezer_tracks_trackId_lyrics_PathParams,
	GET_v1_deezer_tracks_trackId_lyrics_Query,
	GET_v1_deezer_tracks_trackId_lyrics_Response,
	GET_v1_deezer_tracks_trackId_PathParams,
	GET_v1_deezer_tracks_trackId_Query,
	GET_v1_deezer_tracks_trackId_Response,
	GET_v1_deezer_users_userId_connections_PathParams,
	GET_v1_deezer_users_userId_connections_Query,
	GET_v1_deezer_users_userId_connections_Response,
	GET_v1_deezer_users_userId_library_PathParams,
	GET_v1_deezer_users_userId_library_Query,
	GET_v1_deezer_users_userId_library_Response,
	GET_v1_deezer_users_userId_PathParams,
	GET_v1_deezer_users_userId_playlists_PathParams,
	GET_v1_deezer_users_userId_playlists_Query,
	GET_v1_deezer_users_userId_playlists_Response,
	GET_v1_deezer_users_userId_Query,
	GET_v1_deezer_users_userId_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_deezer_albums,
	GET_v1_deezer_albums_albumId,
	GET_v1_deezer_albums_upc_upc,
	GET_v1_deezer_artists,
	GET_v1_deezer_artists_artistId,
	GET_v1_deezer_artists_artistId_albums,
	GET_v1_deezer_artists_artistId_events,
	GET_v1_deezer_artists_artistId_mix,
	GET_v1_deezer_artists_artistId_playlists,
	GET_v1_deezer_artists_artistId_related,
	GET_v1_deezer_artists_artistId_top_tracks,
	GET_v1_deezer_charts,
	GET_v1_deezer_episodes_episodeId,
	GET_v1_deezer_events,
	GET_v1_deezer_events_eventId,
	GET_v1_deezer_genres,
	GET_v1_deezer_genres_genreId_artists,
	GET_v1_deezer_oembed,
	GET_v1_deezer_pages,
	GET_v1_deezer_playlists,
	GET_v1_deezer_playlists_playlistId,
	GET_v1_deezer_playlists_playlistId_tracks,
	GET_v1_deezer_radios,
	GET_v1_deezer_radios_radioId_tracks,
	GET_v1_deezer_search,
	GET_v1_deezer_shows_showId,
	GET_v1_deezer_shows_showId_episodes,
	GET_v1_deezer_stations_stationId,
	GET_v1_deezer_tracks,
	GET_v1_deezer_tracks_isrc_isrc,
	GET_v1_deezer_tracks_trackId,
	GET_v1_deezer_tracks_trackId_lyrics,
	GET_v1_deezer_users_userId,
	GET_v1_deezer_users_userId_connections,
	GET_v1_deezer_users_userId_library,
	GET_v1_deezer_users_userId_playlists,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) {
			query[key] = value as string | number | boolean;
		}
	}
	return query;
}

export type TrackResponse = GET_v1_deezer_tracks_trackId_Response;
export type GetTrackParams = GET_v1_deezer_tracks_trackId_PathParams &
	GET_v1_deezer_tracks_trackId_Query;

export type TrackIsrcResponse = GET_v1_deezer_tracks_isrc_isrc_Response;
export type GetTrackIsrcParams = GET_v1_deezer_tracks_isrc_isrc_PathParams &
	GET_v1_deezer_tracks_isrc_isrc_Query;

export type TracksBatchResponse = GET_v1_deezer_tracks_Response;
export type GetTracksBatchParams = GET_v1_deezer_tracks_Query;

export type TrackLyricsResponse = GET_v1_deezer_tracks_trackId_lyrics_Response;
export type GetTrackLyricsParams =
	GET_v1_deezer_tracks_trackId_lyrics_PathParams &
		GET_v1_deezer_tracks_trackId_lyrics_Query;

export type AlbumResponse = GET_v1_deezer_albums_albumId_Response;
export type GetAlbumParams = GET_v1_deezer_albums_albumId_PathParams &
	GET_v1_deezer_albums_albumId_Query;

export type AlbumUpcResponse = GET_v1_deezer_albums_upc_upc_Response;
export type GetAlbumUpcParams = GET_v1_deezer_albums_upc_upc_PathParams &
	GET_v1_deezer_albums_upc_upc_Query;

export type AlbumsBatchResponse = GET_v1_deezer_albums_Response;
export type GetAlbumsBatchParams = GET_v1_deezer_albums_Query;

export type ArtistResponse = GET_v1_deezer_artists_artistId_Response;
export type GetArtistParams = GET_v1_deezer_artists_artistId_PathParams &
	GET_v1_deezer_artists_artistId_Query;

export type ArtistsBatchResponse = GET_v1_deezer_artists_Response;
export type GetArtistsBatchParams = GET_v1_deezer_artists_Query;

export type ArtistTopTracksResponse =
	GET_v1_deezer_artists_artistId_top_tracks_Response;
export type GetArtistTopTracksParams =
	GET_v1_deezer_artists_artistId_top_tracks_PathParams &
		GET_v1_deezer_artists_artistId_top_tracks_Query;

export type ArtistAlbumsResponse =
	GET_v1_deezer_artists_artistId_albums_Response;
export type GetArtistAlbumsParams =
	GET_v1_deezer_artists_artistId_albums_PathParams &
		GET_v1_deezer_artists_artistId_albums_Query;

export type ArtistRelatedResponse =
	GET_v1_deezer_artists_artistId_related_Response;
export type GetArtistRelatedParams =
	GET_v1_deezer_artists_artistId_related_PathParams &
		GET_v1_deezer_artists_artistId_related_Query;

export type ArtistPlaylistsResponse =
	GET_v1_deezer_artists_artistId_playlists_Response;
export type GetArtistPlaylistsParams =
	GET_v1_deezer_artists_artistId_playlists_PathParams &
		GET_v1_deezer_artists_artistId_playlists_Query;

export type ArtistMixResponse = GET_v1_deezer_artists_artistId_mix_Response;
export type GetArtistMixParams = GET_v1_deezer_artists_artistId_mix_PathParams &
	GET_v1_deezer_artists_artistId_mix_Query;

export type ArtistEventsResponse =
	GET_v1_deezer_artists_artistId_events_Response;
export type GetArtistEventsParams =
	GET_v1_deezer_artists_artistId_events_PathParams &
		GET_v1_deezer_artists_artistId_events_Query;

export type EventResponse = GET_v1_deezer_events_eventId_Response;
export type GetEventParams = GET_v1_deezer_events_eventId_PathParams &
	GET_v1_deezer_events_eventId_Query;

export type EventsResponse = GET_v1_deezer_events_Response;
export type GetEventsParams = GET_v1_deezer_events_Query;

export type PlaylistResponse = GET_v1_deezer_playlists_playlistId_Response;
export type GetPlaylistParams = GET_v1_deezer_playlists_playlistId_PathParams &
	GET_v1_deezer_playlists_playlistId_Query;

export type PlaylistsBatchResponse = GET_v1_deezer_playlists_Response;
export type GetPlaylistsBatchParams = GET_v1_deezer_playlists_Query;

export type PlaylistTracksResponse =
	GET_v1_deezer_playlists_playlistId_tracks_Response;
export type GetPlaylistTracksParams =
	GET_v1_deezer_playlists_playlistId_tracks_PathParams &
		GET_v1_deezer_playlists_playlistId_tracks_Query;

export type SearchResponse = GET_v1_deezer_search_Response;
export type GetSearchParams = GET_v1_deezer_search_Query;

export type ChartsResponse = GET_v1_deezer_charts_Response;
export type GetChartsParams = GET_v1_deezer_charts_Query;

export type GenresResponse = GET_v1_deezer_genres_Response;
export type GetGenresParams = GET_v1_deezer_genres_Query;

export type GenreArtistsResponse =
	GET_v1_deezer_genres_genreId_artists_Response;
export type GetGenreArtistsParams =
	GET_v1_deezer_genres_genreId_artists_PathParams &
		GET_v1_deezer_genres_genreId_artists_Query;

export type RadiosResponse = GET_v1_deezer_radios_Response;
export type GetRadiosParams = GET_v1_deezer_radios_Query;

export type RadioTracksResponse = GET_v1_deezer_radios_radioId_tracks_Response;
export type GetRadioTracksParams =
	GET_v1_deezer_radios_radioId_tracks_PathParams &
		GET_v1_deezer_radios_radioId_tracks_Query;

export type ShowResponse = GET_v1_deezer_shows_showId_Response;
export type GetShowParams = GET_v1_deezer_shows_showId_PathParams &
	GET_v1_deezer_shows_showId_Query;

export type ShowEpisodesResponse = GET_v1_deezer_shows_showId_episodes_Response;
export type GetShowEpisodesParams =
	GET_v1_deezer_shows_showId_episodes_PathParams &
		GET_v1_deezer_shows_showId_episodes_Query;

export type EpisodeResponse = GET_v1_deezer_episodes_episodeId_Response;
export type GetEpisodeParams = GET_v1_deezer_episodes_episodeId_PathParams &
	GET_v1_deezer_episodes_episodeId_Query;

export type StationResponse = GET_v1_deezer_stations_stationId_Response;
export type GetStationParams = GET_v1_deezer_stations_stationId_PathParams &
	GET_v1_deezer_stations_stationId_Query;

export type PagesResponse = GET_v1_deezer_pages_Response;
export type GetPagesParams = GET_v1_deezer_pages_Query;

export type UserResponse = GET_v1_deezer_users_userId_Response;
export type GetUserParams = GET_v1_deezer_users_userId_PathParams &
	GET_v1_deezer_users_userId_Query;

export type UserPlaylistsResponse =
	GET_v1_deezer_users_userId_playlists_Response;
export type GetUserPlaylistsParams =
	GET_v1_deezer_users_userId_playlists_PathParams &
		GET_v1_deezer_users_userId_playlists_Query;

export type UserLibraryResponse = GET_v1_deezer_users_userId_library_Response;
export type GetUserLibraryParams =
	GET_v1_deezer_users_userId_library_PathParams &
		GET_v1_deezer_users_userId_library_Query;

export type UserConnectionsResponse =
	GET_v1_deezer_users_userId_connections_Response;
export type GetUserConnectionsParams =
	GET_v1_deezer_users_userId_connections_PathParams &
		GET_v1_deezer_users_userId_connections_Query;

export type OembedResponse = GET_v1_deezer_oembed_Response;
export type GetOembedParams = GET_v1_deezer_oembed_Query;

/** Deezer tracks, albums, artists, playlists, charts, podcasts, radio, concerts, lyrics and embeds. */
export class SocialFetchDeezerResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a track with its credits, rights, countries and a 30 second preview. */
	getTrack(
		params: GetTrackParams,
	): Promise<Result<TrackResponse, SocialFetchSdkError>> {
		const { trackId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_tracks_trackId.path, {
			trackId,
		});
		return requestJson<TrackResponse>(this.config, path, {
			method: GET_v1_deezer_tracks_trackId.method,
			query: toQuery(queryRest),
		});
	}

	/** Resolve a recording by ISRC and return its track record. */
	getTrackByIsrc(
		params: GetTrackIsrcParams,
	): Promise<Result<TrackIsrcResponse, SocialFetchSdkError>> {
		const { isrc, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_tracks_isrc_isrc.path, {
			isrc,
		});
		return requestJson<TrackIsrcResponse>(this.config, path, {
			method: GET_v1_deezer_tracks_isrc_isrc.method,
			query: toQuery(queryRest),
		});
	}

	/** Look up up to 200 tracks in one request. */
	getTracks(
		params: GetTracksBatchParams,
	): Promise<Result<TracksBatchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_tracks.path, {});
		return requestJson<TracksBatchResponse>(this.config, path, {
			method: GET_v1_deezer_tracks.method,
			query: toQuery(params),
		});
	}

	/** Get a track's lyrics with line and word timing. */
	getTrackLyrics(
		params: GetTrackLyricsParams,
	): Promise<Result<TrackLyricsResponse, SocialFetchSdkError>> {
		const { trackId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_tracks_trackId_lyrics.path,
			{ trackId },
		);
		return requestJson<TrackLyricsResponse>(this.config, path, {
			method: GET_v1_deezer_tracks_trackId_lyrics.method,
			query: toQuery(queryRest),
		});
	}

	/** Get an album with its tracklist and credits. */
	getAlbum(
		params: GetAlbumParams,
	): Promise<Result<AlbumResponse, SocialFetchSdkError>> {
		const { albumId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_albums_albumId.path, {
			albumId,
		});
		return requestJson<AlbumResponse>(this.config, path, {
			method: GET_v1_deezer_albums_albumId.method,
			query: toQuery(queryRest),
		});
	}

	/** Find an album by UPC or EAN barcode. */
	getAlbumByUpc(
		params: GetAlbumUpcParams,
	): Promise<Result<AlbumUpcResponse, SocialFetchSdkError>> {
		const { upc, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_albums_upc_upc.path, {
			upc,
		});
		return requestJson<AlbumUpcResponse>(this.config, path, {
			method: GET_v1_deezer_albums_upc_upc.method,
			query: toQuery(queryRest),
		});
	}

	/** Look up up to 200 albums in one request. */
	getAlbums(
		params: GetAlbumsBatchParams,
	): Promise<Result<AlbumsBatchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_albums.path, {});
		return requestJson<AlbumsBatchResponse>(this.config, path, {
			method: GET_v1_deezer_albums.method,
			query: toQuery(params),
		});
	}

	/** Get an artist with biography, banner and featured playlists. */
	getArtist(
		params: GetArtistParams,
	): Promise<Result<ArtistResponse, SocialFetchSdkError>> {
		const { artistId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_artists_artistId.path, {
			artistId,
		});
		return requestJson<ArtistResponse>(this.config, path, {
			method: GET_v1_deezer_artists_artistId.method,
			query: toQuery(queryRest),
		});
	}

	/** Look up up to 200 artists in one request. */
	getArtists(
		params: GetArtistsBatchParams,
	): Promise<Result<ArtistsBatchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_artists.path, {});
		return requestJson<ArtistsBatchResponse>(this.config, path, {
			method: GET_v1_deezer_artists.method,
			query: toQuery(params),
		});
	}

	/** List an artist's most played tracks. */
	listArtistTopTracks(
		params: GetArtistTopTracksParams,
	): Promise<Result<ArtistTopTracksResponse, SocialFetchSdkError>> {
		const { artistId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_artists_artistId_top_tracks.path,
			{ artistId },
		);
		return requestJson<ArtistTopTracksResponse>(this.config, path, {
			method: GET_v1_deezer_artists_artistId_top_tracks.method,
			query: toQuery(queryRest),
		});
	}

	/** List an artist's releases with filters and a cursor. */
	listArtistAlbums(
		params: GetArtistAlbumsParams,
	): Promise<Result<ArtistAlbumsResponse, SocialFetchSdkError>> {
		const { artistId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_artists_artistId_albums.path,
			{ artistId },
		);
		return requestJson<ArtistAlbumsResponse>(this.config, path, {
			method: GET_v1_deezer_artists_artistId_albums.method,
			query: toQuery(queryRest),
		});
	}

	/** List artists related to an artist. */
	listRelatedArtists(
		params: GetArtistRelatedParams,
	): Promise<Result<ArtistRelatedResponse, SocialFetchSdkError>> {
		const { artistId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_artists_artistId_related.path,
			{ artistId },
		);
		return requestJson<ArtistRelatedResponse>(this.config, path, {
			method: GET_v1_deezer_artists_artistId_related.method,
			query: toQuery(queryRest),
		});
	}

	/** List playlists that feature an artist. */
	listArtistPlaylists(
		params: GetArtistPlaylistsParams,
	): Promise<Result<ArtistPlaylistsResponse, SocialFetchSdkError>> {
		const { artistId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_artists_artistId_playlists.path,
			{ artistId },
		);
		return requestJson<ArtistPlaylistsResponse>(this.config, path, {
			method: GET_v1_deezer_artists_artistId_playlists.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a changing mix of about 25 tracks for an artist. */
	getArtistMix(
		params: GetArtistMixParams,
	): Promise<Result<ArtistMixResponse, SocialFetchSdkError>> {
		const { artistId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_artists_artistId_mix.path,
			{ artistId },
		);
		return requestJson<ArtistMixResponse>(this.config, path, {
			method: GET_v1_deezer_artists_artistId_mix.method,
			query: toQuery(queryRest),
		});
	}

	/** List an artist's upcoming concerts and festivals. */
	listArtistEvents(
		params: GetArtistEventsParams,
	): Promise<Result<ArtistEventsResponse, SocialFetchSdkError>> {
		const { artistId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_artists_artistId_events.path,
			{ artistId },
		);
		return requestJson<ArtistEventsResponse>(this.config, path, {
			method: GET_v1_deezer_artists_artistId_events.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a concert or festival with its venue and bill. */
	getEvent(
		params: GetEventParams,
	): Promise<Result<EventResponse, SocialFetchSdkError>> {
		const { eventId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_events_eventId.path, {
			eventId,
		});
		return requestJson<EventResponse>(this.config, path, {
			method: GET_v1_deezer_events_eventId.method,
			query: toQuery(queryRest),
		});
	}

	/** List upcoming concerts by place or act. */
	listEvents(
		params: GetEventsParams,
	): Promise<Result<EventsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_events.path, {});
		return requestJson<EventsResponse>(this.config, path, {
			method: GET_v1_deezer_events.method,
			query: toQuery(params),
		});
	}

	/** Get a playlist record. */
	getPlaylist(
		params: GetPlaylistParams,
	): Promise<Result<PlaylistResponse, SocialFetchSdkError>> {
		const { playlistId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_playlists_playlistId.path,
			{ playlistId },
		);
		return requestJson<PlaylistResponse>(this.config, path, {
			method: GET_v1_deezer_playlists_playlistId.method,
			query: toQuery(queryRest),
		});
	}

	/** Look up up to 200 playlists in one request. */
	getPlaylists(
		params: GetPlaylistsBatchParams,
	): Promise<Result<PlaylistsBatchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_playlists.path, {});
		return requestJson<PlaylistsBatchResponse>(this.config, path, {
			method: GET_v1_deezer_playlists.method,
			query: toQuery(params),
		});
	}

	/** List a playlist's tracks in order with addedAt. */
	listPlaylistTracks(
		params: GetPlaylistTracksParams,
	): Promise<Result<PlaylistTracksResponse, SocialFetchSdkError>> {
		const { playlistId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_playlists_playlistId_tracks.path,
			{ playlistId },
		);
		return requestJson<PlaylistTracksResponse>(this.config, path, {
			method: GET_v1_deezer_playlists_playlistId_tracks.method,
			query: toQuery(queryRest),
		});
	}

	/** Search tracks, artists, albums, playlists, shows, episodes, stations or accounts. */
	search(
		params: GetSearchParams,
	): Promise<Result<SearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_search.path, {});
		return requestJson<SearchResponse>(this.config, path, {
			method: GET_v1_deezer_search.method,
			query: toQuery(params),
		});
	}

	/** Get a tracks, albums, artists, playlists or podcasts chart. */
	getCharts(
		params: GetChartsParams,
	): Promise<Result<ChartsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_charts.path, {});
		return requestJson<ChartsResponse>(this.config, path, {
			method: GET_v1_deezer_charts.method,
			query: toQuery(params),
		});
	}

	/** List every genre Deezer publishes. */
	listGenres(
		params: GetGenresParams,
	): Promise<Result<GenresResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_genres.path, {});
		return requestJson<GenresResponse>(this.config, path, {
			method: GET_v1_deezer_genres.method,
			query: toQuery(params),
		});
	}

	/** List the artists of a genre. */
	listGenreArtists(
		params: GetGenreArtistsParams,
	): Promise<Result<GenreArtistsResponse, SocialFetchSdkError>> {
		const { genreId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_genres_genreId_artists.path,
			{ genreId },
		);
		return requestJson<GenreArtistsResponse>(this.config, path, {
			method: GET_v1_deezer_genres_genreId_artists.method,
			query: toQuery(queryRest),
		});
	}

	/** List genre and mood radios. */
	listRadios(
		params: GetRadiosParams,
	): Promise<Result<RadiosResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_radios.path, {});
		return requestJson<RadiosResponse>(this.config, path, {
			method: GET_v1_deezer_radios.method,
			query: toQuery(params),
		});
	}

	/** Get about 25 current tracks for a radio. */
	listRadioTracks(
		params: GetRadioTracksParams,
	): Promise<Result<RadioTracksResponse, SocialFetchSdkError>> {
		const { radioId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_radios_radioId_tracks.path,
			{ radioId },
		);
		return requestJson<RadioTracksResponse>(this.config, path, {
			method: GET_v1_deezer_radios_radioId_tracks.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a podcast show record. */
	getShow(
		params: GetShowParams,
	): Promise<Result<ShowResponse, SocialFetchSdkError>> {
		const { showId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_shows_showId.path, {
			showId,
		});
		return requestJson<ShowResponse>(this.config, path, {
			method: GET_v1_deezer_shows_showId.method,
			query: toQuery(queryRest),
		});
	}

	/** List a podcast show's episodes, newest first. */
	listShowEpisodes(
		params: GetShowEpisodesParams,
	): Promise<Result<ShowEpisodesResponse, SocialFetchSdkError>> {
		const { showId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_shows_showId_episodes.path,
			{ showId },
		);
		return requestJson<ShowEpisodesResponse>(this.config, path, {
			method: GET_v1_deezer_shows_showId_episodes.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a podcast episode with its publisher audio link. */
	getEpisode(
		params: GetEpisodeParams,
	): Promise<Result<EpisodeResponse, SocialFetchSdkError>> {
		const { episodeId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_episodes_episodeId.path, {
			episodeId,
		});
		return requestJson<EpisodeResponse>(this.config, path, {
			method: GET_v1_deezer_episodes_episodeId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get an internet radio station and its stream links. */
	getStation(
		params: GetStationParams,
	): Promise<Result<StationResponse, SocialFetchSdkError>> {
		const { stationId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_stations_stationId.path, {
			stationId,
		});
		return requestJson<StationResponse>(this.config, path, {
			method: GET_v1_deezer_stations_stationId.method,
			query: toQuery(queryRest),
		});
	}

	/** Read an editorial page as ordered sections. */
	getPages(
		params: GetPagesParams,
	): Promise<Result<PagesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_pages.path, {});
		return requestJson<PagesResponse>(this.config, path, {
			method: GET_v1_deezer_pages.method,
			query: toQuery(params),
		});
	}

	/** Get a public account profile. */
	getUser(
		params: GetUserParams,
	): Promise<Result<UserResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_deezer_users_userId.path, {
			userId,
		});
		return requestJson<UserResponse>(this.config, path, {
			method: GET_v1_deezer_users_userId.method,
			query: toQuery(queryRest),
		});
	}

	/** List a public account's playlists. */
	listUserPlaylists(
		params: GetUserPlaylistsParams,
	): Promise<Result<UserPlaylistsResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_users_userId_playlists.path,
			{ userId },
		);
		return requestJson<UserPlaylistsResponse>(this.config, path, {
			method: GET_v1_deezer_users_userId_playlists.method,
			query: toQuery(queryRest),
		});
	}

	/** List a public account's favourite albums, artists or tracks. */
	listUserLibrary(
		params: GetUserLibraryParams,
	): Promise<Result<UserLibraryResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_users_userId_library.path,
			{ userId },
		);
		return requestJson<UserLibraryResponse>(this.config, path, {
			method: GET_v1_deezer_users_userId_library.method,
			query: toQuery(queryRest),
		});
	}

	/** List a public account's followers or followings. */
	listUserConnections(
		params: GetUserConnectionsParams,
	): Promise<Result<UserConnectionsResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_deezer_users_userId_connections.path,
			{ userId },
		);
		return requestJson<UserConnectionsResponse>(this.config, path, {
			method: GET_v1_deezer_users_userId_connections.method,
			query: toQuery(queryRest),
		});
	}

	/** Get oEmbed data for a track, album, playlist, show or episode page. */
	getOembed(
		params: GetOembedParams,
	): Promise<Result<OembedResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_deezer_oembed.path, {});
		return requestJson<OembedResponse>(this.config, path, {
			method: GET_v1_deezer_oembed.method,
			query: toQuery(params),
		});
	}
}

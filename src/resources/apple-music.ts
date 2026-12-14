import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_apple_music_album_Query,
	GET_v1_apple_music_album_Response,
	GET_v1_apple_music_artist_Query,
	GET_v1_apple_music_artist_Response,
	GET_v1_apple_music_search_Query,
	GET_v1_apple_music_search_Response,
	GET_v1_apple_music_track_Query,
	GET_v1_apple_music_track_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_apple_music_album,
	GET_v1_apple_music_artist,
	GET_v1_apple_music_search,
	GET_v1_apple_music_track,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type AppleMusicArtistResponse = GET_v1_apple_music_artist_Response;
export type GetAppleMusicArtistParams = GET_v1_apple_music_artist_Query;
export type AppleMusicAlbumResponse = GET_v1_apple_music_album_Response;
export type GetAppleMusicAlbumParams = GET_v1_apple_music_album_Query;
export type AppleMusicSearchResponse = GET_v1_apple_music_search_Response;
export type SearchAppleMusicParams = GET_v1_apple_music_search_Query;
export type AppleMusicTrackResponse = GET_v1_apple_music_track_Response;
export type GetAppleMusicTrackParams = GET_v1_apple_music_track_Query;

export class SocialFetchAppleMusicResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getArtist(
		params: GetAppleMusicArtistParams,
	): Promise<Result<AppleMusicArtistResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<AppleMusicArtistResponse>(
			this.config,
			GET_v1_apple_music_artist.path,
			{
				method: GET_v1_apple_music_artist.method,
				query,
			},
		);
	}

	search(
		params: SearchAppleMusicParams,
	): Promise<Result<AppleMusicSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<AppleMusicSearchResponse>(
			this.config,
			GET_v1_apple_music_search.path,
			{
				method: GET_v1_apple_music_search.method,
				query,
			},
		);
	}

	getAlbum(
		params: GetAppleMusicAlbumParams,
	): Promise<Result<AppleMusicAlbumResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<AppleMusicAlbumResponse>(
			this.config,
			GET_v1_apple_music_album.path,
			{
				method: GET_v1_apple_music_album.method,
				query,
			},
		);
	}

	getTrack(
		params: GetAppleMusicTrackParams,
	): Promise<Result<AppleMusicTrackResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<AppleMusicTrackResponse>(
			this.config,
			GET_v1_apple_music_track.path,
			{
				method: GET_v1_apple_music_track.method,
				query,
			},
		);
	}
}

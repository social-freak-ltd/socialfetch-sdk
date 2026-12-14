import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_soundcloud_profiles_handle_PathParams,
	GET_v1_soundcloud_profiles_handle_Response,
	GET_v1_soundcloud_profiles_handle_tracks_PathParams,
	GET_v1_soundcloud_profiles_handle_tracks_Query,
	GET_v1_soundcloud_profiles_handle_tracks_Response,
	GET_v1_soundcloud_tracks_Query,
	GET_v1_soundcloud_tracks_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_soundcloud_profiles_handle,
	GET_v1_soundcloud_profiles_handle_tracks,
	GET_v1_soundcloud_tracks,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type SoundcloudProfileResponse =
	GET_v1_soundcloud_profiles_handle_Response;
export type GetSoundcloudProfileParams =
	GET_v1_soundcloud_profiles_handle_PathParams;

export type SoundcloudProfileTracksResponse =
	GET_v1_soundcloud_profiles_handle_tracks_Response;
export type ListSoundcloudProfileTracksParams =
	GET_v1_soundcloud_profiles_handle_tracks_PathParams &
		GET_v1_soundcloud_profiles_handle_tracks_Query;

export type SoundcloudTrackResponse = GET_v1_soundcloud_tracks_Response;
export type GetSoundcloudTrackParams = GET_v1_soundcloud_tracks_Query;

export class SocialFetchSoundcloudResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetSoundcloudProfileParams,
	): Promise<Result<SoundcloudProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_soundcloud_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<SoundcloudProfileResponse>(this.config, path, {
			method: GET_v1_soundcloud_profiles_handle.method,
		});
	}

	listProfileTracks(
		params: ListSoundcloudProfileTracksParams,
	): Promise<Result<SoundcloudProfileTracksResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_soundcloud_profiles_handle_tracks.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<SoundcloudProfileTracksResponse>(this.config, path, {
			method: GET_v1_soundcloud_profiles_handle_tracks.method,
			query,
		});
	}

	getTrack(
		params: GetSoundcloudTrackParams,
	): Promise<Result<SoundcloudTrackResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_soundcloud_tracks.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<SoundcloudTrackResponse>(this.config, path, {
			method: GET_v1_soundcloud_tracks.method,
			query,
		});
	}
}

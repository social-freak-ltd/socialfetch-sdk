import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_twitch_clips_Query,
	GET_v1_twitch_clips_Response,
	GET_v1_twitch_profiles_handle_PathParams,
	GET_v1_twitch_profiles_handle_Response,
	GET_v1_twitch_profiles_handle_schedule_PathParams,
	GET_v1_twitch_profiles_handle_schedule_Response,
	GET_v1_twitch_profiles_handle_videos_PathParams,
	GET_v1_twitch_profiles_handle_videos_Query,
	GET_v1_twitch_profiles_handle_videos_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_twitch_clips,
	GET_v1_twitch_profiles_handle,
	GET_v1_twitch_profiles_handle_schedule,
	GET_v1_twitch_profiles_handle_videos,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type TwitchProfileResponse = GET_v1_twitch_profiles_handle_Response;
export type GetTwitchProfileParams = GET_v1_twitch_profiles_handle_PathParams;

export type TwitchProfileVideosResponse =
	GET_v1_twitch_profiles_handle_videos_Response;
export type ListTwitchProfileVideosParams =
	GET_v1_twitch_profiles_handle_videos_PathParams &
		GET_v1_twitch_profiles_handle_videos_Query;

export type TwitchProfileScheduleResponse =
	GET_v1_twitch_profiles_handle_schedule_Response;
export type GetTwitchProfileScheduleParams =
	GET_v1_twitch_profiles_handle_schedule_PathParams;

export type TwitchClipResponse = GET_v1_twitch_clips_Response;
export type GetTwitchClipParams = GET_v1_twitch_clips_Query;

const TWITCH_CLIP_TRANSCRIPT_PATH = "/v1/twitch/clips/transcript";

export type GetTwitchClipTranscriptParams = {
	url: string;
	useAiFallback?: boolean;
};

export type TwitchClipTranscriptResponse = {
	data: {
		lookupStatus: "found" | "not_found";
		clip: { id: string; url: string } | null;
		transcript: string | null;
		transcriptSource: "captions" | "ai" | null;
	};
	meta: { requestId: string; creditsCharged: number; version: string };
};

export class SocialFetchTwitchResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetTwitchProfileParams,
	): Promise<Result<TwitchProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_twitch_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<TwitchProfileResponse>(this.config, path, {
			method: GET_v1_twitch_profiles_handle.method,
		});
	}

	listProfileVideos(
		params: ListTwitchProfileVideosParams,
	): Promise<Result<TwitchProfileVideosResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_twitch_profiles_handle_videos.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitchProfileVideosResponse>(this.config, path, {
			method: GET_v1_twitch_profiles_handle_videos.method,
			query,
		});
	}

	getProfileSchedule(
		params: GetTwitchProfileScheduleParams,
	): Promise<Result<TwitchProfileScheduleResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_twitch_profiles_handle_schedule.path,
			{ handle: params.handle },
		);
		return requestJson<TwitchProfileScheduleResponse>(this.config, path, {
			method: GET_v1_twitch_profiles_handle_schedule.method,
		});
	}

	getClip(
		params: GetTwitchClipParams,
	): Promise<Result<TwitchClipResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitchClipResponse>(
			this.config,
			GET_v1_twitch_clips.path,
			{
				method: GET_v1_twitch_clips.method,
				query,
			},
		);
	}

	getClipTranscript(
		params: GetTwitchClipTranscriptParams,
	): Promise<Result<TwitchClipTranscriptResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitchClipTranscriptResponse>(
			this.config,
			TWITCH_CLIP_TRANSCRIPT_PATH,
			{ method: "GET", query },
		);
	}
}

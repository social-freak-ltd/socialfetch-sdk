import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_rumble_channels_videos_Query,
	GET_v1_rumble_channels_videos_Response,
	GET_v1_rumble_search_Query,
	GET_v1_rumble_search_Response,
	GET_v1_rumble_videos_comments_Query,
	GET_v1_rumble_videos_comments_Response,
	GET_v1_rumble_videos_Query,
	GET_v1_rumble_videos_Response,
	GET_v1_rumble_videos_transcript_Query,
	GET_v1_rumble_videos_transcript_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_rumble_channels_videos,
	GET_v1_rumble_search,
	GET_v1_rumble_videos,
	GET_v1_rumble_videos_comments,
	GET_v1_rumble_videos_transcript,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type RumbleChannelVideosResponse =
	GET_v1_rumble_channels_videos_Response;
export type ListRumbleChannelVideosParams = GET_v1_rumble_channels_videos_Query;
export type RumbleSearchResponse = GET_v1_rumble_search_Response;
export type SearchRumbleParams = GET_v1_rumble_search_Query;
export type RumbleVideoResponse = GET_v1_rumble_videos_Response;
export type GetRumbleVideoParams = GET_v1_rumble_videos_Query;
export type RumbleVideoCommentsResponse =
	GET_v1_rumble_videos_comments_Response;
export type ListRumbleVideoCommentsParams = GET_v1_rumble_videos_comments_Query;
export type RumbleVideoTranscriptResponse =
	GET_v1_rumble_videos_transcript_Response;
export type GetRumbleVideoTranscriptParams =
	GET_v1_rumble_videos_transcript_Query;

export class SocialFetchRumbleResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	search(
		params: SearchRumbleParams,
	): Promise<Result<RumbleSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | undefined> = {};
		if (params.query !== undefined) query.query = params.query;
		if (params.cursor !== undefined) query.cursor = params.cursor;
		return requestJson<RumbleSearchResponse>(
			this.config,
			GET_v1_rumble_search.path,
			{
				method: GET_v1_rumble_search.method,
				query,
			},
		);
	}

	listChannelVideos(
		params: ListRumbleChannelVideosParams,
	): Promise<Result<RumbleChannelVideosResponse, SocialFetchSdkError>> {
		const query: Record<string, string | undefined> = {};
		if (params.url !== undefined) query.url = params.url;
		if (params.cursor !== undefined) query.cursor = params.cursor;
		return requestJson<RumbleChannelVideosResponse>(
			this.config,
			GET_v1_rumble_channels_videos.path,
			{
				method: GET_v1_rumble_channels_videos.method,
				query,
			},
		);
	}

	getVideo(
		params: GetRumbleVideoParams,
	): Promise<Result<RumbleVideoResponse, SocialFetchSdkError>> {
		const query: Record<string, string | undefined> = {};
		if (params.url !== undefined) query.url = params.url;
		return requestJson<RumbleVideoResponse>(
			this.config,
			GET_v1_rumble_videos.path,
			{
				method: GET_v1_rumble_videos.method,
				query,
			},
		);
	}

	getVideoTranscript(
		params: GetRumbleVideoTranscriptParams,
	): Promise<Result<RumbleVideoTranscriptResponse, SocialFetchSdkError>> {
		const query: Record<string, string | undefined> = {};
		if (params.url !== undefined) query.url = params.url;
		return requestJson<RumbleVideoTranscriptResponse>(
			this.config,
			GET_v1_rumble_videos_transcript.path,
			{
				method: GET_v1_rumble_videos_transcript.method,
				query,
			},
		);
	}

	listVideoComments(
		params: ListRumbleVideoCommentsParams,
	): Promise<Result<RumbleVideoCommentsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | undefined> = {};
		if (params.url !== undefined) query.url = params.url;
		return requestJson<RumbleVideoCommentsResponse>(
			this.config,
			GET_v1_rumble_videos_comments.path,
			{
				method: GET_v1_rumble_videos_comments.method,
				query,
			},
		);
	}
}

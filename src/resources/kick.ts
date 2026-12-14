import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_kick_categories_Query,
	GET_v1_kick_categories_Response,
	GET_v1_kick_categories_slug_PathParams,
	GET_v1_kick_categories_slug_Response,
	GET_v1_kick_channels_slug_chatters_PathParams,
	GET_v1_kick_channels_slug_chatters_Response,
	GET_v1_kick_channels_slug_clips_PathParams,
	GET_v1_kick_channels_slug_clips_Query,
	GET_v1_kick_channels_slug_clips_Response,
	GET_v1_kick_channels_slug_emotes_PathParams,
	GET_v1_kick_channels_slug_emotes_Response,
	GET_v1_kick_channels_slug_goals_PathParams,
	GET_v1_kick_channels_slug_goals_Response,
	GET_v1_kick_channels_slug_leaderboard_PathParams,
	GET_v1_kick_channels_slug_leaderboard_Response,
	GET_v1_kick_channels_slug_livestream_PathParams,
	GET_v1_kick_channels_slug_livestream_Response,
	GET_v1_kick_channels_slug_PathParams,
	GET_v1_kick_channels_slug_Response,
	GET_v1_kick_channels_slug_rewards_PathParams,
	GET_v1_kick_channels_slug_rewards_Response,
	GET_v1_kick_channels_slug_videos_PathParams,
	GET_v1_kick_channels_slug_videos_Response,
	GET_v1_kick_clips_clipId_PathParams,
	GET_v1_kick_clips_clipId_Response,
	GET_v1_kick_clips_Query,
	GET_v1_kick_clips_Response,
	GET_v1_kick_drops_Query,
	GET_v1_kick_drops_Response,
	GET_v1_kick_events_Query,
	GET_v1_kick_events_Response,
	GET_v1_kick_livestreams_Query,
	GET_v1_kick_livestreams_Response,
	GET_v1_kick_search_Query,
	GET_v1_kick_search_Response,
	GET_v1_kick_top_channels_Response,
	GET_v1_kick_users_username_PathParams,
	GET_v1_kick_users_username_Response,
	GET_v1_kick_videos_videoId_PathParams,
	GET_v1_kick_videos_videoId_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_kick_categories,
	GET_v1_kick_categories_slug,
	GET_v1_kick_channels_slug,
	GET_v1_kick_channels_slug_chatters,
	GET_v1_kick_channels_slug_clips,
	GET_v1_kick_channels_slug_emotes,
	GET_v1_kick_channels_slug_goals,
	GET_v1_kick_channels_slug_leaderboard,
	GET_v1_kick_channels_slug_livestream,
	GET_v1_kick_channels_slug_rewards,
	GET_v1_kick_channels_slug_videos,
	GET_v1_kick_clips,
	GET_v1_kick_clips_clipId,
	GET_v1_kick_drops,
	GET_v1_kick_events,
	GET_v1_kick_livestreams,
	GET_v1_kick_search,
	GET_v1_kick_users_username,
	GET_v1_kick_videos_videoId,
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

export type KickChannelResponse = GET_v1_kick_channels_slug_Response;
export type GetKickChannelParams = GET_v1_kick_channels_slug_PathParams;

export type KickChannelVideosResponse =
	GET_v1_kick_channels_slug_videos_Response;
export type ListKickChannelVideosParams =
	GET_v1_kick_channels_slug_videos_PathParams;

export type KickChannelClipsResponse = GET_v1_kick_channels_slug_clips_Response;
export type ListKickChannelClipsParams =
	GET_v1_kick_channels_slug_clips_PathParams &
		GET_v1_kick_channels_slug_clips_Query;

export type KickChannelLeaderboardResponse =
	GET_v1_kick_channels_slug_leaderboard_Response;
export type GetKickChannelLeaderboardParams =
	GET_v1_kick_channels_slug_leaderboard_PathParams;

export type KickChannelRewardsResponse =
	GET_v1_kick_channels_slug_rewards_Response;
export type ListKickChannelRewardsParams =
	GET_v1_kick_channels_slug_rewards_PathParams;

export type KickChannelGoalsResponse = GET_v1_kick_channels_slug_goals_Response;
export type ListKickChannelGoalsParams =
	GET_v1_kick_channels_slug_goals_PathParams;

export type KickChannelEmotesResponse =
	GET_v1_kick_channels_slug_emotes_Response;
export type ListKickChannelEmotesParams =
	GET_v1_kick_channels_slug_emotes_PathParams;

export type KickChannelLivestreamResponse =
	GET_v1_kick_channels_slug_livestream_Response;
export type GetKickChannelLivestreamParams =
	GET_v1_kick_channels_slug_livestream_PathParams;

export type KickVideoResponse = GET_v1_kick_videos_videoId_Response;
export type GetKickVideoParams = GET_v1_kick_videos_videoId_PathParams;

export type KickClipResponse = GET_v1_kick_clips_clipId_Response;
export type GetKickClipParams = GET_v1_kick_clips_clipId_PathParams;

const KICK_CLIP_TRANSCRIPT_PATH = "/v1/kick/clips/{clipId}/transcript";

export type GetKickClipTranscriptParams = {
	clipId: string;
	allowLongTranscription?: boolean;
};

export type KickClipTranscriptResponse = {
	data: {
		lookupStatus: "found" | "not_found";
		clip: { id: string; url: string } | null;
		transcript: string | null;
		transcriptSource: "captions" | "ai" | null;
	};
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type KickClipsResponse = GET_v1_kick_clips_Response;
export type ListKickClipsParams = GET_v1_kick_clips_Query;

export type KickUserResponse = GET_v1_kick_users_username_Response;
export type GetKickUserParams = GET_v1_kick_users_username_PathParams;

export type KickLivestreamsResponse = GET_v1_kick_livestreams_Response;
export type ListKickLivestreamsParams = GET_v1_kick_livestreams_Query;

export type KickSearchResponse = GET_v1_kick_search_Response;
export type SearchKickParams = GET_v1_kick_search_Query;

export type KickCategoriesResponse = GET_v1_kick_categories_Response;
export type ListKickCategoriesParams = GET_v1_kick_categories_Query;

export type KickCategoryResponse = GET_v1_kick_categories_slug_Response;
export type GetKickCategoryParams = GET_v1_kick_categories_slug_PathParams;

export type KickChannelsTopResponse = GET_v1_kick_top_channels_Response;
export type ListKickChannelsTopParams = { limit?: number };

/** Envelope for the small catalog endpoints added after the generated SDK registry. */
type KickEnvelope<T> = {
	data: T;
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type KickLivestreamsLanguagesResponse = KickEnvelope<{
	lookupStatus: "found";
	languages: string[];
}>;
export type KickLivestreamsTopGiftedResponse = KickEnvelope<{
	lookupStatus: "found";
	streams: Array<Record<string, unknown>>;
}>;
export type KickCategoryGroupsResponse = KickEnvelope<{
	lookupStatus: "found";
	groups: Array<Record<string, unknown>>;
}>;
export type KickCategoriesTopResponse = KickEnvelope<{
	lookupStatus: "found";
	categories: Array<Record<string, unknown>>;
}>;
export type ListKickCategoriesTopParams = { limit?: number };

export type KickEventsResponse = GET_v1_kick_events_Response;
// The generated OpenAPI marks `include` required even though the endpoint accepts the browse list
// without it; keep the SDK faithful to the contract's optional field.
export type ListKickEventsParams = Omit<GET_v1_kick_events_Query, "include"> & {
	include?: GET_v1_kick_events_Query["include"];
};

export type KickDropsResponse = GET_v1_kick_drops_Response;
export type ListKickDropsParams = GET_v1_kick_drops_Query;

export type KickChannelChattersResponse =
	GET_v1_kick_channels_slug_chatters_Response;
export type ListKickChannelChattersParams =
	GET_v1_kick_channels_slug_chatters_PathParams;

/** Kick: channels, live streams, VODs, clips, categories, search, events and drops. */
export class SocialFetchKickResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a channel profile, including its live stream when it is live. */
	getChannel(
		params: GetKickChannelParams,
	): Promise<Result<KickChannelResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_kick_channels_slug.path, {
			slug: params.slug,
		});
		return requestJson<KickChannelResponse>(this.config, path, {
			method: GET_v1_kick_channels_slug.method,
		});
	}

	/** List a channel's latest videos. This list has no paging. */
	listChannelVideos(
		params: ListKickChannelVideosParams,
	): Promise<Result<KickChannelVideosResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_kick_channels_slug_videos.path, {
			slug: params.slug,
		});
		return requestJson<KickChannelVideosResponse>(this.config, path, {
			method: GET_v1_kick_channels_slug_videos.method,
		});
	}

	/** List a channel's clips by views or date, with a time window and cursor. */
	listChannelClips(
		params: ListKickChannelClipsParams,
	): Promise<Result<KickChannelClipsResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_kick_channels_slug_clips.path, {
			slug,
		});
		return requestJson<KickChannelClipsResponse>(this.config, path, {
			method: GET_v1_kick_channels_slug_clips.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a channel's gifter leaderboard for all time, this week and this month. */
	getChannelLeaderboard(
		params: GetKickChannelLeaderboardParams,
	): Promise<Result<KickChannelLeaderboardResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_kick_channels_slug_leaderboard.path,
			{ slug: params.slug },
		);
		return requestJson<KickChannelLeaderboardResponse>(this.config, path, {
			method: GET_v1_kick_channels_slug_leaderboard.method,
		});
	}

	/** List a channel's channel-point rewards, including disabled and paused ones. */
	listChannelRewards(
		params: ListKickChannelRewardsParams,
	): Promise<Result<KickChannelRewardsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_kick_channels_slug_rewards.path, {
			slug: params.slug,
		});
		return requestJson<KickChannelRewardsResponse>(this.config, path, {
			method: GET_v1_kick_channels_slug_rewards.method,
		});
	}

	/** List a channel's follower and subscriber goals with their progress. */
	listChannelGoals(
		params: ListKickChannelGoalsParams,
	): Promise<Result<KickChannelGoalsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_kick_channels_slug_goals.path, {
			slug: params.slug,
		});
		return requestJson<KickChannelGoalsResponse>(this.config, path, {
			method: GET_v1_kick_channels_slug_goals.method,
		});
	}

	/** Get a channel's emotes plus the shared global emotes and emoji. */
	listChannelEmotes(
		params: ListKickChannelEmotesParams,
	): Promise<Result<KickChannelEmotesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_kick_channels_slug_emotes.path, {
			slug: params.slug,
		});
		return requestJson<KickChannelEmotesResponse>(this.config, path, {
			method: GET_v1_kick_channels_slug_emotes.method,
		});
	}

	/** Check whether a channel is live and get the current stream record. */
	getChannelLivestream(
		params: GetKickChannelLivestreamParams,
	): Promise<Result<KickChannelLivestreamResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_kick_channels_slug_livestream.path,
			{ slug: params.slug },
		);
		return requestJson<KickChannelLivestreamResponse>(this.config, path, {
			method: GET_v1_kick_channels_slug_livestream.method,
		});
	}

	/** Get a VOD by UUID, including the restricted state for subscriber-only videos. */
	getVideo(
		params: GetKickVideoParams,
	): Promise<Result<KickVideoResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_kick_videos_videoId.path, {
			videoId: params.videoId,
		});
		return requestJson<KickVideoResponse>(this.config, path, {
			method: GET_v1_kick_videos_videoId.method,
		});
	}

	/** Get a clip by id with its creator, channel and playback. */
	getClip(
		params: GetKickClipParams,
	): Promise<Result<KickClipResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_kick_clips_clipId.path, {
			clipId: params.clipId,
		});
		return requestJson<KickClipResponse>(this.config, path, {
			method: GET_v1_kick_clips_clipId.method,
		});
	}

	/** Transcribe a clip's audio by clip id. */
	getClipTranscript(
		params: GetKickClipTranscriptParams,
	): Promise<Result<KickClipTranscriptResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(KICK_CLIP_TRANSCRIPT_PATH, {
			clipId: params.clipId,
		});
		return requestJson<KickClipTranscriptResponse>(this.config, path, {
			method: "GET",
			query:
				params.allowLongTranscription === undefined
					? {}
					: { allowLongTranscription: params.allowLongTranscription },
		});
	}

	/** List global, category or web clips with sort, time window and cursor. */
	listClips(
		params: ListKickClipsParams = {},
	): Promise<Result<KickClipsResponse, SocialFetchSdkError>> {
		return requestJson<KickClipsResponse>(this.config, GET_v1_kick_clips.path, {
			method: GET_v1_kick_clips.method,
			query: toQuery(params),
		});
	}

	/** Get any user by username, with a degraded flag when account fields are unavailable. */
	getUser(
		params: GetKickUserParams,
	): Promise<Result<KickUserResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_kick_users_username.path, {
			username: params.username,
		});
		return requestJson<KickUserResponse>(this.config, path, {
			method: GET_v1_kick_users_username.method,
		});
	}

	/** List the live directory by viewers or featured order. */
	listLivestreams(
		params: ListKickLivestreamsParams = {},
	): Promise<Result<KickLivestreamsResponse, SocialFetchSdkError>> {
		return requestJson<KickLivestreamsResponse>(
			this.config,
			GET_v1_kick_livestreams.path,
			{
				method: GET_v1_kick_livestreams.method,
				query: toQuery(params),
			},
		);
	}

	/** Search channels and categories by a word of at least three characters. */
	search(
		params: SearchKickParams,
	): Promise<Result<KickSearchResponse, SocialFetchSdkError>> {
		return requestJson<KickSearchResponse>(
			this.config,
			GET_v1_kick_search.path,
			{
				method: GET_v1_kick_search.method,
				query: toQuery(params),
			},
		);
	}

	/** List the busiest categories, 32 per page up to page 20. */
	listCategories(
		params: ListKickCategoriesParams = {},
	): Promise<Result<KickCategoriesResponse, SocialFetchSdkError>> {
		return requestJson<KickCategoriesResponse>(
			this.config,
			GET_v1_kick_categories.path,
			{
				method: GET_v1_kick_categories.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a category by slug, including its follower count. */
	getCategory(
		params: GetKickCategoryParams,
	): Promise<Result<KickCategoryResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_kick_categories_slug.path, {
			slug: params.slug,
		});
		return requestJson<KickCategoryResponse>(this.config, path, {
			method: GET_v1_kick_categories_slug.method,
		});
	}

	/** List the top channels by followers and live status. */
	listTopChannels(
		params: ListKickChannelsTopParams = {},
	): Promise<Result<KickChannelsTopResponse, SocialFetchSdkError>> {
		// The route moved off /channels/top so a real channel named `top` resolves.
		return requestJson<KickChannelsTopResponse>(
			this.config,
			"/v1/kick/top-channels",
			{
				method: "GET",
				query: toQuery(params),
			},
		);
	}

	/** List events, the featured events, or one event with its streams or clips. */
	listEvents(
		params: ListKickEventsParams = {},
	): Promise<Result<KickEventsResponse, SocialFetchSdkError>> {
		return requestJson<KickEventsResponse>(
			this.config,
			GET_v1_kick_events.path,
			{
				method: GET_v1_kick_events.method,
				query: toQuery(params),
			},
		);
	}

	/** List drop campaigns, including expired ones. */
	listDrops(
		params: ListKickDropsParams = {},
	): Promise<Result<KickDropsResponse, SocialFetchSdkError>> {
		return requestJson<KickDropsResponse>(this.config, GET_v1_kick_drops.path, {
			method: GET_v1_kick_drops.method,
			query: toQuery(params),
		});
	}

	/** List the up to 100 people named as present in a live channel's chat. */
	listChannelChatters(
		params: ListKickChannelChattersParams,
	): Promise<Result<KickChannelChattersResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_kick_channels_slug_chatters.path,
			{ slug: params.slug },
		);
		return requestJson<KickChannelChattersResponse>(this.config, path, {
			method: GET_v1_kick_channels_slug_chatters.method,
		});
	}

	/** List the language codes the live directory accepts. */
	listLanguageCodes(): Promise<
		Result<KickLivestreamsLanguagesResponse, SocialFetchSdkError>
	> {
		return requestJson<KickLivestreamsLanguagesResponse>(
			this.config,
			"/v1/kick/livestreams/languages",
			{ method: "GET" },
		);
	}

	/** List the live streams receiving the most gifts. */
	listTopGiftedLivestreams(): Promise<
		Result<KickLivestreamsTopGiftedResponse, SocialFetchSdkError>
	> {
		return requestJson<KickLivestreamsTopGiftedResponse>(
			this.config,
			"/v1/kick/livestreams/top-gifted",
			{ method: "GET" },
		);
	}

	/** List Kick's top-level category groups. */
	listCategoryGroups(): Promise<
		Result<KickCategoryGroupsResponse, SocialFetchSdkError>
	> {
		return requestJson<KickCategoryGroupsResponse>(
			this.config,
			"/v1/kick/category-groups",
			{ method: "GET" },
		);
	}

	/** List the busiest categories by current viewers. */
	listTopCategories(
		params: ListKickCategoriesTopParams = {},
	): Promise<Result<KickCategoriesTopResponse, SocialFetchSdkError>> {
		return requestJson<KickCategoriesTopResponse>(
			this.config,
			"/v1/kick/top-categories",
			{ method: "GET", query: toQuery(params) },
		);
	}
}

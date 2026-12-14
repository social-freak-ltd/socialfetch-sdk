import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_dailymotion_categories_categoryId_videos_PathParams,
	GET_v1_dailymotion_categories_categoryId_videos_Query,
	GET_v1_dailymotion_categories_categoryId_videos_Response,
	GET_v1_dailymotion_channels_Response,
	GET_v1_dailymotion_feed_shorts_Query,
	GET_v1_dailymotion_feed_shorts_Response,
	GET_v1_dailymotion_hashtags_hashtag_videos_PathParams,
	GET_v1_dailymotion_hashtags_hashtag_videos_Query,
	GET_v1_dailymotion_hashtags_hashtag_videos_Response,
	GET_v1_dailymotion_playlists_playlistId_PathParams,
	GET_v1_dailymotion_playlists_playlistId_Query,
	GET_v1_dailymotion_playlists_playlistId_Response,
	GET_v1_dailymotion_users_search_Query,
	GET_v1_dailymotion_users_search_Response,
	GET_v1_dailymotion_users_user_followers_PathParams,
	GET_v1_dailymotion_users_user_followers_Query,
	GET_v1_dailymotion_users_user_followers_Response,
	GET_v1_dailymotion_users_user_following_PathParams,
	GET_v1_dailymotion_users_user_following_Query,
	GET_v1_dailymotion_users_user_following_Response,
	GET_v1_dailymotion_users_user_PathParams,
	GET_v1_dailymotion_users_user_playlists_PathParams,
	GET_v1_dailymotion_users_user_playlists_Query,
	GET_v1_dailymotion_users_user_playlists_Response,
	GET_v1_dailymotion_users_user_Query,
	GET_v1_dailymotion_users_user_Response,
	GET_v1_dailymotion_users_user_videos_PathParams,
	GET_v1_dailymotion_users_user_videos_Query,
	GET_v1_dailymotion_users_user_videos_Response,
	GET_v1_dailymotion_videos_search_Query,
	GET_v1_dailymotion_videos_search_Response,
	GET_v1_dailymotion_videos_videoId_comments_commentId_replies_PathParams,
	GET_v1_dailymotion_videos_videoId_comments_commentId_replies_Query,
	GET_v1_dailymotion_videos_videoId_comments_commentId_replies_Response,
	GET_v1_dailymotion_videos_videoId_comments_PathParams,
	GET_v1_dailymotion_videos_videoId_comments_Query,
	GET_v1_dailymotion_videos_videoId_comments_Response,
	GET_v1_dailymotion_videos_videoId_PathParams,
	GET_v1_dailymotion_videos_videoId_Query,
	GET_v1_dailymotion_videos_videoId_Response,
	GET_v1_dailymotion_videos_videoId_related_PathParams,
	GET_v1_dailymotion_videos_videoId_related_Query,
	GET_v1_dailymotion_videos_videoId_related_Response,
	GET_v1_dailymotion_videos_videoId_subtitles_PathParams,
	GET_v1_dailymotion_videos_videoId_subtitles_Query,
	GET_v1_dailymotion_videos_videoId_subtitles_Response,
	GET_v1_dailymotion_videos_videoId_transcript_PathParams,
	GET_v1_dailymotion_videos_videoId_transcript_Query,
	GET_v1_dailymotion_videos_videoId_transcript_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_dailymotion_categories_categoryId_videos,
	GET_v1_dailymotion_channels,
	GET_v1_dailymotion_feed_shorts,
	GET_v1_dailymotion_hashtags_hashtag_videos,
	GET_v1_dailymotion_playlists_playlistId,
	GET_v1_dailymotion_users_search,
	GET_v1_dailymotion_users_user,
	GET_v1_dailymotion_users_user_followers,
	GET_v1_dailymotion_users_user_following,
	GET_v1_dailymotion_users_user_playlists,
	GET_v1_dailymotion_users_user_videos,
	GET_v1_dailymotion_videos_search,
	GET_v1_dailymotion_videos_videoId,
	GET_v1_dailymotion_videos_videoId_comments,
	GET_v1_dailymotion_videos_videoId_comments_commentId_replies,
	GET_v1_dailymotion_videos_videoId_related,
	GET_v1_dailymotion_videos_videoId_subtitles,
	GET_v1_dailymotion_videos_videoId_transcript,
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

export type DailymotionVideoResponse =
	GET_v1_dailymotion_videos_videoId_Response;
export type GetDailymotionVideoParams =
	GET_v1_dailymotion_videos_videoId_PathParams &
		GET_v1_dailymotion_videos_videoId_Query;

export type DailymotionVideosSearchResponse =
	GET_v1_dailymotion_videos_search_Response;
export type SearchDailymotionVideosParams =
	GET_v1_dailymotion_videos_search_Query;

export type DailymotionVideoRelatedResponse =
	GET_v1_dailymotion_videos_videoId_related_Response;
export type ListDailymotionRelatedVideosParams =
	GET_v1_dailymotion_videos_videoId_related_PathParams &
		GET_v1_dailymotion_videos_videoId_related_Query;

export type DailymotionVideoSubtitlesResponse =
	GET_v1_dailymotion_videos_videoId_subtitles_Response;
export type GetDailymotionVideoSubtitlesParams =
	GET_v1_dailymotion_videos_videoId_subtitles_PathParams &
		GET_v1_dailymotion_videos_videoId_subtitles_Query;

export type DailymotionVideoCommentsResponse =
	GET_v1_dailymotion_videos_videoId_comments_Response;
export type ListDailymotionVideoCommentsParams =
	GET_v1_dailymotion_videos_videoId_comments_PathParams &
		GET_v1_dailymotion_videos_videoId_comments_Query;

export type DailymotionCommentRepliesResponse =
	GET_v1_dailymotion_videos_videoId_comments_commentId_replies_Response;
export type ListDailymotionCommentRepliesParams =
	GET_v1_dailymotion_videos_videoId_comments_commentId_replies_PathParams &
		GET_v1_dailymotion_videos_videoId_comments_commentId_replies_Query;

export type DailymotionVideoTranscriptResponse =
	GET_v1_dailymotion_videos_videoId_transcript_Response;
export type GetDailymotionVideoTranscriptParams =
	GET_v1_dailymotion_videos_videoId_transcript_PathParams &
		GET_v1_dailymotion_videos_videoId_transcript_Query;

export type DailymotionUserResponse = GET_v1_dailymotion_users_user_Response;
export type GetDailymotionUserParams =
	GET_v1_dailymotion_users_user_PathParams &
		GET_v1_dailymotion_users_user_Query;

export type DailymotionUsersSearchResponse =
	GET_v1_dailymotion_users_search_Response;
export type SearchDailymotionUsersParams =
	GET_v1_dailymotion_users_search_Query;

export type DailymotionUserVideosResponse =
	GET_v1_dailymotion_users_user_videos_Response;
export type ListDailymotionUserVideosParams =
	GET_v1_dailymotion_users_user_videos_PathParams &
		GET_v1_dailymotion_users_user_videos_Query;

export type DailymotionUserFollowersResponse =
	GET_v1_dailymotion_users_user_followers_Response;
export type ListDailymotionUserFollowersParams =
	GET_v1_dailymotion_users_user_followers_PathParams &
		GET_v1_dailymotion_users_user_followers_Query;

export type DailymotionUserFollowingResponse =
	GET_v1_dailymotion_users_user_following_Response;
export type ListDailymotionUserFollowingParams =
	GET_v1_dailymotion_users_user_following_PathParams &
		GET_v1_dailymotion_users_user_following_Query;

export type DailymotionUserPlaylistsResponse =
	GET_v1_dailymotion_users_user_playlists_Response;
export type ListDailymotionUserPlaylistsParams =
	GET_v1_dailymotion_users_user_playlists_PathParams &
		GET_v1_dailymotion_users_user_playlists_Query;

export type DailymotionPlaylistResponse =
	GET_v1_dailymotion_playlists_playlistId_Response;
export type GetDailymotionPlaylistParams =
	GET_v1_dailymotion_playlists_playlistId_PathParams &
		GET_v1_dailymotion_playlists_playlistId_Query;

export type DailymotionChannelsResponse = GET_v1_dailymotion_channels_Response;

export type DailymotionCategoryVideosResponse =
	GET_v1_dailymotion_categories_categoryId_videos_Response;
export type ListDailymotionCategoryVideosParams =
	GET_v1_dailymotion_categories_categoryId_videos_PathParams &
		GET_v1_dailymotion_categories_categoryId_videos_Query;

export type DailymotionHashtagVideosResponse =
	GET_v1_dailymotion_hashtags_hashtag_videos_Response;
export type ListDailymotionHashtagVideosParams =
	GET_v1_dailymotion_hashtags_hashtag_videos_PathParams &
		GET_v1_dailymotion_hashtags_hashtag_videos_Query;

export type DailymotionShortsFeedResponse =
	GET_v1_dailymotion_feed_shorts_Response;
export type GetDailymotionShortsFeedParams =
	GET_v1_dailymotion_feed_shorts_Query;

/** Dailymotion: videos, comments, transcripts, users, playlists and discovery feeds. */
export class SocialFetchDailymotionResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a video with its metrics, images, embed code, owner and extras. */
	getVideo(
		params: GetDailymotionVideoParams,
	): Promise<Result<DailymotionVideoResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_dailymotion_videos_videoId.path, {
			videoId,
		});
		return requestJson<DailymotionVideoResponse>(this.config, path, {
			method: GET_v1_dailymotion_videos_videoId.method,
			query: toQuery(queryRest),
		});
	}

	/** Search videos by term with filters for category, place, length and date. */
	searchVideos(
		params: SearchDailymotionVideosParams = {},
	): Promise<Result<DailymotionVideosSearchResponse, SocialFetchSdkError>> {
		return requestJson<DailymotionVideosSearchResponse>(
			this.config,
			GET_v1_dailymotion_videos_search.path,
			{
				method: GET_v1_dailymotion_videos_search.method,
				query: toQuery(params),
			},
		);
	}

	/** List related videos from the watch queue or the API list. */
	listRelatedVideos(
		params: ListDailymotionRelatedVideosParams,
	): Promise<Result<DailymotionVideoRelatedResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_videos_videoId_related.path,
			{ videoId },
		);
		return requestJson<DailymotionVideoRelatedResponse>(this.config, path, {
			method: GET_v1_dailymotion_videos_videoId_related.method,
			query: toQuery(queryRest),
		});
	}

	/** List the subtitle languages a video has. */
	getVideoSubtitles(
		params: GetDailymotionVideoSubtitlesParams,
	): Promise<Result<DailymotionVideoSubtitlesResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_videos_videoId_subtitles.path,
			{ videoId },
		);
		return requestJson<DailymotionVideoSubtitlesResponse>(this.config, path, {
			method: GET_v1_dailymotion_videos_videoId_subtitles.method,
			query: toQuery(queryRest),
		});
	}

	/** List top-level comments and their first replies. */
	listVideoComments(
		params: ListDailymotionVideoCommentsParams,
	): Promise<Result<DailymotionVideoCommentsResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_videos_videoId_comments.path,
			{ videoId },
		);
		return requestJson<DailymotionVideoCommentsResponse>(this.config, path, {
			method: GET_v1_dailymotion_videos_videoId_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** List the replies to one top-level comment. */
	listCommentReplies(
		params: ListDailymotionCommentRepliesParams,
	): Promise<Result<DailymotionCommentRepliesResponse, SocialFetchSdkError>> {
		const { videoId, commentId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_videos_videoId_comments_commentId_replies.path,
			{ videoId, commentId },
		);
		return requestJson<DailymotionCommentRepliesResponse>(this.config, path, {
			method:
				GET_v1_dailymotion_videos_videoId_comments_commentId_replies.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a video's transcript as timecoded lines. */
	getVideoTranscript(
		params: GetDailymotionVideoTranscriptParams,
	): Promise<Result<DailymotionVideoTranscriptResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_videos_videoId_transcript.path,
			{ videoId },
		);
		return requestJson<DailymotionVideoTranscriptResponse>(this.config, path, {
			method: GET_v1_dailymotion_videos_videoId_transcript.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a user by id, username or profile URL. */
	getUser(
		params: GetDailymotionUserParams,
	): Promise<Result<DailymotionUserResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_dailymotion_users_user.path, {
			user,
		});
		return requestJson<DailymotionUserResponse>(this.config, path, {
			method: GET_v1_dailymotion_users_user.method,
			query: toQuery(queryRest),
		});
	}

	/** Search users by name, optionally keeping only partners or verified accounts. */
	searchUsers(
		params: SearchDailymotionUsersParams,
	): Promise<Result<DailymotionUsersSearchResponse, SocialFetchSdkError>> {
		return requestJson<DailymotionUsersSearchResponse>(
			this.config,
			GET_v1_dailymotion_users_search.path,
			{
				method: GET_v1_dailymotion_users_search.method,
				query: toQuery(params),
			},
		);
	}

	/** List a user's videos by recent, old, most visited or trending. */
	listUserVideos(
		params: ListDailymotionUserVideosParams,
	): Promise<Result<DailymotionUserVideosResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_users_user_videos.path,
			{ user },
		);
		return requestJson<DailymotionUserVideosResponse>(this.config, path, {
			method: GET_v1_dailymotion_users_user_videos.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's followers. */
	listUserFollowers(
		params: ListDailymotionUserFollowersParams,
	): Promise<Result<DailymotionUserFollowersResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_users_user_followers.path,
			{ user },
		);
		return requestJson<DailymotionUserFollowersResponse>(this.config, path, {
			method: GET_v1_dailymotion_users_user_followers.method,
			query: toQuery(queryRest),
		});
	}

	/** List the accounts a user follows. */
	listUserFollowing(
		params: ListDailymotionUserFollowingParams,
	): Promise<Result<DailymotionUserFollowingResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_users_user_following.path,
			{ user },
		);
		return requestJson<DailymotionUserFollowingResponse>(this.config, path, {
			method: GET_v1_dailymotion_users_user_following.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's playlists. */
	listUserPlaylists(
		params: ListDailymotionUserPlaylistsParams,
	): Promise<Result<DailymotionUserPlaylistsResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_users_user_playlists.path,
			{ user },
		);
		return requestJson<DailymotionUserPlaylistsResponse>(this.config, path, {
			method: GET_v1_dailymotion_users_user_playlists.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a playlist and a page of its videos. */
	getPlaylist(
		params: GetDailymotionPlaylistParams,
	): Promise<Result<DailymotionPlaylistResponse, SocialFetchSdkError>> {
		const { playlistId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_playlists_playlistId.path,
			{ playlistId },
		);
		return requestJson<DailymotionPlaylistResponse>(this.config, path, {
			method: GET_v1_dailymotion_playlists_playlistId.method,
			query: toQuery(queryRest),
		});
	}

	/** List the 17 categories and the id each one uses. */
	listChannels(): Promise<
		Result<DailymotionChannelsResponse, SocialFetchSdkError>
	> {
		return requestJson<DailymotionChannelsResponse>(
			this.config,
			GET_v1_dailymotion_channels.path,
			{ method: GET_v1_dailymotion_channels.method },
		);
	}

	/** List a category feed by category id. */
	listCategoryVideos(
		params: ListDailymotionCategoryVideosParams,
	): Promise<Result<DailymotionCategoryVideosResponse, SocialFetchSdkError>> {
		const { categoryId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_categories_categoryId_videos.path,
			{ categoryId },
		);
		return requestJson<DailymotionCategoryVideosResponse>(this.config, path, {
			method: GET_v1_dailymotion_categories_categoryId_videos.method,
			query: toQuery(queryRest),
		});
	}

	/** List videos with a hashtag in the US view. */
	listHashtagVideos(
		params: ListDailymotionHashtagVideosParams,
	): Promise<Result<DailymotionHashtagVideosResponse, SocialFetchSdkError>> {
		const { hashtag, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dailymotion_hashtags_hashtag_videos.path,
			{ hashtag },
		);
		return requestJson<DailymotionHashtagVideosResponse>(this.config, path, {
			method: GET_v1_dailymotion_hashtags_hashtag_videos.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a feed of short videos for a country. */
	getShortsFeed(
		params: GetDailymotionShortsFeedParams = {},
	): Promise<Result<DailymotionShortsFeedResponse, SocialFetchSdkError>> {
		return requestJson<DailymotionShortsFeedResponse>(
			this.config,
			GET_v1_dailymotion_feed_shorts.path,
			{
				method: GET_v1_dailymotion_feed_shorts.method,
				query: toQuery(params),
			},
		);
	}
}

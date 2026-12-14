import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_vimeo_categories_Response,
	GET_v1_vimeo_channels_channel_PathParams,
	GET_v1_vimeo_channels_channel_Query,
	GET_v1_vimeo_channels_channel_Response,
	GET_v1_vimeo_channels_channel_subscribers_PathParams,
	GET_v1_vimeo_channels_channel_subscribers_Query,
	GET_v1_vimeo_channels_channel_subscribers_Response,
	GET_v1_vimeo_channels_channel_videos_PathParams,
	GET_v1_vimeo_channels_channel_videos_Query,
	GET_v1_vimeo_channels_channel_videos_Response,
	GET_v1_vimeo_channels_search_Query,
	GET_v1_vimeo_channels_search_Response,
	GET_v1_vimeo_groups_group_members_PathParams,
	GET_v1_vimeo_groups_group_members_Query,
	GET_v1_vimeo_groups_group_members_Response,
	GET_v1_vimeo_groups_group_PathParams,
	GET_v1_vimeo_groups_group_Query,
	GET_v1_vimeo_groups_group_Response,
	GET_v1_vimeo_groups_group_videos_PathParams,
	GET_v1_vimeo_groups_group_videos_Query,
	GET_v1_vimeo_groups_group_videos_Response,
	GET_v1_vimeo_groups_search_Query,
	GET_v1_vimeo_groups_search_Response,
	GET_v1_vimeo_ondemand_slug_PathParams,
	GET_v1_vimeo_ondemand_slug_Query,
	GET_v1_vimeo_ondemand_slug_Response,
	GET_v1_vimeo_showcases_showcaseId_PathParams,
	GET_v1_vimeo_showcases_showcaseId_Query,
	GET_v1_vimeo_showcases_showcaseId_Response,
	GET_v1_vimeo_showcases_showcaseId_videos_PathParams,
	GET_v1_vimeo_showcases_showcaseId_videos_Query,
	GET_v1_vimeo_showcases_showcaseId_videos_Response,
	GET_v1_vimeo_tags_tag_videos_PathParams,
	GET_v1_vimeo_tags_tag_videos_Query,
	GET_v1_vimeo_tags_tag_videos_Response,
	GET_v1_vimeo_users_search_Query,
	GET_v1_vimeo_users_search_Response,
	GET_v1_vimeo_users_user_appearances_PathParams,
	GET_v1_vimeo_users_user_appearances_Query,
	GET_v1_vimeo_users_user_appearances_Response,
	GET_v1_vimeo_users_user_channels_PathParams,
	GET_v1_vimeo_users_user_channels_Query,
	GET_v1_vimeo_users_user_channels_Response,
	GET_v1_vimeo_users_user_followers_PathParams,
	GET_v1_vimeo_users_user_followers_Query,
	GET_v1_vimeo_users_user_followers_Response,
	GET_v1_vimeo_users_user_following_PathParams,
	GET_v1_vimeo_users_user_following_Query,
	GET_v1_vimeo_users_user_following_Response,
	GET_v1_vimeo_users_user_groups_PathParams,
	GET_v1_vimeo_users_user_groups_Query,
	GET_v1_vimeo_users_user_groups_Response,
	GET_v1_vimeo_users_user_likes_PathParams,
	GET_v1_vimeo_users_user_likes_Query,
	GET_v1_vimeo_users_user_likes_Response,
	GET_v1_vimeo_users_user_PathParams,
	GET_v1_vimeo_users_user_Query,
	GET_v1_vimeo_users_user_Response,
	GET_v1_vimeo_users_user_showcases_PathParams,
	GET_v1_vimeo_users_user_showcases_Query,
	GET_v1_vimeo_users_user_showcases_Response,
	GET_v1_vimeo_users_user_videos_PathParams,
	GET_v1_vimeo_users_user_videos_Query,
	GET_v1_vimeo_users_user_videos_Response,
	GET_v1_vimeo_videos_browse_Query,
	GET_v1_vimeo_videos_browse_Response,
	GET_v1_vimeo_videos_search_Query,
	GET_v1_vimeo_videos_search_Response,
	GET_v1_vimeo_videos_videoId_captions_PathParams,
	GET_v1_vimeo_videos_videoId_captions_Query,
	GET_v1_vimeo_videos_videoId_captions_Response,
	GET_v1_vimeo_videos_videoId_comments_PathParams,
	GET_v1_vimeo_videos_videoId_comments_Query,
	GET_v1_vimeo_videos_videoId_comments_Response,
	GET_v1_vimeo_videos_videoId_credits_PathParams,
	GET_v1_vimeo_videos_videoId_credits_Query,
	GET_v1_vimeo_videos_videoId_credits_Response,
	GET_v1_vimeo_videos_videoId_embed_PathParams,
	GET_v1_vimeo_videos_videoId_embed_Query,
	GET_v1_vimeo_videos_videoId_embed_Response,
	GET_v1_vimeo_videos_videoId_likes_PathParams,
	GET_v1_vimeo_videos_videoId_likes_Query,
	GET_v1_vimeo_videos_videoId_likes_Response,
	GET_v1_vimeo_videos_videoId_PathParams,
	GET_v1_vimeo_videos_videoId_Query,
	GET_v1_vimeo_videos_videoId_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_vimeo_categories,
	GET_v1_vimeo_channels_channel,
	GET_v1_vimeo_channels_channel_subscribers,
	GET_v1_vimeo_channels_channel_videos,
	GET_v1_vimeo_channels_search,
	GET_v1_vimeo_groups_group,
	GET_v1_vimeo_groups_group_members,
	GET_v1_vimeo_groups_group_videos,
	GET_v1_vimeo_groups_search,
	GET_v1_vimeo_ondemand_slug,
	GET_v1_vimeo_showcases_showcaseId,
	GET_v1_vimeo_showcases_showcaseId_videos,
	GET_v1_vimeo_tags_tag_videos,
	GET_v1_vimeo_users_search,
	GET_v1_vimeo_users_user,
	GET_v1_vimeo_users_user_appearances,
	GET_v1_vimeo_users_user_channels,
	GET_v1_vimeo_users_user_followers,
	GET_v1_vimeo_users_user_following,
	GET_v1_vimeo_users_user_groups,
	GET_v1_vimeo_users_user_likes,
	GET_v1_vimeo_users_user_showcases,
	GET_v1_vimeo_users_user_videos,
	GET_v1_vimeo_videos_browse,
	GET_v1_vimeo_videos_search,
	GET_v1_vimeo_videos_videoId,
	GET_v1_vimeo_videos_videoId_captions,
	GET_v1_vimeo_videos_videoId_comments,
	GET_v1_vimeo_videos_videoId_credits,
	GET_v1_vimeo_videos_videoId_embed,
	GET_v1_vimeo_videos_videoId_likes,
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

export type VimeoVideoResponse = GET_v1_vimeo_videos_videoId_Response;
export type GetVimeoVideoParams = GET_v1_vimeo_videos_videoId_PathParams &
	GET_v1_vimeo_videos_videoId_Query;

export type VimeoVideoEmbedResponse =
	GET_v1_vimeo_videos_videoId_embed_Response;
export type GetVimeoVideoEmbedParams =
	GET_v1_vimeo_videos_videoId_embed_PathParams &
		GET_v1_vimeo_videos_videoId_embed_Query;

export type VimeoVideoCaptionsResponse =
	GET_v1_vimeo_videos_videoId_captions_Response;
export type GetVimeoVideoCaptionsParams =
	GET_v1_vimeo_videos_videoId_captions_PathParams &
		GET_v1_vimeo_videos_videoId_captions_Query;

export type VimeoVideoCommentsResponse =
	GET_v1_vimeo_videos_videoId_comments_Response;
export type ListVimeoVideoCommentsParams =
	GET_v1_vimeo_videos_videoId_comments_PathParams &
		GET_v1_vimeo_videos_videoId_comments_Query;

export type VimeoVideoCreditsResponse =
	GET_v1_vimeo_videos_videoId_credits_Response;
export type ListVimeoVideoCreditsParams =
	GET_v1_vimeo_videos_videoId_credits_PathParams &
		GET_v1_vimeo_videos_videoId_credits_Query;

export type VimeoVideoLikesResponse =
	GET_v1_vimeo_videos_videoId_likes_Response;
export type ListVimeoVideoLikesParams =
	GET_v1_vimeo_videos_videoId_likes_PathParams &
		GET_v1_vimeo_videos_videoId_likes_Query;

export type VimeoUserResponse = GET_v1_vimeo_users_user_Response;
export type GetVimeoUserParams = GET_v1_vimeo_users_user_PathParams &
	GET_v1_vimeo_users_user_Query;

export type VimeoUserVideosResponse = GET_v1_vimeo_users_user_videos_Response;
export type ListVimeoUserVideosParams =
	GET_v1_vimeo_users_user_videos_PathParams &
		GET_v1_vimeo_users_user_videos_Query;

export type VimeoUserLikesResponse = GET_v1_vimeo_users_user_likes_Response;
export type ListVimeoUserLikesParams =
	GET_v1_vimeo_users_user_likes_PathParams &
		GET_v1_vimeo_users_user_likes_Query;

export type VimeoUserAppearancesResponse =
	GET_v1_vimeo_users_user_appearances_Response;
export type ListVimeoUserAppearancesParams =
	GET_v1_vimeo_users_user_appearances_PathParams &
		GET_v1_vimeo_users_user_appearances_Query;

export type VimeoUserShowcasesResponse =
	GET_v1_vimeo_users_user_showcases_Response;
export type ListVimeoUserShowcasesParams =
	GET_v1_vimeo_users_user_showcases_PathParams &
		GET_v1_vimeo_users_user_showcases_Query;

export type VimeoUserChannelsResponse =
	GET_v1_vimeo_users_user_channels_Response;
export type ListVimeoUserChannelsParams =
	GET_v1_vimeo_users_user_channels_PathParams &
		GET_v1_vimeo_users_user_channels_Query;

export type VimeoUserGroupsResponse = GET_v1_vimeo_users_user_groups_Response;
export type ListVimeoUserGroupsParams =
	GET_v1_vimeo_users_user_groups_PathParams &
		GET_v1_vimeo_users_user_groups_Query;

export type VimeoUserFollowersResponse =
	GET_v1_vimeo_users_user_followers_Response;
export type ListVimeoUserFollowersParams =
	GET_v1_vimeo_users_user_followers_PathParams &
		GET_v1_vimeo_users_user_followers_Query;

export type VimeoUserFollowingResponse =
	GET_v1_vimeo_users_user_following_Response;
export type ListVimeoUserFollowingParams =
	GET_v1_vimeo_users_user_following_PathParams &
		GET_v1_vimeo_users_user_following_Query;

export type VimeoChannelResponse = GET_v1_vimeo_channels_channel_Response;
export type GetVimeoChannelParams = GET_v1_vimeo_channels_channel_PathParams &
	GET_v1_vimeo_channels_channel_Query;

export type VimeoChannelVideosResponse =
	GET_v1_vimeo_channels_channel_videos_Response;
export type ListVimeoChannelVideosParams =
	GET_v1_vimeo_channels_channel_videos_PathParams &
		GET_v1_vimeo_channels_channel_videos_Query;

export type VimeoChannelSubscribersResponse =
	GET_v1_vimeo_channels_channel_subscribers_Response;
export type ListVimeoChannelSubscribersParams =
	GET_v1_vimeo_channels_channel_subscribers_PathParams &
		GET_v1_vimeo_channels_channel_subscribers_Query;

export type VimeoGroupResponse = GET_v1_vimeo_groups_group_Response;
export type GetVimeoGroupParams = GET_v1_vimeo_groups_group_PathParams &
	GET_v1_vimeo_groups_group_Query;

export type VimeoGroupVideosResponse =
	GET_v1_vimeo_groups_group_videos_Response;
export type ListVimeoGroupVideosParams =
	GET_v1_vimeo_groups_group_videos_PathParams &
		GET_v1_vimeo_groups_group_videos_Query;

export type VimeoGroupMembersResponse =
	GET_v1_vimeo_groups_group_members_Response;
export type ListVimeoGroupMembersParams =
	GET_v1_vimeo_groups_group_members_PathParams &
		GET_v1_vimeo_groups_group_members_Query;

export type VimeoShowcaseResponse = GET_v1_vimeo_showcases_showcaseId_Response;
export type GetVimeoShowcaseParams =
	GET_v1_vimeo_showcases_showcaseId_PathParams &
		GET_v1_vimeo_showcases_showcaseId_Query;

export type VimeoShowcaseVideosResponse =
	GET_v1_vimeo_showcases_showcaseId_videos_Response;
export type ListVimeoShowcaseVideosParams =
	GET_v1_vimeo_showcases_showcaseId_videos_PathParams &
		GET_v1_vimeo_showcases_showcaseId_videos_Query;

export type VimeoVideosSearchResponse = GET_v1_vimeo_videos_search_Response;
export type SearchVimeoVideosParams = GET_v1_vimeo_videos_search_Query;

export type VimeoUsersSearchResponse = GET_v1_vimeo_users_search_Response;
export type SearchVimeoUsersParams = GET_v1_vimeo_users_search_Query;

export type VimeoChannelsSearchResponse = GET_v1_vimeo_channels_search_Response;
export type SearchVimeoChannelsParams = GET_v1_vimeo_channels_search_Query;

export type VimeoGroupsSearchResponse = GET_v1_vimeo_groups_search_Response;
export type SearchVimeoGroupsParams = GET_v1_vimeo_groups_search_Query;

export type VimeoCategoriesResponse = GET_v1_vimeo_categories_Response;

export type VimeoTagVideosResponse = GET_v1_vimeo_tags_tag_videos_Response;
export type ListVimeoTagVideosParams = GET_v1_vimeo_tags_tag_videos_PathParams &
	GET_v1_vimeo_tags_tag_videos_Query;

export type VimeoOnDemandResponse = GET_v1_vimeo_ondemand_slug_Response;
export type GetVimeoOnDemandParams = GET_v1_vimeo_ondemand_slug_PathParams &
	GET_v1_vimeo_ondemand_slug_Query;

export type VimeoVideosBrowseResponse = GET_v1_vimeo_videos_browse_Response;
export type BrowseVimeoVideosParams = GET_v1_vimeo_videos_browse_Query;

/** Vimeo videos, users, channels, groups, showcases, search, comments and catalog. */
export class SocialFetchVimeoResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get one video with its owner, privacy, thumbnails and public counts. */
	getVideo(
		params: GetVimeoVideoParams,
	): Promise<Result<VimeoVideoResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_videos_videoId.path, {
			videoId,
		});
		return requestJson<VimeoVideoResponse>(this.config, path, {
			method: GET_v1_vimeo_videos_videoId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one video's embed markup, size, thumbnails and owner. */
	getVideoEmbed(
		params: GetVimeoVideoEmbedParams,
	): Promise<Result<VimeoVideoEmbedResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_videos_videoId_embed.path, {
			videoId,
		});
		return requestJson<VimeoVideoEmbedResponse>(this.config, path, {
			method: GET_v1_vimeo_videos_videoId_embed.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a video's caption and subtitle tracks with parsed cues. */
	getVideoCaptions(
		params: GetVimeoVideoCaptionsParams,
	): Promise<Result<VimeoVideoCaptionsResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_vimeo_videos_videoId_captions.path,
			{ videoId },
		);
		return requestJson<VimeoVideoCaptionsResponse>(this.config, path, {
			method: GET_v1_vimeo_videos_videoId_captions.method,
			query: toQuery(queryRest),
		});
	}

	/** List a video's comments, newest first. */
	listVideoComments(
		params: ListVimeoVideoCommentsParams,
	): Promise<Result<VimeoVideoCommentsResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_vimeo_videos_videoId_comments.path,
			{ videoId },
		);
		return requestJson<VimeoVideoCommentsResponse>(this.config, path, {
			method: GET_v1_vimeo_videos_videoId_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** List a video's credits with names, roles and users. */
	listVideoCredits(
		params: ListVimeoVideoCreditsParams,
	): Promise<Result<VimeoVideoCreditsResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_vimeo_videos_videoId_credits.path,
			{ videoId },
		);
		return requestJson<VimeoVideoCreditsResponse>(this.config, path, {
			method: GET_v1_vimeo_videos_videoId_credits.method,
			query: toQuery(queryRest),
		});
	}

	/** List the users who liked a video. */
	listVideoLikes(
		params: ListVimeoVideoLikesParams,
	): Promise<Result<VimeoVideoLikesResponse, SocialFetchSdkError>> {
		const { videoId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_videos_videoId_likes.path, {
			videoId,
		});
		return requestJson<VimeoVideoLikesResponse>(this.config, path, {
			method: GET_v1_vimeo_videos_videoId_likes.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a user's profile, links, account flags, counts and profile fields. */
	getUser(
		params: GetVimeoUserParams,
	): Promise<Result<VimeoUserResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_users_user.path, { user });
		return requestJson<VimeoUserResponse>(this.config, path, {
			method: GET_v1_vimeo_users_user.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's uploaded videos, newest first. */
	listUserVideos(
		params: ListVimeoUserVideosParams,
	): Promise<Result<VimeoUserVideosResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_users_user_videos.path, {
			user,
		});
		return requestJson<VimeoUserVideosResponse>(this.config, path, {
			method: GET_v1_vimeo_users_user_videos.method,
			query: toQuery(queryRest),
		});
	}

	/** List the videos a user liked. */
	listUserLikes(
		params: ListVimeoUserLikesParams,
	): Promise<Result<VimeoUserLikesResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_users_user_likes.path, {
			user,
		});
		return requestJson<VimeoUserLikesResponse>(this.config, path, {
			method: GET_v1_vimeo_users_user_likes.method,
			query: toQuery(queryRest),
		});
	}

	/** List the videos a user appears in. */
	listUserAppearances(
		params: ListVimeoUserAppearancesParams,
	): Promise<Result<VimeoUserAppearancesResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_vimeo_users_user_appearances.path,
			{ user },
		);
		return requestJson<VimeoUserAppearancesResponse>(this.config, path, {
			method: GET_v1_vimeo_users_user_appearances.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's showcases. */
	listUserShowcases(
		params: ListVimeoUserShowcasesParams,
	): Promise<Result<VimeoUserShowcasesResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_users_user_showcases.path, {
			user,
		});
		return requestJson<VimeoUserShowcasesResponse>(this.config, path, {
			method: GET_v1_vimeo_users_user_showcases.method,
			query: toQuery(queryRest),
		});
	}

	/** List the channels a user belongs to. */
	listUserChannels(
		params: ListVimeoUserChannelsParams,
	): Promise<Result<VimeoUserChannelsResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_users_user_channels.path, {
			user,
		});
		return requestJson<VimeoUserChannelsResponse>(this.config, path, {
			method: GET_v1_vimeo_users_user_channels.method,
			query: toQuery(queryRest),
		});
	}

	/** List the groups a user belongs to. */
	listUserGroups(
		params: ListVimeoUserGroupsParams,
	): Promise<Result<VimeoUserGroupsResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_users_user_groups.path, {
			user,
		});
		return requestJson<VimeoUserGroupsResponse>(this.config, path, {
			method: GET_v1_vimeo_users_user_groups.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's followers. */
	listUserFollowers(
		params: ListVimeoUserFollowersParams,
	): Promise<Result<VimeoUserFollowersResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_users_user_followers.path, {
			user,
		});
		return requestJson<VimeoUserFollowersResponse>(this.config, path, {
			method: GET_v1_vimeo_users_user_followers.method,
			query: toQuery(queryRest),
		});
	}

	/** List the accounts a user follows. */
	listUserFollowing(
		params: ListVimeoUserFollowingParams,
	): Promise<Result<VimeoUserFollowingResponse, SocialFetchSdkError>> {
		const { user, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_users_user_following.path, {
			user,
		});
		return requestJson<VimeoUserFollowingResponse>(this.config, path, {
			method: GET_v1_vimeo_users_user_following.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a channel's name, branding, creator and counts. */
	getChannel(
		params: GetVimeoChannelParams,
	): Promise<Result<VimeoChannelResponse, SocialFetchSdkError>> {
		const { channel, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_channels_channel.path, {
			channel,
		});
		return requestJson<VimeoChannelResponse>(this.config, path, {
			method: GET_v1_vimeo_channels_channel.method,
			query: toQuery(queryRest),
		});
	}

	/** List a channel's videos. */
	listChannelVideos(
		params: ListVimeoChannelVideosParams,
	): Promise<Result<VimeoChannelVideosResponse, SocialFetchSdkError>> {
		const { channel, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_vimeo_channels_channel_videos.path,
			{ channel },
		);
		return requestJson<VimeoChannelVideosResponse>(this.config, path, {
			method: GET_v1_vimeo_channels_channel_videos.method,
			query: toQuery(queryRest),
		});
	}

	/** List a channel's subscribers as user records. */
	listChannelSubscribers(
		params: ListVimeoChannelSubscribersParams,
	): Promise<Result<VimeoChannelSubscribersResponse, SocialFetchSdkError>> {
		const { channel, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_vimeo_channels_channel_subscribers.path,
			{ channel },
		);
		return requestJson<VimeoChannelSubscribersResponse>(this.config, path, {
			method: GET_v1_vimeo_channels_channel_subscribers.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a group's name, branding, creator and counts. */
	getGroup(
		params: GetVimeoGroupParams,
	): Promise<Result<VimeoGroupResponse, SocialFetchSdkError>> {
		const { group, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_groups_group.path, {
			group,
		});
		return requestJson<VimeoGroupResponse>(this.config, path, {
			method: GET_v1_vimeo_groups_group.method,
			query: toQuery(queryRest),
		});
	}

	/** List a group's videos. */
	listGroupVideos(
		params: ListVimeoGroupVideosParams,
	): Promise<Result<VimeoGroupVideosResponse, SocialFetchSdkError>> {
		const { group, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_groups_group_videos.path, {
			group,
		});
		return requestJson<VimeoGroupVideosResponse>(this.config, path, {
			method: GET_v1_vimeo_groups_group_videos.method,
			query: toQuery(queryRest),
		});
	}

	/** List a group's members as user records. */
	listGroupMembers(
		params: ListVimeoGroupMembersParams,
	): Promise<Result<VimeoGroupMembersResponse, SocialFetchSdkError>> {
		const { group, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_groups_group_members.path, {
			group,
		});
		return requestJson<VimeoGroupMembersResponse>(this.config, path, {
			method: GET_v1_vimeo_groups_group_members.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a showcase's title, owner, thumbnails and video count. */
	getShowcase(
		params: GetVimeoShowcaseParams,
	): Promise<Result<VimeoShowcaseResponse, SocialFetchSdkError>> {
		const { showcaseId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_showcases_showcaseId.path, {
			showcaseId,
		});
		return requestJson<VimeoShowcaseResponse>(this.config, path, {
			method: GET_v1_vimeo_showcases_showcaseId.method,
			query: toQuery(queryRest),
		});
	}

	/** List a showcase's videos, with play counts when available. */
	listShowcaseVideos(
		params: ListVimeoShowcaseVideosParams,
	): Promise<Result<VimeoShowcaseVideosResponse, SocialFetchSdkError>> {
		const { showcaseId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_vimeo_showcases_showcaseId_videos.path,
			{ showcaseId },
		);
		return requestJson<VimeoShowcaseVideosResponse>(this.config, path, {
			method: GET_v1_vimeo_showcases_showcaseId_videos.method,
			query: toQuery(queryRest),
		});
	}

	/** Search videos by term with sort, licence and trending filters. */
	searchVideos(
		params: SearchVimeoVideosParams,
	): Promise<Result<VimeoVideosSearchResponse, SocialFetchSdkError>> {
		return requestJson<VimeoVideosSearchResponse>(
			this.config,
			GET_v1_vimeo_videos_search.path,
			{
				method: GET_v1_vimeo_videos_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Search users by term. */
	searchUsers(
		params: SearchVimeoUsersParams,
	): Promise<Result<VimeoUsersSearchResponse, SocialFetchSdkError>> {
		return requestJson<VimeoUsersSearchResponse>(
			this.config,
			GET_v1_vimeo_users_search.path,
			{
				method: GET_v1_vimeo_users_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Search channels by term. */
	searchChannels(
		params: SearchVimeoChannelsParams,
	): Promise<Result<VimeoChannelsSearchResponse, SocialFetchSdkError>> {
		return requestJson<VimeoChannelsSearchResponse>(
			this.config,
			GET_v1_vimeo_channels_search.path,
			{
				method: GET_v1_vimeo_channels_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Search groups by term. */
	searchGroups(
		params: SearchVimeoGroupsParams,
	): Promise<Result<VimeoGroupsSearchResponse, SocialFetchSdkError>> {
		return requestJson<VimeoGroupsSearchResponse>(
			this.config,
			GET_v1_vimeo_groups_search.path,
			{
				method: GET_v1_vimeo_groups_search.method,
				query: toQuery(params),
			},
		);
	}

	/** List the top-level categories Vimeo publishes. */
	listCategories(): Promise<
		Result<VimeoCategoriesResponse, SocialFetchSdkError>
	> {
		return requestJson<VimeoCategoriesResponse>(
			this.config,
			GET_v1_vimeo_categories.path,
			{ method: GET_v1_vimeo_categories.method },
		);
	}

	/** List videos carrying a tag, sortable by plays. */
	listTagVideos(
		params: ListVimeoTagVideosParams,
	): Promise<Result<VimeoTagVideosResponse, SocialFetchSdkError>> {
		const { tag, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_tags_tag_videos.path, {
			tag,
		});
		return requestJson<VimeoTagVideosResponse>(this.config, path, {
			method: GET_v1_vimeo_tags_tag_videos.method,
			query: toQuery(queryRest),
		});
	}

	/** Get an On Demand title with its prices, genres and owner. */
	getOnDemand(
		params: GetVimeoOnDemandParams,
	): Promise<Result<VimeoOnDemandResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_vimeo_ondemand_slug.path, {
			slug,
		});
		return requestJson<VimeoOnDemandResponse>(this.config, path, {
			method: GET_v1_vimeo_ondemand_slug.method,
			query: toQuery(queryRest),
		});
	}

	/** Browse a legacy video list by tag or user. */
	browseVideos(
		params: BrowseVimeoVideosParams,
	): Promise<Result<VimeoVideosBrowseResponse, SocialFetchSdkError>> {
		return requestJson<VimeoVideosBrowseResponse>(
			this.config,
			GET_v1_vimeo_videos_browse.path,
			{
				method: GET_v1_vimeo_videos_browse.method,
				query: toQuery(params),
			},
		);
	}
}

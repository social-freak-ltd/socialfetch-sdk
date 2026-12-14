import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_instagram_audio_audioId_reels_PathParams,
	GET_v1_instagram_audio_audioId_reels_Query,
	GET_v1_instagram_audio_audioId_reels_Response,
	GET_v1_instagram_highlights_highlightId_PathParams,
	GET_v1_instagram_highlights_highlightId_Response,
	GET_v1_instagram_posts_comments_Query,
	GET_v1_instagram_posts_comments_Response,
	GET_v1_instagram_posts_comments_replies_Query,
	GET_v1_instagram_posts_comments_replies_Response,
	GET_v1_instagram_posts_Query,
	GET_v1_instagram_posts_Response,
	GET_v1_instagram_posts_transcript_Query,
	GET_v1_instagram_posts_transcript_Response,
	GET_v1_instagram_profiles_handle_highlights_PathParams,
	GET_v1_instagram_profiles_handle_highlights_Response,
	GET_v1_instagram_profiles_handle_PathParams,
	GET_v1_instagram_profiles_handle_posts_PathParams,
	GET_v1_instagram_profiles_handle_posts_Query,
	GET_v1_instagram_profiles_handle_posts_Response,
	GET_v1_instagram_profiles_handle_Response,
	GET_v1_instagram_profiles_handle_reels_PathParams,
	GET_v1_instagram_profiles_handle_reels_Query,
	GET_v1_instagram_profiles_handle_reels_Response,
	GET_v1_instagram_profiles_userId_basic_PathParams,
	GET_v1_instagram_profiles_userId_basic_Response,
	GET_v1_instagram_profiles_userId_tagged_posts_PathParams,
	GET_v1_instagram_profiles_userId_tagged_posts_Query,
	GET_v1_instagram_profiles_userId_tagged_posts_Response,
	GET_v1_instagram_reels_trending_Response,
	GET_v1_instagram_search_hashtags_Query,
	GET_v1_instagram_search_hashtags_Response,
	GET_v1_instagram_search_popular_Query,
	GET_v1_instagram_search_popular_Response,
	GET_v1_instagram_search_profiles_Query,
	GET_v1_instagram_search_profiles_Response,
	GET_v1_instagram_search_Query,
	GET_v1_instagram_search_Response,
	GET_v1_instagram_search_reels_Query,
	GET_v1_instagram_search_reels_Response,
	GET_v2_instagram_audio_audioId_media_PathParams,
	GET_v2_instagram_audio_audioId_media_Query,
	GET_v2_instagram_audio_audioId_media_Response,
	GET_v2_instagram_audio_audioId_PathParams,
	GET_v2_instagram_audio_audioId_Response,
	GET_v2_instagram_audio_search_Query,
	GET_v2_instagram_audio_search_Response,
	GET_v2_instagram_hashtags_hashtag_media_PathParams,
	GET_v2_instagram_hashtags_hashtag_media_Query,
	GET_v2_instagram_hashtags_hashtag_media_Response,
	GET_v2_instagram_hashtags_hashtag_PathParams,
	GET_v2_instagram_hashtags_hashtag_Response,
	GET_v2_instagram_hashtags_search_Query,
	GET_v2_instagram_hashtags_search_Response,
	GET_v2_instagram_highlights_highlightId_PathParams,
	GET_v2_instagram_highlights_highlightId_Response,
	GET_v2_instagram_locations_locationId_media_PathParams,
	GET_v2_instagram_locations_locationId_media_Query,
	GET_v2_instagram_locations_locationId_media_Response,
	GET_v2_instagram_locations_locationId_PathParams,
	GET_v2_instagram_locations_locationId_Response,
	GET_v2_instagram_locations_search_Query,
	GET_v2_instagram_locations_search_Response,
	GET_v2_instagram_media_media_comments_commentId_replies_PathParams,
	GET_v2_instagram_media_media_comments_commentId_replies_Query,
	GET_v2_instagram_media_media_comments_commentId_replies_Response,
	GET_v2_instagram_media_media_comments_PathParams,
	GET_v2_instagram_media_media_comments_Query,
	GET_v2_instagram_media_media_comments_Response,
	GET_v2_instagram_media_media_likers_PathParams,
	GET_v2_instagram_media_media_likers_Response,
	GET_v2_instagram_media_media_PathParams,
	GET_v2_instagram_media_media_Response,
	GET_v2_instagram_media_media_transcript_PathParams,
	GET_v2_instagram_media_media_transcript_Response,
	GET_v2_instagram_profiles_profile_engagement_PathParams,
	GET_v2_instagram_profiles_profile_engagement_Response,
	GET_v2_instagram_profiles_profile_followers_PathParams,
	GET_v2_instagram_profiles_profile_followers_Query,
	GET_v2_instagram_profiles_profile_followers_Response,
	GET_v2_instagram_profiles_profile_followers_search_PathParams,
	GET_v2_instagram_profiles_profile_followers_search_Query,
	GET_v2_instagram_profiles_profile_followers_search_Response,
	GET_v2_instagram_profiles_profile_following_PathParams,
	GET_v2_instagram_profiles_profile_following_Query,
	GET_v2_instagram_profiles_profile_following_Response,
	GET_v2_instagram_profiles_profile_following_search_PathParams,
	GET_v2_instagram_profiles_profile_following_search_Query,
	GET_v2_instagram_profiles_profile_following_search_Response,
	GET_v2_instagram_profiles_profile_highlights_PathParams,
	GET_v2_instagram_profiles_profile_highlights_Response,
	GET_v2_instagram_profiles_profile_media_PathParams,
	GET_v2_instagram_profiles_profile_media_Query,
	GET_v2_instagram_profiles_profile_media_Response,
	GET_v2_instagram_profiles_profile_PathParams,
	GET_v2_instagram_profiles_profile_Response,
	GET_v2_instagram_profiles_profile_stories_PathParams,
	GET_v2_instagram_profiles_profile_stories_Response,
	GET_v2_instagram_profiles_search_Query,
	GET_v2_instagram_profiles_search_Response,
	GET_v2_instagram_reels_search_Query,
	GET_v2_instagram_reels_search_Response,
	GET_v2_instagram_reels_trending_Response,
	GET_v2_instagram_topics_topic_PathParams,
	GET_v2_instagram_topics_topic_Query,
	GET_v2_instagram_topics_topic_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_instagram_audio_audioId_reels,
	GET_v1_instagram_highlights_highlightId,
	GET_v1_instagram_posts,
	GET_v1_instagram_posts_comments,
	GET_v1_instagram_posts_comments_replies,
	GET_v1_instagram_posts_transcript,
	GET_v1_instagram_profiles_handle,
	GET_v1_instagram_profiles_handle_highlights,
	GET_v1_instagram_profiles_handle_posts,
	GET_v1_instagram_profiles_handle_reels,
	GET_v1_instagram_profiles_userId_basic,
	GET_v1_instagram_profiles_userId_tagged_posts,
	GET_v1_instagram_reels_trending,
	GET_v1_instagram_search,
	GET_v1_instagram_search_hashtags,
	GET_v1_instagram_search_popular,
	GET_v1_instagram_search_profiles,
	GET_v1_instagram_search_reels,
	GET_v2_instagram_audio_audioId,
	GET_v2_instagram_audio_audioId_media,
	GET_v2_instagram_audio_search,
	GET_v2_instagram_hashtags_hashtag,
	GET_v2_instagram_hashtags_hashtag_media,
	GET_v2_instagram_hashtags_search,
	GET_v2_instagram_highlights_highlightId,
	GET_v2_instagram_locations_locationId,
	GET_v2_instagram_locations_locationId_media,
	GET_v2_instagram_locations_search,
	GET_v2_instagram_media_media,
	GET_v2_instagram_media_media_comments,
	GET_v2_instagram_media_media_comments_commentId_replies,
	GET_v2_instagram_media_media_likers,
	GET_v2_instagram_media_media_transcript,
	GET_v2_instagram_profiles_profile,
	GET_v2_instagram_profiles_profile_engagement,
	GET_v2_instagram_profiles_profile_followers,
	GET_v2_instagram_profiles_profile_followers_search,
	GET_v2_instagram_profiles_profile_following,
	GET_v2_instagram_profiles_profile_following_search,
	GET_v2_instagram_profiles_profile_highlights,
	GET_v2_instagram_profiles_profile_media,
	GET_v2_instagram_profiles_profile_stories,
	GET_v2_instagram_profiles_search,
	GET_v2_instagram_reels_search,
	GET_v2_instagram_reels_trending,
	GET_v2_instagram_topics_topic,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const V2_PATHS = {
	commentLikers: "/v2/instagram/media/{media}/comments/{commentId}/likers",
	similarProfiles: "/v2/instagram/profiles/{profile}/similar",
	story: "/v2/instagram/stories/{storyId}",
} as const;

type InstagramV2AccountsList<TStatus extends string> = {
	data: Omit<
		GET_v2_instagram_media_media_likers_Response["data"],
		"lookupStatus"
	> & {
		lookupStatus: TStatus;
	};
	meta: GET_v2_instagram_media_media_likers_Response["meta"];
};

/** One page of the accounts that liked a comment (up to 50). */
export type InstagramCommentLikersV2Response = InstagramV2AccountsList<
	"found" | "not_found"
>;
/** `commentId`: the `id` of a comment from `listMediaCommentsV2` or `listCommentRepliesV2` (digits). */
export type ListInstagramCommentLikersV2Params = {
	media: string;
	commentId: string;
	/** `page.nextCursor` from the previous page. */
	cursor?: string;
};
/** The accounts Instagram suggests as similar to a profile, in one list. */
export type InstagramSimilarProfilesV2Response = InstagramV2AccountsList<
	"found" | "not_found"
>;
/** `profile`: a handle, a profile URL, or a numeric user id. */
export type ListInstagramSimilarProfilesV2Params = { profile: string };
/** One story as the shared v2 media object (`kind: story`); null when not found. */
export type InstagramStoryV2Response = {
	data: {
		lookupStatus: "found" | "private" | "not_found";
		media: GET_v2_instagram_media_media_Response["data"]["media"];
	};
	meta: GET_v2_instagram_media_media_Response["meta"];
};
/** `storyId`: a story id (digits) or its instagram.com/stories/{handle}/{id} URL. */
export type GetInstagramStoryV2Params = { storyId: string };

export type InstagramProfileResponse =
	GET_v1_instagram_profiles_handle_Response;
export type GetInstagramProfileParams =
	GET_v1_instagram_profiles_handle_PathParams;
/** Extras `getProfileV2` can add, each for 1 more credit. */
export type InstagramProfileV2Include = "recentMedia" | "about";
export type InstagramProfileV2Response =
	GET_v2_instagram_profiles_profile_Response;
/** `profile`: a handle, `@handle`, a profile URL, or a numeric user id. */
export type GetInstagramProfileV2Params =
	GET_v2_instagram_profiles_profile_PathParams & {
		include?: readonly InstagramProfileV2Include[];
	};
/** `profile`: a handle, `@handle`, a profile URL, or a numeric user id. `tab` defaults to `posts`. */
export type ListInstagramProfileMediaV2Params =
	GET_v2_instagram_profiles_profile_media_PathParams &
		GET_v2_instagram_profiles_profile_media_Query;
export type InstagramProfileMediaV2Response =
	GET_v2_instagram_profiles_profile_media_Response;
export type InstagramMediaV2Response = GET_v2_instagram_media_media_Response;
/** The top-level comments; `sort` is `top` (default, Instagram's ranked order) or `newest`. Keep `media` and `sort` the same on later pages. */
export type InstagramMediaCommentsV2Response =
	GET_v2_instagram_media_media_comments_Response;
/** `media`: a shortcode, a post, Reel or TV URL, or a numeric media id. */
export type ListInstagramMediaCommentsV2Params =
	GET_v2_instagram_media_media_comments_PathParams &
		GET_v2_instagram_media_media_comments_Query;
export type InstagramMediaLikersV2Response =
	GET_v2_instagram_media_media_likers_Response;
/** `media`: a shortcode, a post, Reel or TV URL, or a numeric media id. */
export type ListInstagramMediaLikersV2Params =
	GET_v2_instagram_media_media_likers_PathParams;
export type InstagramCommentRepliesV2Response =
	GET_v2_instagram_media_media_comments_commentId_replies_Response;
/** `commentId`: the `id` of a comment from `listMediaCommentsV2` (digits). */
export type ListInstagramCommentRepliesV2Params =
	GET_v2_instagram_media_media_comments_commentId_replies_PathParams &
		GET_v2_instagram_media_media_comments_commentId_replies_Query;
export type InstagramMediaTranscriptV2Response =
	GET_v2_instagram_media_media_transcript_Response;
/** `media`: a shortcode, a post, Reel or TV URL, or a numeric media id. */
export type GetInstagramMediaTranscriptV2Params =
	GET_v2_instagram_media_media_transcript_PathParams;
/** Extras `getMediaV2` can add: `files` copies the post's files to our media CDN for 10 more credits. */
export type InstagramMediaV2Include = "files";
/** `media`: a shortcode, a post, Reel or TV URL, or a numeric media id. */
export type GetInstagramMediaV2Params =
	GET_v2_instagram_media_media_PathParams & {
		include?: readonly InstagramMediaV2Include[];
	};
export type InstagramProfilePostsResponse =
	GET_v1_instagram_profiles_handle_posts_Response;
export type GetInstagramProfilePostsParams =
	GET_v1_instagram_profiles_handle_posts_PathParams &
		GET_v1_instagram_profiles_handle_posts_Query;

export type InstagramProfileTaggedPostsResponse =
	GET_v1_instagram_profiles_userId_tagged_posts_Response;
export type GetInstagramProfileTaggedPostsParams =
	GET_v1_instagram_profiles_userId_tagged_posts_PathParams &
		GET_v1_instagram_profiles_userId_tagged_posts_Query;

export type InstagramProfileReelsResponse =
	GET_v1_instagram_profiles_handle_reels_Response;
export type GetInstagramProfileReelsParams =
	GET_v1_instagram_profiles_handle_reels_PathParams &
		GET_v1_instagram_profiles_handle_reels_Query;

export type InstagramSearchResponse = GET_v1_instagram_search_Response;
export type SearchInstagramParams = GET_v1_instagram_search_Query;

export type InstagramSearchProfilesResponse =
	GET_v1_instagram_search_profiles_Response;
export type SearchInstagramProfilesParams =
	GET_v1_instagram_search_profiles_Query;

export type InstagramSearchProfilesV2Response =
	GET_v2_instagram_profiles_search_Response;
export type SearchInstagramProfilesV2Params =
	GET_v2_instagram_profiles_search_Query;

export type InstagramSearchAudioV2Response =
	GET_v2_instagram_audio_search_Response;
export type SearchInstagramAudioV2Params = GET_v2_instagram_audio_search_Query;

export type InstagramSearchReelsResponse =
	GET_v1_instagram_search_reels_Response;
export type SearchInstagramReelsParams = GET_v1_instagram_search_reels_Query;
export type InstagramSearchReelsV2Response =
	GET_v2_instagram_reels_search_Response;
export type SearchInstagramReelsV2Params = GET_v2_instagram_reels_search_Query;

export type InstagramTrendingReelsResponse =
	GET_v1_instagram_reels_trending_Response;
export type InstagramTrendingReelsV2Response =
	GET_v2_instagram_reels_trending_Response;

/** `topic`: a word or phrase (`music`), or an instagram.com `/popular/<topic>/` URL. */
export type InstagramTopicV2Response = GET_v2_instagram_topics_topic_Response;
export type GetInstagramTopicV2Params =
	GET_v2_instagram_topics_topic_PathParams &
		GET_v2_instagram_topics_topic_Query;

export type InstagramAudioReelsResponse =
	GET_v1_instagram_audio_audioId_reels_Response;
export type ListInstagramAudioReelsParams =
	GET_v1_instagram_audio_audioId_reels_PathParams &
		GET_v1_instagram_audio_audioId_reels_Query;

/** `audioId`: the `id` of an audio search result, or the `audio.id` of a Reel. */
export type InstagramAudioV2Response = GET_v2_instagram_audio_audioId_Response;
export type GetInstagramAudioV2Params =
	GET_v2_instagram_audio_audioId_PathParams;

/** The first page also carries `audio`; follow `page.nextCursor` while `page.hasMore`. */
export type InstagramAudioMediaV2Response =
	GET_v2_instagram_audio_audioId_media_Response;
export type ListInstagramAudioMediaV2Params =
	GET_v2_instagram_audio_audioId_media_PathParams &
		GET_v2_instagram_audio_audioId_media_Query;

/** `hashtag`: the name (with or without `#`), or an instagram.com `/explore/tags/<name>/` URL. */
export type InstagramHashtagV2Response =
	GET_v2_instagram_hashtags_hashtag_Response;
export type GetInstagramHashtagV2Params =
	GET_v2_instagram_hashtags_hashtag_PathParams;

/** `tab` defaults to `top`; on later pages leave it out or repeat the first page's value. */
export type InstagramHashtagMediaV2Response =
	GET_v2_instagram_hashtags_hashtag_media_Response;
export type ListInstagramHashtagMediaV2Params =
	GET_v2_instagram_hashtags_hashtag_media_PathParams &
		GET_v2_instagram_hashtags_hashtag_media_Query;

export type InstagramHashtagsSearchV2Response =
	GET_v2_instagram_hashtags_search_Response;
export type SearchInstagramHashtagsV2Params =
	GET_v2_instagram_hashtags_search_Query;

/** `locationId`: the id digits, or an instagram.com `/explore/locations/<id>/` URL. */
export type InstagramLocationV2Response =
	GET_v2_instagram_locations_locationId_Response;
export type GetInstagramLocationV2Params =
	GET_v2_instagram_locations_locationId_PathParams;

/** `tab` defaults to `top`; on later pages leave it out or repeat the first page's value. */
export type InstagramLocationMediaV2Response =
	GET_v2_instagram_locations_locationId_media_Response;
export type ListInstagramLocationMediaV2Params =
	GET_v2_instagram_locations_locationId_media_PathParams &
		GET_v2_instagram_locations_locationId_media_Query;

export type InstagramLocationsSearchV2Response =
	GET_v2_instagram_locations_search_Response;
export type SearchInstagramLocationsV2Params =
	GET_v2_instagram_locations_search_Query;

export type InstagramSearchHashtagsResponse =
	GET_v1_instagram_search_hashtags_Response;
export type SearchInstagramHashtagsParams =
	GET_v1_instagram_search_hashtags_Query;

export type InstagramSearchPopularResponse =
	GET_v1_instagram_search_popular_Response;
export type SearchInstagramPopularParams =
	GET_v1_instagram_search_popular_Query;

export type InstagramProfileHighlightsResponse =
	GET_v1_instagram_profiles_handle_highlights_Response;
export type GetInstagramProfileHighlightsParams =
	GET_v1_instagram_profiles_handle_highlights_PathParams;

/** v2: `profile` is a handle, `@handle`, a profile URL, or a numeric user id. */
export type InstagramProfileHighlightsV2Response =
	GET_v2_instagram_profiles_profile_highlights_Response;
export type GetInstagramProfileHighlightsV2Params =
	GET_v2_instagram_profiles_profile_highlights_PathParams;

export type InstagramProfileStoriesV2Response =
	GET_v2_instagram_profiles_profile_stories_Response;
export type GetInstagramProfileStoriesV2Params =
	GET_v2_instagram_profiles_profile_stories_PathParams;

export type InstagramProfileFollowersV2Response =
	GET_v2_instagram_profiles_profile_followers_Response;
/** `profile`: a handle, `@handle`, a profile URL, or a numeric user id. */
export type ListInstagramProfileFollowersV2Params =
	GET_v2_instagram_profiles_profile_followers_PathParams &
		GET_v2_instagram_profiles_profile_followers_Query;

export type InstagramProfileFollowersSearchV2Response =
	GET_v2_instagram_profiles_profile_followers_search_Response;
/** `profile`: a handle, `@handle`, a profile URL, or a numeric user id. */
export type SearchInstagramProfileFollowersV2Params =
	GET_v2_instagram_profiles_profile_followers_search_PathParams &
		GET_v2_instagram_profiles_profile_followers_search_Query;

export type InstagramProfileFollowingV2Response =
	GET_v2_instagram_profiles_profile_following_Response;
/** `profile`: a handle, `@handle`, a profile URL, or a numeric user id. */
export type ListInstagramProfileFollowingV2Params =
	GET_v2_instagram_profiles_profile_following_PathParams &
		GET_v2_instagram_profiles_profile_following_Query;

export type InstagramProfileFollowingSearchV2Response =
	GET_v2_instagram_profiles_profile_following_search_Response;
/** `profile`: a handle, `@handle`, a profile URL, or a numeric user id. */
export type SearchInstagramProfileFollowingV2Params =
	GET_v2_instagram_profiles_profile_following_search_PathParams &
		GET_v2_instagram_profiles_profile_following_search_Query;

export type InstagramProfileEngagementV2Response =
	GET_v2_instagram_profiles_profile_engagement_Response;
/** `profile`: a handle, `@handle`, a profile URL, or a numeric user id. */
export type GetInstagramProfileEngagementV2Params =
	GET_v2_instagram_profiles_profile_engagement_PathParams;

export type InstagramHighlightResponse =
	GET_v1_instagram_highlights_highlightId_Response;
export type GetInstagramHighlightParams =
	GET_v1_instagram_highlights_highlightId_PathParams;
export type InstagramHighlightV2Response =
	GET_v2_instagram_highlights_highlightId_Response;
export type GetInstagramHighlightV2Params =
	GET_v2_instagram_highlights_highlightId_PathParams;

export type InstagramBasicProfileResponse =
	GET_v1_instagram_profiles_userId_basic_Response;
export type GetInstagramBasicProfileParams =
	GET_v1_instagram_profiles_userId_basic_PathParams;

export type InstagramPostResponse = GET_v1_instagram_posts_Response;
export type GetInstagramPostParams = GET_v1_instagram_posts_Query;

export type InstagramPostCommentsResponse =
	GET_v1_instagram_posts_comments_Response;
export type GetInstagramPostCommentsParams =
	GET_v1_instagram_posts_comments_Query;
export type InstagramPostCommentRepliesResponse =
	GET_v1_instagram_posts_comments_replies_Response;
export type GetInstagramPostCommentRepliesParams =
	GET_v1_instagram_posts_comments_replies_Query;
export type InstagramPostTranscriptResponse =
	GET_v1_instagram_posts_transcript_Response;
export type GetInstagramPostTranscriptParams =
	GET_v1_instagram_posts_transcript_Query;

export class SocialFetchInstagramResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** @deprecated Instagram v1 is deprecated and still served. Use `getProfileV2`. */
	getProfile(
		params: GetInstagramProfileParams,
	): Promise<Result<InstagramProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_instagram_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<InstagramProfileResponse>(this.config, path, {
			method: GET_v1_instagram_profiles_handle.method,
		});
	}

	/** v2: one profile lookup by handle, URL or user id; `include` adds extras. */
	getProfileV2(
		params: GetInstagramProfileV2Params,
	): Promise<Result<InstagramProfileV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v2_instagram_profiles_profile.path, {
			profile: params.profile,
		});
		const include = params.include?.join(",");
		return requestJson<InstagramProfileV2Response>(this.config, path, {
			method: GET_v2_instagram_profiles_profile.method,
			query: include ? { include } : {},
		});
	}

	/** v2: one page of a profile's posts, Reels or tagged posts; follow `page.nextCursor` with the same `tab`. */
	listProfileMediaV2(
		params: ListInstagramProfileMediaV2Params,
	): Promise<Result<InstagramProfileMediaV2Response, SocialFetchSdkError>> {
		const { profile, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_profiles_profile_media.path,
			{ profile },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramProfileMediaV2Response>(this.config, path, {
			method: GET_v2_instagram_profiles_profile_media.method,
			query,
		});
	}

	/** v2: one post or Reel in full detail by shortcode, URL or media id; `include: ["files"]` hosts its files on our media CDN. */
	getMediaV2(
		params: GetInstagramMediaV2Params,
	): Promise<Result<InstagramMediaV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v2_instagram_media_media.path, {
			media: params.media,
		});
		const include = params.include?.join(",");
		return requestJson<InstagramMediaV2Response>(this.config, path, {
			method: GET_v2_instagram_media_media.method,
			query: include ? { include } : {},
		});
	}

	/**
	 * v2: one page of a post's top-level comments. `sort` is `top` (default,
	 * Instagram's ranked order) or `newest`; pass `data.page.nextCursor` as
	 * `cursor` with the same `media` and `sort` while `hasMore` is true. If
	 * one order is briefly unavailable (503), retry or try the other `sort`.
	 */
	listMediaCommentsV2(
		params: ListInstagramMediaCommentsV2Params,
	): Promise<Result<InstagramMediaCommentsV2Response, SocialFetchSdkError>> {
		const { media, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_media_media_comments.path,
			{ media },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramMediaCommentsV2Response>(this.config, path, {
			method: GET_v2_instagram_media_media_comments.method,
			query,
		});
	}

	/** v2: a sample of up to about 1,000 accounts that liked a post or Reel; there are no pages. */
	listMediaLikersV2(
		params: ListInstagramMediaLikersV2Params,
	): Promise<Result<InstagramMediaLikersV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_media_media_likers.path,
			{ media: params.media },
		);
		return requestJson<InstagramMediaLikersV2Response>(this.config, path, {
			method: GET_v2_instagram_media_media_likers.method,
		});
	}

	/** v2: one page of a comment's replies, oldest first; pass `data.page.nextCursor` as `cursor` while `hasMore` is true. */
	listCommentRepliesV2(
		params: ListInstagramCommentRepliesV2Params,
	): Promise<Result<InstagramCommentRepliesV2Response, SocialFetchSdkError>> {
		const { media, commentId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_media_media_comments_commentId_replies.path,
			{ media, commentId },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramCommentRepliesV2Response>(this.config, path, {
			method: GET_v2_instagram_media_media_comments_commentId_replies.method,
			query,
		});
	}

	/** v2: one page of the accounts that liked a comment; pass `data.page.nextCursor` as `cursor` while `hasMore` is true. */
	listCommentLikersV2(
		params: ListInstagramCommentLikersV2Params,
	): Promise<Result<InstagramCommentLikersV2Response, SocialFetchSdkError>> {
		const { media, commentId, cursor } = params;
		const path = buildPathFromTemplate(V2_PATHS.commentLikers, {
			media,
			commentId,
		});
		return requestJson<InstagramCommentLikersV2Response>(this.config, path, {
			method: "GET",
			query: cursor === undefined ? {} : { cursor },
		});
	}

	/** v2: what is said in one post or Reel video, by shortcode, URL or media id. */
	getMediaTranscriptV2(
		params: GetInstagramMediaTranscriptV2Params,
	): Promise<Result<InstagramMediaTranscriptV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_media_media_transcript.path,
			{ media: params.media },
		);
		return requestJson<InstagramMediaTranscriptV2Response>(this.config, path, {
			method: GET_v2_instagram_media_media_transcript.method,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `getProfileV2`. */
	getBasicProfile(
		params: GetInstagramBasicProfileParams,
	): Promise<Result<InstagramBasicProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_instagram_profiles_userId_basic.path,
			{ userId: params.userId },
		);
		return requestJson<InstagramBasicProfileResponse>(this.config, path, {
			method: GET_v1_instagram_profiles_userId_basic.method,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `getMediaV2`. */
	getPost(
		params: GetInstagramPostParams,
	): Promise<Result<InstagramPostResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_instagram_posts.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramPostResponse>(this.config, path, {
			method: GET_v1_instagram_posts.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `listMediaCommentsV2`. */
	getPostComments(
		params: GetInstagramPostCommentsParams,
	): Promise<Result<InstagramPostCommentsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_instagram_posts_comments.path,
			{},
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramPostCommentsResponse>(this.config, path, {
			method: GET_v1_instagram_posts_comments.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `listCommentRepliesV2`. */
	getPostCommentReplies(
		params: GetInstagramPostCommentRepliesParams,
	): Promise<Result<InstagramPostCommentRepliesResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramPostCommentRepliesResponse>(
			this.config,
			GET_v1_instagram_posts_comments_replies.path,
			{
				method: GET_v1_instagram_posts_comments_replies.method,
				query,
			},
		);
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `getMediaTranscriptV2`. */
	getPostTranscript(
		params: GetInstagramPostTranscriptParams,
	): Promise<Result<InstagramPostTranscriptResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_instagram_posts_transcript.path,
			{},
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramPostTranscriptResponse>(this.config, path, {
			method: GET_v1_instagram_posts_transcript.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `listProfileMediaV2 (tab "posts")`. */
	getProfilePosts(
		params: GetInstagramProfilePostsParams,
	): Promise<Result<InstagramProfilePostsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_instagram_profiles_handle_posts.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramProfilePostsResponse>(this.config, path, {
			method: GET_v1_instagram_profiles_handle_posts.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `listProfileMediaV2 (tab "tagged")`. */
	getProfileTaggedPosts(
		params: GetInstagramProfileTaggedPostsParams,
	): Promise<Result<InstagramProfileTaggedPostsResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_instagram_profiles_userId_tagged_posts.path,
			{ userId },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramProfileTaggedPostsResponse>(this.config, path, {
			method: GET_v1_instagram_profiles_userId_tagged_posts.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `listProfileMediaV2 (tab "reels")`. */
	getProfileReels(
		params: GetInstagramProfileReelsParams,
	): Promise<Result<InstagramProfileReelsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_instagram_profiles_handle_reels.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramProfileReelsResponse>(this.config, path, {
			method: GET_v1_instagram_profiles_handle_reels.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `searchProfilesV2`. */
	search(
		params: SearchInstagramParams,
	): Promise<Result<InstagramSearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_instagram_search.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramSearchResponse>(this.config, path, {
			method: GET_v1_instagram_search.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `searchProfilesV2`. */
	searchProfiles(
		params: SearchInstagramProfilesParams,
	): Promise<Result<InstagramSearchProfilesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_instagram_search_profiles.path,
			{},
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramSearchProfilesResponse>(this.config, path, {
			method: GET_v1_instagram_search_profiles.method,
			query,
		});
	}

	/**
	 * Cursor-paged account search (`GET /v2/instagram/profiles/search`): profile
	 * summaries under `accounts`. Replaces `searchProfiles`. The account whose
	 * handle is `search` is `getProfileV2({ profile: "@search" })`.
	 */
	searchProfilesV2(
		params: SearchInstagramProfilesV2Params,
	): Promise<Result<InstagramSearchProfilesV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_profiles_search.path,
			{},
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramSearchProfilesV2Response>(this.config, path, {
			method: GET_v2_instagram_profiles_search.method,
			query,
		});
	}

	/** v2: songs and original sounds by keyword (one ranked page); each `audio[].id` works as `audioId` on the audio methods. */
	searchAudioV2(
		params: SearchInstagramAudioV2Params,
	): Promise<Result<InstagramSearchAudioV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v2_instagram_audio_search.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramSearchAudioV2Response>(this.config, path, {
			method: GET_v2_instagram_audio_search.method,
			query,
		});
	}

	/**
	 * Cursor-paged Reels search (`GET /v2/instagram/reels/search`): Reels as
	 * `media`. Replaces the deprecated `searchReels`, which keeps its page
	 * numbers and `datePosted`.
	 */
	searchReelsV2(
		params: SearchInstagramReelsV2Params,
	): Promise<Result<InstagramSearchReelsV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v2_instagram_reels_search.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramSearchReelsV2Response>(this.config, path, {
			method: GET_v2_instagram_reels_search.method,
			query,
		});
	}

	/** @deprecated Use `searchReelsV2` (`GET /v2/instagram/reels/search`, cursor pagination). */
	/** @deprecated Instagram v1 is deprecated and still served. Use `searchReelsV2`. */
	searchReels(
		params: SearchInstagramReelsParams,
	): Promise<Result<InstagramSearchReelsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_instagram_search_reels.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramSearchReelsResponse>(this.config, path, {
			method: GET_v1_instagram_search_reels.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `listHashtagMediaV2`. */
	searchHashtags(
		params: SearchInstagramHashtagsParams,
	): Promise<Result<InstagramSearchHashtagsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_instagram_search_hashtags.path,
			{},
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramSearchHashtagsResponse>(this.config, path, {
			method: GET_v1_instagram_search_hashtags.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `getTopicV2`. */
	searchPopular(
		params: SearchInstagramPopularParams,
	): Promise<Result<InstagramSearchPopularResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_instagram_search_popular.path,
			{},
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramSearchPopularResponse>(this.config, path, {
			method: GET_v1_instagram_search_popular.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `listTrendingReelsV2`. */
	getTrendingReels(): Promise<
		Result<InstagramTrendingReelsResponse, SocialFetchSdkError>
	> {
		return requestJson<InstagramTrendingReelsResponse>(
			this.config,
			GET_v1_instagram_reels_trending.path,
			{
				method: GET_v1_instagram_reels_trending.method,
			},
		);
	}

	/** v2: the Reels Instagram is trending right now, as `media`. Takes no parameters; call again for a fresh batch. */
	listTrendingReelsV2(): Promise<
		Result<InstagramTrendingReelsV2Response, SocialFetchSdkError>
	> {
		return requestJson<InstagramTrendingReelsV2Response>(
			this.config,
			GET_v2_instagram_reels_trending.path,
			{
				method: GET_v2_instagram_reels_trending.method,
			},
		);
	}

	/** v2: an Instagram Popular topic by word, phrase or popular-page URL: its details and one page of its posts as `media`. */
	getTopicV2(
		params: GetInstagramTopicV2Params,
	): Promise<Result<InstagramTopicV2Response, SocialFetchSdkError>> {
		const { topic, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v2_instagram_topics_topic.path, {
			topic,
		});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramTopicV2Response>(this.config, path, {
			method: GET_v2_instagram_topics_topic.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `listAudioMediaV2`. */
	listAudioReels(
		params: ListInstagramAudioReelsParams,
	): Promise<Result<InstagramAudioReelsResponse, SocialFetchSdkError>> {
		const { audioId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_instagram_audio_audioId_reels.path,
			{ audioId },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramAudioReelsResponse>(this.config, path, {
			method: GET_v1_instagram_audio_audioId_reels.method,
			query,
		});
	}

	/** v2: one song or original sound by audio id. */
	getAudioV2(
		params: GetInstagramAudioV2Params,
	): Promise<Result<InstagramAudioV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v2_instagram_audio_audioId.path, {
			audioId: params.audioId,
		});
		return requestJson<InstagramAudioV2Response>(this.config, path, {
			method: GET_v2_instagram_audio_audioId.method,
		});
	}

	/** v2: one page of the Reels that use an audio, as `media`; the first page also has `audio`. */
	listAudioMediaV2(
		params: ListInstagramAudioMediaV2Params,
	): Promise<Result<InstagramAudioMediaV2Response, SocialFetchSdkError>> {
		const { audioId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_audio_audioId_media.path,
			{ audioId },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramAudioMediaV2Response>(this.config, path, {
			method: GET_v2_instagram_audio_audioId_media.method,
			query,
		});
	}

	/** v2: one hashtag by name (with or without `#`) or an instagram.com tag URL. */
	getHashtagV2(
		params: GetInstagramHashtagV2Params,
	): Promise<Result<InstagramHashtagV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v2_instagram_hashtags_hashtag.path, {
			hashtag: params.hashtag,
		});
		return requestJson<InstagramHashtagV2Response>(this.config, path, {
			method: GET_v2_instagram_hashtags_hashtag.method,
		});
	}

	/**
	 * v2: one page of the posts and Reels under a hashtag: `tab` is `top`
	 * (default), `recent` or `reels`. Pass `data.page.nextCursor` as `cursor`
	 * while `hasMore` is true.
	 */
	listHashtagMediaV2(
		params: ListInstagramHashtagMediaV2Params,
	): Promise<Result<InstagramHashtagMediaV2Response, SocialFetchSdkError>> {
		const { hashtag, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_hashtags_hashtag_media.path,
			{ hashtag },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramHashtagMediaV2Response>(this.config, path, {
			method: GET_v2_instagram_hashtags_hashtag_media.method,
			query,
		});
	}

	/**
	 * v2: hashtags matching a keyword, one page with no cursor. A hashtag named
	 * `search` is `getHashtagV2({ hashtag: "#search" })`.
	 */
	searchHashtagsV2(
		params: SearchInstagramHashtagsV2Params,
	): Promise<Result<InstagramHashtagsSearchV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_hashtags_search.path,
			{},
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramHashtagsSearchV2Response>(this.config, path, {
			method: GET_v2_instagram_hashtags_search.method,
			query,
		});
	}

	/** v2: one place by location id (or an instagram.com location URL). */
	getLocationV2(
		params: GetInstagramLocationV2Params,
	): Promise<Result<InstagramLocationV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_locations_locationId.path,
			{ locationId: params.locationId },
		);
		return requestJson<InstagramLocationV2Response>(this.config, path, {
			method: GET_v2_instagram_locations_locationId.method,
		});
	}

	/** v2: one page of the posts and Reels tagged at a place; follow `page.nextCursor` while `page.hasMore`. */
	listLocationMediaV2(
		params: ListInstagramLocationMediaV2Params,
	): Promise<Result<InstagramLocationMediaV2Response, SocialFetchSdkError>> {
		const { locationId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_locations_locationId_media.path,
			{ locationId },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramLocationMediaV2Response>(this.config, path, {
			method: GET_v2_instagram_locations_locationId_media.method,
			query,
		});
	}

	/** v2: places matching a name, with the ids the location methods take. One set, no cursor. */
	searchLocationsV2(
		params: SearchInstagramLocationsV2Params,
	): Promise<Result<InstagramLocationsSearchV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_locations_search.path,
			{},
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramLocationsSearchV2Response>(this.config, path, {
			method: GET_v2_instagram_locations_search.method,
			query,
		});
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `getProfileHighlightsV2`. */
	getProfileHighlights(
		params: GetInstagramProfileHighlightsParams,
	): Promise<Result<InstagramProfileHighlightsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_instagram_profiles_handle_highlights.path,
			{ handle: params.handle },
		);
		return requestJson<InstagramProfileHighlightsResponse>(this.config, path, {
			method: GET_v1_instagram_profiles_handle_highlights.method,
		});
	}

	/** v2: a profile's story highlights, by handle, URL or user id. */
	getProfileHighlightsV2(
		params: GetInstagramProfileHighlightsV2Params,
	): Promise<
		Result<InstagramProfileHighlightsV2Response, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_profiles_profile_highlights.path,
			{ profile: params.profile },
		);
		return requestJson<InstagramProfileHighlightsV2Response>(
			this.config,
			path,
			{ method: GET_v2_instagram_profiles_profile_highlights.method },
		);
	}

	/** v2: a profile's live stories as media, by handle, URL or user id. */
	getProfileStoriesV2(
		params: GetInstagramProfileStoriesV2Params,
	): Promise<Result<InstagramProfileStoriesV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_profiles_profile_stories.path,
			{ profile: params.profile },
		);
		return requestJson<InstagramProfileStoriesV2Response>(this.config, path, {
			method: GET_v2_instagram_profiles_profile_stories.method,
		});
	}

	/** v2: the accounts Instagram suggests as similar to a profile (up to about 80), in one list. */
	listSimilarProfilesV2(
		params: ListInstagramSimilarProfilesV2Params,
	): Promise<Result<InstagramSimilarProfilesV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(V2_PATHS.similarProfiles, {
			profile: params.profile,
		});
		return requestJson<InstagramSimilarProfilesV2Response>(this.config, path, {
			method: "GET",
		});
	}

	/** v2: one live story by its id or story URL; an expired story is `not_found`. */
	getStoryV2(
		params: GetInstagramStoryV2Params,
	): Promise<Result<InstagramStoryV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(V2_PATHS.story, {
			storyId: params.storyId,
		});
		return requestJson<InstagramStoryV2Response>(this.config, path, {
			method: "GET",
		});
	}

	/** v2: one page of the accounts that follow a profile; follow `page.nextCursor` while `page.hasMore`. */
	listProfileFollowersV2(
		params: ListInstagramProfileFollowersV2Params,
	): Promise<Result<InstagramProfileFollowersV2Response, SocialFetchSdkError>> {
		const { profile, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_profiles_profile_followers.path,
			{ profile },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramProfileFollowersV2Response>(this.config, path, {
			method: GET_v2_instagram_profiles_profile_followers.method,
			query,
		});
	}

	/** v2: followers of a profile matching a username or name, up to 25, in one call. */
	searchProfileFollowersV2(
		params: SearchInstagramProfileFollowersV2Params,
	): Promise<
		Result<InstagramProfileFollowersSearchV2Response, SocialFetchSdkError>
	> {
		const { profile, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_profiles_profile_followers_search.path,
			{ profile },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramProfileFollowersSearchV2Response>(
			this.config,
			path,
			{
				method: GET_v2_instagram_profiles_profile_followers_search.method,
				query,
			},
		);
	}

	/** v2: one page of the accounts a profile follows; follow `page.nextCursor` while `page.hasMore`. */
	listProfileFollowingV2(
		params: ListInstagramProfileFollowingV2Params,
	): Promise<Result<InstagramProfileFollowingV2Response, SocialFetchSdkError>> {
		const { profile, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_profiles_profile_following.path,
			{ profile },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramProfileFollowingV2Response>(this.config, path, {
			method: GET_v2_instagram_profiles_profile_following.method,
			query,
		});
	}

	/** v2: accounts a profile follows matching a username or name, up to 25, in one call. */
	searchProfileFollowingV2(
		params: SearchInstagramProfileFollowingV2Params,
	): Promise<
		Result<InstagramProfileFollowingSearchV2Response, SocialFetchSdkError>
	> {
		const { profile, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v2_instagram_profiles_profile_following_search.path,
			{ profile },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<InstagramProfileFollowingSearchV2Response>(
			this.config,
			path,
			{
				method: GET_v2_instagram_profiles_profile_following_search.method,
				query,
			},
		);
	}

	/** v2: an engagement-rate audit of a profile's latest posts, by handle, URL or user id. */
	getProfileEngagementV2(
		params: GetInstagramProfileEngagementV2Params,
	): Promise<
		Result<InstagramProfileEngagementV2Response, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_profiles_profile_engagement.path,
			{ profile: params.profile },
		);
		return requestJson<InstagramProfileEngagementV2Response>(
			this.config,
			path,
			{ method: GET_v2_instagram_profiles_profile_engagement.method },
		);
	}

	/** @deprecated Instagram v1 is deprecated and still served. Use `getHighlightV2`. */
	getHighlight(
		params: GetInstagramHighlightParams,
	): Promise<Result<InstagramHighlightResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_instagram_highlights_highlightId.path,
			{ highlightId: params.highlightId },
		);
		return requestJson<InstagramHighlightResponse>(this.config, path, {
			method: GET_v1_instagram_highlights_highlightId.method,
		});
	}

	/** v2: a highlight and its stories as media. */
	getHighlightV2(
		params: GetInstagramHighlightV2Params,
	): Promise<Result<InstagramHighlightV2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v2_instagram_highlights_highlightId.path,
			{ highlightId: params.highlightId },
		);
		return requestJson<InstagramHighlightV2Response>(this.config, path, {
			method: GET_v2_instagram_highlights_highlightId.method,
		});
	}
}

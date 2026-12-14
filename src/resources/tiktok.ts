import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_tiktok_ad_library_ads_Query,
	GET_v1_tiktok_ad_library_ads_Response,
	GET_v1_tiktok_ad_library_ads_search_Query,
	GET_v1_tiktok_ad_library_ads_search_Response,
	GET_v1_tiktok_feed_trending_Query,
	GET_v1_tiktok_feed_trending_Response,
	GET_v1_tiktok_live_Query,
	GET_v1_tiktok_live_Response,
	GET_v1_tiktok_products_Query,
	GET_v1_tiktok_products_Response,
	GET_v1_tiktok_products_reviews_Query,
	GET_v1_tiktok_products_reviews_Response,
	GET_v1_tiktok_search_hashtags_Query,
	GET_v1_tiktok_search_hashtags_Response,
	GET_v1_tiktok_search_Query,
	GET_v1_tiktok_search_Response,
	GET_v1_tiktok_search_suggestions_Query,
	GET_v1_tiktok_search_suggestions_Response,
	GET_v1_tiktok_search_top_Query,
	GET_v1_tiktok_search_top_Response,
	GET_v1_tiktok_shop_products_Query,
	GET_v1_tiktok_shop_products_Response,
	GET_v1_tiktok_shop_products_search_Query,
	GET_v1_tiktok_shop_products_search_Response,
	GET_v1_tiktok_songs_Query,
	GET_v1_tiktok_songs_Response,
	GET_v1_tiktok_users_search_Query,
	GET_v1_tiktok_users_search_Response,
	GET_v1_tiktok_videos_comments_Query,
	GET_v1_tiktok_videos_comments_Response,
	GET_v1_tiktok_videos_comments_replies_Query,
	GET_v1_tiktok_videos_comments_replies_Response,
	GET_v1_tiktok_videos_transcript_Query,
	GET_v1_tiktok_videos_transcript_Response,
	GetProfileAudienceParams,
	GetProfileFollowersParams,
	GetProfileFollowingParams,
	GetProfileLiveParams,
	GetProfileParams,
	GetProfileRegionParams,
	GetProfileShowcaseProductsParams,
	GetProfileVideosParams,
	GetVideoParams,
	ListCollectionVideosParams,
	ListMusicVideosParams,
	TikTokCollectionVideosResponse,
	TikTokMusicVideosResponse,
	TikTokProfileAudienceResponse,
	TikTokProfileFollowersResponse,
	TikTokProfileFollowingResponse,
	TikTokProfileLiveResponse,
	TikTokProfileRegionResponse,
	TikTokProfileResponse,
	TikTokProfileShowcaseProductsResponse,
	TikTokProfileVideosResponse,
	TikTokVideoResponse,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_tiktok_ad_library_ads,
	GET_v1_tiktok_ad_library_ads_search,
	GET_v1_tiktok_collections_videos,
	GET_v1_tiktok_feed_trending,
	GET_v1_tiktok_live,
	GET_v1_tiktok_music_clipId_videos,
	GET_v1_tiktok_products,
	GET_v1_tiktok_products_reviews,
	GET_v1_tiktok_profiles_handle,
	GET_v1_tiktok_profiles_handle_audience,
	GET_v1_tiktok_profiles_handle_followers,
	GET_v1_tiktok_profiles_handle_following,
	GET_v1_tiktok_profiles_handle_live,
	GET_v1_tiktok_profiles_handle_region,
	GET_v1_tiktok_profiles_handle_showcase_products,
	GET_v1_tiktok_profiles_handle_videos,
	GET_v1_tiktok_search,
	GET_v1_tiktok_search_hashtags,
	GET_v1_tiktok_search_suggestions,
	GET_v1_tiktok_search_top,
	GET_v1_tiktok_shop_products,
	GET_v1_tiktok_shop_products_search,
	GET_v1_tiktok_songs,
	GET_v1_tiktok_users_search,
	GET_v1_tiktok_videos,
	GET_v1_tiktok_videos_comments,
	GET_v1_tiktok_videos_comments_replies,
	GET_v1_tiktok_videos_transcript,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type {
	GetProfileAudienceParams,
	GetProfileFollowersParams,
	GetProfileFollowingParams,
	GetProfileLiveParams,
	GetProfileParams,
	GetProfileRegionParams,
	GetProfileShowcaseProductsParams,
	GetProfileVideosParams,
	GetVideoParams,
	ListCollectionVideosParams,
	ListMusicVideosParams,
	TikTokCollectionVideosResponse,
	TikTokMusicVideosResponse,
	TikTokProfileAudienceResponse,
	TikTokProfileFollowersResponse,
	TikTokProfileFollowingResponse,
	TikTokProfileLiveResponse,
	TikTokProfileRegionResponse,
	TikTokProfileResponse,
	TikTokProfileShowcaseProductsResponse,
	TikTokProfileVideosResponse,
	TikTokVideoResponse,
};
export type GetLiveInfoParams = GET_v1_tiktok_live_Query;
export type TikTokLiveInfoResponse = GET_v1_tiktok_live_Response;
export type GetTikTokVideoCommentsParams = GET_v1_tiktok_videos_comments_Query;
export type TikTokVideoCommentsResponse =
	GET_v1_tiktok_videos_comments_Response;
export type GetTikTokVideoCommentRepliesParams =
	GET_v1_tiktok_videos_comments_replies_Query;
export type TikTokVideoCommentRepliesResponse =
	GET_v1_tiktok_videos_comments_replies_Response;
export type GetTikTokVideoTranscriptParams =
	GET_v1_tiktok_videos_transcript_Query;
export type TikTokVideoTranscriptResponse =
	GET_v1_tiktok_videos_transcript_Response;
export type SearchUsersParams = GET_v1_tiktok_users_search_Query;
export type TikTokUserSearchResponse = GET_v1_tiktok_users_search_Response;
export type SearchVideosParams = GET_v1_tiktok_search_Query;
export type TikTokSearchVideosResponse = GET_v1_tiktok_search_Response;
export type SearchTopParams = GET_v1_tiktok_search_top_Query;
export type TikTokSearchTopResponse = GET_v1_tiktok_search_top_Response;
export type SearchHashtagsParams = GET_v1_tiktok_search_hashtags_Query;
export type TikTokSearchHashtagResponse =
	GET_v1_tiktok_search_hashtags_Response;
export type SearchSuggestionsParams = GET_v1_tiktok_search_suggestions_Query;
export type TikTokSearchSuggestionsResponse =
	GET_v1_tiktok_search_suggestions_Response;
export type SearchShopProductsParams = GET_v1_tiktok_shop_products_search_Query;
export type TikTokShopProductSearchResponse =
	GET_v1_tiktok_shop_products_search_Response;
export type ListShopProductsParams = GET_v1_tiktok_shop_products_Query;
export type TikTokShopProductsResponse = GET_v1_tiktok_shop_products_Response;
export type GetTikTokProductParams = GET_v1_tiktok_products_Query;
export type TikTokProductResponse = GET_v1_tiktok_products_Response;
export type GetTikTokSongParams = GET_v1_tiktok_songs_Query;
export type TikTokSongResponse = GET_v1_tiktok_songs_Response;
export type GetTikTokAdLibraryAdParams = GET_v1_tiktok_ad_library_ads_Query;
export type TikTokAdLibraryAdResponse = GET_v1_tiktok_ad_library_ads_Response;
export type SearchTikTokAdLibraryAdsParams =
	GET_v1_tiktok_ad_library_ads_search_Query;
export type TikTokAdLibraryAdsSearchResponse =
	GET_v1_tiktok_ad_library_ads_search_Response;
export type GetTikTokProductReviewsParams =
	GET_v1_tiktok_products_reviews_Query;
export type TikTokProductReviewsResponse =
	GET_v1_tiktok_products_reviews_Response;
export type ListTrendingFeedParams = GET_v1_tiktok_feed_trending_Query;
export type TikTokFeedTrendingResponse = GET_v1_tiktok_feed_trending_Response;

export class SocialFetchTikTokResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetProfileParams,
	): Promise<Result<TikTokProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_tiktok_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<TikTokProfileResponse>(this.config, path, {
			method: GET_v1_tiktok_profiles_handle.method,
		});
	}

	getProfileLive(
		params: GetProfileLiveParams,
	): Promise<Result<TikTokProfileLiveResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_tiktok_profiles_handle_live.path,
			{
				handle: params.handle,
			},
		);
		return requestJson<TikTokProfileLiveResponse>(this.config, path, {
			method: GET_v1_tiktok_profiles_handle_live.method,
		});
	}

	getLiveInfo(
		params: GetLiveInfoParams,
	): Promise<Result<TikTokLiveInfoResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokLiveInfoResponse>(
			this.config,
			GET_v1_tiktok_live.path,
			{
				method: GET_v1_tiktok_live.method,
				query,
			},
		);
	}

	getProfileRegion(
		params: GetProfileRegionParams,
	): Promise<Result<TikTokProfileRegionResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_tiktok_profiles_handle_region.path,
			{
				handle: params.handle,
			},
		);
		return requestJson<TikTokProfileRegionResponse>(this.config, path, {
			method: GET_v1_tiktok_profiles_handle_region.method,
		});
	}

	getProfileAudience(
		params: GetProfileAudienceParams,
	): Promise<Result<TikTokProfileAudienceResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_tiktok_profiles_handle_audience.path,
			{
				handle: params.handle,
			},
		);
		return requestJson<TikTokProfileAudienceResponse>(this.config, path, {
			method: GET_v1_tiktok_profiles_handle_audience.method,
		});
	}

	getProfileFollowers(
		params: GetProfileFollowersParams,
	): Promise<Result<TikTokProfileFollowersResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_tiktok_profiles_handle_followers.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokProfileFollowersResponse>(this.config, path, {
			method: GET_v1_tiktok_profiles_handle_followers.method,
			query,
		});
	}

	searchUsers(
		params: SearchUsersParams,
	): Promise<Result<TikTokUserSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokUserSearchResponse>(
			this.config,
			GET_v1_tiktok_users_search.path,
			{
				method: GET_v1_tiktok_users_search.method,
				query,
			},
		);
	}

	searchVideos(
		params: SearchVideosParams,
	): Promise<Result<TikTokSearchVideosResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokSearchVideosResponse>(
			this.config,
			GET_v1_tiktok_search.path,
			{
				method: GET_v1_tiktok_search.method,
				query,
			},
		);
	}

	searchTop(
		params: SearchTopParams,
	): Promise<Result<TikTokSearchTopResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokSearchTopResponse>(
			this.config,
			GET_v1_tiktok_search_top.path,
			{
				method: GET_v1_tiktok_search_top.method,
				query,
			},
		);
	}

	searchHashtags(
		params: SearchHashtagsParams,
	): Promise<Result<TikTokSearchHashtagResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokSearchHashtagResponse>(
			this.config,
			GET_v1_tiktok_search_hashtags.path,
			{
				method: GET_v1_tiktok_search_hashtags.method,
				query,
			},
		);
	}

	searchSuggestions(
		params: SearchSuggestionsParams,
	): Promise<Result<TikTokSearchSuggestionsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokSearchSuggestionsResponse>(
			this.config,
			GET_v1_tiktok_search_suggestions.path,
			{
				method: GET_v1_tiktok_search_suggestions.method,
				query,
			},
		);
	}

	searchShopProducts(
		params: SearchShopProductsParams,
	): Promise<Result<TikTokShopProductSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokShopProductSearchResponse>(
			this.config,
			GET_v1_tiktok_shop_products_search.path,
			{
				method: GET_v1_tiktok_shop_products_search.method,
				query,
			},
		);
	}

	listShopProducts(
		params: ListShopProductsParams,
	): Promise<Result<TikTokShopProductsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokShopProductsResponse>(
			this.config,
			GET_v1_tiktok_shop_products.path,
			{
				method: GET_v1_tiktok_shop_products.method,
				query,
			},
		);
	}

	getProduct(
		params: GetTikTokProductParams,
	): Promise<Result<TikTokProductResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokProductResponse>(
			this.config,
			GET_v1_tiktok_products.path,
			{
				method: GET_v1_tiktok_products.method,
				query,
			},
		);
	}

	getSong(
		params: GetTikTokSongParams,
	): Promise<Result<TikTokSongResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokSongResponse>(
			this.config,
			GET_v1_tiktok_songs.path,
			{
				method: GET_v1_tiktok_songs.method,
				query,
			},
		);
	}

	getAdLibraryAd(
		params: GetTikTokAdLibraryAdParams,
	): Promise<Result<TikTokAdLibraryAdResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokAdLibraryAdResponse>(
			this.config,
			GET_v1_tiktok_ad_library_ads.path,
			{
				method: GET_v1_tiktok_ad_library_ads.method,
				query,
			},
		);
	}

	searchAdLibraryAds(
		params: SearchTikTokAdLibraryAdsParams = {},
	): Promise<Result<TikTokAdLibraryAdsSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokAdLibraryAdsSearchResponse>(
			this.config,
			GET_v1_tiktok_ad_library_ads_search.path,
			{
				method: GET_v1_tiktok_ad_library_ads_search.method,
				query,
			},
		);
	}

	getProductReviews(
		params: GetTikTokProductReviewsParams,
	): Promise<Result<TikTokProductReviewsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokProductReviewsResponse>(
			this.config,
			GET_v1_tiktok_products_reviews.path,
			{
				method: GET_v1_tiktok_products_reviews.method,
				query,
			},
		);
	}

	getProfileVideos(
		params: GetProfileVideosParams,
	): Promise<Result<TikTokProfileVideosResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_tiktok_profiles_handle_videos.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokProfileVideosResponse>(this.config, path, {
			method: GET_v1_tiktok_profiles_handle_videos.method,
			query,
		});
	}

	listTrendingFeed(
		params: ListTrendingFeedParams,
	): Promise<Result<TikTokFeedTrendingResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokFeedTrendingResponse>(
			this.config,
			GET_v1_tiktok_feed_trending.path,
			{
				method: GET_v1_tiktok_feed_trending.method,
				query,
			},
		);
	}

	listCollectionVideos(
		params: ListCollectionVideosParams,
	): Promise<Result<TikTokCollectionVideosResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokCollectionVideosResponse>(
			this.config,
			GET_v1_tiktok_collections_videos.path,
			{
				method: GET_v1_tiktok_collections_videos.method,
				query,
			},
		);
	}

	listMusicVideos(
		params: ListMusicVideosParams,
	): Promise<Result<TikTokMusicVideosResponse, SocialFetchSdkError>> {
		const { clipId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_tiktok_music_clipId_videos.path, {
			clipId,
		});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokMusicVideosResponse>(this.config, path, {
			method: GET_v1_tiktok_music_clipId_videos.method,
			query,
		});
	}

	getProfileFollowing(
		params: GetProfileFollowingParams,
	): Promise<Result<TikTokProfileFollowingResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_tiktok_profiles_handle_following.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokProfileFollowingResponse>(this.config, path, {
			method: GET_v1_tiktok_profiles_handle_following.method,
			query,
		});
	}

	getProfileShowcaseProducts(
		params: GetProfileShowcaseProductsParams,
	): Promise<
		Result<TikTokProfileShowcaseProductsResponse, SocialFetchSdkError>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_tiktok_profiles_handle_showcase_products.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokProfileShowcaseProductsResponse>(
			this.config,
			path,
			{
				method: GET_v1_tiktok_profiles_handle_showcase_products.method,
				query,
			},
		);
	}

	getVideo(
		params: GetVideoParams,
	): Promise<Result<TikTokVideoResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokVideoResponse>(
			this.config,
			GET_v1_tiktok_videos.path,
			{
				method: GET_v1_tiktok_videos.method,
				query,
			},
		);
	}

	getVideoComments(
		params: GetTikTokVideoCommentsParams,
	): Promise<Result<TikTokVideoCommentsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokVideoCommentsResponse>(
			this.config,
			GET_v1_tiktok_videos_comments.path,
			{
				method: GET_v1_tiktok_videos_comments.method,
				query,
			},
		);
	}

	getVideoCommentReplies(
		params: GetTikTokVideoCommentRepliesParams,
	): Promise<Result<TikTokVideoCommentRepliesResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokVideoCommentRepliesResponse>(
			this.config,
			GET_v1_tiktok_videos_comments_replies.path,
			{
				method: GET_v1_tiktok_videos_comments_replies.method,
				query,
			},
		);
	}

	getVideoTranscript(
		params: GetTikTokVideoTranscriptParams,
	): Promise<Result<TikTokVideoTranscriptResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TikTokVideoTranscriptResponse>(
			this.config,
			GET_v1_tiktok_videos_transcript.path,
			{
				method: GET_v1_tiktok_videos_transcript.method,
				query,
			},
		);
	}
}

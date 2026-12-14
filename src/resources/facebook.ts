import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_facebook_ad_library_ads_Query,
	GET_v1_facebook_ad_library_ads_Response,
	GET_v1_facebook_ad_library_ads_search_Query,
	GET_v1_facebook_ad_library_ads_search_Response,
	GET_v1_facebook_ad_library_companies_ads_Query,
	GET_v1_facebook_ad_library_companies_ads_Response,
	GET_v1_facebook_ad_library_companies_search_Query,
	GET_v1_facebook_ad_library_companies_search_Response,
	GET_v1_facebook_events_details_Query,
	GET_v1_facebook_events_details_Response,
	GET_v1_facebook_events_Query,
	GET_v1_facebook_events_Response,
	GET_v1_facebook_events_search_Query,
	GET_v1_facebook_events_search_Response,
	GET_v1_facebook_groups_posts_Query,
	GET_v1_facebook_groups_posts_Response,
	GET_v1_facebook_groups_Query,
	GET_v1_facebook_groups_Response,
	GET_v1_facebook_marketplace_items_Query,
	GET_v1_facebook_marketplace_items_Response,
	GET_v1_facebook_marketplace_locations_search_Query,
	GET_v1_facebook_marketplace_locations_search_Response,
	GET_v1_facebook_marketplace_search_Query,
	GET_v1_facebook_marketplace_search_Response,
	GET_v1_facebook_posts_comments_Query,
	GET_v1_facebook_posts_comments_Response,
	GET_v1_facebook_posts_comments_replies_Query,
	GET_v1_facebook_posts_comments_replies_Response,
	GET_v1_facebook_posts_Query,
	GET_v1_facebook_posts_Response,
	GET_v1_facebook_posts_transcript_Query,
	GET_v1_facebook_posts_transcript_Response,
	GET_v1_facebook_profiles_events_Query,
	GET_v1_facebook_profiles_events_Response,
	GET_v1_facebook_profiles_photos_Query,
	GET_v1_facebook_profiles_photos_Response,
	GET_v1_facebook_profiles_posts_Query,
	GET_v1_facebook_profiles_posts_Response,
	GET_v1_facebook_profiles_Query,
	GET_v1_facebook_profiles_Response,
	GET_v1_facebook_profiles_reels_Query,
	GET_v1_facebook_profiles_reels_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_facebook_ad_library_ads,
	GET_v1_facebook_ad_library_ads_search,
	GET_v1_facebook_ad_library_companies_ads,
	GET_v1_facebook_ad_library_companies_search,
	GET_v1_facebook_events,
	GET_v1_facebook_events_details,
	GET_v1_facebook_events_search,
	GET_v1_facebook_groups,
	GET_v1_facebook_groups_posts,
	GET_v1_facebook_marketplace_items,
	GET_v1_facebook_marketplace_locations_search,
	GET_v1_facebook_marketplace_search,
	GET_v1_facebook_posts,
	GET_v1_facebook_posts_comments,
	GET_v1_facebook_posts_comments_replies,
	GET_v1_facebook_posts_transcript,
	GET_v1_facebook_profiles,
	GET_v1_facebook_profiles_events,
	GET_v1_facebook_profiles_photos,
	GET_v1_facebook_profiles_posts,
	GET_v1_facebook_profiles_reels,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type FacebookProfileResponse = GET_v1_facebook_profiles_Response;
export type GetFacebookProfileParams = GET_v1_facebook_profiles_Query;
export type FacebookAdLibraryAdResponse =
	GET_v1_facebook_ad_library_ads_Response;
export type GetFacebookAdLibraryAdParams = GET_v1_facebook_ad_library_ads_Query;
export type FacebookAdLibraryAdsSearchResponse =
	GET_v1_facebook_ad_library_ads_search_Response;
export type SearchFacebookAdLibraryAdsParams =
	GET_v1_facebook_ad_library_ads_search_Query;
export type FacebookAdLibraryCompanySearchResponse =
	GET_v1_facebook_ad_library_companies_search_Response;
export type SearchFacebookAdLibraryCompaniesParams =
	GET_v1_facebook_ad_library_companies_search_Query;
export type FacebookCompanyAdsResponse =
	GET_v1_facebook_ad_library_companies_ads_Response;
export type ListFacebookCompanyAdsParams =
	GET_v1_facebook_ad_library_companies_ads_Query;
export type FacebookGroupResponse = GET_v1_facebook_groups_Response;
export type GetFacebookGroupParams = GET_v1_facebook_groups_Query;
export type FacebookGroupPostsResponse = GET_v1_facebook_groups_posts_Response;
export type ListFacebookGroupPostsParams = GET_v1_facebook_groups_posts_Query;
export type FacebookCityEventsResponse = GET_v1_facebook_events_Response;
export type ListFacebookCityEventsParams = GET_v1_facebook_events_Query;
export type FacebookEventResponse = GET_v1_facebook_events_details_Response;
export type GetFacebookEventParams = GET_v1_facebook_events_details_Query;
export type FacebookEventsSearchResponse =
	GET_v1_facebook_events_search_Response;
export type SearchFacebookEventsParams = GET_v1_facebook_events_search_Query;

const FACEBOOK_VIDEOS_SEARCH_PATH = "/v1/facebook/videos/search";

export type SearchFacebookVideosParams = { query: string; cursor?: string };

export type FacebookVideosSearchResponse = {
	data: {
		query: string;
		videos: {
			id: string;
			url: string;
			title: string | null;
			description: string | null;
			createdAt: string | null;
			dateText: string | null;
			durationMs: number | null;
			thumbnailUrl: string | null;
			isPaidPartnership: boolean | null;
			author: {
				platformUserId: string | null;
				name: string | null;
				url: string | null;
			} | null;
		}[];
		totalVideos: number;
		page: { hasMore: boolean; nextCursor: string | null };
	};
	meta: { requestId: string; creditsCharged: number; version: string };
};
export type FacebookMarketplaceItemResponse =
	GET_v1_facebook_marketplace_items_Response;
export type GetFacebookMarketplaceItemParams =
	GET_v1_facebook_marketplace_items_Query;
export type FacebookMarketplaceLocationSearchResponse =
	GET_v1_facebook_marketplace_locations_search_Response;
export type SearchFacebookMarketplaceLocationsParams =
	GET_v1_facebook_marketplace_locations_search_Query;
export type FacebookMarketplaceSearchResponse =
	GET_v1_facebook_marketplace_search_Response;
export type SearchFacebookMarketplaceParams =
	GET_v1_facebook_marketplace_search_Query;
export type FacebookProfilePostsResponse =
	GET_v1_facebook_profiles_posts_Response;
export type GetFacebookProfilePostsParams =
	GET_v1_facebook_profiles_posts_Query;
export type FacebookProfileReelsResponse =
	GET_v1_facebook_profiles_reels_Response;
export type GetFacebookProfileReelsParams =
	GET_v1_facebook_profiles_reels_Query;
export type FacebookProfilePhotosResponse =
	GET_v1_facebook_profiles_photos_Response;
export type GetFacebookProfilePhotosParams =
	GET_v1_facebook_profiles_photos_Query;
export type FacebookProfileEventsResponse =
	GET_v1_facebook_profiles_events_Response;
export type GetFacebookProfileEventsParams =
	GET_v1_facebook_profiles_events_Query;
export type FacebookPostResponse = GET_v1_facebook_posts_Response;
export type GetFacebookPostParams = GET_v1_facebook_posts_Query;
export type FacebookPostCommentsResponse =
	GET_v1_facebook_posts_comments_Response;
export type GetFacebookPostCommentsParams =
	GET_v1_facebook_posts_comments_Query;
export type FacebookPostCommentRepliesResponse =
	GET_v1_facebook_posts_comments_replies_Response;
export type GetFacebookPostCommentRepliesParams =
	GET_v1_facebook_posts_comments_replies_Query;
export type FacebookPostTranscriptResponse =
	GET_v1_facebook_posts_transcript_Response;
export type GetFacebookPostTranscriptParams =
	GET_v1_facebook_posts_transcript_Query;

export class SocialFetchFacebookResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getPost(
		params: GetFacebookPostParams,
	): Promise<Result<FacebookPostResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookPostResponse>(
			this.config,
			GET_v1_facebook_posts.path,
			{
				method: GET_v1_facebook_posts.method,
				query,
			},
		);
	}

	getPostComments(
		params: GetFacebookPostCommentsParams,
	): Promise<Result<FacebookPostCommentsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookPostCommentsResponse>(
			this.config,
			GET_v1_facebook_posts_comments.path,
			{
				method: GET_v1_facebook_posts_comments.method,
				query,
			},
		);
	}

	getPostCommentReplies(
		params: GetFacebookPostCommentRepliesParams,
	): Promise<Result<FacebookPostCommentRepliesResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookPostCommentRepliesResponse>(
			this.config,
			GET_v1_facebook_posts_comments_replies.path,
			{
				method: GET_v1_facebook_posts_comments_replies.method,
				query,
			},
		);
	}

	getPostTranscript(
		params: GetFacebookPostTranscriptParams,
	): Promise<Result<FacebookPostTranscriptResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookPostTranscriptResponse>(
			this.config,
			GET_v1_facebook_posts_transcript.path,
			{
				method: GET_v1_facebook_posts_transcript.method,
				query,
			},
		);
	}

	getAdLibraryAd(
		params: GetFacebookAdLibraryAdParams,
	): Promise<Result<FacebookAdLibraryAdResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookAdLibraryAdResponse>(
			this.config,
			GET_v1_facebook_ad_library_ads.path,
			{
				method: GET_v1_facebook_ad_library_ads.method,
				query,
			},
		);
	}

	searchAdLibraryCompanies(
		params: SearchFacebookAdLibraryCompaniesParams,
	): Promise<
		Result<FacebookAdLibraryCompanySearchResponse, SocialFetchSdkError>
	> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookAdLibraryCompanySearchResponse>(
			this.config,
			GET_v1_facebook_ad_library_companies_search.path,
			{
				method: GET_v1_facebook_ad_library_companies_search.method,
				query,
			},
		);
	}

	searchAdLibraryAds(
		params: SearchFacebookAdLibraryAdsParams,
	): Promise<Result<FacebookAdLibraryAdsSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookAdLibraryAdsSearchResponse>(
			this.config,
			GET_v1_facebook_ad_library_ads_search.path,
			{
				method: GET_v1_facebook_ad_library_ads_search.method,
				query,
			},
		);
	}

	getMarketplaceItem(
		params: GetFacebookMarketplaceItemParams,
	): Promise<Result<FacebookMarketplaceItemResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookMarketplaceItemResponse>(
			this.config,
			GET_v1_facebook_marketplace_items.path,
			{
				method: GET_v1_facebook_marketplace_items.method,
				query,
			},
		);
	}

	listCityEvents(
		params: ListFacebookCityEventsParams,
	): Promise<Result<FacebookCityEventsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookCityEventsResponse>(
			this.config,
			GET_v1_facebook_events.path,
			{
				method: GET_v1_facebook_events.method,
				query,
			},
		);
	}

	getEvent(
		params: GetFacebookEventParams,
	): Promise<Result<FacebookEventResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookEventResponse>(
			this.config,
			GET_v1_facebook_events_details.path,
			{
				method: GET_v1_facebook_events_details.method,
				query,
			},
		);
	}

	searchEvents(
		params: SearchFacebookEventsParams,
	): Promise<Result<FacebookEventsSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookEventsSearchResponse>(
			this.config,
			GET_v1_facebook_events_search.path,
			{
				method: GET_v1_facebook_events_search.method,
				query,
			},
		);
	}

	searchVideos(
		params: SearchFacebookVideosParams,
	): Promise<Result<FacebookVideosSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookVideosSearchResponse>(
			this.config,
			FACEBOOK_VIDEOS_SEARCH_PATH,
			{ method: "GET", query },
		);
	}

	searchMarketplace(
		params: SearchFacebookMarketplaceParams,
	): Promise<Result<FacebookMarketplaceSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookMarketplaceSearchResponse>(
			this.config,
			GET_v1_facebook_marketplace_search.path,
			{
				method: GET_v1_facebook_marketplace_search.method,
				query,
			},
		);
	}

	searchMarketplaceLocations(
		params: SearchFacebookMarketplaceLocationsParams,
	): Promise<
		Result<FacebookMarketplaceLocationSearchResponse, SocialFetchSdkError>
	> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookMarketplaceLocationSearchResponse>(
			this.config,
			GET_v1_facebook_marketplace_locations_search.path,
			{
				method: GET_v1_facebook_marketplace_locations_search.method,
				query,
			},
		);
	}

	getGroup(
		params: GetFacebookGroupParams,
	): Promise<Result<FacebookGroupResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookGroupResponse>(
			this.config,
			GET_v1_facebook_groups.path,
			{
				method: GET_v1_facebook_groups.method,
				query,
			},
		);
	}

	listGroupPosts(
		params: ListFacebookGroupPostsParams,
	): Promise<Result<FacebookGroupPostsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookGroupPostsResponse>(
			this.config,
			GET_v1_facebook_groups_posts.path,
			{
				method: GET_v1_facebook_groups_posts.method,
				query,
			},
		);
	}

	listCompanyAds(
		params: ListFacebookCompanyAdsParams,
	): Promise<Result<FacebookCompanyAdsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookCompanyAdsResponse>(
			this.config,
			GET_v1_facebook_ad_library_companies_ads.path,
			{
				method: GET_v1_facebook_ad_library_companies_ads.method,
				query,
			},
		);
	}

	getProfile(
		params: GetFacebookProfileParams,
	): Promise<Result<FacebookProfileResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookProfileResponse>(
			this.config,
			GET_v1_facebook_profiles.path,
			{
				method: GET_v1_facebook_profiles.method,
				query,
			},
		);
	}

	getProfilePosts(
		params: GetFacebookProfilePostsParams,
	): Promise<Result<FacebookProfilePostsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookProfilePostsResponse>(
			this.config,
			GET_v1_facebook_profiles_posts.path,
			{
				method: GET_v1_facebook_profiles_posts.method,
				query,
			},
		);
	}

	getProfileReels(
		params: GetFacebookProfileReelsParams,
	): Promise<Result<FacebookProfileReelsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookProfileReelsResponse>(
			this.config,
			GET_v1_facebook_profiles_reels.path,
			{
				method: GET_v1_facebook_profiles_reels.method,
				query,
			},
		);
	}

	getProfilePhotos(
		params: GetFacebookProfilePhotosParams,
	): Promise<Result<FacebookProfilePhotosResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookProfilePhotosResponse>(
			this.config,
			GET_v1_facebook_profiles_photos.path,
			{
				method: GET_v1_facebook_profiles_photos.method,
				query,
			},
		);
	}

	getProfileEvents(
		params: GetFacebookProfileEventsParams,
	): Promise<Result<FacebookProfileEventsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<FacebookProfileEventsResponse>(
			this.config,
			GET_v1_facebook_profiles_events.path,
			{
				method: GET_v1_facebook_profiles_events.method,
				query,
			},
		);
	}
}

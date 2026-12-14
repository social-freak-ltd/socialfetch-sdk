import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_twitter_communities_members_Query,
	GET_v1_twitter_communities_members_Response,
	GET_v1_twitter_communities_Query,
	GET_v1_twitter_communities_Response,
	GET_v1_twitter_communities_search_Query,
	GET_v1_twitter_communities_search_Response,
	GET_v1_twitter_communities_tweets_Query,
	GET_v1_twitter_communities_tweets_Response,
	GET_v1_twitter_friendships_Query,
	GET_v1_twitter_friendships_Response,
	GET_v1_twitter_hashtags_Query,
	GET_v1_twitter_hashtags_Response,
	GET_v1_twitter_lists_followers_Query,
	GET_v1_twitter_lists_followers_Response,
	GET_v1_twitter_lists_members_Query,
	GET_v1_twitter_lists_members_Response,
	GET_v1_twitter_lists_Query,
	GET_v1_twitter_lists_Response,
	GET_v1_twitter_lists_tweets_Query,
	GET_v1_twitter_lists_tweets_Response,
	GET_v1_twitter_profiles_handle_about_PathParams,
	GET_v1_twitter_profiles_handle_about_Query,
	GET_v1_twitter_profiles_handle_about_Response,
	GET_v1_twitter_profiles_handle_followers_ids_PathParams,
	GET_v1_twitter_profiles_handle_followers_ids_Query,
	GET_v1_twitter_profiles_handle_followers_ids_Response,
	GET_v1_twitter_profiles_handle_followers_PathParams,
	GET_v1_twitter_profiles_handle_followers_Query,
	GET_v1_twitter_profiles_handle_followers_Response,
	GET_v1_twitter_profiles_handle_followers_verified_PathParams,
	GET_v1_twitter_profiles_handle_followers_verified_Query,
	GET_v1_twitter_profiles_handle_followers_verified_Response,
	GET_v1_twitter_profiles_handle_following_ids_PathParams,
	GET_v1_twitter_profiles_handle_following_ids_Query,
	GET_v1_twitter_profiles_handle_following_ids_Response,
	GET_v1_twitter_profiles_handle_following_PathParams,
	GET_v1_twitter_profiles_handle_following_Query,
	GET_v1_twitter_profiles_handle_following_Response,
	GET_v1_twitter_profiles_handle_subscriptions_PathParams,
	GET_v1_twitter_profiles_handle_subscriptions_Query,
	GET_v1_twitter_profiles_handle_subscriptions_Response,
	GET_v1_twitter_profiles_Response,
	GET_v1_twitter_search_Query,
	GET_v1_twitter_search_Response,
	GET_v1_twitter_spaces_Response,
	GET_v1_twitter_spaces_stream_Response,
	GET_v1_twitter_tweets_batch_Query,
	GET_v1_twitter_tweets_batch_Response,
	GET_v1_twitter_tweets_Query,
	GET_v1_twitter_tweets_quotes_Query,
	GET_v1_twitter_tweets_quotes_Response,
	GET_v1_twitter_tweets_Response,
	GET_v1_twitter_tweets_replies_Query,
	GET_v1_twitter_tweets_replies_Response,
	GET_v1_twitter_tweets_retweets_Query,
	GET_v1_twitter_tweets_retweets_Response,
	GET_v1_twitter_tweets_transcript_Query,
	GET_v1_twitter_tweets_transcript_Response,
	GetTwitterProfileParams,
	GetTwitterProfileTweetsParams,
	TwitterProfileResponse,
	TwitterProfileTweetsResponse,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_twitter_communities,
	GET_v1_twitter_communities_members,
	GET_v1_twitter_communities_search,
	GET_v1_twitter_communities_tweets,
	GET_v1_twitter_friendships,
	GET_v1_twitter_hashtags,
	GET_v1_twitter_lists,
	GET_v1_twitter_lists_followers,
	GET_v1_twitter_lists_members,
	GET_v1_twitter_lists_tweets,
	GET_v1_twitter_profiles,
	GET_v1_twitter_profiles_handle,
	GET_v1_twitter_profiles_handle_about,
	GET_v1_twitter_profiles_handle_followers,
	GET_v1_twitter_profiles_handle_followers_ids,
	GET_v1_twitter_profiles_handle_followers_verified,
	GET_v1_twitter_profiles_handle_following,
	GET_v1_twitter_profiles_handle_following_ids,
	GET_v1_twitter_profiles_handle_subscriptions,
	GET_v1_twitter_profiles_handle_tweets,
	GET_v1_twitter_search,
	GET_v1_twitter_spaces,
	GET_v1_twitter_spaces_stream,
	GET_v1_twitter_tweets,
	GET_v1_twitter_tweets_batch,
	GET_v1_twitter_tweets_quotes,
	GET_v1_twitter_tweets_replies,
	GET_v1_twitter_tweets_retweets,
	GET_v1_twitter_tweets_transcript,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type {
	GetTwitterProfileParams,
	GetTwitterProfileTweetsParams,
	TwitterProfileResponse,
	TwitterProfileTweetsResponse,
};

export type GetTwitterProfilesBatchParams = {
	handles?: string[];
	ids?: string[];
};
export type TwitterProfilesBatchResponse = GET_v1_twitter_profiles_Response;

export type GetTwitterProfileAboutParams =
	GET_v1_twitter_profiles_handle_about_PathParams &
		GET_v1_twitter_profiles_handle_about_Query;
export type TwitterProfileAboutResponse =
	GET_v1_twitter_profiles_handle_about_Response;

export type GetTwitterProfileFollowersParams =
	GET_v1_twitter_profiles_handle_followers_PathParams &
		GET_v1_twitter_profiles_handle_followers_Query;
export type TwitterProfileFollowersResponse =
	GET_v1_twitter_profiles_handle_followers_Response;

export type ListTwitterProfileVerifiedFollowersParams =
	GET_v1_twitter_profiles_handle_followers_verified_PathParams &
		GET_v1_twitter_profiles_handle_followers_verified_Query;
export type TwitterProfileFollowersVerifiedResponse =
	GET_v1_twitter_profiles_handle_followers_verified_Response;

export type ListTwitterProfileFollowerIdsParams =
	GET_v1_twitter_profiles_handle_followers_ids_PathParams &
		GET_v1_twitter_profiles_handle_followers_ids_Query;
export type TwitterProfileFollowerIdsResponse =
	GET_v1_twitter_profiles_handle_followers_ids_Response;

export type ListTwitterProfileFollowingParams =
	GET_v1_twitter_profiles_handle_following_PathParams &
		GET_v1_twitter_profiles_handle_following_Query;
export type TwitterProfileFollowingResponse =
	GET_v1_twitter_profiles_handle_following_Response;

export type ListTwitterProfileFollowingIdsParams =
	GET_v1_twitter_profiles_handle_following_ids_PathParams &
		GET_v1_twitter_profiles_handle_following_ids_Query;
export type TwitterProfileFollowingIdsResponse =
	GET_v1_twitter_profiles_handle_following_ids_Response;

export type GetTwitterProfileSubscriptionsParams =
	GET_v1_twitter_profiles_handle_subscriptions_PathParams &
		GET_v1_twitter_profiles_handle_subscriptions_Query;
export type TwitterProfileSubscriptionsResponse =
	GET_v1_twitter_profiles_handle_subscriptions_Response;

export type GetTwitterFriendshipParams = GET_v1_twitter_friendships_Query;
export type TwitterFriendshipResponse = GET_v1_twitter_friendships_Response;

export type GetTwitterTweetsBatchParams = GET_v1_twitter_tweets_batch_Query;
export type TwitterTweetsBatchResponse = GET_v1_twitter_tweets_batch_Response;

function twitterHandleQuery(
	params: { handle: string } & Record<string, unknown>,
): {
	handle: string;
	query: Record<string, string | number | boolean | undefined>;
} {
	const { handle, ...queryRest } = params;
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(queryRest)) {
		if (value !== undefined) {
			query[key] = value as string | number | boolean;
		}
	}
	return { handle, query };
}

/** Query for `GET /v1/twitter/tweets` (single tweet by URL or id). */
export type GetTwitterTweetParams = GET_v1_twitter_tweets_Query;

export type TwitterTweetResponse = GET_v1_twitter_tweets_Response;

/** Query for `GET /v1/twitter/tweets/replies` (replies to a tweet by URL). */
export type ListTwitterTweetRepliesParams = GET_v1_twitter_tweets_replies_Query;

export type TwitterTweetRepliesResponse =
	GET_v1_twitter_tweets_replies_Response;

/** Query for `GET /v1/twitter/tweets/transcript` (video tweet transcript by URL). */
export type GetTwitterTweetTranscriptParams =
	GET_v1_twitter_tweets_transcript_Query;

export type TwitterTweetTranscriptResponse =
	GET_v1_twitter_tweets_transcript_Response;

/** Query for `GET /v1/twitter/communities` (community by URL). */
export type GetTwitterCommunityParams = GET_v1_twitter_communities_Query;

export type TwitterCommunityResponse = GET_v1_twitter_communities_Response;

/** Query for `GET /v1/twitter/communities/tweets` (community tweets by URL). */
export type GetTwitterCommunityTweetsParams =
	GET_v1_twitter_communities_tweets_Query;

export type TwitterCommunityTweetsResponse =
	GET_v1_twitter_communities_tweets_Response;

/** Query for `GET /v1/twitter/communities/members`. */
export type ListTwitterCommunityMembersParams =
	GET_v1_twitter_communities_members_Query;

export type TwitterCommunityMembersResponse =
	GET_v1_twitter_communities_members_Response;

/** Query for `GET /v1/twitter/communities/search`. */
export type SearchTwitterCommunitiesParams =
	GET_v1_twitter_communities_search_Query;

export type TwitterCommunitySearchResponse =
	GET_v1_twitter_communities_search_Response;

/** Query for `GET /v1/twitter/tweets/quotes`. */
export type ListTwitterTweetQuotesParams = GET_v1_twitter_tweets_quotes_Query;

export type TwitterTweetQuotesResponse = GET_v1_twitter_tweets_quotes_Response;

/** Query for `GET /v1/twitter/tweets/retweets`. */
export type ListTwitterTweetRetweetersParams =
	GET_v1_twitter_tweets_retweets_Query;

export type TwitterTweetRetweetersResponse =
	GET_v1_twitter_tweets_retweets_Response;

/** Query for `GET /v1/twitter/lists`. */
export type GetTwitterListParams = GET_v1_twitter_lists_Query;

export type TwitterListResponse = GET_v1_twitter_lists_Response;

/** Query for `GET /v1/twitter/lists/tweets`. */
export type ListTwitterListTweetsParams = GET_v1_twitter_lists_tweets_Query;

export type TwitterListTweetsResponse = GET_v1_twitter_lists_tweets_Response;

/** Query for `GET /v1/twitter/lists/members`. */
export type ListTwitterListMembersParams = GET_v1_twitter_lists_members_Query;

export type TwitterListMembersResponse = GET_v1_twitter_lists_members_Response;

/** Query for `GET /v1/twitter/lists/followers`. */
export type ListTwitterListFollowersParams =
	GET_v1_twitter_lists_followers_Query;

export type TwitterListFollowersResponse =
	GET_v1_twitter_lists_followers_Response;

/** Query for `GET /v1/twitter/spaces`. Permalink or space id is accepted. */
export type GetTwitterSpaceParams = {
	url: string;
};

export type TwitterSpaceResponse = GET_v1_twitter_spaces_Response;

/** Query for `GET /v1/twitter/spaces/stream`. Permalink or space id is accepted. */
export type GetTwitterSpaceStreamParams = {
	url: string;
};

export type TwitterSpaceStreamResponse = GET_v1_twitter_spaces_stream_Response;

/** Query for `GET /v1/twitter/search` (search public posts on X). */
export type SearchTwitterParams = GET_v1_twitter_search_Query;

export type SearchTwitterResponse = GET_v1_twitter_search_Response;

/** Query for `GET /v1/twitter/hashtags` (search public posts on X by hashtag). */
export type SearchTwitterHashtagsParams = GET_v1_twitter_hashtags_Query;

export type SearchTwitterHashtagsResponse = GET_v1_twitter_hashtags_Response;

const TWITTER_PROFILE_MEDIA_PATH = "/v1/twitter/profiles/{handle}/media";

export type ListTwitterProfileMediaParams = {
	handle: string;
	type: "photos" | "videos";
	by?: "handle" | "id";
	limit?: number;
	cursor?: string;
};

/** The same tweet rows as {@link TwitterProfileTweetsResponse}. */
export type TwitterProfileMediaResponse = TwitterProfileTweetsResponse;

export class SocialFetchTwitterResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetTwitterProfileParams,
	): Promise<Result<TwitterProfileResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_twitter_profiles_handle.path, {
			handle,
		});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterProfileResponse>(this.config, path, {
			method: GET_v1_twitter_profiles_handle.method,
			query,
		});
	}

	getProfileTweets(
		params: GetTwitterProfileTweetsParams,
	): Promise<Result<TwitterProfileTweetsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_twitter_profiles_handle_tweets.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterProfileTweetsResponse>(this.config, path, {
			method: GET_v1_twitter_profiles_handle_tweets.method,
			query,
		});
	}

	listProfileMedia(
		params: ListTwitterProfileMediaParams,
	): Promise<Result<TwitterProfileMediaResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(TWITTER_PROFILE_MEDIA_PATH, { handle });
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterProfileMediaResponse>(this.config, path, {
			method: "GET",
			query,
		});
	}

	getProfilesBatch(
		params: GetTwitterProfilesBatchParams,
	): Promise<Result<TwitterProfilesBatchResponse, SocialFetchSdkError>> {
		return requestJson<TwitterProfilesBatchResponse>(
			this.config,
			GET_v1_twitter_profiles.path,
			{
				method: GET_v1_twitter_profiles.method,
				query: { handle: params.handles, id: params.ids },
			},
		);
	}

	getProfileAbout(
		params: GetTwitterProfileAboutParams,
	): Promise<Result<TwitterProfileAboutResponse, SocialFetchSdkError>> {
		const { handle, query } = twitterHandleQuery(params);
		const path = buildPathFromTemplate(
			GET_v1_twitter_profiles_handle_about.path,
			{ handle },
		);
		return requestJson<TwitterProfileAboutResponse>(this.config, path, {
			method: GET_v1_twitter_profiles_handle_about.method,
			query,
		});
	}

	listProfileFollowers(
		params: GetTwitterProfileFollowersParams,
	): Promise<Result<TwitterProfileFollowersResponse, SocialFetchSdkError>> {
		const { handle, query } = twitterHandleQuery(params);
		const path = buildPathFromTemplate(
			GET_v1_twitter_profiles_handle_followers.path,
			{ handle },
		);
		return requestJson<TwitterProfileFollowersResponse>(this.config, path, {
			method: GET_v1_twitter_profiles_handle_followers.method,
			query,
		});
	}

	listProfileVerifiedFollowers(
		params: ListTwitterProfileVerifiedFollowersParams,
	): Promise<
		Result<TwitterProfileFollowersVerifiedResponse, SocialFetchSdkError>
	> {
		const { handle, query } = twitterHandleQuery(params);
		const path = buildPathFromTemplate(
			GET_v1_twitter_profiles_handle_followers_verified.path,
			{ handle },
		);
		return requestJson<TwitterProfileFollowersVerifiedResponse>(
			this.config,
			path,
			{
				method: GET_v1_twitter_profiles_handle_followers_verified.method,
				query,
			},
		);
	}

	listProfileFollowerIds(
		params: ListTwitterProfileFollowerIdsParams,
	): Promise<Result<TwitterProfileFollowerIdsResponse, SocialFetchSdkError>> {
		const { handle, query } = twitterHandleQuery(params);
		const path = buildPathFromTemplate(
			GET_v1_twitter_profiles_handle_followers_ids.path,
			{ handle },
		);
		return requestJson<TwitterProfileFollowerIdsResponse>(this.config, path, {
			method: GET_v1_twitter_profiles_handle_followers_ids.method,
			query,
		});
	}

	listProfileFollowing(
		params: ListTwitterProfileFollowingParams,
	): Promise<Result<TwitterProfileFollowingResponse, SocialFetchSdkError>> {
		const { handle, query } = twitterHandleQuery(params);
		const path = buildPathFromTemplate(
			GET_v1_twitter_profiles_handle_following.path,
			{ handle },
		);
		return requestJson<TwitterProfileFollowingResponse>(this.config, path, {
			method: GET_v1_twitter_profiles_handle_following.method,
			query,
		});
	}

	listProfileFollowingIds(
		params: ListTwitterProfileFollowingIdsParams,
	): Promise<Result<TwitterProfileFollowingIdsResponse, SocialFetchSdkError>> {
		const { handle, query } = twitterHandleQuery(params);
		const path = buildPathFromTemplate(
			GET_v1_twitter_profiles_handle_following_ids.path,
			{ handle },
		);
		return requestJson<TwitterProfileFollowingIdsResponse>(this.config, path, {
			method: GET_v1_twitter_profiles_handle_following_ids.method,
			query,
		});
	}

	listProfileSubscriptions(
		params: GetTwitterProfileSubscriptionsParams,
	): Promise<Result<TwitterProfileSubscriptionsResponse, SocialFetchSdkError>> {
		const { handle, query } = twitterHandleQuery(params);
		const path = buildPathFromTemplate(
			GET_v1_twitter_profiles_handle_subscriptions.path,
			{ handle },
		);
		return requestJson<TwitterProfileSubscriptionsResponse>(this.config, path, {
			method: GET_v1_twitter_profiles_handle_subscriptions.method,
			query,
		});
	}

	getFriendship(
		params: GetTwitterFriendshipParams,
	): Promise<Result<TwitterFriendshipResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterFriendshipResponse>(
			this.config,
			GET_v1_twitter_friendships.path,
			{
				method: GET_v1_twitter_friendships.method,
				query,
			},
		);
	}

	getTweetsBatch(
		params: GetTwitterTweetsBatchParams,
	): Promise<Result<TwitterTweetsBatchResponse, SocialFetchSdkError>> {
		return requestJson<TwitterTweetsBatchResponse>(
			this.config,
			GET_v1_twitter_tweets_batch.path,
			{
				method: GET_v1_twitter_tweets_batch.method,
				query: { url: params.url },
			},
		);
	}

	getTweet(
		params: GetTwitterTweetParams,
	): Promise<Result<TwitterTweetResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterTweetResponse>(
			this.config,
			GET_v1_twitter_tweets.path,
			{
				method: GET_v1_twitter_tweets.method,
				query,
			},
		);
	}

	listTweetReplies(
		params: ListTwitterTweetRepliesParams,
	): Promise<Result<TwitterTweetRepliesResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterTweetRepliesResponse>(
			this.config,
			GET_v1_twitter_tweets_replies.path,
			{
				method: GET_v1_twitter_tweets_replies.method,
				query,
			},
		);
	}

	getTweetTranscript(
		params: GetTwitterTweetTranscriptParams,
	): Promise<Result<TwitterTweetTranscriptResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterTweetTranscriptResponse>(
			this.config,
			GET_v1_twitter_tweets_transcript.path,
			{
				method: GET_v1_twitter_tweets_transcript.method,
				query,
			},
		);
	}

	search(
		params: SearchTwitterParams,
	): Promise<Result<SearchTwitterResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<SearchTwitterResponse>(
			this.config,
			GET_v1_twitter_search.path,
			{
				method: GET_v1_twitter_search.method,
				query,
			},
		);
	}

	searchHashtags(
		params: SearchTwitterHashtagsParams,
	): Promise<Result<SearchTwitterHashtagsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<SearchTwitterHashtagsResponse>(
			this.config,
			GET_v1_twitter_hashtags.path,
			{
				method: GET_v1_twitter_hashtags.method,
				query,
			},
		);
	}

	getCommunity(
		params: GetTwitterCommunityParams,
	): Promise<Result<TwitterCommunityResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterCommunityResponse>(
			this.config,
			GET_v1_twitter_communities.path,
			{
				method: GET_v1_twitter_communities.method,
				query,
			},
		);
	}

	getCommunityTweets(
		params: GetTwitterCommunityTweetsParams,
	): Promise<Result<TwitterCommunityTweetsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterCommunityTweetsResponse>(
			this.config,
			GET_v1_twitter_communities_tweets.path,
			{
				method: GET_v1_twitter_communities_tweets.method,
				query,
			},
		);
	}

	listCommunityMembers(
		params: ListTwitterCommunityMembersParams,
	): Promise<Result<TwitterCommunityMembersResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterCommunityMembersResponse>(
			this.config,
			GET_v1_twitter_communities_members.path,
			{
				method: GET_v1_twitter_communities_members.method,
				query,
			},
		);
	}

	searchCommunities(
		params: SearchTwitterCommunitiesParams,
	): Promise<Result<TwitterCommunitySearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterCommunitySearchResponse>(
			this.config,
			GET_v1_twitter_communities_search.path,
			{
				method: GET_v1_twitter_communities_search.method,
				query,
			},
		);
	}

	listTweetQuotes(
		params: ListTwitterTweetQuotesParams,
	): Promise<Result<TwitterTweetQuotesResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterTweetQuotesResponse>(
			this.config,
			GET_v1_twitter_tweets_quotes.path,
			{
				method: GET_v1_twitter_tweets_quotes.method,
				query,
			},
		);
	}

	listTweetRetweeters(
		params: ListTwitterTweetRetweetersParams,
	): Promise<Result<TwitterTweetRetweetersResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterTweetRetweetersResponse>(
			this.config,
			GET_v1_twitter_tweets_retweets.path,
			{
				method: GET_v1_twitter_tweets_retweets.method,
				query,
			},
		);
	}

	getList(
		params: GetTwitterListParams,
	): Promise<Result<TwitterListResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterListResponse>(
			this.config,
			GET_v1_twitter_lists.path,
			{
				method: GET_v1_twitter_lists.method,
				query,
			},
		);
	}

	listListTweets(
		params: ListTwitterListTweetsParams,
	): Promise<Result<TwitterListTweetsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterListTweetsResponse>(
			this.config,
			GET_v1_twitter_lists_tweets.path,
			{
				method: GET_v1_twitter_lists_tweets.method,
				query,
			},
		);
	}

	listListMembers(
		params: ListTwitterListMembersParams,
	): Promise<Result<TwitterListMembersResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterListMembersResponse>(
			this.config,
			GET_v1_twitter_lists_members.path,
			{
				method: GET_v1_twitter_lists_members.method,
				query,
			},
		);
	}

	listListFollowers(
		params: ListTwitterListFollowersParams,
	): Promise<Result<TwitterListFollowersResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterListFollowersResponse>(
			this.config,
			GET_v1_twitter_lists_followers.path,
			{
				method: GET_v1_twitter_lists_followers.method,
				query,
			},
		);
	}

	getSpace(
		params: GetTwitterSpaceParams,
	): Promise<Result<TwitterSpaceResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterSpaceResponse>(
			this.config,
			GET_v1_twitter_spaces.path,
			{
				method: GET_v1_twitter_spaces.method,
				query,
			},
		);
	}

	getSpaceStream(
		params: GetTwitterSpaceStreamParams,
	): Promise<Result<TwitterSpaceStreamResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TwitterSpaceStreamResponse>(
			this.config,
			GET_v1_twitter_spaces_stream.path,
			{
				method: GET_v1_twitter_spaces_stream.method,
				query,
			},
		);
	}
}

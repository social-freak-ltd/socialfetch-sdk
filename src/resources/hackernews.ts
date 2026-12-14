import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_hackernews_comments_id_context_PathParams,
	GET_v1_hackernews_comments_id_context_Response,
	GET_v1_hackernews_feeds_feed_PathParams,
	GET_v1_hackernews_feeds_feed_Query,
	GET_v1_hackernews_feeds_feed_Response,
	GET_v1_hackernews_items_id_PathParams,
	GET_v1_hackernews_items_id_Response,
	GET_v1_hackernews_jobs_who_is_hiring_Query,
	GET_v1_hackernews_jobs_who_is_hiring_Response,
	GET_v1_hackernews_maxitem_Response,
	GET_v1_hackernews_search_Query,
	GET_v1_hackernews_search_Response,
	GET_v1_hackernews_stories_id_comments_PathParams,
	GET_v1_hackernews_stories_id_comments_Query,
	GET_v1_hackernews_stories_id_comments_Response,
	GET_v1_hackernews_stories_id_PathParams,
	GET_v1_hackernews_stories_id_Response,
	GET_v1_hackernews_updates_Response,
	GET_v1_hackernews_users_username_comments_PathParams,
	GET_v1_hackernews_users_username_comments_Query,
	GET_v1_hackernews_users_username_comments_Response,
	GET_v1_hackernews_users_username_favorites_PathParams,
	GET_v1_hackernews_users_username_favorites_Query,
	GET_v1_hackernews_users_username_favorites_Response,
	GET_v1_hackernews_users_username_PathParams,
	GET_v1_hackernews_users_username_Response,
	GET_v1_hackernews_users_username_submissions_PathParams,
	GET_v1_hackernews_users_username_submissions_Query,
	GET_v1_hackernews_users_username_submissions_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_hackernews_comments_id_context,
	GET_v1_hackernews_feeds_feed,
	GET_v1_hackernews_items_id,
	GET_v1_hackernews_jobs_who_is_hiring,
	GET_v1_hackernews_maxitem,
	GET_v1_hackernews_search,
	GET_v1_hackernews_stories_id,
	GET_v1_hackernews_stories_id_comments,
	GET_v1_hackernews_updates,
	GET_v1_hackernews_users_username,
	GET_v1_hackernews_users_username_comments,
	GET_v1_hackernews_users_username_favorites,
	GET_v1_hackernews_users_username_submissions,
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

export type HackernewsSearchResponse = GET_v1_hackernews_search_Response;
export type SearchHackernewsParams = GET_v1_hackernews_search_Query;

export type HackernewsStoryResponse = GET_v1_hackernews_stories_id_Response;
export type GetHackernewsStoryParams = GET_v1_hackernews_stories_id_PathParams;

export type HackernewsStoryCommentsResponse =
	GET_v1_hackernews_stories_id_comments_Response;
export type GetHackernewsStoryCommentsParams =
	GET_v1_hackernews_stories_id_comments_PathParams &
		GET_v1_hackernews_stories_id_comments_Query;

export type HackernewsUserProfileResponse =
	GET_v1_hackernews_users_username_Response;
export type GetHackernewsUserProfileParams =
	GET_v1_hackernews_users_username_PathParams;

export type HackernewsItemResponse = GET_v1_hackernews_items_id_Response;
export type GetHackernewsItemParams = GET_v1_hackernews_items_id_PathParams;

export type HackernewsFeedResponse = GET_v1_hackernews_feeds_feed_Response;
export type ListHackernewsFeedParams = GET_v1_hackernews_feeds_feed_PathParams &
	GET_v1_hackernews_feeds_feed_Query;

export type HackernewsUpdatesResponse = GET_v1_hackernews_updates_Response;
export type HackernewsMaxItemResponse = GET_v1_hackernews_maxitem_Response;

export type HackernewsUserSubmissionsResponse =
	GET_v1_hackernews_users_username_submissions_Response;
export type GetHackernewsUserSubmissionsParams =
	GET_v1_hackernews_users_username_submissions_PathParams &
		GET_v1_hackernews_users_username_submissions_Query;

export type HackernewsUserCommentsResponse =
	GET_v1_hackernews_users_username_comments_Response;
export type GetHackernewsUserCommentsParams =
	GET_v1_hackernews_users_username_comments_PathParams &
		GET_v1_hackernews_users_username_comments_Query;

export type HackernewsUserFavoritesResponse =
	GET_v1_hackernews_users_username_favorites_Response;
export type GetHackernewsUserFavoritesParams =
	GET_v1_hackernews_users_username_favorites_PathParams &
		GET_v1_hackernews_users_username_favorites_Query;

export type HackernewsCommentContextResponse =
	GET_v1_hackernews_comments_id_context_Response;
export type GetHackernewsCommentContextParams =
	GET_v1_hackernews_comments_id_context_PathParams;

export type HackernewsWhoIsHiringResponse =
	GET_v1_hackernews_jobs_who_is_hiring_Response;
export type ListHackernewsWhoIsHiringParams =
	GET_v1_hackernews_jobs_who_is_hiring_Query;

export class SocialFetchHackernewsResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	search(
		params: SearchHackernewsParams,
	): Promise<Result<HackernewsSearchResponse, SocialFetchSdkError>> {
		return requestJson<HackernewsSearchResponse>(
			this.config,
			GET_v1_hackernews_search.path,
			{
				method: GET_v1_hackernews_search.method,
				query: toQuery(params ?? {}),
			},
		);
	}

	getStory(
		params: GetHackernewsStoryParams,
	): Promise<Result<HackernewsStoryResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_hackernews_stories_id.path, {
			id: String(params.id),
		});
		return requestJson<HackernewsStoryResponse>(this.config, path, {
			method: GET_v1_hackernews_stories_id.method,
		});
	}

	getStoryComments(
		params: GetHackernewsStoryCommentsParams,
	): Promise<Result<HackernewsStoryCommentsResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_hackernews_stories_id_comments.path,
			{ id: String(id) },
		);
		return requestJson<HackernewsStoryCommentsResponse>(this.config, path, {
			method: GET_v1_hackernews_stories_id_comments.method,
			query: toQuery(queryRest),
		});
	}

	getUserProfile(
		params: GetHackernewsUserProfileParams,
	): Promise<Result<HackernewsUserProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_hackernews_users_username.path, {
			username: params.username,
		});
		return requestJson<HackernewsUserProfileResponse>(this.config, path, {
			method: GET_v1_hackernews_users_username.method,
		});
	}

	getItem(
		params: GetHackernewsItemParams,
	): Promise<Result<HackernewsItemResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_hackernews_items_id.path, {
			id: String(params.id),
		});
		return requestJson<HackernewsItemResponse>(this.config, path, {
			method: GET_v1_hackernews_items_id.method,
		});
	}

	listFeed(
		params: ListHackernewsFeedParams,
	): Promise<Result<HackernewsFeedResponse, SocialFetchSdkError>> {
		const { feed, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_hackernews_feeds_feed.path, {
			feed,
		});
		return requestJson<HackernewsFeedResponse>(this.config, path, {
			method: GET_v1_hackernews_feeds_feed.method,
			query: toQuery(queryRest),
		});
	}

	getUpdates(): Promise<
		Result<HackernewsUpdatesResponse, SocialFetchSdkError>
	> {
		return requestJson<HackernewsUpdatesResponse>(
			this.config,
			GET_v1_hackernews_updates.path,
			{ method: GET_v1_hackernews_updates.method },
		);
	}

	getMaxItem(): Promise<
		Result<HackernewsMaxItemResponse, SocialFetchSdkError>
	> {
		return requestJson<HackernewsMaxItemResponse>(
			this.config,
			GET_v1_hackernews_maxitem.path,
			{ method: GET_v1_hackernews_maxitem.method },
		);
	}

	getUserSubmissions(
		params: GetHackernewsUserSubmissionsParams,
	): Promise<Result<HackernewsUserSubmissionsResponse, SocialFetchSdkError>> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_hackernews_users_username_submissions.path,
			{ username },
		);
		return requestJson<HackernewsUserSubmissionsResponse>(this.config, path, {
			method: GET_v1_hackernews_users_username_submissions.method,
			query: toQuery(queryRest),
		});
	}

	getUserComments(
		params: GetHackernewsUserCommentsParams,
	): Promise<Result<HackernewsUserCommentsResponse, SocialFetchSdkError>> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_hackernews_users_username_comments.path,
			{ username },
		);
		return requestJson<HackernewsUserCommentsResponse>(this.config, path, {
			method: GET_v1_hackernews_users_username_comments.method,
			query: toQuery(queryRest),
		});
	}

	getUserFavorites(
		params: GetHackernewsUserFavoritesParams,
	): Promise<Result<HackernewsUserFavoritesResponse, SocialFetchSdkError>> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_hackernews_users_username_favorites.path,
			{ username },
		);
		return requestJson<HackernewsUserFavoritesResponse>(this.config, path, {
			method: GET_v1_hackernews_users_username_favorites.method,
			query: toQuery(queryRest),
		});
	}

	getCommentContext(
		params: GetHackernewsCommentContextParams,
	): Promise<Result<HackernewsCommentContextResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_hackernews_comments_id_context.path,
			{ id: String(params.id) },
		);
		return requestJson<HackernewsCommentContextResponse>(this.config, path, {
			method: GET_v1_hackernews_comments_id_context.method,
		});
	}

	listWhoIsHiring(
		params: ListHackernewsWhoIsHiringParams = {},
	): Promise<Result<HackernewsWhoIsHiringResponse, SocialFetchSdkError>> {
		return requestJson<HackernewsWhoIsHiringResponse>(
			this.config,
			GET_v1_hackernews_jobs_who_is_hiring.path,
			{
				method: GET_v1_hackernews_jobs_who_is_hiring.method,
				query: toQuery(params ?? {}),
			},
		);
	}
}

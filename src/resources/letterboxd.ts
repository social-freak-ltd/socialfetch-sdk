import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_letterboxd_films_slug_PathParams,
	GET_v1_letterboxd_films_slug_Response,
	GET_v1_letterboxd_members_popular_Response,
	GET_v1_letterboxd_people_role_slug_films_PathParams,
	GET_v1_letterboxd_people_role_slug_films_Response,
	GET_v1_letterboxd_users_username_activity_PathParams,
	GET_v1_letterboxd_users_username_activity_Response,
	GET_v1_letterboxd_users_username_diary_PathParams,
	GET_v1_letterboxd_users_username_diary_Response,
	GET_v1_letterboxd_users_username_films_PathParams,
	GET_v1_letterboxd_users_username_films_Response,
	GET_v1_letterboxd_users_username_films_slug_review_PathParams,
	GET_v1_letterboxd_users_username_films_slug_review_Query,
	GET_v1_letterboxd_users_username_films_slug_review_Response,
	GET_v1_letterboxd_users_username_followers_PathParams,
	GET_v1_letterboxd_users_username_followers_Response,
	GET_v1_letterboxd_users_username_following_PathParams,
	GET_v1_letterboxd_users_username_following_Response,
	GET_v1_letterboxd_users_username_lists_PathParams,
	GET_v1_letterboxd_users_username_lists_Response,
	GET_v1_letterboxd_users_username_lists_slug_PathParams,
	GET_v1_letterboxd_users_username_lists_slug_Response,
	GET_v1_letterboxd_users_username_PathParams,
	GET_v1_letterboxd_users_username_Response,
	GET_v1_letterboxd_users_username_reviews_PathParams,
	GET_v1_letterboxd_users_username_reviews_Response,
	GET_v1_letterboxd_users_username_stats_PathParams,
	GET_v1_letterboxd_users_username_stats_Response,
	GET_v1_letterboxd_users_username_tags_PathParams,
	GET_v1_letterboxd_users_username_tags_Response,
	GET_v1_letterboxd_users_username_watchlist_PathParams,
	GET_v1_letterboxd_users_username_watchlist_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_letterboxd_films_slug,
	GET_v1_letterboxd_members_popular,
	GET_v1_letterboxd_people_role_slug_films,
	GET_v1_letterboxd_users_username,
	GET_v1_letterboxd_users_username_activity,
	GET_v1_letterboxd_users_username_diary,
	GET_v1_letterboxd_users_username_films,
	GET_v1_letterboxd_users_username_films_slug_review,
	GET_v1_letterboxd_users_username_followers,
	GET_v1_letterboxd_users_username_following,
	GET_v1_letterboxd_users_username_lists,
	GET_v1_letterboxd_users_username_lists_slug,
	GET_v1_letterboxd_users_username_reviews,
	GET_v1_letterboxd_users_username_stats,
	GET_v1_letterboxd_users_username_tags,
	GET_v1_letterboxd_users_username_watchlist,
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

export type LetterboxdFilmResponse = GET_v1_letterboxd_films_slug_Response;
export type GetLetterboxdFilmParams = GET_v1_letterboxd_films_slug_PathParams;

export type LetterboxdPersonFilmsResponse =
	GET_v1_letterboxd_people_role_slug_films_Response;
export type ListLetterboxdPersonFilmsParams =
	GET_v1_letterboxd_people_role_slug_films_PathParams;

export type LetterboxdUserResponse = GET_v1_letterboxd_users_username_Response;
export type GetLetterboxdUserParams =
	GET_v1_letterboxd_users_username_PathParams;

export type LetterboxdUserFilmsResponse =
	GET_v1_letterboxd_users_username_films_Response;
export type ListLetterboxdUserFilmsParams =
	GET_v1_letterboxd_users_username_films_PathParams;

export type LetterboxdUserDiaryResponse =
	GET_v1_letterboxd_users_username_diary_Response;
export type ListLetterboxdUserDiaryParams =
	GET_v1_letterboxd_users_username_diary_PathParams;

export type LetterboxdUserReviewsResponse =
	GET_v1_letterboxd_users_username_reviews_Response;
export type ListLetterboxdUserReviewsParams =
	GET_v1_letterboxd_users_username_reviews_PathParams;

export type LetterboxdReviewResponse =
	GET_v1_letterboxd_users_username_films_slug_review_Response;
export type GetLetterboxdReviewParams =
	GET_v1_letterboxd_users_username_films_slug_review_PathParams &
		GET_v1_letterboxd_users_username_films_slug_review_Query;

export type LetterboxdUserWatchlistResponse =
	GET_v1_letterboxd_users_username_watchlist_Response;
export type ListLetterboxdUserWatchlistParams =
	GET_v1_letterboxd_users_username_watchlist_PathParams;

export type LetterboxdUserListsResponse =
	GET_v1_letterboxd_users_username_lists_Response;
export type ListLetterboxdUserListsParams =
	GET_v1_letterboxd_users_username_lists_PathParams;

export type LetterboxdListResponse =
	GET_v1_letterboxd_users_username_lists_slug_Response;
export type GetLetterboxdListParams =
	GET_v1_letterboxd_users_username_lists_slug_PathParams;

export type LetterboxdUserFollowersResponse =
	GET_v1_letterboxd_users_username_followers_Response;
export type ListLetterboxdUserFollowersParams =
	GET_v1_letterboxd_users_username_followers_PathParams;

export type LetterboxdUserFollowingResponse =
	GET_v1_letterboxd_users_username_following_Response;
export type ListLetterboxdUserFollowingParams =
	GET_v1_letterboxd_users_username_following_PathParams;

export type LetterboxdUserActivityResponse =
	GET_v1_letterboxd_users_username_activity_Response;
export type GetLetterboxdUserActivityParams =
	GET_v1_letterboxd_users_username_activity_PathParams;

export type LetterboxdUserTagsResponse =
	GET_v1_letterboxd_users_username_tags_Response;
export type ListLetterboxdUserTagsParams =
	GET_v1_letterboxd_users_username_tags_PathParams;

export type LetterboxdUserStatsResponse =
	GET_v1_letterboxd_users_username_stats_Response;
export type GetLetterboxdUserStatsParams =
	GET_v1_letterboxd_users_username_stats_PathParams;

export type LetterboxdMembersPopularResponse =
	GET_v1_letterboxd_members_popular_Response;
export class SocialFetchLetterboxdResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getFilm(
		params: GetLetterboxdFilmParams,
	): Promise<Result<LetterboxdFilmResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_letterboxd_films_slug.path, {
			slug: params.slug,
		});
		return requestJson<LetterboxdFilmResponse>(this.config, path, {
			method: GET_v1_letterboxd_films_slug.method,
		});
	}

	listPersonFilms(
		params: ListLetterboxdPersonFilmsParams,
	): Promise<Result<LetterboxdPersonFilmsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_people_role_slug_films.path,
			{ role: params.role, slug: params.slug },
		);
		return requestJson<LetterboxdPersonFilmsResponse>(this.config, path, {
			method: GET_v1_letterboxd_people_role_slug_films.method,
		});
	}

	getUser(
		params: GetLetterboxdUserParams,
	): Promise<Result<LetterboxdUserResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_letterboxd_users_username.path, {
			username: params.username,
		});
		return requestJson<LetterboxdUserResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username.method,
		});
	}

	listUserFilms(
		params: ListLetterboxdUserFilmsParams,
	): Promise<Result<LetterboxdUserFilmsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_films.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserFilmsResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_films.method,
		});
	}

	listUserDiary(
		params: ListLetterboxdUserDiaryParams,
	): Promise<Result<LetterboxdUserDiaryResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_diary.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserDiaryResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_diary.method,
		});
	}

	listUserReviews(
		params: ListLetterboxdUserReviewsParams,
	): Promise<Result<LetterboxdUserReviewsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_reviews.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserReviewsResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_reviews.method,
		});
	}

	getReview(
		params: GetLetterboxdReviewParams,
	): Promise<Result<LetterboxdReviewResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_films_slug_review.path,
			{ username: params.username, slug: params.slug },
		);
		return requestJson<LetterboxdReviewResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_films_slug_review.method,
			query: toQuery({ entry: params.entry }),
		});
	}

	listUserWatchlist(
		params: ListLetterboxdUserWatchlistParams,
	): Promise<Result<LetterboxdUserWatchlistResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_watchlist.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserWatchlistResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_watchlist.method,
		});
	}

	listUserLists(
		params: ListLetterboxdUserListsParams,
	): Promise<Result<LetterboxdUserListsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_lists.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserListsResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_lists.method,
		});
	}

	getList(
		params: GetLetterboxdListParams,
	): Promise<Result<LetterboxdListResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_lists_slug.path,
			{ username: params.username, slug: params.slug },
		);
		return requestJson<LetterboxdListResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_lists_slug.method,
		});
	}

	listUserFollowers(
		params: ListLetterboxdUserFollowersParams,
	): Promise<Result<LetterboxdUserFollowersResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_followers.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserFollowersResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_followers.method,
		});
	}

	listUserFollowing(
		params: ListLetterboxdUserFollowingParams,
	): Promise<Result<LetterboxdUserFollowingResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_following.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserFollowingResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_following.method,
		});
	}

	getUserActivity(
		params: GetLetterboxdUserActivityParams,
	): Promise<Result<LetterboxdUserActivityResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_activity.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserActivityResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_activity.method,
		});
	}

	listUserTags(
		params: ListLetterboxdUserTagsParams,
	): Promise<Result<LetterboxdUserTagsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_tags.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserTagsResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_tags.method,
		});
	}

	getUserStats(
		params: GetLetterboxdUserStatsParams,
	): Promise<Result<LetterboxdUserStatsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_letterboxd_users_username_stats.path,
			{ username: params.username },
		);
		return requestJson<LetterboxdUserStatsResponse>(this.config, path, {
			method: GET_v1_letterboxd_users_username_stats.method,
		});
	}

	listPopularMembers(): Promise<
		Result<LetterboxdMembersPopularResponse, SocialFetchSdkError>
	> {
		return requestJson<LetterboxdMembersPopularResponse>(
			this.config,
			GET_v1_letterboxd_members_popular.path,
			{
				method: GET_v1_letterboxd_members_popular.method,
			},
		);
	}
}

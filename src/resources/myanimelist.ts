import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_myanimelist_anime_id_characters_PathParams,
	GET_v1_myanimelist_anime_id_characters_Query,
	GET_v1_myanimelist_anime_id_characters_Response,
	GET_v1_myanimelist_anime_id_episodes_number_PathParams,
	GET_v1_myanimelist_anime_id_episodes_number_Query,
	GET_v1_myanimelist_anime_id_episodes_number_Response,
	GET_v1_myanimelist_anime_id_episodes_PathParams,
	GET_v1_myanimelist_anime_id_episodes_Query,
	GET_v1_myanimelist_anime_id_episodes_Response,
	GET_v1_myanimelist_anime_id_PathParams,
	GET_v1_myanimelist_anime_id_pictures_PathParams,
	GET_v1_myanimelist_anime_id_pictures_Query,
	GET_v1_myanimelist_anime_id_pictures_Response,
	GET_v1_myanimelist_anime_id_Query,
	GET_v1_myanimelist_anime_id_Response,
	GET_v1_myanimelist_anime_id_recommendations_PathParams,
	GET_v1_myanimelist_anime_id_recommendations_Query,
	GET_v1_myanimelist_anime_id_recommendations_Response,
	GET_v1_myanimelist_anime_id_reviews_PathParams,
	GET_v1_myanimelist_anime_id_reviews_Query,
	GET_v1_myanimelist_anime_id_reviews_Response,
	GET_v1_myanimelist_anime_id_statistics_PathParams,
	GET_v1_myanimelist_anime_id_statistics_Query,
	GET_v1_myanimelist_anime_id_statistics_Response,
	GET_v1_myanimelist_anime_id_videos_PathParams,
	GET_v1_myanimelist_anime_id_videos_Query,
	GET_v1_myanimelist_anime_id_videos_Response,
	GET_v1_myanimelist_characters_id_PathParams,
	GET_v1_myanimelist_characters_id_Query,
	GET_v1_myanimelist_characters_id_Response,
	GET_v1_myanimelist_clubs_id_PathParams,
	GET_v1_myanimelist_clubs_id_Query,
	GET_v1_myanimelist_clubs_id_Response,
	GET_v1_myanimelist_companies_id_PathParams,
	GET_v1_myanimelist_companies_id_Query,
	GET_v1_myanimelist_companies_id_Response,
	GET_v1_myanimelist_featured_id_PathParams,
	GET_v1_myanimelist_featured_id_Query,
	GET_v1_myanimelist_featured_id_Response,
	GET_v1_myanimelist_featured_PathParams,
	GET_v1_myanimelist_featured_Query,
	GET_v1_myanimelist_featured_Response,
	GET_v1_myanimelist_forum_topics_id_PathParams,
	GET_v1_myanimelist_forum_topics_id_Query,
	GET_v1_myanimelist_forum_topics_id_Response,
	GET_v1_myanimelist_genres_id_titles_PathParams,
	GET_v1_myanimelist_genres_id_titles_Query,
	GET_v1_myanimelist_genres_id_titles_Response,
	GET_v1_myanimelist_manga_id_characters_PathParams,
	GET_v1_myanimelist_manga_id_characters_Query,
	GET_v1_myanimelist_manga_id_characters_Response,
	GET_v1_myanimelist_manga_id_PathParams,
	GET_v1_myanimelist_manga_id_pictures_PathParams,
	GET_v1_myanimelist_manga_id_pictures_Query,
	GET_v1_myanimelist_manga_id_pictures_Response,
	GET_v1_myanimelist_manga_id_Query,
	GET_v1_myanimelist_manga_id_Response,
	GET_v1_myanimelist_manga_id_recommendations_PathParams,
	GET_v1_myanimelist_manga_id_recommendations_Query,
	GET_v1_myanimelist_manga_id_recommendations_Response,
	GET_v1_myanimelist_manga_id_reviews_PathParams,
	GET_v1_myanimelist_manga_id_reviews_Query,
	GET_v1_myanimelist_manga_id_reviews_Response,
	GET_v1_myanimelist_manga_id_statistics_PathParams,
	GET_v1_myanimelist_manga_id_statistics_Query,
	GET_v1_myanimelist_manga_id_statistics_Response,
	GET_v1_myanimelist_news_id_PathParams,
	GET_v1_myanimelist_news_id_Query,
	GET_v1_myanimelist_news_id_Response,
	GET_v1_myanimelist_news_PathParams,
	GET_v1_myanimelist_news_Query,
	GET_v1_myanimelist_news_Response,
	GET_v1_myanimelist_people_id_PathParams,
	GET_v1_myanimelist_people_id_Query,
	GET_v1_myanimelist_people_id_Response,
	GET_v1_myanimelist_search_PathParams,
	GET_v1_myanimelist_search_Query,
	GET_v1_myanimelist_search_Response,
	GET_v1_myanimelist_seasons_PathParams,
	GET_v1_myanimelist_seasons_Query,
	GET_v1_myanimelist_seasons_Response,
	GET_v1_myanimelist_seasons_year_season_PathParams,
	GET_v1_myanimelist_seasons_year_season_Query,
	GET_v1_myanimelist_seasons_year_season_Response,
	GET_v1_myanimelist_stacks_id_PathParams,
	GET_v1_myanimelist_stacks_id_Query,
	GET_v1_myanimelist_stacks_id_Response,
	GET_v1_myanimelist_suggest_PathParams,
	GET_v1_myanimelist_suggest_Query,
	GET_v1_myanimelist_suggest_Response,
	GET_v1_myanimelist_top_PathParams,
	GET_v1_myanimelist_top_Query,
	GET_v1_myanimelist_top_Response,
	GET_v1_myanimelist_users_username_activity_PathParams,
	GET_v1_myanimelist_users_username_activity_Query,
	GET_v1_myanimelist_users_username_activity_Response,
	GET_v1_myanimelist_users_username_anime_list_PathParams,
	GET_v1_myanimelist_users_username_anime_list_Query,
	GET_v1_myanimelist_users_username_anime_list_Response,
	GET_v1_myanimelist_users_username_manga_list_PathParams,
	GET_v1_myanimelist_users_username_manga_list_Query,
	GET_v1_myanimelist_users_username_manga_list_Response,
	GET_v1_myanimelist_users_username_PathParams,
	GET_v1_myanimelist_users_username_Query,
	GET_v1_myanimelist_users_username_Response,
	GET_v1_myanimelist_users_username_reviews_PathParams,
	GET_v1_myanimelist_users_username_reviews_Query,
	GET_v1_myanimelist_users_username_reviews_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_myanimelist_anime_id,
	GET_v1_myanimelist_anime_id_characters,
	GET_v1_myanimelist_anime_id_episodes,
	GET_v1_myanimelist_anime_id_episodes_number,
	GET_v1_myanimelist_anime_id_pictures,
	GET_v1_myanimelist_anime_id_recommendations,
	GET_v1_myanimelist_anime_id_reviews,
	GET_v1_myanimelist_anime_id_statistics,
	GET_v1_myanimelist_anime_id_videos,
	GET_v1_myanimelist_characters_id,
	GET_v1_myanimelist_clubs_id,
	GET_v1_myanimelist_companies_id,
	GET_v1_myanimelist_featured,
	GET_v1_myanimelist_featured_id,
	GET_v1_myanimelist_forum_topics_id,
	GET_v1_myanimelist_genres_id_titles,
	GET_v1_myanimelist_manga_id,
	GET_v1_myanimelist_manga_id_characters,
	GET_v1_myanimelist_manga_id_pictures,
	GET_v1_myanimelist_manga_id_recommendations,
	GET_v1_myanimelist_manga_id_reviews,
	GET_v1_myanimelist_manga_id_statistics,
	GET_v1_myanimelist_news,
	GET_v1_myanimelist_news_id,
	GET_v1_myanimelist_people_id,
	GET_v1_myanimelist_search,
	GET_v1_myanimelist_seasons,
	GET_v1_myanimelist_seasons_year_season,
	GET_v1_myanimelist_stacks_id,
	GET_v1_myanimelist_suggest,
	GET_v1_myanimelist_top,
	GET_v1_myanimelist_users_username,
	GET_v1_myanimelist_users_username_activity,
	GET_v1_myanimelist_users_username_anime_list,
	GET_v1_myanimelist_users_username_manga_list,
	GET_v1_myanimelist_users_username_reviews,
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

export type MyanimelistGetAnimeResponse = GET_v1_myanimelist_anime_id_Response;

export type MyanimelistGetAnimeParams = GET_v1_myanimelist_anime_id_PathParams &
	GET_v1_myanimelist_anime_id_Query;

export type MyanimelistGetMangaResponse = GET_v1_myanimelist_manga_id_Response;

export type MyanimelistGetMangaParams = GET_v1_myanimelist_manga_id_PathParams &
	GET_v1_myanimelist_manga_id_Query;

export type MyanimelistListAnimeCharactersResponse =
	GET_v1_myanimelist_anime_id_characters_Response;

export type MyanimelistListAnimeCharactersParams =
	GET_v1_myanimelist_anime_id_characters_PathParams &
		GET_v1_myanimelist_anime_id_characters_Query;

export type MyanimelistListMangaCharactersResponse =
	GET_v1_myanimelist_manga_id_characters_Response;

export type MyanimelistListMangaCharactersParams =
	GET_v1_myanimelist_manga_id_characters_PathParams &
		GET_v1_myanimelist_manga_id_characters_Query;

export type MyanimelistGetAnimeStatisticsResponse =
	GET_v1_myanimelist_anime_id_statistics_Response;

export type MyanimelistGetAnimeStatisticsParams =
	GET_v1_myanimelist_anime_id_statistics_PathParams &
		GET_v1_myanimelist_anime_id_statistics_Query;

export type MyanimelistGetMangaStatisticsResponse =
	GET_v1_myanimelist_manga_id_statistics_Response;

export type MyanimelistGetMangaStatisticsParams =
	GET_v1_myanimelist_manga_id_statistics_PathParams &
		GET_v1_myanimelist_manga_id_statistics_Query;

export type MyanimelistListAnimeReviewsResponse =
	GET_v1_myanimelist_anime_id_reviews_Response;

export type MyanimelistListAnimeReviewsParams =
	GET_v1_myanimelist_anime_id_reviews_PathParams &
		GET_v1_myanimelist_anime_id_reviews_Query;

export type MyanimelistListMangaReviewsResponse =
	GET_v1_myanimelist_manga_id_reviews_Response;

export type MyanimelistListMangaReviewsParams =
	GET_v1_myanimelist_manga_id_reviews_PathParams &
		GET_v1_myanimelist_manga_id_reviews_Query;

export type MyanimelistListAnimeRecommendationsResponse =
	GET_v1_myanimelist_anime_id_recommendations_Response;

export type MyanimelistListAnimeRecommendationsParams =
	GET_v1_myanimelist_anime_id_recommendations_PathParams &
		GET_v1_myanimelist_anime_id_recommendations_Query;

export type MyanimelistListMangaRecommendationsResponse =
	GET_v1_myanimelist_manga_id_recommendations_Response;

export type MyanimelistListMangaRecommendationsParams =
	GET_v1_myanimelist_manga_id_recommendations_PathParams &
		GET_v1_myanimelist_manga_id_recommendations_Query;

export type MyanimelistListAnimeEpisodesResponse =
	GET_v1_myanimelist_anime_id_episodes_Response;

export type MyanimelistListAnimeEpisodesParams =
	GET_v1_myanimelist_anime_id_episodes_PathParams &
		GET_v1_myanimelist_anime_id_episodes_Query;

export type MyanimelistGetAnimeEpisodeResponse =
	GET_v1_myanimelist_anime_id_episodes_number_Response;

export type MyanimelistGetAnimeEpisodeParams =
	GET_v1_myanimelist_anime_id_episodes_number_PathParams &
		GET_v1_myanimelist_anime_id_episodes_number_Query;

export type MyanimelistListAnimePicturesResponse =
	GET_v1_myanimelist_anime_id_pictures_Response;

export type MyanimelistListAnimePicturesParams =
	GET_v1_myanimelist_anime_id_pictures_PathParams &
		GET_v1_myanimelist_anime_id_pictures_Query;

export type MyanimelistListMangaPicturesResponse =
	GET_v1_myanimelist_manga_id_pictures_Response;

export type MyanimelistListMangaPicturesParams =
	GET_v1_myanimelist_manga_id_pictures_PathParams &
		GET_v1_myanimelist_manga_id_pictures_Query;

export type MyanimelistListAnimeVideosResponse =
	GET_v1_myanimelist_anime_id_videos_Response;

export type MyanimelistListAnimeVideosParams =
	GET_v1_myanimelist_anime_id_videos_PathParams &
		GET_v1_myanimelist_anime_id_videos_Query;

export type MyanimelistGetCharacterResponse =
	GET_v1_myanimelist_characters_id_Response;

export type MyanimelistGetCharacterParams =
	GET_v1_myanimelist_characters_id_PathParams &
		GET_v1_myanimelist_characters_id_Query;

export type MyanimelistGetPersonResponse =
	GET_v1_myanimelist_people_id_Response;

export type MyanimelistGetPersonParams =
	GET_v1_myanimelist_people_id_PathParams & GET_v1_myanimelist_people_id_Query;

export type MyanimelistGetCompanyResponse =
	GET_v1_myanimelist_companies_id_Response;

export type MyanimelistGetCompanyParams =
	GET_v1_myanimelist_companies_id_PathParams &
		GET_v1_myanimelist_companies_id_Query;

export type MyanimelistSearchResponse = GET_v1_myanimelist_search_Response;

export type MyanimelistSearchParams = GET_v1_myanimelist_search_PathParams &
	GET_v1_myanimelist_search_Query;

export type MyanimelistSuggestResponse = GET_v1_myanimelist_suggest_Response;

export type MyanimelistSuggestParams = GET_v1_myanimelist_suggest_PathParams &
	GET_v1_myanimelist_suggest_Query;

export type MyanimelistListTopResponse = GET_v1_myanimelist_top_Response;

export type MyanimelistListTopParams = GET_v1_myanimelist_top_PathParams &
	GET_v1_myanimelist_top_Query;

export type MyanimelistGetSeasonResponse =
	GET_v1_myanimelist_seasons_year_season_Response;

export type MyanimelistGetSeasonParams =
	GET_v1_myanimelist_seasons_year_season_PathParams &
		GET_v1_myanimelist_seasons_year_season_Query;

export type MyanimelistListSeasonsResponse =
	GET_v1_myanimelist_seasons_Response;

export type MyanimelistListSeasonsParams =
	GET_v1_myanimelist_seasons_PathParams & GET_v1_myanimelist_seasons_Query;

export type MyanimelistListGenreTitlesResponse =
	GET_v1_myanimelist_genres_id_titles_Response;

export type MyanimelistListGenreTitlesParams =
	GET_v1_myanimelist_genres_id_titles_PathParams &
		GET_v1_myanimelist_genres_id_titles_Query;

export type MyanimelistListNewsResponse = GET_v1_myanimelist_news_Response;

export type MyanimelistListNewsParams = GET_v1_myanimelist_news_PathParams &
	GET_v1_myanimelist_news_Query;

export type MyanimelistGetNewsResponse = GET_v1_myanimelist_news_id_Response;

export type MyanimelistGetNewsParams = GET_v1_myanimelist_news_id_PathParams &
	GET_v1_myanimelist_news_id_Query;

export type MyanimelistGetFeaturedResponse =
	GET_v1_myanimelist_featured_id_Response;

export type MyanimelistGetFeaturedParams =
	GET_v1_myanimelist_featured_id_PathParams &
		GET_v1_myanimelist_featured_id_Query;

export type MyanimelistListFeaturedResponse =
	GET_v1_myanimelist_featured_Response;

export type MyanimelistListFeaturedParams =
	GET_v1_myanimelist_featured_PathParams & GET_v1_myanimelist_featured_Query;

export type MyanimelistGetUserResponse =
	GET_v1_myanimelist_users_username_Response;

export type MyanimelistGetUserParams =
	GET_v1_myanimelist_users_username_PathParams &
		GET_v1_myanimelist_users_username_Query;

export type MyanimelistListUserAnimeListResponse =
	GET_v1_myanimelist_users_username_anime_list_Response;

export type MyanimelistListUserAnimeListParams =
	GET_v1_myanimelist_users_username_anime_list_PathParams &
		GET_v1_myanimelist_users_username_anime_list_Query;

export type MyanimelistListUserMangaListResponse =
	GET_v1_myanimelist_users_username_manga_list_Response;

export type MyanimelistListUserMangaListParams =
	GET_v1_myanimelist_users_username_manga_list_PathParams &
		GET_v1_myanimelist_users_username_manga_list_Query;

export type MyanimelistListUserActivityResponse =
	GET_v1_myanimelist_users_username_activity_Response;

export type MyanimelistListUserActivityParams =
	GET_v1_myanimelist_users_username_activity_PathParams &
		GET_v1_myanimelist_users_username_activity_Query;

export type MyanimelistListUserReviewsResponse =
	GET_v1_myanimelist_users_username_reviews_Response;

export type MyanimelistListUserReviewsParams =
	GET_v1_myanimelist_users_username_reviews_PathParams &
		GET_v1_myanimelist_users_username_reviews_Query;

export type MyanimelistGetForumTopicResponse =
	GET_v1_myanimelist_forum_topics_id_Response;

export type MyanimelistGetForumTopicParams =
	GET_v1_myanimelist_forum_topics_id_PathParams &
		GET_v1_myanimelist_forum_topics_id_Query;

export type MyanimelistGetClubResponse = GET_v1_myanimelist_clubs_id_Response;

export type MyanimelistGetClubParams = GET_v1_myanimelist_clubs_id_PathParams &
	GET_v1_myanimelist_clubs_id_Query;

export type MyanimelistGetStackResponse = GET_v1_myanimelist_stacks_id_Response;

export type MyanimelistGetStackParams =
	GET_v1_myanimelist_stacks_id_PathParams & GET_v1_myanimelist_stacks_id_Query;

/** MyAnimeList: titles, cast, statistics, reviews, rankings, seasons, news and public profiles. */
export class SocialFetchMyanimelistResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get an anime title's information rows, statistics, synopsis and preview lists. */
	getAnime(
		params: MyanimelistGetAnimeParams,
	): Promise<Result<MyanimelistGetAnimeResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_anime_id.path, {
			id: String(id),
		});
		return requestJson<MyanimelistGetAnimeResponse>(this.config, path, {
			method: GET_v1_myanimelist_anime_id.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a manga title's information rows, statistics, synopsis and preview lists. */
	getManga(
		params: MyanimelistGetMangaParams,
	): Promise<Result<MyanimelistGetMangaResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_manga_id.path, {
			id: String(id),
		});
		return requestJson<MyanimelistGetMangaResponse>(this.config, path, {
			method: GET_v1_myanimelist_manga_id.method,
			query: toQuery(queryRest),
		});
	}

	/** List an anime's complete cast and staff. */
	listAnimeCharacters(
		params: MyanimelistListAnimeCharactersParams,
	): Promise<
		Result<MyanimelistListAnimeCharactersResponse, SocialFetchSdkError>
	> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_anime_id_characters.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListAnimeCharactersResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_anime_id_characters.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a manga's complete cast. */
	listMangaCharacters(
		params: MyanimelistListMangaCharactersParams,
	): Promise<
		Result<MyanimelistListMangaCharactersResponse, SocialFetchSdkError>
	> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_manga_id_characters.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListMangaCharactersResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_manga_id_characters.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Get an anime's status counts and score histogram. */
	getAnimeStatistics(
		params: MyanimelistGetAnimeStatisticsParams,
	): Promise<
		Result<MyanimelistGetAnimeStatisticsResponse, SocialFetchSdkError>
	> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_anime_id_statistics.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistGetAnimeStatisticsResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_anime_id_statistics.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Get a manga's status counts and score histogram. */
	getMangaStatistics(
		params: MyanimelistGetMangaStatisticsParams,
	): Promise<
		Result<MyanimelistGetMangaStatisticsResponse, SocialFetchSdkError>
	> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_manga_id_statistics.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistGetMangaStatisticsResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_manga_id_statistics.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List an anime's reviews, with sort and spoiler filters. */
	listAnimeReviews(
		params: MyanimelistListAnimeReviewsParams,
	): Promise<Result<MyanimelistListAnimeReviewsResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_anime_id_reviews.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListAnimeReviewsResponse>(this.config, path, {
			method: GET_v1_myanimelist_anime_id_reviews.method,
			query: toQuery(queryRest),
		});
	}

	/** List a manga's reviews, with sort and spoiler filters. */
	listMangaReviews(
		params: MyanimelistListMangaReviewsParams,
	): Promise<Result<MyanimelistListMangaReviewsResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_manga_id_reviews.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListMangaReviewsResponse>(this.config, path, {
			method: GET_v1_myanimelist_manga_id_reviews.method,
			query: toQuery(queryRest),
		});
	}

	/** List every recommendation and recommendation text for an anime. */
	listAnimeRecommendations(
		params: MyanimelistListAnimeRecommendationsParams,
	): Promise<
		Result<MyanimelistListAnimeRecommendationsResponse, SocialFetchSdkError>
	> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_anime_id_recommendations.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListAnimeRecommendationsResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_anime_id_recommendations.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List every recommendation and recommendation text for a manga. */
	listMangaRecommendations(
		params: MyanimelistListMangaRecommendationsParams,
	): Promise<
		Result<MyanimelistListMangaRecommendationsResponse, SocialFetchSdkError>
	> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_manga_id_recommendations.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListMangaRecommendationsResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_manga_id_recommendations.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List an anime's episodes, 100 per page. */
	listAnimeEpisodes(
		params: MyanimelistListAnimeEpisodesParams,
	): Promise<
		Result<MyanimelistListAnimeEpisodesResponse, SocialFetchSdkError>
	> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_anime_id_episodes.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListAnimeEpisodesResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_anime_id_episodes.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Get one anime episode's synopsis, cast and discussion link. */
	getAnimeEpisode(
		params: MyanimelistGetAnimeEpisodeParams,
	): Promise<Result<MyanimelistGetAnimeEpisodeResponse, SocialFetchSdkError>> {
		const { id, number, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_anime_id_episodes_number.path,
			{ id: String(id), number: String(number) },
		);
		return requestJson<MyanimelistGetAnimeEpisodeResponse>(this.config, path, {
			method: GET_v1_myanimelist_anime_id_episodes_number.method,
			query: toQuery(queryRest),
		});
	}

	/** List an anime's pictures. */
	listAnimePictures(
		params: MyanimelistListAnimePicturesParams,
	): Promise<
		Result<MyanimelistListAnimePicturesResponse, SocialFetchSdkError>
	> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_anime_id_pictures.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListAnimePicturesResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_anime_id_pictures.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a manga's pictures. */
	listMangaPictures(
		params: MyanimelistListMangaPicturesParams,
	): Promise<
		Result<MyanimelistListMangaPicturesResponse, SocialFetchSdkError>
	> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_manga_id_pictures.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListMangaPicturesResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_manga_id_pictures.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List an anime's promotional and episode videos. */
	listAnimeVideos(
		params: MyanimelistListAnimeVideosParams,
	): Promise<Result<MyanimelistListAnimeVideosResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_anime_id_videos.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListAnimeVideosResponse>(this.config, path, {
			method: GET_v1_myanimelist_anime_id_videos.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a character's profile, attributes, appearances and voice actors. */
	getCharacter(
		params: MyanimelistGetCharacterParams,
	): Promise<Result<MyanimelistGetCharacterResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_characters_id.path, {
			id: String(id),
		});
		return requestJson<MyanimelistGetCharacterResponse>(this.config, path, {
			method: GET_v1_myanimelist_characters_id.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a person's profile, voice roles, staff positions and published works. */
	getPerson(
		params: MyanimelistGetPersonParams,
	): Promise<Result<MyanimelistGetPersonResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_people_id.path, {
			id: String(id),
		});
		return requestJson<MyanimelistGetPersonResponse>(this.config, path, {
			method: GET_v1_myanimelist_people_id.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a company's profile, links and every title on its page. */
	getCompany(
		params: MyanimelistGetCompanyParams,
	): Promise<Result<MyanimelistGetCompanyResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_companies_id.path, {
			id: String(id),
		});
		return requestJson<MyanimelistGetCompanyResponse>(this.config, path, {
			method: GET_v1_myanimelist_companies_id.method,
			query: toQuery(queryRest),
		});
	}

	/** Search anime, manga, characters or people. */
	search(
		params: MyanimelistSearchParams,
	): Promise<Result<MyanimelistSearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_myanimelist_search.path, {});
		return requestJson<MyanimelistSearchResponse>(this.config, path, {
			method: GET_v1_myanimelist_search.method,
			query: toQuery(params),
		});
	}

	/** Autocomplete across MyAnimeList categories. */
	suggest(
		params: MyanimelistSuggestParams,
	): Promise<Result<MyanimelistSuggestResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_myanimelist_suggest.path, {});
		return requestJson<MyanimelistSuggestResponse>(this.config, path, {
			method: GET_v1_myanimelist_suggest.method,
			query: toQuery(params),
		});
	}

	/** List anime or manga rankings. */
	listTop(
		params: MyanimelistListTopParams,
	): Promise<Result<MyanimelistListTopResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_myanimelist_top.path, {});
		return requestJson<MyanimelistListTopResponse>(this.config, path, {
			method: GET_v1_myanimelist_top.method,
			query: toQuery(params),
		});
	}

	/** Get a whole anime season. */
	getSeason(
		params: MyanimelistGetSeasonParams,
	): Promise<Result<MyanimelistGetSeasonResponse, SocialFetchSdkError>> {
		const { year, season, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_seasons_year_season.path,
			{ year: String(year), season: String(season) },
		);
		return requestJson<MyanimelistGetSeasonResponse>(this.config, path, {
			method: GET_v1_myanimelist_seasons_year_season.method,
			query: toQuery(queryRest),
		});
	}

	/** List the season archive or upcoming titles. */
	listSeasons(
		params: MyanimelistListSeasonsParams,
	): Promise<Result<MyanimelistListSeasonsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_myanimelist_seasons.path, {});
		return requestJson<MyanimelistListSeasonsResponse>(this.config, path, {
			method: GET_v1_myanimelist_seasons.method,
			query: toQuery(params),
		});
	}

	/** List the titles in a genre, theme or demographic. */
	listGenreTitles(
		params: MyanimelistListGenreTitlesParams,
	): Promise<Result<MyanimelistListGenreTitlesResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_genres_id_titles.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistListGenreTitlesResponse>(this.config, path, {
			method: GET_v1_myanimelist_genres_id_titles.method,
			query: toQuery(queryRest),
		});
	}

	/** List MyAnimeList news articles, 20 per page. */
	listNews(
		params: MyanimelistListNewsParams,
	): Promise<Result<MyanimelistListNewsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_myanimelist_news.path, {});
		return requestJson<MyanimelistListNewsResponse>(this.config, path, {
			method: GET_v1_myanimelist_news.method,
			query: toQuery(params),
		});
	}

	/** Get a MyAnimeList news article. */
	getNews(
		params: MyanimelistGetNewsParams,
	): Promise<Result<MyanimelistGetNewsResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_news_id.path, {
			id: String(id),
		});
		return requestJson<MyanimelistGetNewsResponse>(this.config, path, {
			method: GET_v1_myanimelist_news_id.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a MyAnimeList featured article. */
	getFeatured(
		params: MyanimelistGetFeaturedParams,
	): Promise<Result<MyanimelistGetFeaturedResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_featured_id.path, {
			id: String(id),
		});
		return requestJson<MyanimelistGetFeaturedResponse>(this.config, path, {
			method: GET_v1_myanimelist_featured_id.method,
			query: toQuery(queryRest),
		});
	}

	/** List MyAnimeList featured articles. */
	listFeatured(
		params: MyanimelistListFeaturedParams,
	): Promise<Result<MyanimelistListFeaturedResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_myanimelist_featured.path, {});
		return requestJson<MyanimelistListFeaturedResponse>(this.config, path, {
			method: GET_v1_myanimelist_featured.method,
			query: toQuery(params),
		});
	}

	/** Get a public MyAnimeList profile. */
	getUser(
		params: MyanimelistGetUserParams,
	): Promise<Result<MyanimelistGetUserResponse, SocialFetchSdkError>> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_users_username.path, {
			username: String(username),
		});
		return requestJson<MyanimelistGetUserResponse>(this.config, path, {
			method: GET_v1_myanimelist_users_username.method,
			query: toQuery(queryRest),
		});
	}

	/** List a public user's anime list. */
	listUserAnimeList(
		params: MyanimelistListUserAnimeListParams,
	): Promise<
		Result<MyanimelistListUserAnimeListResponse, SocialFetchSdkError>
	> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_users_username_anime_list.path,
			{ username: String(username) },
		);
		return requestJson<MyanimelistListUserAnimeListResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_users_username_anime_list.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a public user's manga list. */
	listUserMangaList(
		params: MyanimelistListUserMangaListParams,
	): Promise<
		Result<MyanimelistListUserMangaListResponse, SocialFetchSdkError>
	> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_users_username_manga_list.path,
			{ username: String(username) },
		);
		return requestJson<MyanimelistListUserMangaListResponse>(
			this.config,
			path,
			{
				method: GET_v1_myanimelist_users_username_manga_list.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a public user's anime, episode or manga activity. */
	listUserActivity(
		params: MyanimelistListUserActivityParams,
	): Promise<Result<MyanimelistListUserActivityResponse, SocialFetchSdkError>> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_users_username_activity.path,
			{ username: String(username) },
		);
		return requestJson<MyanimelistListUserActivityResponse>(this.config, path, {
			method: GET_v1_myanimelist_users_username_activity.method,
			query: toQuery(queryRest),
		});
	}

	/** List the reviews written by a public user. */
	listUserReviews(
		params: MyanimelistListUserReviewsParams,
	): Promise<Result<MyanimelistListUserReviewsResponse, SocialFetchSdkError>> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_users_username_reviews.path,
			{ username: String(username) },
		);
		return requestJson<MyanimelistListUserReviewsResponse>(this.config, path, {
			method: GET_v1_myanimelist_users_username_reviews.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a forum topic with its posts. */
	getForumTopic(
		params: MyanimelistGetForumTopicParams,
	): Promise<Result<MyanimelistGetForumTopicResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_myanimelist_forum_topics_id.path,
			{ id: String(id) },
		);
		return requestJson<MyanimelistGetForumTopicResponse>(this.config, path, {
			method: GET_v1_myanimelist_forum_topics_id.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a club's description, members, pictures and topics. */
	getClub(
		params: MyanimelistGetClubParams,
	): Promise<Result<MyanimelistGetClubResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_clubs_id.path, {
			id: String(id),
		});
		return requestJson<MyanimelistGetClubResponse>(this.config, path, {
			method: GET_v1_myanimelist_clubs_id.method,
			query: toQuery(queryRest),
		});
	}

	/** Get an interest stack's details and entries. */
	getStack(
		params: MyanimelistGetStackParams,
	): Promise<Result<MyanimelistGetStackResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_myanimelist_stacks_id.path, {
			id: String(id),
		});
		return requestJson<MyanimelistGetStackResponse>(this.config, path, {
			method: GET_v1_myanimelist_stacks_id.method,
			query: toQuery(queryRest),
		});
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_steam_apps_appId_achievements_PathParams,
	GET_v1_steam_apps_appId_achievements_Query,
	GET_v1_steam_apps_appId_achievements_Response,
	GET_v1_steam_apps_appId_community_PathParams,
	GET_v1_steam_apps_appId_community_Response,
	GET_v1_steam_apps_appId_news_PathParams,
	GET_v1_steam_apps_appId_news_Query,
	GET_v1_steam_apps_appId_news_Response,
	GET_v1_steam_apps_appId_PathParams,
	GET_v1_steam_apps_appId_players_PathParams,
	GET_v1_steam_apps_appId_players_Response,
	GET_v1_steam_apps_appId_Query,
	GET_v1_steam_apps_appId_Response,
	GET_v1_steam_apps_appId_reviews_histogram_PathParams,
	GET_v1_steam_apps_appId_reviews_histogram_Response,
	GET_v1_steam_apps_appId_reviews_PathParams,
	GET_v1_steam_apps_appId_reviews_Query,
	GET_v1_steam_apps_appId_reviews_Response,
	GET_v1_steam_apps_appId_reviews_summary_PathParams,
	GET_v1_steam_apps_appId_reviews_summary_Query,
	GET_v1_steam_apps_appId_reviews_summary_Response,
	GET_v1_steam_apps_browse_Query,
	GET_v1_steam_apps_browse_Response,
	GET_v1_steam_apps_Query,
	GET_v1_steam_apps_Response,
	GET_v1_steam_apps_search_Query,
	GET_v1_steam_apps_search_Response,
	GET_v1_steam_apps_suggest_Query,
	GET_v1_steam_apps_suggest_Response,
	GET_v1_steam_charts_Query,
	GET_v1_steam_charts_Response,
	GET_v1_steam_featured_Query,
	GET_v1_steam_featured_Response,
	GET_v1_steam_groups_name_PathParams,
	GET_v1_steam_groups_name_Response,
	GET_v1_steam_hardware_survey_Response,
	GET_v1_steam_market_item_Query,
	GET_v1_steam_market_item_Response,
	GET_v1_steam_market_items_Query,
	GET_v1_steam_market_items_Response,
	GET_v1_steam_tags_Query,
	GET_v1_steam_tags_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_steam_apps,
	GET_v1_steam_apps_appId,
	GET_v1_steam_apps_appId_achievements,
	GET_v1_steam_apps_appId_community,
	GET_v1_steam_apps_appId_news,
	GET_v1_steam_apps_appId_players,
	GET_v1_steam_apps_appId_reviews,
	GET_v1_steam_apps_appId_reviews_histogram,
	GET_v1_steam_apps_appId_reviews_summary,
	GET_v1_steam_apps_browse,
	GET_v1_steam_apps_search,
	GET_v1_steam_apps_suggest,
	GET_v1_steam_charts,
	GET_v1_steam_featured,
	GET_v1_steam_groups_name,
	GET_v1_steam_hardware_survey,
	GET_v1_steam_market_item,
	GET_v1_steam_market_items,
	GET_v1_steam_tags,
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

export type SteamAppResponse = GET_v1_steam_apps_appId_Response;
export type GetSteamAppParams = GET_v1_steam_apps_appId_PathParams &
	GET_v1_steam_apps_appId_Query;

export type SteamAppsBatchResponse = GET_v1_steam_apps_Response;
export type GetSteamAppsBatchParams = GET_v1_steam_apps_Query;

export type SteamAppsSearchResponse = GET_v1_steam_apps_search_Response;
export type SearchSteamAppsParams = GET_v1_steam_apps_search_Query;

export type SteamAppsBrowseResponse = GET_v1_steam_apps_browse_Response;
export type BrowseSteamAppsParams = GET_v1_steam_apps_browse_Query;

export type SteamAppsSuggestResponse = GET_v1_steam_apps_suggest_Response;
export type SuggestSteamAppsParams = GET_v1_steam_apps_suggest_Query;

export type SteamAppPlayersResponse = GET_v1_steam_apps_appId_players_Response;
export type GetSteamAppPlayersParams =
	GET_v1_steam_apps_appId_players_PathParams;

export type SteamAppNewsResponse = GET_v1_steam_apps_appId_news_Response;
export type GetSteamAppNewsParams = GET_v1_steam_apps_appId_news_PathParams &
	GET_v1_steam_apps_appId_news_Query;

export type SteamAppAchievementsResponse =
	GET_v1_steam_apps_appId_achievements_Response;
export type GetSteamAppAchievementsParams =
	GET_v1_steam_apps_appId_achievements_PathParams &
		GET_v1_steam_apps_appId_achievements_Query;

export type SteamAppReviewsResponse = GET_v1_steam_apps_appId_reviews_Response;
export type GetSteamAppReviewsParams =
	GET_v1_steam_apps_appId_reviews_PathParams &
		GET_v1_steam_apps_appId_reviews_Query;

export type SteamAppReviewsSummaryResponse =
	GET_v1_steam_apps_appId_reviews_summary_Response;
export type GetSteamAppReviewsSummaryParams =
	GET_v1_steam_apps_appId_reviews_summary_PathParams &
		GET_v1_steam_apps_appId_reviews_summary_Query;

export type SteamAppReviewsHistogramResponse =
	GET_v1_steam_apps_appId_reviews_histogram_Response;
export type GetSteamAppReviewsHistogramParams =
	GET_v1_steam_apps_appId_reviews_histogram_PathParams;

export type SteamChartsResponse = GET_v1_steam_charts_Response;
export type GetSteamChartsParams = GET_v1_steam_charts_Query;

export type SteamTagsResponse = GET_v1_steam_tags_Response;
export type ListSteamTagsParams = GET_v1_steam_tags_Query;

export type SteamFeaturedResponse = GET_v1_steam_featured_Response;
export type GetSteamFeaturedParams = GET_v1_steam_featured_Query;

export type SteamAppCommunityResponse =
	GET_v1_steam_apps_appId_community_Response;
export type GetSteamAppCommunityParams =
	GET_v1_steam_apps_appId_community_PathParams;

export type SteamMarketItemsResponse = GET_v1_steam_market_items_Response;
export type SearchSteamMarketItemsParams = GET_v1_steam_market_items_Query;

export type SteamMarketItemPriceResponse = GET_v1_steam_market_item_Response;
export type GetSteamMarketItemPriceParams = GET_v1_steam_market_item_Query;

export type SteamGroupResponse = GET_v1_steam_groups_name_Response;
export type GetSteamGroupParams = GET_v1_steam_groups_name_PathParams;

export type SteamHardwareSurveyResponse = GET_v1_steam_hardware_survey_Response;

/** Steam: apps, reviews, charts, store search, community market and groups. */
export class SocialFetchSteamResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get one app's store record, price and review summary. */
	getApp(
		params: GetSteamAppParams,
	): Promise<Result<SteamAppResponse, SocialFetchSdkError>> {
		const { appId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_steam_apps_appId.path, {
			appId: String(appId),
		});
		return requestJson<SteamAppResponse>(this.config, path, {
			method: GET_v1_steam_apps_appId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get up to 100 apps by id, compact or full. */
	getAppsBatch(
		params: GetSteamAppsBatchParams,
	): Promise<Result<SteamAppsBatchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_apps.path, {});
		return requestJson<SteamAppsBatchResponse>(this.config, path, {
			method: GET_v1_steam_apps.method,
			query: toQuery(params),
		});
	}

	/** Search the store with the filters the store itself uses. */
	searchApps(
		params: SearchSteamAppsParams,
	): Promise<Result<SteamAppsSearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_apps_search.path, {});
		return requestJson<SteamAppsSearchResponse>(this.config, path, {
			method: GET_v1_steam_apps_search.method,
			query: toQuery(params),
		});
	}

	/** Browse the catalogue with filters, as app records or ids only. */
	browseApps(
		params: BrowseSteamAppsParams,
	): Promise<Result<SteamAppsBrowseResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_apps_browse.path, {});
		return requestJson<SteamAppsBrowseResponse>(this.config, path, {
			method: GET_v1_steam_apps_browse.method,
			query: toQuery(params),
		});
	}

	/** Read the up to ten matches a store search box shows. */
	suggestApps(
		params: SuggestSteamAppsParams,
	): Promise<Result<SteamAppsSuggestResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_apps_suggest.path, {});
		return requestJson<SteamAppsSuggestResponse>(this.config, path, {
			method: GET_v1_steam_apps_suggest.method,
			query: toQuery(params),
		});
	}

	/** Get an app's current player count. */
	getAppPlayers(
		params: GetSteamAppPlayersParams,
	): Promise<Result<SteamAppPlayersResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_apps_appId_players.path, {
			appId: String(params.appId),
		});
		return requestJson<SteamAppPlayersResponse>(this.config, path, {
			method: GET_v1_steam_apps_appId_players.method,
		});
	}

	/** List an app's news, newest first. */
	getAppNews(
		params: GetSteamAppNewsParams,
	): Promise<Result<SteamAppNewsResponse, SocialFetchSdkError>> {
		const { appId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_steam_apps_appId_news.path, {
			appId: String(appId),
		});
		return requestJson<SteamAppNewsResponse>(this.config, path, {
			method: GET_v1_steam_apps_appId_news.method,
			query: toQuery(queryRest),
		});
	}

	/** List an app's achievements with their unlocked percentages. */
	getAppAchievements(
		params: GetSteamAppAchievementsParams,
	): Promise<Result<SteamAppAchievementsResponse, SocialFetchSdkError>> {
		const { appId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_steam_apps_appId_achievements.path,
			{ appId: String(appId) },
		);
		return requestJson<SteamAppAchievementsResponse>(this.config, path, {
			method: GET_v1_steam_apps_appId_achievements.method,
			query: toQuery(queryRest),
		});
	}

	/** List an app's reviews with filters and a cursor. */
	getAppReviews(
		params: GetSteamAppReviewsParams,
	): Promise<Result<SteamAppReviewsResponse, SocialFetchSdkError>> {
		const { appId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_steam_apps_appId_reviews.path, {
			appId: String(appId),
		});
		return requestJson<SteamAppReviewsResponse>(this.config, path, {
			method: GET_v1_steam_apps_appId_reviews.method,
			query: toQuery(queryRest),
		});
	}

	/** Get an app's review totals for one language or all languages. */
	getAppReviewsSummary(
		params: GetSteamAppReviewsSummaryParams,
	): Promise<Result<SteamAppReviewsSummaryResponse, SocialFetchSdkError>> {
		const { appId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_steam_apps_appId_reviews_summary.path,
			{ appId: String(appId) },
		);
		return requestJson<SteamAppReviewsSummaryResponse>(this.config, path, {
			method: GET_v1_steam_apps_appId_reviews_summary.method,
			query: toQuery(queryRest),
		});
	}

	/** Get an app's review counts by week or month and by day for last month. */
	getAppReviewsHistogram(
		params: GetSteamAppReviewsHistogramParams,
	): Promise<Result<SteamAppReviewsHistogramResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_steam_apps_appId_reviews_histogram.path,
			{ appId: String(params.appId) },
		);
		return requestJson<SteamAppReviewsHistogramResponse>(this.config, path, {
			method: GET_v1_steam_apps_appId_reviews_histogram.method,
		});
	}

	/** Read a Steam chart: most played, daily peak or top sellers. */
	getCharts(
		params: GetSteamChartsParams = {},
	): Promise<Result<SteamChartsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_charts.path, {});
		return requestJson<SteamChartsResponse>(this.config, path, {
			method: GET_v1_steam_charts.method,
			query: toQuery(params),
		});
	}

	/** List store tags with their ids, full or popular. */
	listTags(
		params: ListSteamTagsParams = {},
	): Promise<Result<SteamTagsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_tags.path, {});
		return requestJson<SteamTagsResponse>(this.config, path, {
			method: GET_v1_steam_tags.method,
			query: toQuery(params),
		});
	}

	/** Read what the store front page features. */
	getFeatured(
		params: GetSteamFeaturedParams = {},
	): Promise<Result<SteamFeaturedResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_featured.path, {});
		return requestJson<SteamFeaturedResponse>(this.config, path, {
			method: GET_v1_steam_featured.method,
			query: toQuery(params),
		});
	}

	/** Read an app's community hub and its live counts. */
	getAppCommunity(
		params: GetSteamAppCommunityParams,
	): Promise<Result<SteamAppCommunityResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_apps_appId_community.path, {
			appId: String(params.appId),
		});
		return requestJson<SteamAppCommunityResponse>(this.config, path, {
			method: GET_v1_steam_apps_appId_community.method,
		});
	}

	/** Search Steam Community Market items. */
	searchMarketItems(
		params: SearchSteamMarketItemsParams = {},
	): Promise<Result<SteamMarketItemsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_market_items.path, {});
		return requestJson<SteamMarketItemsResponse>(this.config, path, {
			method: GET_v1_steam_market_items.method,
			query: toQuery(params),
		});
	}

	/** Read one market item's lowest and median price and its 24-hour volume. */
	getMarketItemPrice(
		params: GetSteamMarketItemPriceParams,
	): Promise<Result<SteamMarketItemPriceResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_market_item.path, {});
		return requestJson<SteamMarketItemPriceResponse>(this.config, path, {
			method: GET_v1_steam_market_item.method,
			query: toQuery(params as Record<string, unknown>),
		});
	}

	/** Get a public Steam group by its URL name. */
	getGroup(
		params: GetSteamGroupParams,
	): Promise<Result<SteamGroupResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_steam_groups_name.path, {
			name: params.name,
		});
		return requestJson<SteamGroupResponse>(this.config, path, {
			method: GET_v1_steam_groups_name.method,
		});
	}

	/** Read every category and value in the monthly hardware survey. */
	getHardwareSurvey(): Promise<
		Result<SteamHardwareSurveyResponse, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(GET_v1_steam_hardware_survey.path, {});
		return requestJson<SteamHardwareSurveyResponse>(this.config, path, {
			method: GET_v1_steam_hardware_survey.method,
		});
	}
}

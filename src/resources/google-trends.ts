import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_google_trends_categories_Query,
	GET_v1_google_trends_categories_Response,
	GET_v1_google_trends_geos_Query,
	GET_v1_google_trends_geos_Response,
	GET_v1_google_trends_interest_by_region_Query,
	GET_v1_google_trends_interest_by_region_Response,
	GET_v1_google_trends_interest_over_time_Query,
	GET_v1_google_trends_interest_over_time_Response,
	GET_v1_google_trends_related_queries_Query,
	GET_v1_google_trends_related_queries_Response,
	GET_v1_google_trends_report_Query,
	GET_v1_google_trends_report_Response,
	GET_v1_google_trends_suggestions_Query,
	GET_v1_google_trends_suggestions_Response,
	GET_v1_google_trends_trending_headlines_Query,
	GET_v1_google_trends_trending_headlines_Response,
	GET_v1_google_trends_trending_Query,
	GET_v1_google_trends_trending_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_google_trends_categories,
	GET_v1_google_trends_geos,
	GET_v1_google_trends_interest_by_region,
	GET_v1_google_trends_interest_over_time,
	GET_v1_google_trends_related_queries,
	GET_v1_google_trends_report,
	GET_v1_google_trends_suggestions,
	GET_v1_google_trends_trending,
	GET_v1_google_trends_trending_headlines,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined) continue;
		query[key] = Array.isArray(value)
			? value.join(",")
			: (value as string | number | boolean);
	}
	return query;
}

export type GoogleTrendsTrendingResponse =
	GET_v1_google_trends_trending_Response;
export type ListGoogleTrendsTrendingParams =
	GET_v1_google_trends_trending_Query;

export type GoogleTrendsHeadlinesResponse =
	GET_v1_google_trends_trending_headlines_Response;
export type ListGoogleTrendsHeadlinesParams =
	GET_v1_google_trends_trending_headlines_Query;

export type GoogleTrendsSuggestionsResponse =
	GET_v1_google_trends_suggestions_Response;
export type ListGoogleTrendsSuggestionsParams =
	GET_v1_google_trends_suggestions_Query;

export type GoogleTrendsGeosResponse = GET_v1_google_trends_geos_Response;
export type ListGoogleTrendsGeosParams = GET_v1_google_trends_geos_Query;

export type GoogleTrendsCategoriesResponse =
	GET_v1_google_trends_categories_Response;
export type ListGoogleTrendsCategoriesParams =
	GET_v1_google_trends_categories_Query;

export type GoogleTrendsOverTimeResponse =
	GET_v1_google_trends_interest_over_time_Response;
export type GetGoogleTrendsOverTimeParams =
	GET_v1_google_trends_interest_over_time_Query;

export type GoogleTrendsByRegionResponse =
	GET_v1_google_trends_interest_by_region_Response;
export type GetGoogleTrendsByRegionParams =
	GET_v1_google_trends_interest_by_region_Query;

export type GoogleTrendsRelatedQueriesResponse =
	GET_v1_google_trends_related_queries_Response;
export type GetGoogleTrendsRelatedQueriesParams =
	GET_v1_google_trends_related_queries_Query;

export type GoogleTrendsReportResponse = GET_v1_google_trends_report_Response;
export type GetGoogleTrendsReportParams = GET_v1_google_trends_report_Query;

/** Google Trends: trending searches, reference lists, series, regions and queries. */
export class SocialFetchGoogleTrendsResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** List trending searches for a place and window, with a cursor for the next page. */
	listTrending(
		params: ListGoogleTrendsTrendingParams = {},
	): Promise<Result<GoogleTrendsTrendingResponse, SocialFetchSdkError>> {
		return requestJson<GoogleTrendsTrendingResponse>(
			this.config,
			GET_v1_google_trends_trending.path,
			{
				method: GET_v1_google_trends_trending.method,
				query: toQuery(params),
			},
		);
	}

	/** List the ten trending headlines for a place. */
	listTrendingHeadlines(
		params: ListGoogleTrendsHeadlinesParams = {},
	): Promise<Result<GoogleTrendsHeadlinesResponse, SocialFetchSdkError>> {
		return requestJson<GoogleTrendsHeadlinesResponse>(
			this.config,
			GET_v1_google_trends_trending_headlines.path,
			{
				method: GET_v1_google_trends_trending_headlines.method,
				query: toQuery(params),
			},
		);
	}

	/** Suggest up to five topics for a text. */
	listSuggestions(
		params: ListGoogleTrendsSuggestionsParams,
	): Promise<Result<GoogleTrendsSuggestionsResponse, SocialFetchSdkError>> {
		return requestJson<GoogleTrendsSuggestionsResponse>(
			this.config,
			GET_v1_google_trends_suggestions.path,
			{
				method: GET_v1_google_trends_suggestions.method,
				query: toQuery(params),
			},
		);
	}

	/** List the place tree used by `geo`. */
	listGeos(
		params: ListGoogleTrendsGeosParams = {},
	): Promise<Result<GoogleTrendsGeosResponse, SocialFetchSdkError>> {
		return requestJson<GoogleTrendsGeosResponse>(
			this.config,
			GET_v1_google_trends_geos.path,
			{
				method: GET_v1_google_trends_geos.method,
				query: toQuery(params),
			},
		);
	}

	/** List the category tree used by `category`. */
	listCategories(
		params: ListGoogleTrendsCategoriesParams = {},
	): Promise<Result<GoogleTrendsCategoriesResponse, SocialFetchSdkError>> {
		return requestJson<GoogleTrendsCategoriesResponse>(
			this.config,
			GET_v1_google_trends_categories.path,
			{
				method: GET_v1_google_trends_categories.method,
				query: toQuery(params),
			},
		);
	}

	/** Get interest over time for one to five terms, or one term over two periods. */
	getInterestOverTime(
		params: GetGoogleTrendsOverTimeParams,
	): Promise<Result<GoogleTrendsOverTimeResponse, SocialFetchSdkError>> {
		return requestJson<GoogleTrendsOverTimeResponse>(
			this.config,
			GET_v1_google_trends_interest_over_time.path,
			{
				method: GET_v1_google_trends_interest_over_time.method,
				query: toQuery(params),
			},
		);
	}

	/** Get interest by place for one to five terms. */
	getInterestByRegion(
		params: GetGoogleTrendsByRegionParams,
	): Promise<Result<GoogleTrendsByRegionResponse, SocialFetchSdkError>> {
		return requestJson<GoogleTrendsByRegionResponse>(
			this.config,
			GET_v1_google_trends_interest_by_region.path,
			{
				method: GET_v1_google_trends_interest_by_region.method,
				query: toQuery(params),
			},
		);
	}

	/** Get the top and rising related queries for one term. */
	getRelatedQueries(
		params: GetGoogleTrendsRelatedQueriesParams,
	): Promise<Result<GoogleTrendsRelatedQueriesResponse, SocialFetchSdkError>> {
		return requestJson<GoogleTrendsRelatedQueriesResponse>(
			this.config,
			GET_v1_google_trends_related_queries.path,
			{
				method: GET_v1_google_trends_related_queries.method,
				query: toQuery(params),
			},
		);
	}

	/** Get the time series, regions and related queries for one term in one request. */
	getReport(
		params: GetGoogleTrendsReportParams,
	): Promise<Result<GoogleTrendsReportResponse, SocialFetchSdkError>> {
		return requestJson<GoogleTrendsReportResponse>(
			this.config,
			GET_v1_google_trends_report.path,
			{
				method: GET_v1_google_trends_report.method,
				query: toQuery(params),
			},
		);
	}
}

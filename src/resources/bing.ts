import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

const BING_OPERATIONS = {
	search: { method: "GET", path: "/v1/bing/search" },
	rank: { method: "GET", path: "/v1/bing/rank" },
	videos: { method: "GET", path: "/v1/bing/videos" },
	searchSuggest: { method: "GET", path: "/v1/bing/search/suggest" },
} as const;

/** The `{ data, meta }` envelope every Bing route answers with. */
type BingResponse = {
	data: Record<string, unknown> & { lookupStatus: "found" | "not_found" };
	meta: { requestId: string; creditsCharged: number; version: string };
};

/** Country and language of the Bing market, e.g. `{ country: "GB" }`. Default: `en-US`. */
type BingMarketParams = { country?: string; language?: string };

export type SearchBingParams = BingMarketParams & {
	query: string;
	time?: "day" | "week" | "month";
	cursor?: string;
};
export type BingSearchResponse = BingResponse;

export type CheckBingRankParams = BingMarketParams & {
	query: string;
	domain: string;
	depth?: number;
	time?: "day" | "week" | "month";
};
export type BingRankResponse = BingResponse;

export type SearchBingVideosParams = BingMarketParams & {
	query: string;
	time?: "day" | "week" | "month";
	cursor?: string;
};
export type BingVideosResponse = BingResponse;

export type SuggestBingSearchesParams = BingMarketParams & {
	query: string;
};
export type BingSearchSuggestResponse = BingResponse;

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value as string | number | boolean;
	}
	return query;
}

/** `client.bing`: Bing web and video search, rank checks and search suggestions. */
export class SocialFetchBingResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Search the web results, with ads apart, Bing's summary and cursor paging. */
	searchWeb(
		params: SearchBingParams,
	): Promise<Result<BingSearchResponse, SocialFetchSdkError>> {
		return requestJson<BingSearchResponse>(
			this.config,
			BING_OPERATIONS.search.path,
			{ method: BING_OPERATIONS.search.method, query: toQuery(params) },
		);
	}

	/** Check where a site ranks for a query, up to 100 results deep. */
	checkRank(
		params: CheckBingRankParams,
	): Promise<Result<BingRankResponse, SocialFetchSdkError>> {
		return requestJson<BingRankResponse>(
			this.config,
			BING_OPERATIONS.rank.path,
			{ method: BING_OPERATIONS.rank.method, query: toQuery(params) },
		);
	}

	/** Search videos, with cursor paging. */
	searchVideos(
		params: SearchBingVideosParams,
	): Promise<Result<BingVideosResponse, SocialFetchSdkError>> {
		return requestJson<BingVideosResponse>(
			this.config,
			BING_OPERATIONS.videos.path,
			{ method: BING_OPERATIONS.videos.method, query: toQuery(params) },
		);
	}

	/** List search suggestions for the start of a query. */
	suggestSearches(
		params: SuggestBingSearchesParams,
	): Promise<Result<BingSearchSuggestResponse, SocialFetchSdkError>> {
		return requestJson<BingSearchSuggestResponse>(
			this.config,
			BING_OPERATIONS.searchSuggest.path,
			{ method: BING_OPERATIONS.searchSuggest.method, query: toQuery(params) },
		);
	}
}

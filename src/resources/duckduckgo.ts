import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

const DUCKDUCKGO_OPERATIONS = {
	search: { method: "GET", path: "/v1/duckduckgo/search" },
	rank: { method: "GET", path: "/v1/duckduckgo/rank" },
	news: { method: "GET", path: "/v1/duckduckgo/news" },
	videos: { method: "GET", path: "/v1/duckduckgo/videos" },
	images: { method: "GET", path: "/v1/duckduckgo/images" },
	instantAnswer: { method: "GET", path: "/v1/duckduckgo/instant-answer" },
	searchSuggest: { method: "GET", path: "/v1/duckduckgo/search/suggest" },
} as const;

/** The `{ data, meta }` envelope every DuckDuckGo route answers with. */
type DuckduckgoResponse = {
	data: Record<string, unknown> & { lookupStatus: "found" | "not_found" };
	meta: { requestId: string; creditsCharged: number; version: string };
};

/** Country and language of the DuckDuckGo region, e.g. `{ country: "GB" }`. Default: US English. */
type DuckduckgoRegionParams = { country?: string; language?: string };

export type SearchDuckduckgoParams = DuckduckgoRegionParams & {
	query: string;
	time?: "day" | "week" | "month" | "year";
	cursor?: string;
};
export type DuckduckgoSearchResponse = DuckduckgoResponse;

export type CheckDuckduckgoRankParams = DuckduckgoRegionParams & {
	query: string;
	domain: string;
	depth?: number;
	time?: "day" | "week" | "month" | "year";
};
export type DuckduckgoRankResponse = DuckduckgoResponse;

export type SearchDuckduckgoNewsParams = DuckduckgoRegionParams & {
	query: string;
	time?: "day" | "week" | "month" | "year";
	cursor?: string;
};
export type DuckduckgoNewsResponse = DuckduckgoResponse;

export type SearchDuckduckgoVideosParams = DuckduckgoRegionParams & {
	query: string;
	time?: "day" | "week" | "month";
	cursor?: string;
};
export type DuckduckgoVideosResponse = DuckduckgoResponse;

export type SearchDuckduckgoImagesParams = DuckduckgoRegionParams & {
	query: string;
	time?: "day" | "week" | "month" | "year";
	size?: "small" | "medium" | "large" | "wallpaper";
	color?:
		| "color"
		| "monochrome"
		| "red"
		| "orange"
		| "yellow"
		| "green"
		| "blue"
		| "purple"
		| "pink"
		| "brown"
		| "black"
		| "gray"
		| "teal"
		| "white";
	type?: "photo" | "clipart" | "gif" | "transparent" | "line";
	layout?: "square" | "tall" | "wide";
	license?:
		| "any"
		| "public"
		| "share"
		| "share_commercially"
		| "modify"
		| "modify_commercially";
	safeSearch?: "strict" | "moderate" | "off";
	cursor?: string;
};
export type DuckduckgoImagesResponse = DuckduckgoResponse;

export type GetDuckduckgoInstantAnswerParams = {
	query: string;
};
export type DuckduckgoInstantAnswerResponse = DuckduckgoResponse;

export type SuggestDuckduckgoSearchesParams = DuckduckgoRegionParams & {
	query: string;
};
export type DuckduckgoSearchSuggestResponse = DuckduckgoResponse;

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value as string | number | boolean;
	}
	return query;
}

/** `client.duckduckgo`: DuckDuckGo web, news and video search, rank checks, instant answers and suggestions. */
export class SocialFetchDuckduckgoResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Search the web results, with ads apart and cursor paging. */
	searchWeb(
		params: SearchDuckduckgoParams,
	): Promise<Result<DuckduckgoSearchResponse, SocialFetchSdkError>> {
		return requestJson<DuckduckgoSearchResponse>(
			this.config,
			DUCKDUCKGO_OPERATIONS.search.path,
			{
				method: DUCKDUCKGO_OPERATIONS.search.method,
				query: toQuery(params),
			},
		);
	}

	/** Check where a site ranks for a query, up to 200 results deep. */
	checkRank(
		params: CheckDuckduckgoRankParams,
	): Promise<Result<DuckduckgoRankResponse, SocialFetchSdkError>> {
		return requestJson<DuckduckgoRankResponse>(
			this.config,
			DUCKDUCKGO_OPERATIONS.rank.path,
			{
				method: DUCKDUCKGO_OPERATIONS.rank.method,
				query: toQuery(params),
			},
		);
	}

	/** Search the news, with cursor paging. */
	searchNews(
		params: SearchDuckduckgoNewsParams,
	): Promise<Result<DuckduckgoNewsResponse, SocialFetchSdkError>> {
		return requestJson<DuckduckgoNewsResponse>(
			this.config,
			DUCKDUCKGO_OPERATIONS.news.path,
			{
				method: DUCKDUCKGO_OPERATIONS.news.method,
				query: toQuery(params),
			},
		);
	}

	/** Search videos, with cursor paging. */
	searchVideos(
		params: SearchDuckduckgoVideosParams,
	): Promise<Result<DuckduckgoVideosResponse, SocialFetchSdkError>> {
		return requestJson<DuckduckgoVideosResponse>(
			this.config,
			DUCKDUCKGO_OPERATIONS.videos.path,
			{
				method: DUCKDUCKGO_OPERATIONS.videos.method,
				query: toQuery(params),
			},
		);
	}

	/** Search images, with filters and cursor paging. */
	searchImages(
		params: SearchDuckduckgoImagesParams,
	): Promise<Result<DuckduckgoImagesResponse, SocialFetchSdkError>> {
		return requestJson<DuckduckgoImagesResponse>(
			this.config,
			DUCKDUCKGO_OPERATIONS.images.path,
			{
				method: DUCKDUCKGO_OPERATIONS.images.method,
				query: toQuery(params),
			},
		);
	}

	/** Get the instant answer for a topic. */
	getInstantAnswer(
		params: GetDuckduckgoInstantAnswerParams,
	): Promise<Result<DuckduckgoInstantAnswerResponse, SocialFetchSdkError>> {
		return requestJson<DuckduckgoInstantAnswerResponse>(
			this.config,
			DUCKDUCKGO_OPERATIONS.instantAnswer.path,
			{
				method: DUCKDUCKGO_OPERATIONS.instantAnswer.method,
				query: toQuery(params),
			},
		);
	}

	/** List search suggestions for the start of a query. */
	suggestSearches(
		params: SuggestDuckduckgoSearchesParams,
	): Promise<Result<DuckduckgoSearchSuggestResponse, SocialFetchSdkError>> {
		return requestJson<DuckduckgoSearchSuggestResponse>(
			this.config,
			DUCKDUCKGO_OPERATIONS.searchSuggest.path,
			{
				method: DUCKDUCKGO_OPERATIONS.searchSuggest.method,
				query: toQuery(params),
			},
		);
	}
}

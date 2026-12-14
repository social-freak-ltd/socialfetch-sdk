import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

/**
 * The success envelope of a Kohl's endpoint. The `data` shapes are in the API reference.
 */
export type KohlsResponse = {
	data: Record<string, unknown> & { lookupStatus: "found" | "not_found" };
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetProductReviewsKohlsParams = {
	productId: string;
	sort?:
		| "newest"
		| "oldest"
		| "highest_rating"
		| "lowest_rating"
		| "most_helpful";
	rating?: number;
	limit?: number;
	cursor?: string;
};
export type GetProductQuestionsKohlsParams = {
	productId: string;
	sort?: "newest" | "oldest" | "most_answered" | "recently_answered";
	limit?: number;
	cursor?: string;
};
export type SearchKohlsParams = {
	query: string;
	sort?:
		| "featured"
		| "newest"
		| "price_low_to_high"
		| "price_high_to_low"
		| "top_rated"
		| "percent_off";
	cursor?: string;
};

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value as string | number | boolean;
	}
	return query;
}

/** `client.kohls`: Kohl's product search, reviews and questions. One method per public endpoint. */
export class SocialFetchKohlsResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** List reviews of a Kohl's product, with statistics and a cursor. `GET /v1/kohls/product/reviews`. */
	getProductReviews(
		params: GetProductReviewsKohlsParams,
	): Promise<Result<KohlsResponse, SocialFetchSdkError>> {
		return requestJson<KohlsResponse>(
			this.config,
			"/v1/kohls/product/reviews",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}

	/** List shopper questions about a Kohl's product, with their answers. `GET /v1/kohls/product/questions`. */
	getProductQuestions(
		params: GetProductQuestionsKohlsParams,
	): Promise<Result<KohlsResponse, SocialFetchSdkError>> {
		return requestJson<KohlsResponse>(
			this.config,
			"/v1/kohls/product/questions",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}

	/**
	 * Search Kohl's products by keyword: 120 a page, with prices, ratings and filters. `GET /v1/kohls/search`.
	 */
	search(
		params: SearchKohlsParams,
	): Promise<Result<KohlsResponse, SocialFetchSdkError>> {
		return requestJson<KohlsResponse>(this.config, "/v1/kohls/search", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}
}

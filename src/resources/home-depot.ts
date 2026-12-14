import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

/**
 * The success envelope of a Home Depot endpoint. The `data` shapes are in the API reference.
 */
export type HomeDepotResponse = {
	data: Record<string, unknown> & { lookupStatus: "found" | "not_found" };
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetProductReviewsHomeDepotParams = {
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
export type GetProductQuestionsHomeDepotParams = {
	productId: string;
	sort?: "newest" | "oldest" | "most_answered" | "recently_answered";
	limit?: number;
	cursor?: string;
};
export type GetProductHomeDepotParams = { productId: string };
export type SearchHomeDepotParams = {
	query: string;
	sort?:
		| "best_match"
		| "top_sellers"
		| "price_low_to_high"
		| "price_high_to_low"
		| "top_rated";
	cursor?: string;
};
export type ListStoresHomeDepotParams = {
	zipCode: string;
	radius?: number;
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

/** `client.homeDepot`: Home Depot products, search, stores, product reviews and questions. One method per public endpoint. */
export class SocialFetchHomeDepotResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** List reviews of a Home Depot product, with statistics and a cursor. `GET /v1/home-depot/product/reviews`. */
	getProductReviews(
		params: GetProductReviewsHomeDepotParams,
	): Promise<Result<HomeDepotResponse, SocialFetchSdkError>> {
		return requestJson<HomeDepotResponse>(
			this.config,
			"/v1/home-depot/product/reviews",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}

	/** List shopper questions about a Home Depot product, with their answers. `GET /v1/home-depot/product/questions`. */
	getProductQuestions(
		params: GetProductQuestionsHomeDepotParams,
	): Promise<Result<HomeDepotResponse, SocialFetchSdkError>> {
		return requestJson<HomeDepotResponse>(
			this.config,
			"/v1/home-depot/product/questions",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}

	/**
	 * Get Home Depot product with its price, specifications and badges. `GET /v1/home-depot/product`.
	 */
	getProduct(
		params: GetProductHomeDepotParams,
	): Promise<Result<HomeDepotResponse, SocialFetchSdkError>> {
		return requestJson<HomeDepotResponse>(
			this.config,
			"/v1/home-depot/product",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}

	/**
	 * Search Home Depot products by keyword, 12 a page. `GET /v1/home-depot/search`.
	 */
	search(
		params: SearchHomeDepotParams,
	): Promise<Result<HomeDepotResponse, SocialFetchSdkError>> {
		return requestJson<HomeDepotResponse>(
			this.config,
			"/v1/home-depot/search",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}

	/**
	 * List Home Depot stores near a US ZIP code, nearest first. `GET /v1/home-depot/stores`.
	 */
	listStores(
		params: ListStoresHomeDepotParams,
	): Promise<Result<HomeDepotResponse, SocialFetchSdkError>> {
		return requestJson<HomeDepotResponse>(
			this.config,
			"/v1/home-depot/stores",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}
}

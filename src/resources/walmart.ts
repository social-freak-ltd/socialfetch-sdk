import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

/** Sort orders of the Walmart product lists (search and category products). */
type WalmartProductSort =
	| "relevance"
	| "bestselling"
	| "top_rated"
	| "newest"
	| "price_high_to_low"
	| "price_low_to_high";

/**
 * The success envelope of a Walmart endpoint. The `data` shapes are in the API reference.
 */
export type WalmartResponse = {
	data: Record<string, unknown> & { lookupStatus: "found" | "not_found" };
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetProductWalmartParams = { productId: string };
export type GetProductReviewsWalmartParams = {
	productId: string;
	sort?:
		| "relevance"
		| "newest"
		| "oldest"
		| "highest_rating"
		| "lowest_rating"
		| "most_helpful";
	rating?: number;
	cursor?: string;
};
export type SearchWalmartParams = {
	query: string;
	sort?: WalmartProductSort;
	cursor?: string;
};
export type GetCategoryProductsWalmartParams = {
	category: string;
	sort?: WalmartProductSort;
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

/** `client.walmart`: Walmart's catalogue and reviews. One method per public endpoint. */
export class SocialFetchWalmartResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a Walmart product with its price, seller, offers and specifications, by item id or URL. `GET /v1/walmart/product`. */
	getProduct(
		params: GetProductWalmartParams,
	): Promise<Result<WalmartResponse, SocialFetchSdkError>> {
		return requestJson<WalmartResponse>(this.config, "/v1/walmart/product", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** List reviews of a Walmart product, with statistics and a cursor. `GET /v1/walmart/product/reviews`. */
	getProductReviews(
		params: GetProductReviewsWalmartParams,
	): Promise<Result<WalmartResponse, SocialFetchSdkError>> {
		return requestJson<WalmartResponse>(
			this.config,
			"/v1/walmart/product/reviews",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}

	/** Search Walmart products by keyword. `GET /v1/walmart/search`. */
	search(
		params: SearchWalmartParams,
	): Promise<Result<WalmartResponse, SocialFetchSdkError>> {
		return requestJson<WalmartResponse>(this.config, "/v1/walmart/search", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** List the products in a Walmart category. `GET /v1/walmart/category/products`. */
	getCategoryProducts(
		params: GetCategoryProductsWalmartParams,
	): Promise<Result<WalmartResponse, SocialFetchSdkError>> {
		return requestJson<WalmartResponse>(
			this.config,
			"/v1/walmart/category/products",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

/** Sort orders of the Sephora product lists (search, category and brand products). */
type SephoraProductSort =
	| "relevance"
	| "bestselling"
	| "top_rated"
	| "newest"
	| "price_high_to_low"
	| "price_low_to_high";

/**
 * The success envelope of a Sephora endpoint. The `data` shapes are in the API reference.
 */
export type SephoraResponse = {
	data: Record<string, unknown> & { lookupStatus: "found" | "not_found" };
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetProductSephoraParams = { productId: string; skuId?: string };
export type GetProductReviewsSephoraParams = {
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
export type GetProductQuestionsSephoraParams = {
	productId: string;
	sort?: "newest" | "oldest" | "most_answered" | "recently_answered";
	limit?: number;
	cursor?: string;
};
export type SearchSephoraParams = {
	query: string;
	sort?: SephoraProductSort;
	limit?: number;
	cursor?: string;
};
export type GetSearchSuggestionsSephoraParams = { query: string };
export type ListCategoriesSephoraParams = { depth?: number };
export type GetCategorySephoraParams = { category: string };
export type GetCategoryProductsSephoraParams = {
	category: string;
	sort?: SephoraProductSort;
	limit?: number;
	cursor?: string;
};
export type ListBrandsSephoraParams = Record<string, never>;
export type GetBrandProductsSephoraParams = {
	brand: string;
	sort?: SephoraProductSort;
	limit?: number;
	cursor?: string;
};
export type ListStoresSephoraParams = {
	country?: "US" | "CA";
	region?: string;
	limit?: number;
	cursor?: string;
};
export type GetStoreSephoraParams = { store: string };

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value as string | number | boolean;
	}
	return query;
}

/** `client.sephora`: Sephora's catalogue, reviews and stores. One method per public endpoint. */
export class SocialFetchSephoraResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a Sephora product with every shade and size, by product id or URL. `GET /v1/sephora/product`. */
	getProduct(
		params: GetProductSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(this.config, "/v1/sephora/product", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** List reviews of a Sephora product, with statistics and a cursor. `GET /v1/sephora/product/reviews`. */
	getProductReviews(
		params: GetProductReviewsSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(
			this.config,
			"/v1/sephora/product/reviews",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List shopper questions about a Sephora product, with their answers. `GET /v1/sephora/product/questions`. */
	getProductQuestions(
		params: GetProductQuestionsSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(
			this.config,
			"/v1/sephora/product/questions",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** Search Sephora products by keyword. `GET /v1/sephora/search`. */
	search(
		params: SearchSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(this.config, "/v1/sephora/search", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** List the searches, categories and products Sephora suggests for partly typed text. `GET /v1/sephora/search/suggestions`. */
	getSearchSuggestions(
		params: GetSearchSuggestionsSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(
			this.config,
			"/v1/sephora/search/suggestions",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List Sephora's categories, to a depth. `GET /v1/sephora/categories`. */
	listCategories(
		params?: ListCategoriesSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(this.config, "/v1/sephora/categories", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** Get a Sephora category with its parents and subcategories. `GET /v1/sephora/category`. */
	getCategory(
		params: GetCategorySephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(this.config, "/v1/sephora/category", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** List the products in a Sephora category. `GET /v1/sephora/category/products`. */
	getCategoryProducts(
		params: GetCategoryProductsSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(
			this.config,
			"/v1/sephora/category/products",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List every brand Sephora sells. `GET /v1/sephora/brands`. */
	listBrands(
		params?: ListBrandsSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(this.config, "/v1/sephora/brands", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** List a Sephora brand's products. `GET /v1/sephora/brand/products`. */
	getBrandProducts(
		params: GetBrandProductsSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(
			this.config,
			"/v1/sephora/brand/products",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List Sephora stores by country or state. `GET /v1/sephora/stores`. */
	listStores(
		params?: ListStoresSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(this.config, "/v1/sephora/stores", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** Get a Sephora store's address, coordinates and hours. `GET /v1/sephora/store`. */
	getStore(
		params: GetStoreSephoraParams,
	): Promise<Result<SephoraResponse, SocialFetchSdkError>> {
		return requestJson<SephoraResponse>(this.config, "/v1/sephora/store", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}
}

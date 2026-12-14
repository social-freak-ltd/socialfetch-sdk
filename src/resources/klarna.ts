import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

/** Orders of the Klarna deal lists. */
type KlarnaDealSort =
	| "popular"
	| "price_low_to_high"
	| "price_high_to_low"
	| "biggest_drop"
	| "name";

/**
 * The success envelope of a Klarna endpoint. The `data` shapes are in the API reference.
 */
export type KlarnaResponse = {
	data: Record<string, unknown> & { lookupStatus: "found" | "not_found" };
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetProductKlarnaParams = {
	productId: string;
	country?: string;
	language?: string;
};
export type GetProductOffersKlarnaParams = {
	productId: string;
	country?: string;
};
export type GetProductPriceHistoryKlarnaParams = {
	productId: string;
	country?: string;
};
export type GetSimilarProductsKlarnaParams = {
	productId: string;
	country?: string;
	limit?: number;
};
export type GetProductReviewsKlarnaParams = {
	productId: string;
	country?: string;
	type?: "user" | "pro";
	language?: string;
	limit?: number;
	cursor?: string;
};
export type GetProductReviewSummaryKlarnaParams = {
	productId: string;
	country?: string;
};
export type SearchProductsKlarnaParams = {
	query: string;
	country?: string;
	/** `"true"` searches the words as typed; default `"false"`. */
	exact?: "true" | "false";
	limit?: number;
	cursor?: string;
};
export type GetSearchSuggestionsKlarnaParams = {
	query: string;
	country?: string;
};
export type ListDealsKlarnaParams = {
	country?: string;
	minDiscount?: "5" | "10" | "25" | "50";
	category?: string;
	brandId?: string;
	storeId?: string;
	sort?: KlarnaDealSort;
	limit?: number;
	cursor?: string;
};
export type GetDealFiltersKlarnaParams = {
	country?: string;
	minDiscount?: "5" | "10" | "25" | "50";
	category?: string;
	brandId?: string;
	storeId?: string;
};
export type ListStoresKlarnaParams = {
	country?: string;
	query?: string;
	limit?: number;
	cursor?: string;
};
export type GetStoreProductsKlarnaParams = {
	storeId: string;
	country?: string;
	minDiscount?: "5" | "10" | "25" | "50";
	category?: string;
	brandId?: string;
	sort?: KlarnaDealSort;
	limit?: number;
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

export type ListCategoryProductsKlarnaParams = {
	category: string;
	country?: string;
	subcategory?: string;
	brandId?: string;
	filters?: string;
	sort?:
		| "popular"
		| "price_low_to_high"
		| "price_high_to_low"
		| "biggest_drop"
		| "rating"
		| "trending"
		| "name";
	limit?: number;
	cursor?: string;
};

export type GetCategoryFiltersKlarnaParams = {
	category: string;
	country?: string;
	filterId?: string;
};

export type GetCategoryGuideKlarnaParams = {
	category: string;
	country?: string;
};

export type ListCategoryChildrenKlarnaParams = {
	category?: string;
	country?: string;
};

export type ListCategoryKeywordsKlarnaParams = {
	category: string;
	country?: string;
};

/**
 * `client.klarna`: Klarna's price comparison in every country it runs one: products, offers,
 * price history, reviews, search, suggestions, deals, stores and categories. One method per public endpoint.
 */
export class SocialFetchKlarnaResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a Klarna product with prices, variants, specifications and ratings, by product id or URL. `GET /v1/klarna/product`. */
	getProduct(
		params: GetProductKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(this.config, "/v1/klarna/product", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** List every store's offer for a Klarna product. `GET /v1/klarna/product/offers`. */
	getProductOffers(
		params: GetProductOffersKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/product/offers",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** Get a Klarna product's lowest price for each day of the last three months. `GET /v1/klarna/product/price-history`. */
	getProductPriceHistory(
		params: GetProductPriceHistoryKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/product/price-history",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List the products Klarna shows as similar to a product. `GET /v1/klarna/product/similar`. */
	getSimilarProducts(
		params: GetSimilarProductsKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/product/similar",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List shoppers' or professional reviews of a Klarna product, with a cursor. `GET /v1/klarna/product/reviews`. */
	getProductReviews(
		params: GetProductReviewsKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/product/reviews",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** Get a Klarna product's average rating, review counts and score distributions. `GET /v1/klarna/product/reviews/summary`. */
	getProductReviewSummary(
		params: GetProductReviewSummaryKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/product/reviews/summary",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** Search Klarna products by text, with the category and filters Klarna read in the words, with a cursor. `GET /v1/klarna/search`. */
	searchProducts(
		params: SearchProductsKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(this.config, "/v1/klarna/search", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** List the products, categories, stores and brands Klarna suggests for partly typed text. `GET /v1/klarna/search/suggestions`. */
	getSearchSuggestions(
		params: GetSearchSuggestionsKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/search/suggestions",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List products on sale on Klarna, filtered by category, brand, store or discount. `GET /v1/klarna/deals`. */
	listDeals(
		params: ListDealsKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(this.config, "/v1/klarna/deals", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** Get the categories, brands, stores and discount bands Klarna filters its deals by, with counts. `GET /v1/klarna/deals/filters`. */
	getDealFilters(
		params: GetDealFiltersKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/deals/filters",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List the stores with products on sale on Klarna in a country. `GET /v1/klarna/stores`. */
	listStores(
		params: ListStoresKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(this.config, "/v1/klarna/stores", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** List a store's products on sale on Klarna. `GET /v1/klarna/store/products`. */
	getStoreProducts(
		params: GetStoreProductsKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/store/products",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List the products in a Klarna category, filtered by sub-category, brand or its filters, with a cursor. `GET /v1/klarna/category`. */
	listCategoryProducts(
		params: ListCategoryProductsKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(this.config, "/v1/klarna/category", {
			query: toQuery((params ?? {}) as Record<string, unknown>),
		});
	}

	/** Get a Klarna category's filters, or one filter's options with product counts. `GET /v1/klarna/category/filters`. */
	getCategoryFilters(
		params: GetCategoryFiltersKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/category/filters",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** Get a Klarna category's buying guide: description, FAQ and buying tips. `GET /v1/klarna/category/guide`. */
	getCategoryGuide(
		params: GetCategoryGuideKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/category/guide",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List Klarna's top-level categories, or the categories below one. `GET /v1/klarna/categories/children`. */
	listCategoryChildren(
		params: ListCategoryChildrenKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/categories/children",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}

	/** List the popular searches Klarna shows for a category. `GET /v1/klarna/category/keywords`. */
	listCategoryKeywords(
		params: ListCategoryKeywordsKlarnaParams,
	): Promise<Result<KlarnaResponse, SocialFetchSdkError>> {
		return requestJson<KlarnaResponse>(
			this.config,
			"/v1/klarna/category/keywords",
			{
				query: toQuery((params ?? {}) as Record<string, unknown>),
			},
		);
	}
}

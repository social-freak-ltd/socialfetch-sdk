import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const HM_OPERATIONS = {
	search: { method: "GET", path: "/v1/hm/search" },
	searchSuggest: { method: "GET", path: "/v1/hm/search/suggest" },
	stores: { method: "GET", path: "/v1/hm/stores" },
	countries: { method: "GET", path: "/v1/hm/countries" },
	categories: { method: "GET", path: "/v1/hm/categories" },
	product: { method: "GET", path: "/v1/hm/products/{id}" },
	productReviews: { method: "GET", path: "/v1/hm/products/{id}/reviews" },
	productSuppliers: { method: "GET", path: "/v1/hm/products/{id}/suppliers" },
} as const;

type HmRecord = Record<string, unknown>;

/** The `{ data, meta }` envelope every H&M route answers with. */
type HmResponse<TData extends HmRecord = HmRecord> = {
	data: TData & { lookupStatus: "found" | "not_found" };
	meta: { requestId: string; creditsCharged: number; version: string };
};

/** The market an answer is for. */
type HmMarket = {
	country: string;
	language: string;
	locale: string;
	currency: string | null;
};

type HmPage = { hasMore: boolean; nextCursor: string | null };

/** Country and language of the H&M market, e.g. `{ country: "GB" }`. Default `US`. */
type HmMarketParams = { country?: string; language?: string };

export type SearchHmProductsParams = HmMarketParams & {
	query: string;
	sort?: "relevance" | "newest" | "price_low" | "price_high";
	limit?: number;
	cursor?: string;
};
export type HmSearchResponse = HmResponse<{
	query: string;
	market: HmMarket;
	totalCount: number | null;
	products: HmRecord[];
	filters: HmRecord[];
	departments: HmRecord[];
	page: HmPage;
}>;

export type SuggestHmSearchesParams = HmMarketParams & { query: string };
export type HmSearchSuggestResponse = HmResponse<{
	query: string;
	market: HmMarket;
	queries: { text: string }[];
	content: HmRecord[];
}>;

export type ListHmStoresParams = HmMarketParams & {
	limit?: number;
	cursor?: string;
};
export type HmStoresResponse = HmResponse<{
	market: HmMarket;
	totalCount: number;
	stores: HmRecord[];
	page: HmPage;
}>;

export type HmCountriesResponse = HmResponse<{
	totalCount: number;
	countries: HmRecord[];
}>;

export type ListHmCategoriesParams = HmMarketParams;
export type HmCategoriesResponse = HmResponse<{
	market: HmMarket;
	totalCount: number;
	categories: HmRecord[];
}>;

export type GetHmProductParams = HmMarketParams & { id: string };
export type HmProductResponse = HmResponse<{
	id: string;
	market: HmMarket;
	product: HmRecord | null;
}>;

type HmReviewSort = "newest" | "oldest" | "highest_rating" | "lowest_rating";
export type ListHmProductReviewsParams = HmMarketParams & {
	id: string;
	sort?: HmReviewSort;
	limit?: number;
	cursor?: string;
};
export type HmProductReviewsResponse = HmResponse<{
	id: string;
	market: HmMarket;
	sort: HmReviewSort;
	totalResults: number | null;
	stats: HmRecord | null;
	reviews: HmRecord[];
	page: HmPage;
}>;

export type GetHmProductSuppliersParams = { id: string };
export type HmProductSuppliersResponse = HmResponse<{
	id: string;
	supplierCount: number;
	factoryCount: number;
	countries: HmRecord[];
}>;

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value as string | number | boolean;
	}
	return query;
}

/** `client.hm`: H&M product search, products, reviews, suggestions, stores, categories, countries and suppliers. */
export class SocialFetchHmResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Search an H&M market's products, with prices, colours, sizes and filters. */
	searchProducts(
		params: SearchHmProductsParams,
	): Promise<Result<HmSearchResponse, SocialFetchSdkError>> {
		return requestJson<HmSearchResponse>(
			this.config,
			HM_OPERATIONS.search.path,
			{
				method: HM_OPERATIONS.search.method,
				query: toQuery(params),
			},
		);
	}

	/** List search suggestions and suggested pages for the start of a query. */
	suggestSearches(
		params: SuggestHmSearchesParams,
	): Promise<Result<HmSearchSuggestResponse, SocialFetchSdkError>> {
		return requestJson<HmSearchSuggestResponse>(
			this.config,
			HM_OPERATIONS.searchSuggest.path,
			{ method: HM_OPERATIONS.searchSuggest.method, query: toQuery(params) },
		);
	}

	/** List H&M stores in a country, with addresses, hours and departments. */
	listStores(
		params: ListHmStoresParams = {},
	): Promise<Result<HmStoresResponse, SocialFetchSdkError>> {
		return requestJson<HmStoresResponse>(
			this.config,
			HM_OPERATIONS.stores.path,
			{
				method: HM_OPERATIONS.stores.method,
				query: toQuery(params),
			},
		);
	}

	/** List the countries H&M sells in and the languages of each site. */
	listCountries(): Promise<Result<HmCountriesResponse, SocialFetchSdkError>> {
		return requestJson<HmCountriesResponse>(
			this.config,
			HM_OPERATIONS.countries.path,
			{ method: HM_OPERATIONS.countries.method },
		);
	}

	/** List every category in an H&M market's menu. */
	listCategories(
		params: ListHmCategoriesParams = {},
	): Promise<Result<HmCategoriesResponse, SocialFetchSdkError>> {
		return requestJson<HmCategoriesResponse>(
			this.config,
			HM_OPERATIONS.categories.path,
			{ method: HM_OPERATIONS.categories.method, query: toQuery(params) },
		);
	}

	/** Get an H&M product in one colour, with sizes, stock, colours, materials and rating. */
	getProduct(
		params: GetHmProductParams,
	): Promise<Result<HmProductResponse, SocialFetchSdkError>> {
		const { id, ...query } = params;
		const path = buildPathFromTemplate(HM_OPERATIONS.product.path, { id });
		return requestJson<HmProductResponse>(this.config, path, {
			method: HM_OPERATIONS.product.method,
			query: toQuery(query),
		});
	}

	/** List an H&M product's reviews across every colour and size, with the rating summary on the first page. */
	listProductReviews(
		params: ListHmProductReviewsParams,
	): Promise<Result<HmProductReviewsResponse, SocialFetchSdkError>> {
		const { id, ...query } = params;
		const path = buildPathFromTemplate(HM_OPERATIONS.productReviews.path, {
			id,
		});
		return requestJson<HmProductReviewsResponse>(this.config, path, {
			method: HM_OPERATIONS.productReviews.method,
			query: toQuery(query),
		});
	}

	/** Get the suppliers and factories H&M names for a product. */
	getProductSuppliers(
		params: GetHmProductSuppliersParams,
	): Promise<Result<HmProductSuppliersResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(HM_OPERATIONS.productSuppliers.path, {
			id: params.id,
		});
		return requestJson<HmProductSuppliersResponse>(this.config, path, {
			method: HM_OPERATIONS.productSuppliers.method,
		});
	}
}

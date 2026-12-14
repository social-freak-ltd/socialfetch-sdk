import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const GUMTREE_OPERATIONS = {
	search: { method: "GET", path: "/v1/gumtree/search" },
	listing: { method: "GET", path: "/v1/gumtree/listings/{listingId}" },
	listingSimilar: {
		method: "GET",
		path: "/v1/gumtree/listings/{listingId}/similar",
	},
	seller: { method: "GET", path: "/v1/gumtree/sellers/{sellerId}" },
	sellerListings: {
		method: "GET",
		path: "/v1/gumtree/sellers/{sellerId}/listings",
	},
	searchSuggestions: { method: "GET", path: "/v1/gumtree/search/suggestions" },
	trending: { method: "GET", path: "/v1/gumtree/trending" },
	categories: { method: "GET", path: "/v1/gumtree/categories" },
	filters: { method: "GET", path: "/v1/gumtree/filters" },
	locations: { method: "GET", path: "/v1/gumtree/locations" },
	locationChildren: { method: "GET", path: "/v1/gumtree/locations/children" },
} as const;

type GumtreeRecord = Record<string, unknown>;

/** The `{ data, meta }` envelope every Gumtree route answers with. */
type GumtreeResponse<TData extends GumtreeRecord = GumtreeRecord> = {
	data: TData;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type LookupStatus = { lookupStatus: "found" | "not_found" };
type GumtreePage = {
	hasMore: boolean;
	nextCursor: string | null;
	page: number;
	lastPage: number | null;
};
type GumtreeTreeNode = {
	id: string;
	name: string;
	slug: string;
	hasChildren: boolean | null;
};

export type SearchGumtreeListingsParams = {
	query?: string;
	category?: string;
	location?: string;
	distance?: 1 | 3 | 5 | 10 | 15 | 30 | 50 | 75 | 100 | 1000;
	minPrice?: number;
	maxPrice?: number;
	sort?:
		| "relevance"
		| "date"
		| "price_lowest_first"
		| "price_highest_first"
		| "distance";
	cursor?: string;
};
export type GumtreeSearchResponse = GumtreeResponse<
	LookupStatus & {
		query: string | null;
		category: string | null;
		location: string | null;
		totalResults: number | null;
		listings: GumtreeRecord[];
		relatedSearches: string[];
		categories: { slug: string; name: string; count: number | null }[];
		page: GumtreePage;
	}
>;

export type GetGumtreeListingParams = { listingId: string };
export type GumtreeListingResponse = GumtreeResponse<
	LookupStatus & { listingId: string; listing: GumtreeRecord | null }
>;
export type GumtreeListingSimilarResponse = GumtreeResponse<
	LookupStatus & { listingId: string; listings: GumtreeRecord[] }
>;

export type GetGumtreeSellerParams = { sellerId: string };
export type GumtreeSellerResponse = GumtreeResponse<
	LookupStatus & { sellerId: string; seller: GumtreeRecord | null }
>;
export type ListGumtreeSellerListingsParams = {
	sellerId: string;
	cursor?: string;
};
export type GumtreeSellerListingsResponse = GumtreeResponse<
	LookupStatus & {
		sellerId: string;
		totalListings: number | null;
		listings: GumtreeRecord[];
		page: GumtreePage;
	}
>;

export type SuggestGumtreeSearchesParams = { query: string };
export type GumtreeSearchSuggestionsResponse = GumtreeResponse<{
	query: string;
	suggestions: {
		text: string;
		categories: { id: string; name: string | null; slug: string | null }[];
	}[];
}>;

export type ListGumtreeTrendingParams = { locationId?: string };
export type GumtreeTrendingResponse = GumtreeResponse<{
	locationId: string;
	searches: string[];
}>;

export type ListGumtreeCategoriesParams = { categoryId?: string };
export type GumtreeCategoriesResponse = GumtreeResponse<
	LookupStatus & {
		category: GumtreeTreeNode | null;
		children: GumtreeTreeNode[];
	}
>;

export type GetGumtreeFiltersParams = { category: string };
export type GumtreeFiltersResponse = GumtreeResponse<
	LookupStatus & {
		category: string;
		categoryName: string | null;
		filters: GumtreeRecord[];
		sortOptions: { value: string; label: string }[];
		distanceOptions: { value: number; label: string }[];
	}
>;

export type SearchGumtreeLocationsParams = { query: string };
export type GumtreeLocationsResponse = GumtreeResponse<{
	query: string;
	locations: {
		id: string;
		name: string;
		type: string | null;
		city: string | null;
		latitude: number | null;
		longitude: number | null;
	}[];
}>;

export type ListGumtreeLocationChildrenParams = { locationId?: string };
export type GumtreeLocationChildrenResponse = GumtreeResponse<
	LookupStatus & {
		location: GumtreeTreeNode | null;
		children: GumtreeTreeNode[];
	}
>;

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value as string | number | boolean;
	}
	return query;
}

function gumtreeGet<T>(
	config: ResolvedSocialFetchConfig,
	operation: { method: "GET"; path: string },
	pathParams: Record<string, string>,
	query: Record<string, unknown>,
): Promise<Result<T, SocialFetchSdkError>> {
	return requestJson<T>(
		config,
		buildPathFromTemplate(operation.path, pathParams),
		{
			method: operation.method,
			query: toQuery(query),
		},
	);
}

/** `client.gumtree`: Gumtree UK listings, sellers, search, categories and locations. */
export class SocialFetchGumtreeResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Search Gumtree UK listings by keyword, category, place, radius and price. */
	searchListings(
		params: SearchGumtreeListingsParams,
	): Promise<Result<GumtreeSearchResponse, SocialFetchSdkError>> {
		return gumtreeGet(this.config, GUMTREE_OPERATIONS.search, {}, params);
	}

	/** Get one listing by its id or URL. */
	getListing(
		params: GetGumtreeListingParams,
	): Promise<Result<GumtreeListingResponse, SocialFetchSdkError>> {
		return gumtreeGet(
			this.config,
			GUMTREE_OPERATIONS.listing,
			{ listingId: params.listingId },
			{},
		);
	}

	/** List the listings Gumtree shows as similar to a listing. */
	listSimilarListings(
		params: GetGumtreeListingParams,
	): Promise<Result<GumtreeListingSimilarResponse, SocialFetchSdkError>> {
		return gumtreeGet(
			this.config,
			GUMTREE_OPERATIONS.listingSimilar,
			{ listingId: params.listingId },
			{},
		);
	}

	/** Get a seller's profile, rating and reviews. */
	getSeller(
		params: GetGumtreeSellerParams,
	): Promise<Result<GumtreeSellerResponse, SocialFetchSdkError>> {
		return gumtreeGet(
			this.config,
			GUMTREE_OPERATIONS.seller,
			{ sellerId: params.sellerId },
			{},
		);
	}

	/** List a seller's live listings, 25 a page. */
	listSellerListings(
		params: ListGumtreeSellerListingsParams,
	): Promise<Result<GumtreeSellerListingsResponse, SocialFetchSdkError>> {
		const { sellerId, ...query } = params;
		return gumtreeGet(
			this.config,
			GUMTREE_OPERATIONS.sellerListings,
			{ sellerId },
			query,
		);
	}

	/** List the searches Gumtree suggests for partly typed text. */
	suggestSearches(
		params: SuggestGumtreeSearchesParams,
	): Promise<Result<GumtreeSearchSuggestionsResponse, SocialFetchSdkError>> {
		return gumtreeGet(
			this.config,
			GUMTREE_OPERATIONS.searchSuggestions,
			{},
			params,
		);
	}

	/** List the searches trending across the UK or in one area. */
	listTrendingSearches(
		params: ListGumtreeTrendingParams = {},
	): Promise<Result<GumtreeTrendingResponse, SocialFetchSdkError>> {
		return gumtreeGet(this.config, GUMTREE_OPERATIONS.trending, {}, params);
	}

	/** List one level of the category tree. */
	listCategories(
		params: ListGumtreeCategoriesParams = {},
	): Promise<Result<GumtreeCategoriesResponse, SocialFetchSdkError>> {
		return gumtreeGet(this.config, GUMTREE_OPERATIONS.categories, {}, params);
	}

	/** Get a category's search filters, sort orders and radius options. */
	getFilters(
		params: GetGumtreeFiltersParams,
	): Promise<Result<GumtreeFiltersResponse, SocialFetchSdkError>> {
		return gumtreeGet(this.config, GUMTREE_OPERATIONS.filters, {}, params);
	}

	/** Search locations by place name, postcode district or postcode. */
	searchLocations(
		params: SearchGumtreeLocationsParams,
	): Promise<Result<GumtreeLocationsResponse, SocialFetchSdkError>> {
		return gumtreeGet(this.config, GUMTREE_OPERATIONS.locations, {}, params);
	}

	/** List the areas inside a location. */
	listLocationAreas(
		params: ListGumtreeLocationChildrenParams = {},
	): Promise<Result<GumtreeLocationChildrenResponse, SocialFetchSdkError>> {
		return gumtreeGet(
			this.config,
			GUMTREE_OPERATIONS.locationChildren,
			{},
			params,
		);
	}
}

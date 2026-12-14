import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

const PATHS = {
	listing: "/v1/etsy/listing",
	similarListings: "/v1/etsy/listing/similar",
	shopListings: "/v1/etsy/shop/listings",
	searchSuggestions: "/v1/etsy/search/suggestions",
} as const;

/** An Etsy answer: `data` as the endpoint documents it, and `meta`. */
export type EtsyResponse = {
	data: Record<string, unknown>;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type Query = Record<string, string | number | boolean | undefined>;

export type GetEtsyListingParams = {
	/** An Etsy listing id, such as `1136507412`, or a listing URL. */
	listing: number | string;
};

export type ListEtsySimilarListingsParams = GetEtsyListingParams;

export type ListEtsyShopListingsParams = {
	/** An Etsy shop name, such as `PlanetJune`, or a shop URL. */
	shop: string;
	/** Order; omit for the shop's default order. */
	sort?: "custom" | "newest" | "price_asc" | "price_desc";
	/** `page.nextCursor` from the previous response. */
	cursor?: string;
};

export type ListEtsySearchSuggestionsParams = {
	/** Text to complete, such as `soap`. */
	query: string;
};

function toQuery(params: Record<string, unknown>): Query {
	const query: Query = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined) continue;
		query[key] = value as string | number | boolean;
	}
	return query;
}

/** `client.etsy`: Etsy listings, similar listings, shop listings and search suggestions. */
export class SocialFetchEtsyResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	#get(
		path: string,
		params: Record<string, unknown>,
	): Promise<Result<EtsyResponse, SocialFetchSdkError>> {
		const query = toQuery(params);
		return requestJson<EtsyResponse>(this.config, path, {
			method: "GET",
			...(Object.keys(query).length > 0 ? { query } : {}),
		});
	}

	/** One listing by id or URL: `GET /v1/etsy/listing`. */
	getListing(params: GetEtsyListingParams) {
		return this.#get(PATHS.listing, params);
	}

	/** Listings from other shops Etsy recommends beside a listing: `GET /v1/etsy/listing/similar`. */
	listSimilarListings(params: ListEtsySimilarListingsParams) {
		return this.#get(PATHS.similarListings, params);
	}

	/** A shop and one page of its active listings: `GET /v1/etsy/shop/listings`. */
	listShopListings(params: ListEtsyShopListingsParams) {
		return this.#get(PATHS.shopListings, params);
	}

	/** Searches Etsy suggests for a partial query: `GET /v1/etsy/search/suggestions`. */
	listSearchSuggestions(params: ListEtsySearchSuggestionsParams) {
		return this.#get(PATHS.searchSuggestions, params);
	}
}

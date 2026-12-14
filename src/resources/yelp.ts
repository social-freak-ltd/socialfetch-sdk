import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_yelp_businesses_alias_photos_Response,
	GET_v1_yelp_businesses_alias_Response,
	GET_v1_yelp_businesses_alias_reviews_Response,
	GET_v1_yelp_businesses_search_Response,
} from "../generated/operation-aliases.generated.js";
import type { Result } from "../result.js";
import { parseYelpBusinessAlias } from "./yelp-url.js";

/** Yelp endpoint types generated from the public OpenAPI contract. */
export type YelpReviewsResponse = GET_v1_yelp_businesses_alias_reviews_Response;
export type YelpReview = YelpReviewsResponse["data"]["reviews"][number];
export type YelpBusinessListing = NonNullable<
	YelpReviewsResponse["data"]["listing"]
>;
export type YelpReviewCategory = YelpReviewsResponse["data"]["category"];
export type YelpBusinessResponse = GET_v1_yelp_businesses_alias_Response;
export type YelpBusiness = YelpBusinessResponse["data"];
export type YelpBusinessPhotosResponse =
	GET_v1_yelp_businesses_alias_photos_Response;
export type YelpBusinessPhoto =
	YelpBusinessPhotosResponse["data"]["photos"][number];
export type YelpBusinessesSearchResponse =
	GET_v1_yelp_businesses_search_Response;
export type YelpDiscoveredBusiness =
	YelpBusinessesSearchResponse["data"]["businesses"][number];

export class SocialFetchYelpResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Discover canonical Yelp business pages by query and location. One completed search page costs 1 credit. */
	searchBusinesses(params: {
		query: string;
		location: string;
		page?: number;
	}): Promise<Result<YelpBusinessesSearchResponse, SocialFetchSdkError>> {
		return requestJson<YelpBusinessesSearchResponse>(
			this.config,
			"/v1/yelp/businesses/search",
			{ method: "GET", query: params },
		);
	}

	/** Fetch one page of reviews by alias or canonical Yelp business URL. Each successfully verified page request costs 2 credits, regardless of category; failed or unverified requests are uncharged. */
	getReviews(
		aliasOrUrl: string,
		params: { category: YelpReviewCategory; cursor?: string },
	): Promise<Result<YelpReviewsResponse, SocialFetchSdkError>> {
		const alias = parseYelpBusinessAlias(aliasOrUrl) ?? aliasOrUrl;
		return requestJson<YelpReviewsResponse>(
			this.config,
			`/v1/yelp/businesses/${encodeURIComponent(alias)}/reviews`,
			{
				method: "GET",
				query: params,
				retryTemporarilyUnavailable: { maxRetries: 2, maxWaitMs: 10_000 },
			},
		);
	}

	/** Fetch public details by alias or canonical Yelp business URL. Pricing is 2 credits per successful lookup. */
	getBusiness(
		aliasOrUrl: string,
	): Promise<Result<YelpBusinessResponse, SocialFetchSdkError>> {
		const alias = parseYelpBusinessAlias(aliasOrUrl) ?? aliasOrUrl;
		return requestJson<YelpBusinessResponse>(
			this.config,
			`/v1/yelp/businesses/${encodeURIComponent(alias)}`,
			{ method: "GET" },
		);
	}

	/** Fetch one page of photos by alias or canonical Yelp business URL. Pass data.page.nextCursor as cursor to continue; sourceMediaCount includes videos, while photos contains only photos. Each successful page costs 2 credits. */
	getPhotos(
		aliasOrUrl: string,
		params: { cursor?: string } = {},
	): Promise<Result<YelpBusinessPhotosResponse, SocialFetchSdkError>> {
		const alias = parseYelpBusinessAlias(aliasOrUrl) ?? aliasOrUrl;
		return requestJson<YelpBusinessPhotosResponse>(
			this.config,
			`/v1/yelp/businesses/${encodeURIComponent(alias)}/photos`,
			{ method: "GET", query: params },
		);
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

/**
 * The success envelope of a Google Shopping endpoint. The `data` shapes are in the API reference.
 */
export type GoogleShoppingResponse = {
	data: Record<string, unknown> & { lookupStatus: "found" | "not_found" };
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type SearchGoogleShoppingParams = {
	query: string;
	/** Two-letter country code, default `US`. */
	country?: string;
	/** Language code, default `en`. */
	language?: string;
	cursor?: string;
};
/** Every product method takes the `productId` a search result carries. */
export type GoogleShoppingProductParams = { productId: string };

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value as string | number | boolean;
	}
	return query;
}

/**
 * `client.googleShopping`: Google Shopping product search, and for any product a search returns,
 * its details, sellers, reviews and price history. One method per public endpoint.
 */
export class SocialFetchGoogleShoppingResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	private get(
		path: string,
		params: Record<string, unknown>,
	): Promise<Result<GoogleShoppingResponse, SocialFetchSdkError>> {
		return requestJson<GoogleShoppingResponse>(this.config, path, {
			query: toQuery(params ?? {}),
		});
	}

	/** Search Google Shopping products in any country. `GET /v1/google-shopping/search`. */
	search(
		params: SearchGoogleShoppingParams,
	): Promise<Result<GoogleShoppingResponse, SocialFetchSdkError>> {
		return this.get("/v1/google-shopping/search", params);
	}

	/** Get a product's details, specifications and typical price. `GET /v1/google-shopping/product`. */
	getProduct(
		params: GoogleShoppingProductParams,
	): Promise<Result<GoogleShoppingResponse, SocialFetchSdkError>> {
		return this.get("/v1/google-shopping/product", params);
	}

	/** List the stores selling a product, with prices and store ratings. `GET /v1/google-shopping/product/sellers`. */
	getProductSellers(
		params: GoogleShoppingProductParams,
	): Promise<Result<GoogleShoppingResponse, SocialFetchSdkError>> {
		return this.get("/v1/google-shopping/product/sellers", params);
	}

	/** List a product's reviews with the star breakdown. `GET /v1/google-shopping/product/reviews`. */
	getProductReviews(
		params: GoogleShoppingProductParams,
	): Promise<Result<GoogleShoppingResponse, SocialFetchSdkError>> {
		return this.get("/v1/google-shopping/product/reviews", params);
	}

	/** Get a product's daily price history and typical price range. `GET /v1/google-shopping/product/price-history`. */
	getProductPriceHistory(
		params: GoogleShoppingProductParams,
	): Promise<Result<GoogleShoppingResponse, SocialFetchSdkError>> {
		return this.get("/v1/google-shopping/product/price-history", params);
	}
}

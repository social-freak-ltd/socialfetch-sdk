import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_stan_store_creators_handle_PathParams,
	GET_v1_stan_store_creators_handle_products_PathParams,
	GET_v1_stan_store_creators_handle_products_Response,
	GET_v1_stan_store_creators_handle_products_slug_availability_PathParams,
	GET_v1_stan_store_creators_handle_products_slug_availability_Query,
	GET_v1_stan_store_creators_handle_products_slug_availability_Response,
	GET_v1_stan_store_creators_handle_products_slug_PathParams,
	GET_v1_stan_store_creators_handle_products_slug_Response,
	GET_v1_stan_store_creators_handle_Response,
	GET_v1_stan_store_creators_Query,
	GET_v1_stan_store_creators_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_stan_store_creators,
	GET_v1_stan_store_creators_handle,
	GET_v1_stan_store_creators_handle_products,
	GET_v1_stan_store_creators_handle_products_slug,
	GET_v1_stan_store_creators_handle_products_slug_availability,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) {
			query[key] = value as string | number | boolean;
		}
	}
	return query;
}

export type StanStoreCreatorResponse =
	GET_v1_stan_store_creators_handle_Response;
export type GetStanStoreCreatorParams =
	GET_v1_stan_store_creators_handle_PathParams;

export type StanStoreProductsResponse =
	GET_v1_stan_store_creators_handle_products_Response;
export type ListStanStoreProductsParams =
	GET_v1_stan_store_creators_handle_products_PathParams;

export type StanStoreProductResponse =
	GET_v1_stan_store_creators_handle_products_slug_Response;
export type GetStanStoreProductParams =
	GET_v1_stan_store_creators_handle_products_slug_PathParams;

export type StanStoreAvailabilityResponse =
	GET_v1_stan_store_creators_handle_products_slug_availability_Response;
export type GetStanStoreAvailabilityParams =
	GET_v1_stan_store_creators_handle_products_slug_availability_PathParams &
		GET_v1_stan_store_creators_handle_products_slug_availability_Query;

export type StanStoreCreatorsResponse = GET_v1_stan_store_creators_Response;
export type ListStanStoreCreatorsParams = GET_v1_stan_store_creators_Query;

/** Stan Store creators, products, booking availability and the creator directory. */
export class SocialFetchStanStoreResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a creator's profile, socials, store sections and every listed product. */
	getCreator(
		params: GetStanStoreCreatorParams,
	): Promise<Result<StanStoreCreatorResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_stan_store_creators_handle.path, {
			handle: params.handle,
		});
		return requestJson<StanStoreCreatorResponse>(this.config, path, {
			method: GET_v1_stan_store_creators_handle.method,
		});
	}

	/** List the products on a creator's store, in store order. */
	listProducts(
		params: ListStanStoreProductsParams,
	): Promise<Result<StanStoreProductsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_stan_store_creators_handle_products.path,
			{ handle: params.handle },
		);
		return requestJson<StanStoreProductsResponse>(this.config, path, {
			method: GET_v1_stan_store_creators_handle_products.method,
		});
	}

	/** Get one product in full, including price, reviews and booking settings. */
	getProduct(
		params: GetStanStoreProductParams,
	): Promise<Result<StanStoreProductResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_stan_store_creators_handle_products_slug.path,
			{ handle: params.handle, slug: params.slug },
		);
		return requestJson<StanStoreProductResponse>(this.config, path, {
			method: GET_v1_stan_store_creators_handle_products_slug.method,
		});
	}

	/** Get free meeting slots or upcoming webinar sessions for one product. */
	getAvailability(
		params: GetStanStoreAvailabilityParams,
	): Promise<Result<StanStoreAvailabilityResponse, SocialFetchSdkError>> {
		const { handle, slug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stan_store_creators_handle_products_slug_availability.path,
			{ handle, slug },
		);
		return requestJson<StanStoreAvailabilityResponse>(this.config, path, {
			method:
				GET_v1_stan_store_creators_handle_products_slug_availability.method,
			query: toQuery(queryRest),
		});
	}

	/**
	 * List the creator directory, one page at a time. With `prefix` or
	 * `hasProducts`, a page can be empty while `page.hasMore` is true.
	 */
	listCreators(
		params: ListStanStoreCreatorsParams = {},
	): Promise<Result<StanStoreCreatorsResponse, SocialFetchSdkError>> {
		const path = GET_v1_stan_store_creators.path;
		return requestJson<StanStoreCreatorsResponse>(this.config, path, {
			method: GET_v1_stan_store_creators.method,
			query: toQuery(params),
		});
	}
}

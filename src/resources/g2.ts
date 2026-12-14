import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const PATHS = {
	product: "/v1/g2/products/{slug}",
	productReviews: "/v1/g2/products/{slug}/reviews",
	category: "/v1/g2/categories/{slug}",
	categories: "/v1/g2/categories",
	seller: "/v1/g2/sellers/{slug}",
	sellerProducts: "/v1/g2/sellers/{slug}/products",
	products: "/v1/g2/products",
} as const;

/** A G2 answer: `data` as the endpoint documents it, and `meta`. */
export type G2Response = {
	data: Record<string, unknown>;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type Query = Record<string, string | number | boolean | undefined>;

export type G2SlugParams = {
	/** The G2 slug, such as `slack`, `crm` or `atlassian`, or the G2 page URL. */
	slug: string;
};

export type ListG2ProductReviewsParams = G2SlugParams & {
	/** `relevance` (default): G2's own order. `recency`: newest first. */
	sort?: "relevance" | "recency";
	/** Only reviews with this many stars, 1 to 5. */
	stars?: number;
	/** Only reviews that mention this text, such as `pricing`. */
	query?: string;
	cursor?: string;
};

export type G2SlugCursorParams = G2SlugParams & { cursor?: string };

export type ListG2ProductsParams = {
	/** Products per page, 1 to 5000. Default 1000. */
	limit?: number;
	cursor?: string;
};

function toQuery(params: Record<string, unknown>, skip: string[]): Query {
	const query: Query = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined || skip.includes(key)) continue;
		query[key] = value as string | number | boolean;
	}
	return query;
}

/** `client.g2`: G2 products, reviews, categories, sellers and the product index. */
export class SocialFetchG2Resource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	#get(
		template: string,
		pathParams: Record<string, string>,
		query?: Query,
	): Promise<Result<G2Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(template, pathParams);
		return requestJson<G2Response>(this.config, path, {
			method: "GET",
			...(query && Object.keys(query).length > 0 ? { query } : {}),
		});
	}

	#bySlug(template: string, params: G2SlugParams & Record<string, unknown>) {
		return this.#get(
			template,
			{ slug: params.slug },
			toQuery(params, ["slug"]),
		);
	}

	/** A product's G2 profile: `GET /v1/g2/products/{slug}`. */
	getProduct(params: G2SlugParams) {
		return this.#bySlug(PATHS.product, params);
	}

	/** A product's reviews, ten a page: `GET /v1/g2/products/{slug}/reviews`. */
	listProductReviews(params: ListG2ProductReviewsParams) {
		return this.#bySlug(PATHS.productReviews, params);
	}

	/**
	 * A category and its products in G2's ranking, or, when `data.kind` is
	 * `parent`, the sub-categories it groups (`data.subcategories`):
	 * `GET /v1/g2/categories/{slug}`.
	 */
	getCategory(params: G2SlugCursorParams) {
		return this.#bySlug(PATHS.category, params);
	}

	/** Every category in G2's directory: `GET /v1/g2/categories`. */
	listCategories() {
		return this.#get(PATHS.categories, {});
	}

	/** A seller's G2 profile: `GET /v1/g2/sellers/{slug}`. */
	getSeller(params: G2SlugParams) {
		return this.#bySlug(PATHS.seller, params);
	}

	/** Every product a seller lists on G2: `GET /v1/g2/sellers/{slug}/products`. */
	listSellerProducts(params: G2SlugCursorParams) {
		return this.#bySlug(PATHS.sellerProducts, params);
	}

	/** The index of every product page on G2: `GET /v1/g2/products`. */
	listProducts(params: ListG2ProductsParams = {}) {
		return this.#get(PATHS.products, {}, toQuery(params, []));
	}
}

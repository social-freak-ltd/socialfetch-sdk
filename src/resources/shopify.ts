import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_shopify_blogs_blogHandle_articles_handle_PathParams,
	GET_v1_shopify_blogs_blogHandle_articles_handle_Query,
	GET_v1_shopify_blogs_blogHandle_articles_handle_Response,
	GET_v1_shopify_blogs_blogHandle_articles_PathParams,
	GET_v1_shopify_blogs_blogHandle_articles_Query,
	GET_v1_shopify_blogs_blogHandle_articles_Response,
	GET_v1_shopify_blogs_PathParams,
	GET_v1_shopify_blogs_Query,
	GET_v1_shopify_blogs_Response,
	GET_v1_shopify_collections_handle_PathParams,
	GET_v1_shopify_collections_handle_products_PathParams,
	GET_v1_shopify_collections_handle_products_Query,
	GET_v1_shopify_collections_handle_products_Response,
	GET_v1_shopify_collections_handle_Query,
	GET_v1_shopify_collections_handle_Response,
	GET_v1_shopify_collections_PathParams,
	GET_v1_shopify_collections_Query,
	GET_v1_shopify_collections_Response,
	GET_v1_shopify_pages_handle_PathParams,
	GET_v1_shopify_pages_handle_Query,
	GET_v1_shopify_pages_handle_Response,
	GET_v1_shopify_pages_PathParams,
	GET_v1_shopify_pages_Query,
	GET_v1_shopify_pages_Response,
	GET_v1_shopify_products_batch_PathParams,
	GET_v1_shopify_products_batch_Query,
	GET_v1_shopify_products_batch_Response,
	GET_v1_shopify_products_handle_availability_PathParams,
	GET_v1_shopify_products_handle_availability_Query,
	GET_v1_shopify_products_handle_availability_Response,
	GET_v1_shopify_products_handle_metafields_PathParams,
	GET_v1_shopify_products_handle_metafields_Query,
	GET_v1_shopify_products_handle_metafields_Response,
	GET_v1_shopify_products_handle_PathParams,
	GET_v1_shopify_products_handle_Query,
	GET_v1_shopify_products_handle_Response,
	GET_v1_shopify_products_handle_recommendations_PathParams,
	GET_v1_shopify_products_handle_recommendations_Query,
	GET_v1_shopify_products_handle_recommendations_Response,
	GET_v1_shopify_products_handle_reviews_PathParams,
	GET_v1_shopify_products_handle_reviews_Query,
	GET_v1_shopify_products_handle_reviews_Response,
	GET_v1_shopify_products_handle_reviews_summary_PathParams,
	GET_v1_shopify_products_handle_reviews_summary_Query,
	GET_v1_shopify_products_handle_reviews_summary_Response,
	GET_v1_shopify_products_PathParams,
	GET_v1_shopify_products_Query,
	GET_v1_shopify_products_Response,
	GET_v1_shopify_search_PathParams,
	GET_v1_shopify_search_Query,
	GET_v1_shopify_search_Response,
	GET_v1_shopify_search_suggest_PathParams,
	GET_v1_shopify_search_suggest_Query,
	GET_v1_shopify_search_suggest_Response,
	GET_v1_shopify_store_locations_PathParams,
	GET_v1_shopify_store_locations_Query,
	GET_v1_shopify_store_locations_Response,
	GET_v1_shopify_store_menus_handle_PathParams,
	GET_v1_shopify_store_menus_handle_Query,
	GET_v1_shopify_store_menus_handle_Response,
	GET_v1_shopify_store_PathParams,
	GET_v1_shopify_store_policies_PathParams,
	GET_v1_shopify_store_policies_Query,
	GET_v1_shopify_store_policies_Response,
	GET_v1_shopify_store_Query,
	GET_v1_shopify_store_Response,
	GET_v1_shopify_store_redirects_PathParams,
	GET_v1_shopify_store_redirects_Query,
	GET_v1_shopify_store_redirects_Response,
	GET_v1_shopify_store_reviews_PathParams,
	GET_v1_shopify_store_reviews_Query,
	GET_v1_shopify_store_reviews_Response,
	GET_v1_shopify_store_sitemap_PathParams,
	GET_v1_shopify_store_sitemap_Query,
	GET_v1_shopify_store_sitemap_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_shopify_blogs,
	GET_v1_shopify_blogs_blogHandle_articles,
	GET_v1_shopify_blogs_blogHandle_articles_handle,
	GET_v1_shopify_collections,
	GET_v1_shopify_collections_handle,
	GET_v1_shopify_collections_handle_products,
	GET_v1_shopify_pages,
	GET_v1_shopify_pages_handle,
	GET_v1_shopify_products,
	GET_v1_shopify_products_batch,
	GET_v1_shopify_products_handle,
	GET_v1_shopify_products_handle_availability,
	GET_v1_shopify_products_handle_metafields,
	GET_v1_shopify_products_handle_recommendations,
	GET_v1_shopify_products_handle_reviews,
	GET_v1_shopify_products_handle_reviews_summary,
	GET_v1_shopify_search,
	GET_v1_shopify_search_suggest,
	GET_v1_shopify_store,
	GET_v1_shopify_store_locations,
	GET_v1_shopify_store_menus_handle,
	GET_v1_shopify_store_policies,
	GET_v1_shopify_store_redirects,
	GET_v1_shopify_store_reviews,
	GET_v1_shopify_store_sitemap,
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

export type ShopifystoreResponse = GET_v1_shopify_store_Response;
export type GetStoreParams = GET_v1_shopify_store_PathParams &
	GET_v1_shopify_store_Query;

export type Shopifystore_policiesResponse =
	GET_v1_shopify_store_policies_Response;
export type GetStorePoliciesParams = GET_v1_shopify_store_policies_PathParams &
	GET_v1_shopify_store_policies_Query;

export type Shopifystore_locationsResponse =
	GET_v1_shopify_store_locations_Response;
export type ListStoreLocationsParams =
	GET_v1_shopify_store_locations_PathParams &
		GET_v1_shopify_store_locations_Query;

export type Shopifystore_menus_handleResponse =
	GET_v1_shopify_store_menus_handle_Response;
export type GetStoreMenuParams = GET_v1_shopify_store_menus_handle_PathParams &
	GET_v1_shopify_store_menus_handle_Query;

export type Shopifystore_redirectsResponse =
	GET_v1_shopify_store_redirects_Response;
export type ListStoreRedirectsParams =
	GET_v1_shopify_store_redirects_PathParams &
		GET_v1_shopify_store_redirects_Query;

export type Shopifystore_sitemapResponse =
	GET_v1_shopify_store_sitemap_Response;
export type ListStoreSitemapParams = GET_v1_shopify_store_sitemap_PathParams &
	GET_v1_shopify_store_sitemap_Query;

export type ShopifyproductsResponse = GET_v1_shopify_products_Response;
export type ListProductsParams = GET_v1_shopify_products_PathParams &
	GET_v1_shopify_products_Query;

export type Shopifyproducts_batchResponse =
	GET_v1_shopify_products_batch_Response;
export type GetProductsBatchParams = GET_v1_shopify_products_batch_PathParams &
	GET_v1_shopify_products_batch_Query;

export type Shopifyproducts_handleResponse =
	GET_v1_shopify_products_handle_Response;
export type GetProductParams = GET_v1_shopify_products_handle_PathParams &
	GET_v1_shopify_products_handle_Query;

export type Shopifyproducts_handle_recommendationsResponse =
	GET_v1_shopify_products_handle_recommendations_Response;
export type ListProductRecommendationsParams =
	GET_v1_shopify_products_handle_recommendations_PathParams &
		GET_v1_shopify_products_handle_recommendations_Query;

export type Shopifyproducts_handle_reviewsResponse =
	GET_v1_shopify_products_handle_reviews_Response;
export type ListProductReviewsParams =
	GET_v1_shopify_products_handle_reviews_PathParams &
		GET_v1_shopify_products_handle_reviews_Query;

export type Shopifyproducts_handle_reviews_summaryResponse =
	GET_v1_shopify_products_handle_reviews_summary_Response;
export type GetProductReviewSummaryParams =
	GET_v1_shopify_products_handle_reviews_summary_PathParams &
		GET_v1_shopify_products_handle_reviews_summary_Query;

export type Shopifyproducts_handle_metafieldsResponse =
	GET_v1_shopify_products_handle_metafields_Response;
export type GetProductMetafieldsParams =
	GET_v1_shopify_products_handle_metafields_PathParams &
		GET_v1_shopify_products_handle_metafields_Query;

export type Shopifyproducts_handle_availabilityResponse =
	GET_v1_shopify_products_handle_availability_Response;
export type ListProductAvailabilityParams =
	GET_v1_shopify_products_handle_availability_PathParams &
		GET_v1_shopify_products_handle_availability_Query;

export type ShopifycollectionsResponse = GET_v1_shopify_collections_Response;
export type ListCollectionsParams = GET_v1_shopify_collections_PathParams &
	GET_v1_shopify_collections_Query;

export type Shopifycollections_handleResponse =
	GET_v1_shopify_collections_handle_Response;
export type GetCollectionParams = GET_v1_shopify_collections_handle_PathParams &
	GET_v1_shopify_collections_handle_Query;

export type Shopifycollections_handle_productsResponse =
	GET_v1_shopify_collections_handle_products_Response;
export type ListCollectionProductsParams =
	GET_v1_shopify_collections_handle_products_PathParams &
		GET_v1_shopify_collections_handle_products_Query;

export type ShopifysearchResponse = GET_v1_shopify_search_Response;
export type SearchParams = GET_v1_shopify_search_PathParams &
	GET_v1_shopify_search_Query;

export type Shopifysearch_suggestResponse =
	GET_v1_shopify_search_suggest_Response;
export type SuggestSearchParams = GET_v1_shopify_search_suggest_PathParams &
	GET_v1_shopify_search_suggest_Query;

export type ShopifypagesResponse = GET_v1_shopify_pages_Response;
export type ListPagesParams = GET_v1_shopify_pages_PathParams &
	GET_v1_shopify_pages_Query;

export type Shopifypages_handleResponse = GET_v1_shopify_pages_handle_Response;
export type GetPageParams = GET_v1_shopify_pages_handle_PathParams &
	GET_v1_shopify_pages_handle_Query;

export type ShopifyblogsResponse = GET_v1_shopify_blogs_Response;
export type ListBlogsParams = GET_v1_shopify_blogs_PathParams &
	GET_v1_shopify_blogs_Query;

export type Shopifyblogs_blogHandle_articlesResponse =
	GET_v1_shopify_blogs_blogHandle_articles_Response;
export type ListArticlesParams =
	GET_v1_shopify_blogs_blogHandle_articles_PathParams &
		GET_v1_shopify_blogs_blogHandle_articles_Query;

export type Shopifyblogs_blogHandle_articles_handleResponse =
	GET_v1_shopify_blogs_blogHandle_articles_handle_Response;
export type GetArticleParams =
	GET_v1_shopify_blogs_blogHandle_articles_handle_PathParams &
		GET_v1_shopify_blogs_blogHandle_articles_handle_Query;

export type Shopifystore_reviewsResponse =
	GET_v1_shopify_store_reviews_Response;
export type ListStoreReviewsParams = GET_v1_shopify_store_reviews_PathParams &
	GET_v1_shopify_store_reviews_Query;

/** Shopify storefront data: products, collections, content, search, reviews and store details. */
export class SocialFetchShopifyResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a store's identity, market, payment settings and policy summary. */
	getStore(
		params: GetStoreParams,
	): Promise<Result<GET_v1_shopify_store_Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_shopify_store.path, {});
		return requestJson<GET_v1_shopify_store_Response>(this.config, path, {
			method: GET_v1_shopify_store.method,
			query: toQuery(params),
		});
	}

	/** Get a store's policies with their full text. */
	getStorePolicies(
		params: GetStorePoliciesParams,
	): Promise<
		Result<GET_v1_shopify_store_policies_Response, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(GET_v1_shopify_store_policies.path, {});
		return requestJson<GET_v1_shopify_store_policies_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_store_policies.method,
				query: toQuery(params),
			},
		);
	}

	/** List a store's physical locations. */
	listStoreLocations(
		params: ListStoreLocationsParams,
	): Promise<
		Result<GET_v1_shopify_store_locations_Response, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(GET_v1_shopify_store_locations.path, {});
		return requestJson<GET_v1_shopify_store_locations_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_store_locations.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a store menu by handle, including nested items. */
	getStoreMenu(
		params: GetStoreMenuParams,
	): Promise<
		Result<GET_v1_shopify_store_menus_handle_Response, SocialFetchSdkError>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_shopify_store_menus_handle.path, {
			handle,
		});
		return requestJson<GET_v1_shopify_store_menus_handle_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_store_menus_handle.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a store's URL redirects. */
	listStoreRedirects(
		params: ListStoreRedirectsParams,
	): Promise<
		Result<GET_v1_shopify_store_redirects_Response, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(GET_v1_shopify_store_redirects.path, {});
		return requestJson<GET_v1_shopify_store_redirects_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_store_redirects.method,
				query: toQuery(params),
			},
		);
	}

	/** Read a store's sitemap index or one typed child sitemap. */
	listStoreSitemap(
		params: ListStoreSitemapParams,
	): Promise<
		Result<GET_v1_shopify_store_sitemap_Response, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(GET_v1_shopify_store_sitemap.path, {});
		return requestJson<GET_v1_shopify_store_sitemap_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_store_sitemap.method,
				query: toQuery(params),
			},
		);
	}

	/** List a store's products with the store's query, sort and paging. */
	listProducts(
		params: ListProductsParams,
	): Promise<Result<GET_v1_shopify_products_Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_shopify_products.path, {});
		return requestJson<GET_v1_shopify_products_Response>(this.config, path, {
			method: GET_v1_shopify_products.method,
			query: toQuery(params),
		});
	}

	/** Get up to 25 products by handle in one call. */
	getProductsBatch(
		params: GetProductsBatchParams,
	): Promise<
		Result<GET_v1_shopify_products_batch_Response, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(GET_v1_shopify_products_batch.path, {});
		return requestJson<GET_v1_shopify_products_batch_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_products_batch.method,
				query: toQuery(params),
			},
		);
	}

	/** Get one product with its variants, media and stock detail where exposed. */
	getProduct(
		params: GetProductParams,
	): Promise<
		Result<GET_v1_shopify_products_handle_Response, SocialFetchSdkError>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_shopify_products_handle.path, {
			handle,
		});
		return requestJson<GET_v1_shopify_products_handle_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_products_handle.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List the products a store recommends beside one product. */
	listProductRecommendations(
		params: ListProductRecommendationsParams,
	): Promise<
		Result<
			GET_v1_shopify_products_handle_recommendations_Response,
			SocialFetchSdkError
		>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_shopify_products_handle_recommendations.path,
			{ handle },
		);
		return requestJson<GET_v1_shopify_products_handle_recommendations_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_products_handle_recommendations.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a product's reviews from the store's review widget. */
	listProductReviews(
		params: ListProductReviewsParams,
	): Promise<
		Result<GET_v1_shopify_products_handle_reviews_Response, SocialFetchSdkError>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_shopify_products_handle_reviews.path,
			{ handle },
		);
		return requestJson<GET_v1_shopify_products_handle_reviews_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_products_handle_reviews.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Get a product's review summary and star distribution. */
	getProductReviewSummary(
		params: GetProductReviewSummaryParams,
	): Promise<
		Result<
			GET_v1_shopify_products_handle_reviews_summary_Response,
			SocialFetchSdkError
		>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_shopify_products_handle_reviews_summary.path,
			{ handle },
		);
		return requestJson<GET_v1_shopify_products_handle_reviews_summary_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_products_handle_reviews_summary.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Get merchant-exposed metafields for one product. */
	getProductMetafields(
		params: GetProductMetafieldsParams,
	): Promise<
		Result<
			GET_v1_shopify_products_handle_metafields_Response,
			SocialFetchSdkError
		>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_shopify_products_handle_metafields.path,
			{ handle },
		);
		return requestJson<GET_v1_shopify_products_handle_metafields_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_products_handle_metafields.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List per-variant pickup availability for one product. */
	listProductAvailability(
		params: ListProductAvailabilityParams,
	): Promise<
		Result<
			GET_v1_shopify_products_handle_availability_Response,
			SocialFetchSdkError
		>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_shopify_products_handle_availability.path,
			{ handle },
		);
		return requestJson<GET_v1_shopify_products_handle_availability_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_products_handle_availability.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a store's collections with descriptions, images and SEO. */
	listCollections(
		params: ListCollectionsParams,
	): Promise<Result<GET_v1_shopify_collections_Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_shopify_collections.path, {});
		return requestJson<GET_v1_shopify_collections_Response>(this.config, path, {
			method: GET_v1_shopify_collections.method,
			query: toQuery(params),
		});
	}

	/** Get one collection with its filter facets and counts. */
	getCollection(
		params: GetCollectionParams,
	): Promise<
		Result<GET_v1_shopify_collections_handle_Response, SocialFetchSdkError>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_shopify_collections_handle.path, {
			handle,
		});
		return requestJson<GET_v1_shopify_collections_handle_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_collections_handle.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List the products in a collection with filters and sorting. */
	listCollectionProducts(
		params: ListCollectionProductsParams,
	): Promise<
		Result<
			GET_v1_shopify_collections_handle_products_Response,
			SocialFetchSdkError
		>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_shopify_collections_handle_products.path,
			{ handle },
		);
		return requestJson<GET_v1_shopify_collections_handle_products_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_collections_handle_products.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Search a store's products, articles and pages. */
	search(
		params: SearchParams,
	): Promise<Result<GET_v1_shopify_search_Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_shopify_search.path, {});
		return requestJson<GET_v1_shopify_search_Response>(this.config, path, {
			method: GET_v1_shopify_search.method,
			query: toQuery(params),
		});
	}

	/** Get a store's search suggestions for a partial query. */
	suggestSearch(
		params: SuggestSearchParams,
	): Promise<
		Result<GET_v1_shopify_search_suggest_Response, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(GET_v1_shopify_search_suggest.path, {});
		return requestJson<GET_v1_shopify_search_suggest_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_search_suggest.method,
				query: toQuery(params),
			},
		);
	}

	/** List a store's pages with body HTML, summaries and SEO. */
	listPages(
		params: ListPagesParams,
	): Promise<Result<GET_v1_shopify_pages_Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_shopify_pages.path, {});
		return requestJson<GET_v1_shopify_pages_Response>(this.config, path, {
			method: GET_v1_shopify_pages.method,
			query: toQuery(params),
		});
	}

	/** Get one store page by handle. */
	getPage(
		params: GetPageParams,
	): Promise<
		Result<GET_v1_shopify_pages_handle_Response, SocialFetchSdkError>
	> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_shopify_pages_handle.path, {
			handle,
		});
		return requestJson<GET_v1_shopify_pages_handle_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_pages_handle.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a store's blogs with authors and recent articles. */
	listBlogs(
		params: ListBlogsParams,
	): Promise<Result<GET_v1_shopify_blogs_Response, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_shopify_blogs.path, {});
		return requestJson<GET_v1_shopify_blogs_Response>(this.config, path, {
			method: GET_v1_shopify_blogs.method,
			query: toQuery(params),
		});
	}

	/** List the articles in one blog. */
	listArticles(
		params: ListArticlesParams,
	): Promise<
		Result<
			GET_v1_shopify_blogs_blogHandle_articles_Response,
			SocialFetchSdkError
		>
	> {
		const { blogHandle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_shopify_blogs_blogHandle_articles.path,
			{ blogHandle },
		);
		return requestJson<GET_v1_shopify_blogs_blogHandle_articles_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_blogs_blogHandle_articles.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Get one article with its comment thread. */
	getArticle(
		params: GetArticleParams,
	): Promise<
		Result<
			GET_v1_shopify_blogs_blogHandle_articles_handle_Response,
			SocialFetchSdkError
		>
	> {
		const { blogHandle, handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_shopify_blogs_blogHandle_articles_handle.path,
			{ blogHandle, handle },
		);
		return requestJson<GET_v1_shopify_blogs_blogHandle_articles_handle_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_blogs_blogHandle_articles_handle.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a store's store-wide reviews. */
	listStoreReviews(
		params: ListStoreReviewsParams,
	): Promise<
		Result<GET_v1_shopify_store_reviews_Response, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(GET_v1_shopify_store_reviews.path, {});
		return requestJson<GET_v1_shopify_store_reviews_Response>(
			this.config,
			path,
			{
				method: GET_v1_shopify_store_reviews.method,
				query: toQuery(params),
			},
		);
	}
}

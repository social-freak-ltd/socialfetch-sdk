import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_gumroad_categories_Response,
	GET_v1_gumroad_creator_posts_Query,
	GET_v1_gumroad_creator_posts_Response,
	GET_v1_gumroad_creator_products_Query,
	GET_v1_gumroad_creator_products_Response,
	GET_v1_gumroad_creator_Query,
	GET_v1_gumroad_creator_Response,
	GET_v1_gumroad_post_comments_Query,
	GET_v1_gumroad_post_comments_Response,
	GET_v1_gumroad_post_Query,
	GET_v1_gumroad_post_Response,
	GET_v1_gumroad_product_call_slots_Query,
	GET_v1_gumroad_product_call_slots_Response,
	GET_v1_gumroad_product_details_Query,
	GET_v1_gumroad_product_details_Response,
	GET_v1_gumroad_product_Query,
	GET_v1_gumroad_product_Response,
	GET_v1_gumroad_product_related_Query,
	GET_v1_gumroad_product_related_Response,
	GET_v1_gumroad_product_reviews_Query,
	GET_v1_gumroad_product_reviews_Response,
	GET_v1_gumroad_search_Query,
	GET_v1_gumroad_search_Response,
	GET_v1_gumroad_search_suggestions_Query,
	GET_v1_gumroad_search_suggestions_Response,
	GET_v1_gumroad_tags_Query,
	GET_v1_gumroad_tags_Response,
	GET_v1_gumroad_wishlist_items_Query,
	GET_v1_gumroad_wishlist_items_Response,
	GET_v1_gumroad_wishlist_Query,
	GET_v1_gumroad_wishlist_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_gumroad_categories,
	GET_v1_gumroad_creator,
	GET_v1_gumroad_creator_posts,
	GET_v1_gumroad_creator_products,
	GET_v1_gumroad_post,
	GET_v1_gumroad_post_comments,
	GET_v1_gumroad_product,
	GET_v1_gumroad_product_call_slots,
	GET_v1_gumroad_product_details,
	GET_v1_gumroad_product_related,
	GET_v1_gumroad_product_reviews,
	GET_v1_gumroad_search,
	GET_v1_gumroad_search_suggestions,
	GET_v1_gumroad_tags,
	GET_v1_gumroad_wishlist,
	GET_v1_gumroad_wishlist_items,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined) continue;
		query[key] = Array.isArray(value)
			? value.map(String).join(",")
			: (value as string | number | boolean);
	}
	return query;
}

export type GumroadProductResponse = GET_v1_gumroad_product_Response;
export type GetGumroadProductParams = GET_v1_gumroad_product_Query;

export type GumroadProductDetailsResponse =
	GET_v1_gumroad_product_details_Response;
export type GetGumroadProductDetailsParams =
	GET_v1_gumroad_product_details_Query;

export type GumroadProductReviewsResponse =
	GET_v1_gumroad_product_reviews_Response;
export type ListGumroadProductReviewsParams =
	GET_v1_gumroad_product_reviews_Query;

export type GumroadProductRelatedResponse =
	GET_v1_gumroad_product_related_Response;
export type ListGumroadProductRelatedParams =
	GET_v1_gumroad_product_related_Query;

export type GumroadProductCallSlotsResponse =
	GET_v1_gumroad_product_call_slots_Response;
export type ListGumroadProductCallSlotsParams =
	GET_v1_gumroad_product_call_slots_Query;

export type GumroadSearchResponse = GET_v1_gumroad_search_Response;
export type SearchGumroadParams = GET_v1_gumroad_search_Query;

export type GumroadSearchSuggestionsResponse =
	GET_v1_gumroad_search_suggestions_Response;
export type ListGumroadSearchSuggestionsParams =
	GET_v1_gumroad_search_suggestions_Query;

export type GumroadCategoriesResponse = GET_v1_gumroad_categories_Response;

export type GumroadTagsResponse = GET_v1_gumroad_tags_Response;
export type SearchGumroadTagsParams = GET_v1_gumroad_tags_Query;

export type GumroadCreatorResponse = GET_v1_gumroad_creator_Response;
export type GetGumroadCreatorParams = GET_v1_gumroad_creator_Query;

export type GumroadCreatorProductsResponse =
	GET_v1_gumroad_creator_products_Response;
export type ListGumroadCreatorProductsParams =
	GET_v1_gumroad_creator_products_Query;

export type GumroadCreatorPostsResponse = GET_v1_gumroad_creator_posts_Response;
export type ListGumroadCreatorPostsParams = GET_v1_gumroad_creator_posts_Query;

export type GumroadPostResponse = GET_v1_gumroad_post_Response;
export type GetGumroadPostParams = GET_v1_gumroad_post_Query;

export type GumroadPostCommentsResponse = GET_v1_gumroad_post_comments_Response;
export type ListGumroadPostCommentsParams = GET_v1_gumroad_post_comments_Query;

export type GumroadWishlistResponse = GET_v1_gumroad_wishlist_Response;
export type GetGumroadWishlistParams = GET_v1_gumroad_wishlist_Query;

export type GumroadWishlistItemsResponse =
	GET_v1_gumroad_wishlist_items_Response;
export type ListGumroadWishlistItemsParams =
	GET_v1_gumroad_wishlist_items_Query;

/** Gumroad products, creators, reviews, posts, wishlists, categories and search. */
export class SocialFetchGumroadResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get one product by URL, creator and permalink, or bare permalink. */
	getProduct(
		params: GetGumroadProductParams,
	): Promise<Result<GumroadProductResponse, SocialFetchSdkError>> {
		return requestJson<GumroadProductResponse>(
			this.config,
			GET_v1_gumroad_product.path,
			{
				method: GET_v1_gumroad_product.method,
				query: toQuery(params),
			},
		);
	}

	/** Get the page-only details of a product: files, previews, bundle items and pay-what-you-want amounts. */
	getProductDetails(
		params: GetGumroadProductDetailsParams,
	): Promise<Result<GumroadProductDetailsResponse, SocialFetchSdkError>> {
		return requestJson<GumroadProductDetailsResponse>(
			this.config,
			GET_v1_gumroad_product_details.path,
			{
				method: GET_v1_gumroad_product_details.method,
				query: toQuery(params),
			},
		);
	}

	/** List a product's written reviews, 10 per page. */
	listProductReviews(
		params: ListGumroadProductReviewsParams,
	): Promise<Result<GumroadProductReviewsResponse, SocialFetchSdkError>> {
		return requestJson<GumroadProductReviewsResponse>(
			this.config,
			GET_v1_gumroad_product_reviews.path,
			{
				method: GET_v1_gumroad_product_reviews.method,
				query: toQuery(params),
			},
		);
	}

	/** List products bought with one or more products, up to 100. */
	listProductRelated(
		params: ListGumroadProductRelatedParams,
	): Promise<Result<GumroadProductRelatedResponse, SocialFetchSdkError>> {
		return requestJson<GumroadProductRelatedResponse>(
			this.config,
			GET_v1_gumroad_product_related.path,
			{
				method: GET_v1_gumroad_product_related.method,
				query: toQuery(params),
			},
		);
	}

	/** List a call product's open availability slots. */
	listProductCallSlots(
		params: ListGumroadProductCallSlotsParams,
	): Promise<Result<GumroadProductCallSlotsResponse, SocialFetchSdkError>> {
		return requestJson<GumroadProductCallSlotsResponse>(
			this.config,
			GET_v1_gumroad_product_call_slots.path,
			{
				method: GET_v1_gumroad_product_call_slots.method,
				query: toQuery(params),
			},
		);
	}

	/** Search the marketplace by text, sort, category, tags, file types, price, rating and attributes. */
	search(
		params: SearchGumroadParams = {},
	): Promise<Result<GumroadSearchResponse, SocialFetchSdkError>> {
		return requestJson<GumroadSearchResponse>(
			this.config,
			GET_v1_gumroad_search.path,
			{
				method: GET_v1_gumroad_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Read autocomplete product suggestions; an empty query returns trending products. */
	listSearchSuggestions(
		params: ListGumroadSearchSuggestionsParams = {},
	): Promise<Result<GumroadSearchSuggestionsResponse, SocialFetchSdkError>> {
		return requestJson<GumroadSearchSuggestionsResponse>(
			this.config,
			GET_v1_gumroad_search_suggestions.path,
			{
				method: GET_v1_gumroad_search_suggestions.method,
				query: toQuery(params),
			},
		);
	}

	/** List the Discover category tree with ids, slugs, parents and search paths. */
	listCategories(): Promise<
		Result<GumroadCategoriesResponse, SocialFetchSdkError>
	> {
		return requestJson<GumroadCategoriesResponse>(
			this.config,
			GET_v1_gumroad_categories.path,
			{ method: GET_v1_gumroad_categories.method },
		);
	}

	/** Search tag names by prefix, or list the most used tags. */
	searchTags(
		params: SearchGumroadTagsParams = {},
	): Promise<Result<GumroadTagsResponse, SocialFetchSdkError>> {
		return requestJson<GumroadTagsResponse>(
			this.config,
			GET_v1_gumroad_tags.path,
			{
				method: GET_v1_gumroad_tags.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a creator's profile, socials, reputation, tabs and sections. */
	getCreator(
		params: GetGumroadCreatorParams,
	): Promise<Result<GumroadCreatorResponse, SocialFetchSdkError>> {
		return requestJson<GumroadCreatorResponse>(
			this.config,
			GET_v1_gumroad_creator.path,
			{
				method: GET_v1_gumroad_creator.method,
				query: toQuery(params),
			},
		);
	}

	/** List a creator's products across their profile sections. */
	listCreatorProducts(
		params: ListGumroadCreatorProductsParams,
	): Promise<Result<GumroadCreatorProductsResponse, SocialFetchSdkError>> {
		return requestJson<GumroadCreatorProductsResponse>(
			this.config,
			GET_v1_gumroad_creator_products.path,
			{
				method: GET_v1_gumroad_creator_products.method,
				query: toQuery(params),
			},
		);
	}

	/** List every post a creator's profile exposes. */
	listCreatorPosts(
		params: ListGumroadCreatorPostsParams,
	): Promise<Result<GumroadCreatorPostsResponse, SocialFetchSdkError>> {
		return requestJson<GumroadCreatorPostsResponse>(
			this.config,
			GET_v1_gumroad_creator_posts.path,
			{
				method: GET_v1_gumroad_creator_posts.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a creator post with its HTML body, recent posts and first comments page. */
	getPost(
		params: GetGumroadPostParams,
	): Promise<Result<GumroadPostResponse, SocialFetchSdkError>> {
		return requestJson<GumroadPostResponse>(
			this.config,
			GET_v1_gumroad_post.path,
			{
				method: GET_v1_gumroad_post.method,
				query: toQuery(params),
			},
		);
	}

	/** Page a post's comments, 20 top-level comments per page. */
	listPostComments(
		params: ListGumroadPostCommentsParams,
	): Promise<Result<GumroadPostCommentsResponse, SocialFetchSdkError>> {
		return requestJson<GumroadPostCommentsResponse>(
			this.config,
			GET_v1_gumroad_post_comments.path,
			{
				method: GET_v1_gumroad_post_comments.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a public wishlist with its owner and first 20 items. */
	getWishlist(
		params: GetGumroadWishlistParams,
	): Promise<Result<GumroadWishlistResponse, SocialFetchSdkError>> {
		return requestJson<GumroadWishlistResponse>(
			this.config,
			GET_v1_gumroad_wishlist.path,
			{
				method: GET_v1_gumroad_wishlist.method,
				query: toQuery(params),
			},
		);
	}

	/** Page a public wishlist's items, 20 per page. */
	listWishlistItems(
		params: ListGumroadWishlistItemsParams,
	): Promise<Result<GumroadWishlistItemsResponse, SocialFetchSdkError>> {
		return requestJson<GumroadWishlistItemsResponse>(
			this.config,
			GET_v1_gumroad_wishlist_items.path,
			{
				method: GET_v1_gumroad_wishlist_items.method,
				query: toQuery(params),
			},
		);
	}
}

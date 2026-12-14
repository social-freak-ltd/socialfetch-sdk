import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_product_hunt_categories_slug_PathParams,
	GET_v1_product_hunt_categories_slug_Query,
	GET_v1_product_hunt_categories_slug_Response,
	GET_v1_product_hunt_launches_Query,
	GET_v1_product_hunt_launches_Response,
	GET_v1_product_hunt_leaderboard_Query,
	GET_v1_product_hunt_leaderboard_Response,
	GET_v1_product_hunt_posts_Query,
	GET_v1_product_hunt_posts_Response,
	GET_v1_product_hunt_posts_slug_comments_PathParams,
	GET_v1_product_hunt_posts_slug_comments_Query,
	GET_v1_product_hunt_posts_slug_comments_Response,
	GET_v1_product_hunt_posts_slug_PathParams,
	GET_v1_product_hunt_posts_slug_Response,
	GET_v1_product_hunt_products_slug_PathParams,
	GET_v1_product_hunt_products_slug_Response,
	GET_v1_product_hunt_products_slug_reviews_PathParams,
	GET_v1_product_hunt_products_slug_reviews_Query,
	GET_v1_product_hunt_products_slug_reviews_Response,
	GET_v1_product_hunt_search_Query,
	GET_v1_product_hunt_search_Response,
	GET_v1_product_hunt_topics_Query,
	GET_v1_product_hunt_topics_Response,
	GET_v1_product_hunt_topics_slug_PathParams,
	GET_v1_product_hunt_topics_slug_posts_PathParams,
	GET_v1_product_hunt_topics_slug_posts_Query,
	GET_v1_product_hunt_topics_slug_posts_Response,
	GET_v1_product_hunt_topics_slug_Response,
	GET_v1_product_hunt_users_username_PathParams,
	GET_v1_product_hunt_users_username_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_product_hunt_categories_slug,
	GET_v1_product_hunt_launches,
	GET_v1_product_hunt_leaderboard,
	GET_v1_product_hunt_posts,
	GET_v1_product_hunt_posts_slug,
	GET_v1_product_hunt_posts_slug_comments,
	GET_v1_product_hunt_products_slug,
	GET_v1_product_hunt_products_slug_reviews,
	GET_v1_product_hunt_search,
	GET_v1_product_hunt_topics,
	GET_v1_product_hunt_topics_slug,
	GET_v1_product_hunt_topics_slug_posts,
	GET_v1_product_hunt_users_username,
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

export type ProductHuntPostsResponse = GET_v1_product_hunt_posts_Response;
export type ListProductHuntPostsParams = GET_v1_product_hunt_posts_Query;

export type ProductHuntProductResponse =
	GET_v1_product_hunt_products_slug_Response;
export type GetProductHuntProductParams =
	GET_v1_product_hunt_products_slug_PathParams;

export type ProductHuntProductReviewsResponse =
	GET_v1_product_hunt_products_slug_reviews_Response;
export type ListProductHuntProductReviewsParams =
	GET_v1_product_hunt_products_slug_reviews_PathParams &
		GET_v1_product_hunt_products_slug_reviews_Query;

export type ProductHuntPostResponse = GET_v1_product_hunt_posts_slug_Response;
export type GetProductHuntPostParams =
	GET_v1_product_hunt_posts_slug_PathParams;

export type ProductHuntPostCommentsResponse =
	GET_v1_product_hunt_posts_slug_comments_Response;
export type ListProductHuntPostCommentsParams =
	GET_v1_product_hunt_posts_slug_comments_PathParams &
		GET_v1_product_hunt_posts_slug_comments_Query;

export type ProductHuntUserResponse =
	GET_v1_product_hunt_users_username_Response;
export type GetProductHuntUserParams =
	GET_v1_product_hunt_users_username_PathParams;

/** One of a user's post lists; the generated aliases are regenerated later. */
export type ProductHuntUserPostsResponse = {
	lookupStatus: "found" | "not_found";
	username: string;
	kind: "made" | "submitted" | "voted";
	posts: { id: string; slug: string; name: string }[];
	totalCount: number;
	page: { hasMore: boolean; nextCursor: string | null };
};
export type ListProductHuntUserPostsParams = {
	username: string;
	kind: "made" | "submitted" | "voted";
	cursor?: string;
};

export type ProductHuntSearchResponse = GET_v1_product_hunt_search_Response & {
	type?: "all" | "product" | "user" | "post" | "topic" | "category";
	totalCount?: number;
	page?: { hasMore: boolean; nextCursor: string | null };
};
export type SearchProductHuntParams = GET_v1_product_hunt_search_Query & {
	type?: "all" | "product" | "user" | "post" | "topic" | "category";
	cursor?: string;
};

export type ProductHuntLaunchesResponse = GET_v1_product_hunt_launches_Response;
export type ListProductHuntLaunchesParams = GET_v1_product_hunt_launches_Query;

export type ProductHuntLeaderboardResponse =
	GET_v1_product_hunt_leaderboard_Response;
export type ListProductHuntLeaderboardParams =
	GET_v1_product_hunt_leaderboard_Query;

export type ProductHuntTopicsResponse = GET_v1_product_hunt_topics_Response;
export type ListProductHuntTopicsParams = GET_v1_product_hunt_topics_Query;

export type ProductHuntTopicResponse = GET_v1_product_hunt_topics_slug_Response;
export type GetProductHuntTopicParams =
	GET_v1_product_hunt_topics_slug_PathParams;

export type ProductHuntTopicPostsResponse =
	GET_v1_product_hunt_topics_slug_posts_Response;
export type ListProductHuntTopicPostsParams =
	GET_v1_product_hunt_topics_slug_posts_PathParams &
		GET_v1_product_hunt_topics_slug_posts_Query;

export type ProductHuntCategoryResponse =
	GET_v1_product_hunt_categories_slug_Response;
export type GetProductHuntCategoryParams =
	GET_v1_product_hunt_categories_slug_PathParams &
		GET_v1_product_hunt_categories_slug_Query;

/** Product Hunt posts, products, launches, leaderboards, comments, reviews, topics and users. */
export class SocialFetchProductHuntResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** List the current most-active posts, optionally for one topic. */
	listPosts(
		params: ListProductHuntPostsParams = {},
	): Promise<Result<ProductHuntPostsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_product_hunt_posts.path, {});
		return requestJson<ProductHuntPostsResponse>(this.config, path, {
			method: GET_v1_product_hunt_posts.method,
			query: toQuery(params),
		});
	}

	/** Get one product by slug. */
	getProduct(
		params: GetProductHuntProductParams,
	): Promise<Result<ProductHuntProductResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_product_hunt_products_slug.path, {
			slug: params.slug,
		});
		return requestJson<ProductHuntProductResponse>(this.config, path, {
			method: GET_v1_product_hunt_products_slug.method,
		});
	}

	/** List a product's reviews, ordered and cursor-paged. */
	listProductReviews(
		params: ListProductHuntProductReviewsParams,
	): Promise<Result<ProductHuntProductReviewsResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_product_hunt_products_slug_reviews.path,
			{ slug },
		);
		return requestJson<ProductHuntProductReviewsResponse>(this.config, path, {
			method: GET_v1_product_hunt_products_slug_reviews.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one post by slug. */
	getPost(
		params: GetProductHuntPostParams,
	): Promise<Result<ProductHuntPostResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_product_hunt_posts_slug.path, {
			slug: params.slug,
		});
		return requestJson<ProductHuntPostResponse>(this.config, path, {
			method: GET_v1_product_hunt_posts_slug.method,
		});
	}

	/** List a post's comment threads, cursor-paged. */
	listPostComments(
		params: ListProductHuntPostCommentsParams,
	): Promise<Result<ProductHuntPostCommentsResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_product_hunt_posts_slug_comments.path,
			{ slug },
		);
		return requestJson<ProductHuntPostCommentsResponse>(this.config, path, {
			method: GET_v1_product_hunt_posts_slug_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one user by username. */
	getUser(
		params: GetProductHuntUserParams,
	): Promise<Result<ProductHuntUserResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_product_hunt_users_username.path,
			{ username: params.username },
		);
		return requestJson<ProductHuntUserResponse>(this.config, path, {
			method: GET_v1_product_hunt_users_username.method,
		});
	}

	/** Page one of a user's made, submitted or voted posts. */
	listUserPosts(
		params: ListProductHuntUserPostsParams,
	): Promise<Result<ProductHuntUserPostsResponse, SocialFetchSdkError>> {
		const path = `/v1/product-hunt/users/${encodeURIComponent(params.username)}/posts`;
		return requestJson<ProductHuntUserPostsResponse>(this.config, path, {
			method: "GET",
			query: toQuery({ kind: params.kind, cursor: params.cursor }),
		});
	}

	/** Search Product Hunt across products, users, posts, topics and categories. */
	search(
		params: SearchProductHuntParams,
	): Promise<Result<ProductHuntSearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_product_hunt_search.path, {});
		return requestJson<ProductHuntSearchResponse>(this.config, path, {
			method: GET_v1_product_hunt_search.method,
			query: toQuery(params),
		});
	}

	/** List launches for today or a chosen period. */
	listLaunches(
		params: ListProductHuntLaunchesParams = {},
	): Promise<Result<ProductHuntLaunchesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_product_hunt_launches.path, {});
		return requestJson<ProductHuntLaunchesResponse>(this.config, path, {
			method: GET_v1_product_hunt_launches.method,
			query: toQuery(params),
		});
	}

	/** List the leaderboard for a day, week, month or year. */
	listLeaderboard(
		params: ListProductHuntLeaderboardParams = {},
	): Promise<Result<ProductHuntLeaderboardResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_product_hunt_leaderboard.path,
			{},
		);
		return requestJson<ProductHuntLeaderboardResponse>(this.config, path, {
			method: GET_v1_product_hunt_leaderboard.method,
			query: toQuery(params),
		});
	}

	/** List the public topic directory. */
	listTopics(
		params: ListProductHuntTopicsParams = {},
	): Promise<Result<ProductHuntTopicsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_product_hunt_topics.path, {});
		return requestJson<ProductHuntTopicsResponse>(this.config, path, {
			method: GET_v1_product_hunt_topics.method,
			query: toQuery(params),
		});
	}

	/** Get one topic by slug. */
	getTopic(
		params: GetProductHuntTopicParams,
	): Promise<Result<ProductHuntTopicResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_product_hunt_topics_slug.path, {
			slug: params.slug,
		});
		return requestJson<ProductHuntTopicResponse>(this.config, path, {
			method: GET_v1_product_hunt_topics_slug.method,
		});
	}

	/** List one topic's posts, ordered and cursor-paged. */
	listTopicPosts(
		params: ListProductHuntTopicPostsParams,
	): Promise<Result<ProductHuntTopicPostsResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_product_hunt_topics_slug_posts.path,
			{ slug },
		);
		return requestJson<ProductHuntTopicPostsResponse>(this.config, path, {
			method: GET_v1_product_hunt_topics_slug_posts.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one category with its subcategories and products. */
	getCategory(
		params: GetProductHuntCategoryParams,
	): Promise<Result<ProductHuntCategoryResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_product_hunt_categories_slug.path,
			{ slug },
		);
		return requestJson<ProductHuntCategoryResponse>(this.config, path, {
			method: GET_v1_product_hunt_categories_slug.method,
			query: toQuery(queryRest),
		});
	}
}

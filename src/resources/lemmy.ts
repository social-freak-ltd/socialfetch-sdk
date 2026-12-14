import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_lemmy_comment_PathParams,
	GET_v1_lemmy_comment_Query,
	GET_v1_lemmy_comment_Response,
	GET_v1_lemmy_comments_PathParams,
	GET_v1_lemmy_comments_Query,
	GET_v1_lemmy_comments_Response,
	GET_v1_lemmy_communities_PathParams,
	GET_v1_lemmy_communities_Query,
	GET_v1_lemmy_communities_Response,
	GET_v1_lemmy_community_PathParams,
	GET_v1_lemmy_community_Query,
	GET_v1_lemmy_community_Response,
	GET_v1_lemmy_instance_PathParams,
	GET_v1_lemmy_instance_Query,
	GET_v1_lemmy_instance_Response,
	GET_v1_lemmy_instances_PathParams,
	GET_v1_lemmy_instances_Query,
	GET_v1_lemmy_instances_Response,
	GET_v1_lemmy_modlog_PathParams,
	GET_v1_lemmy_modlog_Query,
	GET_v1_lemmy_modlog_Response,
	GET_v1_lemmy_post_comments_PathParams,
	GET_v1_lemmy_post_comments_Query,
	GET_v1_lemmy_post_comments_Response,
	GET_v1_lemmy_post_PathParams,
	GET_v1_lemmy_post_Query,
	GET_v1_lemmy_post_Response,
	GET_v1_lemmy_posts_PathParams,
	GET_v1_lemmy_posts_Query,
	GET_v1_lemmy_posts_Response,
	GET_v1_lemmy_search_PathParams,
	GET_v1_lemmy_search_Query,
	GET_v1_lemmy_search_Response,
	GET_v1_lemmy_user_comments_PathParams,
	GET_v1_lemmy_user_comments_Query,
	GET_v1_lemmy_user_comments_Response,
	GET_v1_lemmy_user_PathParams,
	GET_v1_lemmy_user_posts_PathParams,
	GET_v1_lemmy_user_posts_Query,
	GET_v1_lemmy_user_posts_Response,
	GET_v1_lemmy_user_Query,
	GET_v1_lemmy_user_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_lemmy_comment,
	GET_v1_lemmy_comments,
	GET_v1_lemmy_communities,
	GET_v1_lemmy_community,
	GET_v1_lemmy_instance,
	GET_v1_lemmy_instances,
	GET_v1_lemmy_modlog,
	GET_v1_lemmy_post,
	GET_v1_lemmy_post_comments,
	GET_v1_lemmy_posts,
	GET_v1_lemmy_search,
	GET_v1_lemmy_user,
	GET_v1_lemmy_user_comments,
	GET_v1_lemmy_user_posts,
} from "../generated/operation-registry.generated.js";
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

export type LemmyInstanceResponse = GET_v1_lemmy_instance_Response;
export type GetLemmyInstanceParams = GET_v1_lemmy_instance_PathParams &
	GET_v1_lemmy_instance_Query;

export type LemmyInstancesResponse = GET_v1_lemmy_instances_Response;
export type ListLemmyInstancesParams = GET_v1_lemmy_instances_PathParams &
	GET_v1_lemmy_instances_Query;

export type LemmyCommunitiesResponse = GET_v1_lemmy_communities_Response;
export type ListLemmyCommunitiesParams = GET_v1_lemmy_communities_PathParams &
	GET_v1_lemmy_communities_Query;

export type LemmyCommunityResponse = GET_v1_lemmy_community_Response;
export type GetLemmyCommunityParams = GET_v1_lemmy_community_PathParams &
	GET_v1_lemmy_community_Query;

export type LemmyPostsResponse = GET_v1_lemmy_posts_Response;
export type ListLemmyPostsParams = GET_v1_lemmy_posts_PathParams &
	GET_v1_lemmy_posts_Query;

export type LemmyPostResponse = GET_v1_lemmy_post_Response;
export type GetLemmyPostParams = GET_v1_lemmy_post_PathParams &
	GET_v1_lemmy_post_Query;

export type LemmyPostCommentsResponse = GET_v1_lemmy_post_comments_Response;
export type ListLemmyPostCommentsParams =
	GET_v1_lemmy_post_comments_PathParams & GET_v1_lemmy_post_comments_Query;

export type LemmyCommentsResponse = GET_v1_lemmy_comments_Response;
export type ListLemmyCommentsParams = GET_v1_lemmy_comments_PathParams &
	GET_v1_lemmy_comments_Query;

export type LemmyCommentResponse = GET_v1_lemmy_comment_Response;
export type GetLemmyCommentParams = GET_v1_lemmy_comment_PathParams &
	GET_v1_lemmy_comment_Query;

export type LemmyUserResponse = GET_v1_lemmy_user_Response;
export type GetLemmyUserParams = GET_v1_lemmy_user_PathParams &
	GET_v1_lemmy_user_Query;

export type LemmyUserPostsResponse = GET_v1_lemmy_user_posts_Response;
export type ListLemmyUserPostsParams = GET_v1_lemmy_user_posts_PathParams &
	GET_v1_lemmy_user_posts_Query;

export type LemmyUserCommentsResponse = GET_v1_lemmy_user_comments_Response;
export type ListLemmyUserCommentsParams =
	GET_v1_lemmy_user_comments_PathParams & GET_v1_lemmy_user_comments_Query;

export type LemmySearchResponse = GET_v1_lemmy_search_Response;
export type SearchLemmyParams = GET_v1_lemmy_search_PathParams &
	GET_v1_lemmy_search_Query;

export type LemmyModlogResponse = GET_v1_lemmy_modlog_Response;
export type ListLemmyModlogParams = GET_v1_lemmy_modlog_PathParams &
	GET_v1_lemmy_modlog_Query;

/** Lemmy: instances, communities, posts, comments, users, search and moderation logs. */
export class SocialFetchLemmyResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get an instance's site object and NodeInfo. */
	getInstance(
		params: GetLemmyInstanceParams,
	): Promise<Result<LemmyInstanceResponse, SocialFetchSdkError>> {
		return requestJson<LemmyInstanceResponse>(
			this.config,
			GET_v1_lemmy_instance.path,
			{
				method: GET_v1_lemmy_instance.method,
				query: toQuery(params),
			},
		);
	}

	/** List the domains in an instance's federation table or block list. */
	listInstances(
		params: ListLemmyInstancesParams,
	): Promise<Result<LemmyInstancesResponse, SocialFetchSdkError>> {
		return requestJson<LemmyInstancesResponse>(
			this.config,
			GET_v1_lemmy_instances.path,
			{
				method: GET_v1_lemmy_instances.method,
				query: toQuery(params),
			},
		);
	}

	/** List the communities an instance knows. */
	listCommunities(
		params: ListLemmyCommunitiesParams,
	): Promise<Result<LemmyCommunitiesResponse, SocialFetchSdkError>> {
		return requestJson<LemmyCommunitiesResponse>(
			this.config,
			GET_v1_lemmy_communities.path,
			{
				method: GET_v1_lemmy_communities.method,
				query: toQuery(params),
			},
		);
	}

	/** Get one community by name or id. */
	getCommunity(
		params: GetLemmyCommunityParams,
	): Promise<Result<LemmyCommunityResponse, SocialFetchSdkError>> {
		return requestJson<LemmyCommunityResponse>(
			this.config,
			GET_v1_lemmy_community.path,
			{
				method: GET_v1_lemmy_community.method,
				query: toQuery(params),
			},
		);
	}

	/** List posts for an instance or one community. */
	listPosts(
		params: ListLemmyPostsParams,
	): Promise<Result<LemmyPostsResponse, SocialFetchSdkError>> {
		return requestJson<LemmyPostsResponse>(
			this.config,
			GET_v1_lemmy_posts.path,
			{
				method: GET_v1_lemmy_posts.method,
				query: toQuery(params),
			},
		);
	}

	/** Get one post by id or by one of its comment ids. */
	getPost(
		params: GetLemmyPostParams,
	): Promise<Result<LemmyPostResponse, SocialFetchSdkError>> {
		return requestJson<LemmyPostResponse>(this.config, GET_v1_lemmy_post.path, {
			method: GET_v1_lemmy_post.method,
			query: toQuery(params),
		});
	}

	/** List a post's comments or the replies to one comment. */
	listPostComments(
		params: ListLemmyPostCommentsParams,
	): Promise<Result<LemmyPostCommentsResponse, SocialFetchSdkError>> {
		return requestJson<LemmyPostCommentsResponse>(
			this.config,
			GET_v1_lemmy_post_comments.path,
			{
				method: GET_v1_lemmy_post_comments.method,
				query: toQuery(params),
			},
		);
	}

	/** List the latest comments on an instance or in one community. */
	listComments(
		params: ListLemmyCommentsParams,
	): Promise<Result<LemmyCommentsResponse, SocialFetchSdkError>> {
		return requestJson<LemmyCommentsResponse>(
			this.config,
			GET_v1_lemmy_comments.path,
			{
				method: GET_v1_lemmy_comments.method,
				query: toQuery(params),
			},
		);
	}

	/** Get one comment by id. */
	getComment(
		params: GetLemmyCommentParams,
	): Promise<Result<LemmyCommentResponse, SocialFetchSdkError>> {
		return requestJson<LemmyCommentResponse>(
			this.config,
			GET_v1_lemmy_comment.path,
			{
				method: GET_v1_lemmy_comment.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a user profile, with their newest post and comment. */
	getUser(
		params: GetLemmyUserParams,
	): Promise<Result<LemmyUserResponse, SocialFetchSdkError>> {
		return requestJson<LemmyUserResponse>(this.config, GET_v1_lemmy_user.path, {
			method: GET_v1_lemmy_user.method,
			query: toQuery(params),
		});
	}

	/** List a user's posts. */
	listUserPosts(
		params: ListLemmyUserPostsParams,
	): Promise<Result<LemmyUserPostsResponse, SocialFetchSdkError>> {
		return requestJson<LemmyUserPostsResponse>(
			this.config,
			GET_v1_lemmy_user_posts.path,
			{
				method: GET_v1_lemmy_user_posts.method,
				query: toQuery(params),
			},
		);
	}

	/** List a user's comments. */
	listUserComments(
		params: ListLemmyUserCommentsParams,
	): Promise<Result<LemmyUserCommentsResponse, SocialFetchSdkError>> {
		return requestJson<LemmyUserCommentsResponse>(
			this.config,
			GET_v1_lemmy_user_comments.path,
			{
				method: GET_v1_lemmy_user_comments.method,
				query: toQuery(params),
			},
		);
	}

	/** Search posts, comments, communities, users or an exact URL. */
	search(
		params: SearchLemmyParams,
	): Promise<Result<LemmySearchResponse, SocialFetchSdkError>> {
		return requestJson<LemmySearchResponse>(
			this.config,
			GET_v1_lemmy_search.path,
			{
				method: GET_v1_lemmy_search.method,
				query: toQuery(params),
			},
		);
	}

	/** List the public moderation log by kind or community. */
	listModlog(
		params: ListLemmyModlogParams,
	): Promise<Result<LemmyModlogResponse, SocialFetchSdkError>> {
		return requestJson<LemmyModlogResponse>(
			this.config,
			GET_v1_lemmy_modlog.path,
			{
				method: GET_v1_lemmy_modlog.method,
				query: toQuery(params),
			},
		);
	}
}

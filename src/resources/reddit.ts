import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_reddit_posts_comments_Query,
	GET_v1_reddit_posts_comments_Response,
	GET_v1_reddit_posts_Query,
	GET_v1_reddit_posts_Response,
	GET_v1_reddit_posts_transcript_Query,
	GET_v1_reddit_posts_transcript_Response,
	GET_v1_reddit_search_Query,
	GET_v1_reddit_search_Response,
	GET_v1_reddit_subreddits_Query,
	GET_v1_reddit_subreddits_Response,
	GET_v1_reddit_subreddits_search_Query,
	GET_v1_reddit_subreddits_search_Response,
	GET_v1_reddit_subreddits_subreddit_posts_PathParams,
	GET_v1_reddit_subreddits_subreddit_posts_Query,
	GET_v1_reddit_subreddits_subreddit_posts_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_reddit_posts,
	GET_v1_reddit_posts_comments,
	GET_v1_reddit_posts_transcript,
	GET_v1_reddit_search,
	GET_v1_reddit_subreddits,
	GET_v1_reddit_subreddits_search,
	GET_v1_reddit_subreddits_subreddit_posts,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type RedditSearchResponse = GET_v1_reddit_search_Response;
export type SearchRedditParams = GET_v1_reddit_search_Query;
export type RedditSubredditResponse = GET_v1_reddit_subreddits_Response;

type RequireAtLeastOne<T, Keys extends keyof T = keyof T> = Omit<T, Keys> &
	{
		[K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>>;
	}[Keys];

export type GetRedditSubredditParams = RequireAtLeastOne<
	GET_v1_reddit_subreddits_Query,
	"subreddit" | "url"
>;

export type RedditSubredditPostsResponse =
	GET_v1_reddit_subreddits_subreddit_posts_Response;
export type ListRedditSubredditPostsParams =
	GET_v1_reddit_subreddits_subreddit_posts_PathParams &
		GET_v1_reddit_subreddits_subreddit_posts_Query;

export type RedditSubredditSearchResponse =
	GET_v1_reddit_subreddits_search_Response;
export type SearchRedditSubredditParams = GET_v1_reddit_subreddits_search_Query;

export type RedditPostResponse = GET_v1_reddit_posts_Response;
export type GetRedditPostParams = GET_v1_reddit_posts_Query;

export type RedditPostCommentsResponse = GET_v1_reddit_posts_comments_Response;
export type ListRedditPostCommentsParams = GET_v1_reddit_posts_comments_Query;

export type RedditPostTranscriptResponse =
	GET_v1_reddit_posts_transcript_Response;
export type GetRedditPostTranscriptParams =
	GET_v1_reddit_posts_transcript_Query;

export class SocialFetchRedditResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	search(
		params: SearchRedditParams,
	): Promise<Result<RedditSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<RedditSearchResponse>(
			this.config,
			GET_v1_reddit_search.path,
			{
				method: GET_v1_reddit_search.method,
				query,
			},
		);
	}

	getSubreddit(
		params: GetRedditSubredditParams,
	): Promise<Result<RedditSubredditResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<RedditSubredditResponse>(
			this.config,
			GET_v1_reddit_subreddits.path,
			{
				method: GET_v1_reddit_subreddits.method,
				query,
			},
		);
	}

	listSubredditPosts(
		params: ListRedditSubredditPostsParams,
	): Promise<Result<RedditSubredditPostsResponse, SocialFetchSdkError>> {
		const { subreddit, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_reddit_subreddits_subreddit_posts.path,
			{ subreddit },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<RedditSubredditPostsResponse>(this.config, path, {
			method: GET_v1_reddit_subreddits_subreddit_posts.method,
			query,
		});
	}

	getPost(
		params: GetRedditPostParams,
	): Promise<Result<RedditPostResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<RedditPostResponse>(
			this.config,
			GET_v1_reddit_posts.path,
			{
				method: GET_v1_reddit_posts.method,
				query,
			},
		);
	}

	listPostComments(
		params: ListRedditPostCommentsParams,
	): Promise<Result<RedditPostCommentsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<RedditPostCommentsResponse>(
			this.config,
			GET_v1_reddit_posts_comments.path,
			{
				method: GET_v1_reddit_posts_comments.method,
				query,
			},
		);
	}

	getPostTranscript(
		params: GetRedditPostTranscriptParams,
	): Promise<Result<RedditPostTranscriptResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<RedditPostTranscriptResponse>(
			this.config,
			GET_v1_reddit_posts_transcript.path,
			{
				method: GET_v1_reddit_posts_transcript.method,
				query,
			},
		);
	}

	searchSubreddit(
		params: SearchRedditSubredditParams,
	): Promise<Result<RedditSubredditSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<RedditSubredditSearchResponse>(
			this.config,
			GET_v1_reddit_subreddits_search.path,
			{
				method: GET_v1_reddit_subreddits_search.method,
				query,
			},
		);
	}
}

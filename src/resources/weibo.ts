import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

/** The success envelope every Weibo endpoint answers with. */
type WeiboEnvelope<T> = {
	data: T;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type WeiboRecord = Record<string, unknown>;

/**
 * The page block of a Weibo list. Weibo shows the first page only, so `hasMore` is always false;
 * `truncated` says whether the list goes on past it and `total` how many rows it has in all.
 */
type WeiboPage = {
	hasMore: boolean;
	nextCursor: string | null;
	truncated: boolean;
	total: number | null;
};

type WeiboListStatus = "found" | "empty";

export type WeiboProfileResponse = WeiboEnvelope<{
	lookupStatus: "found" | "not_found";
	profile: WeiboRecord | null;
}>;
/** `profileId` is the account id (the digits in weibo.com/u/1195230310), a profile link or the screen name (handle). */
export type GetWeiboProfileParams = { profileId: string };

export type WeiboProfilePostsResponse = WeiboEnvelope<{
	/** `not_found` only for a screen name nobody has. */
	lookupStatus: WeiboListStatus | "not_found";
	posts: WeiboRecord[];
	page: WeiboPage;
}>;
export type ListWeiboProfilePostsParams = { profileId: string };

export type WeiboPostResponse = WeiboEnvelope<{
	lookupStatus: "found" | "not_found";
	post: WeiboRecord | null;
}>;
/** `postId` is the 16-digit id, the short code (as in weibo.com/1195230310/Rrookh8wG) or a post link. */
export type GetWeiboPostParams = { postId: string };

export type WeiboPostCommentsResponse = WeiboEnvelope<{
	lookupStatus: WeiboListStatus;
	comments: WeiboRecord[];
	page: WeiboPage;
}>;
export type ListWeiboPostCommentsParams = { postId: string };

export type WeiboCommentRepliesResponse = WeiboEnvelope<{
	lookupStatus: WeiboListStatus;
	comment: WeiboRecord | null;
	replies: WeiboRecord[];
	page: WeiboPage;
}>;
/** `commentId` is a comment's `id` from the comments endpoint. */
export type ListWeiboCommentRepliesParams = { commentId: string };

type WeiboSearchPostsSort = "top" | "recent";
export type WeiboSearchPostsResponse = WeiboEnvelope<{
	lookupStatus: WeiboListStatus;
	query: string;
	sort: WeiboSearchPostsSort;
	posts: WeiboRecord[];
	page: WeiboPage;
}>;
/** `sort` is `top` (the default, popular first) or `recent` (newest first). */
export type SearchWeiboPostsParams = {
	query: string;
	sort?: WeiboSearchPostsSort;
};

export type WeiboSearchProfilesResponse = WeiboEnvelope<{
	lookupStatus: WeiboListStatus;
	query: string;
	profiles: WeiboRecord[];
	page: WeiboPage;
}>;
export type SearchWeiboProfilesParams = { query: string };

export type WeiboTrendingResponse = WeiboEnvelope<{
	trends: WeiboRecord[];
}>;

/** Weibo: account profiles and posts, single posts, comments and replies, search and the hot-search list. */
export class SocialFetchWeiboResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get an account by id, profile link or screen name, with its bio, verification and counts. */
	getProfile(
		params: GetWeiboProfileParams,
	): Promise<Result<WeiboProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/weibo/profiles/{profileId}", {
			profileId: params.profileId,
		});
		return requestJson<WeiboProfileResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** List an account's newest posts, about 10. */
	listProfilePosts(
		params: ListWeiboProfilePostsParams,
	): Promise<Result<WeiboProfilePostsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/weibo/profiles/{profileId}/posts", {
			profileId: params.profileId,
		});
		return requestJson<WeiboProfilePostsResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** Get one post by id, short code or link, with its text, media, reposted post and counts. */
	getPost(
		params: GetWeiboPostParams,
	): Promise<Result<WeiboPostResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/weibo/posts/{postId}", {
			postId: params.postId,
		});
		return requestJson<WeiboPostResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** List a post's top comments, about 20. */
	listPostComments(
		params: ListWeiboPostCommentsParams,
	): Promise<Result<WeiboPostCommentsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/weibo/posts/{postId}/comments", {
			postId: params.postId,
		});
		return requestJson<WeiboPostCommentsResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** List the replies to a comment, about 20, with the comment they answer. */
	listCommentReplies(
		params: ListWeiboCommentRepliesParams,
	): Promise<Result<WeiboCommentRepliesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			"/v1/weibo/comments/{commentId}/replies",
			{ commentId: params.commentId },
		);
		return requestJson<WeiboCommentRepliesResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** Search posts by keyword: the first page of results, popular or newest first. */
	searchPosts(
		params: SearchWeiboPostsParams,
	): Promise<Result<WeiboSearchPostsResponse, SocialFetchSdkError>> {
		return requestJson<WeiboSearchPostsResponse>(
			this.config,
			"/v1/weibo/search/posts",
			{
				method: "GET",
				query: { query: params.query, sort: params.sort },
			},
		);
	}

	/** Search accounts by name or keyword: the first page of results. */
	searchProfiles(
		params: SearchWeiboProfilesParams,
	): Promise<Result<WeiboSearchProfilesResponse, SocialFetchSdkError>> {
		return requestJson<WeiboSearchProfilesResponse>(
			this.config,
			"/v1/weibo/search/profiles",
			{
				method: "GET",
				query: { query: params.query },
			},
		);
	}

	/** List the real-time hot-search topics, about 50, with rank and heat. */
	listTrending(): Promise<Result<WeiboTrendingResponse, SocialFetchSdkError>> {
		return requestJson<WeiboTrendingResponse>(
			this.config,
			"/v1/weibo/trending",
			{ method: "GET" },
		);
	}
}

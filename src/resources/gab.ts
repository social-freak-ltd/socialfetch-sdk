import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

/** The success envelope every Gab endpoint answers with. */
type GabEnvelope<T> = {
	data: T;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type GabRecord = Record<string, unknown>;
/** `truncated` is true when the list stops before its end. */
type GabPage = {
	hasMore: boolean;
	nextCursor: string | null;
	truncated: boolean;
};

export type GabProfileResponse = GabEnvelope<{
	lookupStatus: "found" | "not_found";
	profile: GabRecord | null;
}>;
export type GetGabProfileParams = { handle: string };

export type GabProfilePostsResponse = GabEnvelope<{
	lookupStatus: "found" | "not_found" | "private";
	profile: GabRecord | null;
	posts: GabRecord[];
	/** True when the list holds only posts with photos or videos. */
	mediaOnly: boolean;
	page: GabPage;
}>;
export type ListGabProfilePostsParams = {
	handle: string;
	cursor?: string;
	includeReplies?: boolean;
	onlyMedia?: boolean;
};

export type GabPostResponse = GabEnvelope<{
	lookupStatus: "found" | "not_found";
	post: GabRecord | null;
}>;
export type GetGabPostParams = { url: string };

export type GabPostCommentsResponse = GabEnvelope<{
	lookupStatus: "found" | "not_found";
	sort: "top" | "newest" | "oldest";
	comments: GabRecord[];
	page: GabPage;
}>;
export type ListGabPostCommentsParams = {
	url: string;
	sort?: "top" | "newest" | "oldest";
	cursor?: string;
};

export type SearchGabParams = { query: string; cursor?: string };
export type GabSearchPostsResponse = GabEnvelope<{
	lookupStatus: "found";
	query: string;
	posts: GabRecord[];
	page: GabPage;
}>;
export type GabSearchProfilesResponse = GabEnvelope<{
	lookupStatus: "found";
	query: string;
	profiles: GabRecord[];
	page: GabPage;
}>;
export type GabSearchGroupsResponse = GabEnvelope<{
	lookupStatus: "found";
	query: string;
	groups: GabRecord[];
	page: GabPage;
}>;

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value as string | number | boolean;
	}
	return query;
}

/** Gab: profiles, posts, comments and search across posts, profiles and groups. */
export class SocialFetchGabResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a profile by username, with its bio, counts, badges and profile fields. */
	getProfile(
		params: GetGabProfileParams,
	): Promise<Result<GabProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/gab/profiles/{handle}", {
			handle: params.handle,
		});
		return requestJson<GabProfileResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** List an account's recent public posts, newest first, a page at a time. */
	listProfilePosts(
		params: ListGabProfilePostsParams,
	): Promise<Result<GabProfilePostsResponse, SocialFetchSdkError>> {
		const { handle, ...query } = params;
		const path = buildPathFromTemplate("/v1/gab/profiles/{handle}/posts", {
			handle,
		});
		return requestJson<GabProfilePostsResponse>(this.config, path, {
			method: "GET",
			query: toQuery(query),
		});
	}

	/** Get one post by link or id. */
	getPost(
		params: GetGabPostParams,
	): Promise<Result<GabPostResponse, SocialFetchSdkError>> {
		return requestJson<GabPostResponse>(this.config, "/v1/gab/posts", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** List the comments on a post: most liked, newest or oldest first. */
	listPostComments(
		params: ListGabPostCommentsParams,
	): Promise<Result<GabPostCommentsResponse, SocialFetchSdkError>> {
		return requestJson<GabPostCommentsResponse>(
			this.config,
			"/v1/gab/posts/comments",
			{ method: "GET", query: toQuery(params) },
		);
	}

	/** Search posts by keyword, newest first. */
	searchPosts(
		params: SearchGabParams,
	): Promise<Result<GabSearchPostsResponse, SocialFetchSdkError>> {
		return requestJson<GabSearchPostsResponse>(
			this.config,
			"/v1/gab/search/posts",
			{ method: "GET", query: toQuery(params) },
		);
	}

	/** Search profiles by name or keyword. */
	searchProfiles(
		params: SearchGabParams,
	): Promise<Result<GabSearchProfilesResponse, SocialFetchSdkError>> {
		return requestJson<GabSearchProfilesResponse>(
			this.config,
			"/v1/gab/search/profiles",
			{ method: "GET", query: toQuery(params) },
		);
	}

	/** Search groups by name or topic. */
	searchGroups(
		params: SearchGabParams,
	): Promise<Result<GabSearchGroupsResponse, SocialFetchSdkError>> {
		return requestJson<GabSearchGroupsResponse>(
			this.config,
			"/v1/gab/search/groups",
			{ method: "GET", query: toQuery(params) },
		);
	}
}

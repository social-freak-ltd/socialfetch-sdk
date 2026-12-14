import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_threads_posts_Query,
	GET_v1_threads_posts_Response,
	GET_v1_threads_profiles_handle_PathParams,
	GET_v1_threads_profiles_handle_posts_PathParams,
	GET_v1_threads_profiles_handle_posts_Query,
	GET_v1_threads_profiles_handle_posts_Response,
	GET_v1_threads_profiles_handle_Response,
	GET_v1_threads_search_Query,
	GET_v1_threads_search_Response,
	GET_v1_threads_users_search_Query,
	GET_v1_threads_users_search_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_threads_posts,
	GET_v1_threads_profiles_handle,
	GET_v1_threads_profiles_handle_posts,
	GET_v1_threads_search,
	GET_v1_threads_users_search,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type ThreadsProfileResponse = GET_v1_threads_profiles_handle_Response;
export type GetThreadsProfileParams = GET_v1_threads_profiles_handle_PathParams;
export type ThreadsProfilePostsResponse =
	GET_v1_threads_profiles_handle_posts_Response;
export type GetThreadsProfilePostsParams =
	GET_v1_threads_profiles_handle_posts_PathParams &
		GET_v1_threads_profiles_handle_posts_Query;

export type ThreadsPostResponse = GET_v1_threads_posts_Response;
export type GetThreadsPostParams = GET_v1_threads_posts_Query;

export type ThreadsSearchResponse = GET_v1_threads_search_Response;
export type SearchThreadsParams = GET_v1_threads_search_Query;

export type ThreadsUserSearchResponse = GET_v1_threads_users_search_Response;
export type GetThreadsUserSearchParams = GET_v1_threads_users_search_Query;

export class SocialFetchThreadsResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetThreadsProfileParams,
	): Promise<Result<ThreadsProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_threads_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<ThreadsProfileResponse>(this.config, path, {
			method: GET_v1_threads_profiles_handle.method,
		});
	}

	getProfilePosts(
		params: GetThreadsProfilePostsParams,
	): Promise<Result<ThreadsProfilePostsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_threads_profiles_handle_posts.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<ThreadsProfilePostsResponse>(this.config, path, {
			method: GET_v1_threads_profiles_handle_posts.method,
			query,
		});
	}

	getPost(
		params: GetThreadsPostParams,
	): Promise<Result<ThreadsPostResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_threads_posts.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<ThreadsPostResponse>(this.config, path, {
			method: GET_v1_threads_posts.method,
			query,
		});
	}

	searchUsers(
		params: GetThreadsUserSearchParams,
	): Promise<Result<ThreadsUserSearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_threads_users_search.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<ThreadsUserSearchResponse>(this.config, path, {
			method: GET_v1_threads_users_search.method,
			query,
		});
	}

	search(
		params: SearchThreadsParams,
	): Promise<Result<ThreadsSearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_threads_search.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<ThreadsSearchResponse>(this.config, path, {
			method: GET_v1_threads_search.method,
			query,
		});
	}
}

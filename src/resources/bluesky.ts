import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_bluesky_posts_Query,
	GET_v1_bluesky_posts_Response,
	GET_v1_bluesky_profiles_handle_PathParams,
	GET_v1_bluesky_profiles_handle_posts_PathParams,
	GET_v1_bluesky_profiles_handle_posts_Query,
	GET_v1_bluesky_profiles_handle_posts_Response,
	GET_v1_bluesky_profiles_handle_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_bluesky_posts,
	GET_v1_bluesky_profiles_handle,
	GET_v1_bluesky_profiles_handle_posts,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type BlueskyProfileResponse = GET_v1_bluesky_profiles_handle_Response;
export type GetBlueskyProfileParams = GET_v1_bluesky_profiles_handle_PathParams;
export type BlueskyProfilePostsResponse =
	GET_v1_bluesky_profiles_handle_posts_Response;
export type GetBlueskyProfilePostsParams =
	GET_v1_bluesky_profiles_handle_posts_PathParams &
		GET_v1_bluesky_profiles_handle_posts_Query;

export type BlueskyPostResponse = GET_v1_bluesky_posts_Response;
export type GetBlueskyPostParams = GET_v1_bluesky_posts_Query;

export class SocialFetchBlueskyResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetBlueskyProfileParams,
	): Promise<Result<BlueskyProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_bluesky_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<BlueskyProfileResponse>(this.config, path, {
			method: GET_v1_bluesky_profiles_handle.method,
		});
	}

	getProfilePosts(
		params: GetBlueskyProfilePostsParams,
	): Promise<Result<BlueskyProfilePostsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_bluesky_profiles_handle_posts.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<BlueskyProfilePostsResponse>(this.config, path, {
			method: GET_v1_bluesky_profiles_handle_posts.method,
			query,
		});
	}

	getPost(
		params: GetBlueskyPostParams,
	): Promise<Result<BlueskyPostResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_bluesky_posts.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<BlueskyPostResponse>(this.config, path, {
			method: GET_v1_bluesky_posts.method,
			query,
		});
	}
}

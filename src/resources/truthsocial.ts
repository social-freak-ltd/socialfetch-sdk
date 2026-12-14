import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_truthsocial_posts_Query,
	GET_v1_truthsocial_posts_Response,
	GET_v1_truthsocial_profiles_handle_PathParams,
	GET_v1_truthsocial_profiles_handle_posts_PathParams,
	GET_v1_truthsocial_profiles_handle_posts_Query,
	GET_v1_truthsocial_profiles_handle_posts_Response,
	GET_v1_truthsocial_profiles_handle_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_truthsocial_posts,
	GET_v1_truthsocial_profiles_handle,
	GET_v1_truthsocial_profiles_handle_posts,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type TruthSocialProfileResponse =
	GET_v1_truthsocial_profiles_handle_Response;
export type GetTruthSocialProfileParams =
	GET_v1_truthsocial_profiles_handle_PathParams;

export type TruthSocialProfilePostsResponse =
	GET_v1_truthsocial_profiles_handle_posts_Response;
export type GetTruthSocialProfilePostsParams =
	GET_v1_truthsocial_profiles_handle_posts_PathParams &
		GET_v1_truthsocial_profiles_handle_posts_Query;

export type TruthSocialPostResponse = GET_v1_truthsocial_posts_Response;
export type GetTruthSocialPostParams = GET_v1_truthsocial_posts_Query;

export class SocialFetchTruthSocialResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetTruthSocialProfileParams,
	): Promise<Result<TruthSocialProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_truthsocial_profiles_handle.path,
			{
				handle: params.handle,
			},
		);
		return requestJson<TruthSocialProfileResponse>(this.config, path, {
			method: GET_v1_truthsocial_profiles_handle.method,
		});
	}

	getProfilePosts(
		params: GetTruthSocialProfilePostsParams,
	): Promise<Result<TruthSocialProfilePostsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_truthsocial_profiles_handle_posts.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TruthSocialProfilePostsResponse>(this.config, path, {
			method: GET_v1_truthsocial_profiles_handle_posts.method,
			query,
		});
	}

	getPost(
		params: GetTruthSocialPostParams,
	): Promise<Result<TruthSocialPostResponse, SocialFetchSdkError>> {
		return requestJson<TruthSocialPostResponse>(
			this.config,
			GET_v1_truthsocial_posts.path,
			{
				method: GET_v1_truthsocial_posts.method,
				query: { url: params.url },
			},
		);
	}
}

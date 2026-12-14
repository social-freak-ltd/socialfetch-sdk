import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_snapchat_profiles_handle_PathParams,
	GET_v1_snapchat_profiles_handle_Response,
	GET_v1_snapchat_spotlights_comments_Query,
	GET_v1_snapchat_spotlights_comments_Response,
	GET_v1_snapchat_spotlights_Query,
	GET_v1_snapchat_spotlights_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_snapchat_profiles_handle,
	GET_v1_snapchat_spotlights,
	GET_v1_snapchat_spotlights_comments,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type SnapchatProfileResponse = GET_v1_snapchat_profiles_handle_Response;
export type GetSnapchatProfileParams =
	GET_v1_snapchat_profiles_handle_PathParams;

export type SnapchatSpotlightResponse = GET_v1_snapchat_spotlights_Response;
export type GetSnapchatSpotlightParams = GET_v1_snapchat_spotlights_Query;

export type SnapchatSpotlightCommentsResponse =
	GET_v1_snapchat_spotlights_comments_Response;
export type ListSnapchatSpotlightCommentsParams =
	GET_v1_snapchat_spotlights_comments_Query;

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

export class SocialFetchSnapchatResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetSnapchatProfileParams,
	): Promise<Result<SnapchatProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_snapchat_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<SnapchatProfileResponse>(this.config, path, {
			method: GET_v1_snapchat_profiles_handle.method,
		});
	}

	getSpotlight(
		params: GetSnapchatSpotlightParams,
	): Promise<Result<SnapchatSpotlightResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_snapchat_spotlights.path, {});
		return requestJson<SnapchatSpotlightResponse>(this.config, path, {
			method: GET_v1_snapchat_spotlights.method,
			query: toQuery(params),
		});
	}

	listSpotlightComments(
		params: ListSnapchatSpotlightCommentsParams,
	): Promise<Result<SnapchatSpotlightCommentsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_snapchat_spotlights_comments.path,
			{},
		);
		return requestJson<SnapchatSpotlightCommentsResponse>(this.config, path, {
			method: GET_v1_snapchat_spotlights_comments.method,
			query: toQuery(params),
		});
	}
}

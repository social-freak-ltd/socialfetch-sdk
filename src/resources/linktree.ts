import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_linktree_profiles_handle_PathParams,
	GET_v1_linktree_profiles_handle_Response,
} from "../generated/operation-aliases.generated.js";
import { GET_v1_linktree_profiles_handle } from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type LinktreeProfileResponse = GET_v1_linktree_profiles_handle_Response;
export type GetLinktreeProfileParams =
	GET_v1_linktree_profiles_handle_PathParams;

export class SocialFetchLinktreeResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetLinktreeProfileParams,
	): Promise<Result<LinktreeProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_linktree_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<LinktreeProfileResponse>(this.config, path, {
			method: GET_v1_linktree_profiles_handle.method,
		});
	}
}

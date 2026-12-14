import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { WhoamiResponse } from "../generated/operation-aliases.generated.js";
import { GET_v1_whoami } from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type { WhoamiResponse };

export class SocialFetchAuthResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	whoami(): Promise<Result<WhoamiResponse, SocialFetchSdkError>> {
		return requestJson<WhoamiResponse>(this.config, GET_v1_whoami.path, {
			method: GET_v1_whoami.method,
		});
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { BalanceResponse } from "../generated/operation-aliases.generated.js";
import { GET_v1_balance } from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type { BalanceResponse };

export class SocialFetchBillingResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getBalance(): Promise<Result<BalanceResponse, SocialFetchSdkError>> {
		return requestJson<BalanceResponse>(this.config, GET_v1_balance.path, {
			method: GET_v1_balance.method,
		});
	}
}

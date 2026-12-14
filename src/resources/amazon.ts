import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_amazon_shop_Query,
	GET_v1_amazon_shop_Response,
} from "../generated/operation-aliases.generated.js";
import { GET_v1_amazon_shop } from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type AmazonShopResponse = GET_v1_amazon_shop_Response;
export type GetAmazonShopParams = GET_v1_amazon_shop_Query;

export class SocialFetchAmazonResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getShop(
		params: GetAmazonShopParams,
	): Promise<Result<AmazonShopResponse, SocialFetchSdkError>> {
		const query: Record<string, string | undefined> = {};
		if (params.url !== undefined) query.url = params.url;
		if (params.cursor !== undefined) query.cursor = params.cursor;
		return requestJson<AmazonShopResponse>(
			this.config,
			GET_v1_amazon_shop.path,
			{
				method: GET_v1_amazon_shop.method,
				query,
			},
		);
	}
}

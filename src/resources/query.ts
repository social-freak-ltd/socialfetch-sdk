import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	POST_v1_query_search_Body,
	POST_v1_query_search_Response,
	POST_v1_query_suggest_Body,
	POST_v1_query_suggest_Response,
	POST_v1_query_validate_Body,
	POST_v1_query_validate_Response,
} from "../generated/operation-aliases.generated.js";
import {
	POST_v1_query_search,
	POST_v1_query_suggest,
	POST_v1_query_validate,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

/** Body for `POST /v1/query/validate`. */
export type ValidateQueryParams = POST_v1_query_validate_Body;

export type ValidateQueryResponse = POST_v1_query_validate_Response;

/** Body for `POST /v1/query/suggest`. */
export type SuggestQueryParams = POST_v1_query_suggest_Body;

export type SuggestQueryResponse = POST_v1_query_suggest_Response;

/** Body for `POST /v1/query/search`. */
export type SearchQueryParams = POST_v1_query_search_Body;

export type SearchQueryResponse = POST_v1_query_search_Response;

/** Options for `search`; pass a stable key to retry without being charged twice. */
export type SearchQueryOptions = {
	idempotencyKey?: string;
};

export class SocialFetchQueryResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Check, explain and plan a Boolean query. Free. */
	validate(
		body: ValidateQueryParams,
	): Promise<Result<ValidateQueryResponse, SocialFetchSdkError>> {
		return requestJson<ValidateQueryResponse>(
			this.config,
			POST_v1_query_validate.path,
			{ method: POST_v1_query_validate.method, body },
		);
	}

	/** Write a Boolean query from a plain-language description with AI. Free. */
	suggest(
		body: SuggestQueryParams,
	): Promise<Result<SuggestQueryResponse, SocialFetchSdkError>> {
		return requestJson<SuggestQueryResponse>(
			this.config,
			POST_v1_query_suggest.path,
			{ method: POST_v1_query_suggest.method, body },
		);
	}

	/**
	 * Run a Boolean query live across platforms. Charges credits, up to
	 * `maxCredits`. Pass your own `idempotencyKey` to retry safely; with no key
	 * each call is a new, charged search.
	 */
	search(
		body: SearchQueryParams,
		options?: SearchQueryOptions,
	): Promise<Result<SearchQueryResponse, SocialFetchSdkError>> {
		return requestJson<SearchQueryResponse>(
			this.config,
			POST_v1_query_search.path,
			{
				method: POST_v1_query_search.method,
				headers: {
					"Idempotency-Key": options?.idempotencyKey ?? crypto.randomUUID(),
				},
				body,
			},
		);
	}
}

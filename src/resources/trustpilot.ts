import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

/**
 * The success envelope of a Trustpilot endpoint. The `data` shapes are in the API reference.
 */
export type TrustpilotResponse = {
	data: Record<string, unknown>;
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type SearchBusinessesTrustpilotParams = {
	/** Business name, keyword or domain, e.g. `coffee` or `amazon.com`. */
	query: string;
	minTrustScore?: "3" | "4" | "4.5";
	minReviews?: "25" | "50" | "100" | "250" | "500";
	claimed?: boolean;
	location?: string;
	cursor?: string;
};

export type GetBusinessTrustpilotParams = {
	/** Trustpilot domain such as `www.amazon.com`, or the business's Trustpilot page URL. */
	domain: string;
};

export type ListBusinessReviewsTrustpilotParams = {
	/** Trustpilot domain such as `www.amazon.com`, or the business's Trustpilot page URL. */
	domain: string;
	sort?: "recency" | "relevance";
	/** Two-letter language code, e.g. `en`. */
	language?: string;
	/** Star ratings to keep, e.g. `"1,2"`, or a list such as `[1, 2]`. */
	stars?: string | readonly number[];
	date?: "last30days" | "last3months" | "last6months" | "last12months";
	query?: string;
	/** Topic id from the business's `topics`, e.g. `delivery_service`. */
	topic?: string;
	verified?: boolean;
	withReplies?: boolean;
	cursor?: string;
};

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined) continue;
		query[key] = Array.isArray(value)
			? value.join(",")
			: (value as string | number | boolean);
	}
	return query;
}

/**
 * `client.trustpilot`: Trustpilot business search, business profiles and their reviews. One method
 * per public endpoint.
 */
export class SocialFetchTrustpilotResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Search Trustpilot businesses by name, keyword or domain, with a cursor. `GET /v1/trustpilot/search`. */
	searchBusinesses(
		params: SearchBusinessesTrustpilotParams,
	): Promise<Result<TrustpilotResponse, SocialFetchSdkError>> {
		return requestJson<TrustpilotResponse>(
			this.config,
			"/v1/trustpilot/search",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}

	/** Get a business's Trustpilot profile by domain. `GET /v1/trustpilot/business`. */
	getBusiness(
		params: GetBusinessTrustpilotParams,
	): Promise<Result<TrustpilotResponse, SocialFetchSdkError>> {
		return requestJson<TrustpilotResponse>(
			this.config,
			"/v1/trustpilot/business",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}

	/** List a business's Trustpilot reviews with filters, with a cursor. `GET /v1/trustpilot/business/reviews`. */
	listBusinessReviews(
		params: ListBusinessReviewsTrustpilotParams,
	): Promise<Result<TrustpilotResponse, SocialFetchSdkError>> {
		return requestJson<TrustpilotResponse>(
			this.config,
			"/v1/trustpilot/business/reviews",
			{ query: toQuery((params ?? {}) as Record<string, unknown>) },
		);
	}
}

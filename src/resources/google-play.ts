import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

type Locale = {
	/** Two-letter storefront code, e.g. `us`. */
	country?: string;
	/** Store language, e.g. `en` or `pt-BR`. */
	language?: string;
};

/** The `{ data, meta }` envelope every Google Play route answers with. */
export type GooglePlayResponse = {
	data: Record<string, unknown> & { lookupStatus: string };
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetGooglePlayAppParams = Locale & { appId: string };
export type ListGooglePlayReviewsParams = Locale & {
	appId: string;
	sort?: "recent" | "relevant" | "rating";
	stars?: number;
	limit?: number;
	cursor?: string;
};
export type SearchGooglePlayAppsParams = Locale & {
	query: string;
	price?: "all" | "free" | "paid";
	cursor?: string;
};
export type ListGooglePlaySuggestionsParams = Locale & { query: string };
export type ListGooglePlayChartsParams = Locale & {
	chart?:
		| "top-free"
		| "top-paid"
		| "top-grossing"
		| "new-free"
		| "new-paid"
		| "trending";
	category?: string;
	limit?: number;
};
export type GetGooglePlayDeveloperParams = Locale & {
	developerId: string;
	cursor?: string;
};

function toQuery(
	params: Record<string, string | number | undefined>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value;
	}
	return query;
}

/** `client.googlePlay`: Google Play apps, reviews, charts, search, suggestions and developers. */
export class SocialFetchGooglePlayResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	private get(
		template: string,
		pathParams: Record<string, string>,
		query: Record<string, string | number | undefined> = {},
	): Promise<Result<GooglePlayResponse, SocialFetchSdkError>> {
		return requestJson<GooglePlayResponse>(
			this.config,
			buildPathFromTemplate(template, pathParams),
			{ method: "GET", query: toQuery(query) },
		);
	}

	/** Get an app's store page: ratings, installs, price, developer contacts, permissions and similar apps. */
	getApp(params: GetGooglePlayAppParams) {
		const { appId, ...query } = params;
		return this.get("/v1/google-play/apps/{appId}", { appId }, query);
	}

	/** List an app's reviews, newest or most relevant first, with a star filter and a cursor. */
	listReviews(params: ListGooglePlayReviewsParams) {
		const { appId, ...query } = params;
		return this.get("/v1/google-play/apps/{appId}/reviews", { appId }, query);
	}

	/** Get a developer and the apps they publish, with a cursor. */
	getDeveloper(params: GetGooglePlayDeveloperParams) {
		const { developerId, ...query } = params;
		return this.get(
			"/v1/google-play/developers/{developerId}",
			{ developerId },
			query,
		);
	}

	/** Search the store's apps by keyword, optionally free or paid only; pass `page.nextCursor` as `cursor` for more. */
	searchApps(params: SearchGooglePlayAppsParams) {
		return this.get("/v1/google-play/apps/search", {}, params);
	}

	/** List the searches the store suggests for the start of a query. */
	listSuggestions(params: ListGooglePlaySuggestionsParams) {
		return this.get("/v1/google-play/suggestions", {}, params);
	}

	/** List a chart: top free, paid, grossing, new or trending, in a category. */
	listCharts(params: ListGooglePlayChartsParams = {}) {
		return this.get("/v1/google-play/charts", {}, params);
	}

	/** List every category id the charts route takes. */
	listCategories() {
		return this.get("/v1/google-play/categories", {});
	}

	/** List every storefront country code. */
	listStorefronts() {
		return this.get("/v1/google-play/storefronts", {});
	}

	/** List every store language code. */
	listLanguages() {
		return this.get("/v1/google-play/languages", {});
	}
}

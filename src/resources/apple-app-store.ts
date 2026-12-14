import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_apple_app_store_apps_appId_details_PathParams,
	GET_v1_apple_app_store_apps_appId_details_Query,
	GET_v1_apple_app_store_apps_appId_details_Response,
	GET_v1_apple_app_store_apps_appId_in_app_purchases_PathParams,
	GET_v1_apple_app_store_apps_appId_in_app_purchases_Query,
	GET_v1_apple_app_store_apps_appId_in_app_purchases_Response,
	GET_v1_apple_app_store_apps_appId_PathParams,
	GET_v1_apple_app_store_apps_appId_Query,
	GET_v1_apple_app_store_apps_appId_Response,
	GET_v1_apple_app_store_apps_appId_reviews_PathParams,
	GET_v1_apple_app_store_apps_appId_reviews_Query,
	GET_v1_apple_app_store_apps_appId_reviews_Response,
	GET_v1_apple_app_store_apps_Query,
	GET_v1_apple_app_store_apps_Response,
	GET_v1_apple_app_store_apps_search_Query,
	GET_v1_apple_app_store_apps_search_Response,
	GET_v1_apple_app_store_charts_Query,
	GET_v1_apple_app_store_charts_Response,
	GET_v1_apple_app_store_developers_developerId_PathParams,
	GET_v1_apple_app_store_developers_developerId_Query,
	GET_v1_apple_app_store_developers_developerId_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_apple_app_store_apps,
	GET_v1_apple_app_store_apps_appId,
	GET_v1_apple_app_store_apps_appId_details,
	GET_v1_apple_app_store_apps_appId_in_app_purchases,
	GET_v1_apple_app_store_apps_appId_reviews,
	GET_v1_apple_app_store_apps_search,
	GET_v1_apple_app_store_charts,
	GET_v1_apple_app_store_developers_developerId,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

type QueryValue = string | number | boolean | string[] | undefined;

function toQuery<T extends object>(params: T): Record<string, QueryValue> {
	const query: Record<string, QueryValue> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) {
			query[key] = value as QueryValue;
		}
	}
	return query;
}

export type AppleAppStoreAppsResponse = GET_v1_apple_app_store_apps_Response;
export type GetAppleAppStoreAppsParams = GET_v1_apple_app_store_apps_Query;

export type AppleAppStoreAppResponse =
	GET_v1_apple_app_store_apps_appId_Response;
export type GetAppleAppStoreAppParams =
	GET_v1_apple_app_store_apps_appId_PathParams &
		GET_v1_apple_app_store_apps_appId_Query;

export type AppleAppStoreAppDetailsResponse =
	GET_v1_apple_app_store_apps_appId_details_Response;
export type GetAppleAppStoreAppDetailsParams =
	GET_v1_apple_app_store_apps_appId_details_PathParams &
		GET_v1_apple_app_store_apps_appId_details_Query;

export type AppleAppStoreReviewsResponse =
	GET_v1_apple_app_store_apps_appId_reviews_Response;
export type ListAppleAppStoreReviewsParams =
	GET_v1_apple_app_store_apps_appId_reviews_PathParams &
		GET_v1_apple_app_store_apps_appId_reviews_Query;

export type AppleAppStoreInAppPurchasesResponse =
	GET_v1_apple_app_store_apps_appId_in_app_purchases_Response;
export type ListAppleAppStoreInAppPurchasesParams =
	GET_v1_apple_app_store_apps_appId_in_app_purchases_PathParams &
		GET_v1_apple_app_store_apps_appId_in_app_purchases_Query;

export type AppleAppStoreSearchResponse =
	GET_v1_apple_app_store_apps_search_Response;
export type SearchAppleAppStoreAppsParams =
	GET_v1_apple_app_store_apps_search_Query;

export type AppleAppStoreDeveloperResponse =
	GET_v1_apple_app_store_developers_developerId_Response;
export type GetAppleAppStoreDeveloperParams =
	GET_v1_apple_app_store_developers_developerId_PathParams &
		GET_v1_apple_app_store_developers_developerId_Query;

export type AppleAppStoreChartsResponse =
	GET_v1_apple_app_store_charts_Response;
export type ListAppleAppStoreChartsParams = GET_v1_apple_app_store_charts_Query;

/** Apple App Store apps, details, reviews, in-app purchases, search, developers and charts. */
export class SocialFetchAppleAppStoreResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Look up up to 200 apps in one request, by id, bundle id or link. */
	getApps(
		params: GetAppleAppStoreAppsParams,
	): Promise<Result<AppleAppStoreAppsResponse, SocialFetchSdkError>> {
		return requestJson<AppleAppStoreAppsResponse>(
			this.config,
			GET_v1_apple_app_store_apps.path,
			{
				method: GET_v1_apple_app_store_apps.method,
				query: { ...params },
			},
		);
	}

	/** Search one storefront and return up to 200 apps, best match first. */
	searchApps(
		params: SearchAppleAppStoreAppsParams,
	): Promise<Result<AppleAppStoreSearchResponse, SocialFetchSdkError>> {
		return requestJson<AppleAppStoreSearchResponse>(
			this.config,
			GET_v1_apple_app_store_apps_search.path,
			{
				method: GET_v1_apple_app_store_apps_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Get one app by numeric id, bundle id or App Store link. */
	getApp(
		params: GetAppleAppStoreAppParams,
	): Promise<Result<AppleAppStoreAppResponse, SocialFetchSdkError>> {
		const { appId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_apple_app_store_apps_appId.path, {
			appId,
		});
		return requestJson<AppleAppStoreAppResponse>(this.config, path, {
			method: GET_v1_apple_app_store_apps_appId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get the ratings histogram, privacy label, version history and per-platform details. */
	getAppDetails(
		params: GetAppleAppStoreAppDetailsParams,
	): Promise<Result<AppleAppStoreAppDetailsResponse, SocialFetchSdkError>> {
		const { appId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_apple_app_store_apps_appId_details.path,
			{ appId },
		);
		return requestJson<AppleAppStoreAppDetailsResponse>(this.config, path, {
			method: GET_v1_apple_app_store_apps_appId_details.method,
			query: toQuery(queryRest),
		});
	}

	/** List 20 customer reviews a page, with four sorts and developer replies. */
	listReviews(
		params: ListAppleAppStoreReviewsParams,
	): Promise<Result<AppleAppStoreReviewsResponse, SocialFetchSdkError>> {
		const { appId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_apple_app_store_apps_appId_reviews.path,
			{ appId },
		);
		return requestJson<AppleAppStoreReviewsResponse>(this.config, path, {
			method: GET_v1_apple_app_store_apps_appId_reviews.method,
			query: toQuery(queryRest),
		});
	}

	/** List 10 in-app products a page with prices, subscriptions and intro offers. */
	listInAppPurchases(
		params: ListAppleAppStoreInAppPurchasesParams,
	): Promise<Result<AppleAppStoreInAppPurchasesResponse, SocialFetchSdkError>> {
		const { appId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_apple_app_store_apps_appId_in_app_purchases.path,
			{ appId },
		);
		return requestJson<AppleAppStoreInAppPurchasesResponse>(this.config, path, {
			method: GET_v1_apple_app_store_apps_appId_in_app_purchases.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a developer and every app they publish in a storefront. */
	getDeveloper(
		params: GetAppleAppStoreDeveloperParams,
	): Promise<Result<AppleAppStoreDeveloperResponse, SocialFetchSdkError>> {
		const { developerId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_apple_app_store_developers_developerId.path,
			{ developerId },
		);
		return requestJson<AppleAppStoreDeveloperResponse>(this.config, path, {
			method: GET_v1_apple_app_store_developers_developerId.method,
			query: toQuery(queryRest),
		});
	}

	/** List a storefront chart by platform and genre. */
	listCharts(
		params: ListAppleAppStoreChartsParams,
	): Promise<Result<AppleAppStoreChartsResponse, SocialFetchSdkError>> {
		return requestJson<AppleAppStoreChartsResponse>(
			this.config,
			GET_v1_apple_app_store_charts.path,
			{
				method: GET_v1_apple_app_store_charts.method,
				query: toQuery(params),
			},
		);
	}
}

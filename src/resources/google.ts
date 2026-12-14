import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_google_ad_library_ads_Query,
	GET_v1_google_ad_library_ads_Response,
	GET_v1_google_ad_library_advertisers_search_Query,
	GET_v1_google_ad_library_advertisers_search_Response,
	GET_v1_google_ad_library_companies_ads_Query,
	GET_v1_google_ad_library_companies_ads_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_google_ad_library_ads,
	GET_v1_google_ad_library_advertisers_search,
	GET_v1_google_ad_library_companies_ads,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type GoogleCompanyAdsResponse =
	GET_v1_google_ad_library_companies_ads_Response;
export type ListGoogleCompanyAdsParams =
	GET_v1_google_ad_library_companies_ads_Query;

export type GoogleAdLibraryAdResponse = GET_v1_google_ad_library_ads_Response;
export type GetGoogleAdLibraryAdParams = GET_v1_google_ad_library_ads_Query;

export type GoogleAdLibraryAdvertisersSearchResponse =
	GET_v1_google_ad_library_advertisers_search_Response;
export type SearchGoogleAdLibraryAdvertisersParams =
	GET_v1_google_ad_library_advertisers_search_Query;

export class SocialFetchGoogleResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	listCompanyAds(
		params: ListGoogleCompanyAdsParams,
	): Promise<Result<GoogleCompanyAdsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<GoogleCompanyAdsResponse>(
			this.config,
			GET_v1_google_ad_library_companies_ads.path,
			{
				method: GET_v1_google_ad_library_companies_ads.method,
				query,
			},
		);
	}

	getAdLibraryAd(
		params: GetGoogleAdLibraryAdParams,
	): Promise<Result<GoogleAdLibraryAdResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<GoogleAdLibraryAdResponse>(
			this.config,
			GET_v1_google_ad_library_ads.path,
			{
				method: GET_v1_google_ad_library_ads.method,
				query,
			},
		);
	}

	searchAdLibraryAdvertisers(
		params: SearchGoogleAdLibraryAdvertisersParams,
	): Promise<
		Result<GoogleAdLibraryAdvertisersSearchResponse, SocialFetchSdkError>
	> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<GoogleAdLibraryAdvertisersSearchResponse>(
			this.config,
			GET_v1_google_ad_library_advertisers_search.path,
			{
				method: GET_v1_google_ad_library_advertisers_search.method,
				query,
			},
		);
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_lnk_bio_profiles_handle_links_PathParams,
	GET_v1_lnk_bio_profiles_handle_links_Query,
	GET_v1_lnk_bio_profiles_handle_links_Response,
	GET_v1_lnk_bio_profiles_handle_links_search_PathParams,
	GET_v1_lnk_bio_profiles_handle_links_search_Query,
	GET_v1_lnk_bio_profiles_handle_links_search_Response,
	GET_v1_lnk_bio_profiles_handle_PathParams,
	GET_v1_lnk_bio_profiles_handle_Response,
	GET_v1_lnk_bio_profiles_Query,
	GET_v1_lnk_bio_profiles_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_lnk_bio_profiles,
	GET_v1_lnk_bio_profiles_handle,
	GET_v1_lnk_bio_profiles_handle_links,
	GET_v1_lnk_bio_profiles_handle_links_search,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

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

export type LnkBioProfileResponse = GET_v1_lnk_bio_profiles_handle_Response;
export type GetLnkBioProfileParams = GET_v1_lnk_bio_profiles_handle_PathParams;

export type LnkBioProfileLinksResponse =
	GET_v1_lnk_bio_profiles_handle_links_Response;
export type ListLnkBioProfileLinksParams =
	GET_v1_lnk_bio_profiles_handle_links_PathParams &
		GET_v1_lnk_bio_profiles_handle_links_Query;

export type LnkBioProfileLinksSearchResponse =
	GET_v1_lnk_bio_profiles_handle_links_search_Response;
export type SearchLnkBioProfileLinksParams =
	GET_v1_lnk_bio_profiles_handle_links_search_PathParams &
		GET_v1_lnk_bio_profiles_handle_links_search_Query;

export type LnkBioProfilesResponse = GET_v1_lnk_bio_profiles_Response;
export type ListLnkBioProfilesParams = GET_v1_lnk_bio_profiles_Query;

/** Lnk.Bio: public profiles, their links, link search and the public profile directory. */
export class SocialFetchLnkBioResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a public Lnk.Bio profile with its identity, socials and its main-page links. */
	getProfile(
		params: GetLnkBioProfileParams,
	): Promise<Result<LnkBioProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_lnk_bio_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<LnkBioProfileResponse>(this.config, path, {
			method: GET_v1_lnk_bio_profiles_handle.method,
		});
	}

	/** List a profile's links with a cursor, up to 200 per page. */
	listLinks(
		params: ListLnkBioProfileLinksParams,
	): Promise<Result<LnkBioProfileLinksResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_lnk_bio_profiles_handle_links.path,
			{ handle },
		);
		return requestJson<LnkBioProfileLinksResponse>(this.config, path, {
			method: GET_v1_lnk_bio_profiles_handle_links.method,
			query: toQuery(queryRest),
		});
	}

	/** Search inside one profile's links, up to 30 matches. */
	searchLinks(
		params: SearchLnkBioProfileLinksParams,
	): Promise<Result<LnkBioProfileLinksSearchResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_lnk_bio_profiles_handle_links_search.path,
			{ handle },
		);
		return requestJson<LnkBioProfileLinksSearchResponse>(this.config, path, {
			method: GET_v1_lnk_bio_profiles_handle_links_search.method,
			query: toQuery(queryRest),
		});
	}

	/** Walk the public profile directory, optionally from a modifiedSince time. */
	listProfiles(
		params: ListLnkBioProfilesParams = {},
	): Promise<Result<LnkBioProfilesResponse, SocialFetchSdkError>> {
		return requestJson<LnkBioProfilesResponse>(
			this.config,
			GET_v1_lnk_bio_profiles.path,
			{
				method: GET_v1_lnk_bio_profiles.method,
				query: toQuery(params),
			},
		);
	}
}

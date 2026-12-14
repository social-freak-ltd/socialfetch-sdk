import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { clientError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_linkedin_ad_library_ads_Query,
	GET_v1_linkedin_ad_library_ads_Response,
	GET_v1_linkedin_ad_library_ads_search_Query,
	GET_v1_linkedin_ad_library_ads_search_Response,
	GET_v1_linkedin_companies_posts_Query,
	GET_v1_linkedin_companies_posts_Response,
	GET_v1_linkedin_companies_Query,
	GET_v1_linkedin_companies_Response,
	GET_v1_linkedin_jobs_Query,
	GET_v1_linkedin_jobs_Response,
	GET_v1_linkedin_jobs_search_Query,
	GET_v1_linkedin_jobs_search_Response,
	GET_v1_linkedin_organizations_Query,
	GET_v1_linkedin_organizations_Response,
	GET_v1_linkedin_people_search_Query,
	GET_v1_linkedin_people_search_Response,
	GET_v1_linkedin_posts_Query,
	GET_v1_linkedin_posts_Response,
	GET_v1_linkedin_posts_search_Query,
	GET_v1_linkedin_posts_search_Response,
	GET_v1_linkedin_posts_transcript_Query,
	GET_v1_linkedin_posts_transcript_Response,
	GET_v1_linkedin_profiles_posts_Query,
	GET_v1_linkedin_profiles_posts_Response,
	GET_v1_linkedin_profiles_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_linkedin_ad_library_ads,
	GET_v1_linkedin_ad_library_ads_search,
	GET_v1_linkedin_companies,
	GET_v1_linkedin_companies_posts,
	GET_v1_linkedin_jobs,
	GET_v1_linkedin_jobs_search,
	GET_v1_linkedin_organizations,
	GET_v1_linkedin_people_search,
	GET_v1_linkedin_posts,
	GET_v1_linkedin_posts_search,
	GET_v1_linkedin_posts_transcript,
	GET_v1_linkedin_profiles,
	GET_v1_linkedin_profiles_posts,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";
import { err, ok } from "../result.js";
import { SocialFetchLinkedInV2Resource } from "./linkedin-v2.js";

/** One profile lookup result from `GET /v1/linkedin/profiles`. */
export type LinkedInProfileSingleData = NonNullable<
	GET_v1_linkedin_profiles_Response["data"]["results"][number]
>;

export type LinkedInProfilesBatchData =
	GET_v1_linkedin_profiles_Response["data"];

export type LinkedInProfilesBatchResponse = GET_v1_linkedin_profiles_Response;

export type GetLinkedInProfilesParams = { urls: string[] };
export type GetLinkedInProfileParams = { url: string };
export type LinkedInProfileSingleResponse = {
	data: LinkedInProfileSingleData;
	meta: LinkedInProfilesBatchResponse["meta"];
};

export type LinkedInCompanyResponse = GET_v1_linkedin_companies_Response;
export type GetLinkedInCompanyParams = GET_v1_linkedin_companies_Query;
export type LinkedInOrganizationsBatchResponse =
	GET_v1_linkedin_organizations_Response;
export type GetLinkedInOrganizationsParams = { urls: string[] };
export type LinkedInOrganizationSingleData = NonNullable<
	GET_v1_linkedin_organizations_Response["data"]["results"][number]
>;
export type LinkedInOrganizationSingleResponse = {
	data: LinkedInOrganizationSingleData;
	meta: LinkedInOrganizationsBatchResponse["meta"];
};
export type LinkedInCompanyPostsResponse =
	GET_v1_linkedin_companies_posts_Response;
export type ListCompanyPostsParams = GET_v1_linkedin_companies_posts_Query;
export type LinkedInPostResponse = GET_v1_linkedin_posts_Response;
export type GetLinkedInPostParams = GET_v1_linkedin_posts_Query;
export type LinkedInPostsSearchResponse = GET_v1_linkedin_posts_search_Response;
export type SearchLinkedInPostsParams = GET_v1_linkedin_posts_search_Query;
export type LinkedInAdLibraryAdResponse =
	GET_v1_linkedin_ad_library_ads_Response;
export type GetLinkedInAdLibraryAdParams = GET_v1_linkedin_ad_library_ads_Query;
export type LinkedInAdLibraryAdsSearchResponse =
	GET_v1_linkedin_ad_library_ads_search_Response;
export type SearchLinkedInAdLibraryAdsParams =
	GET_v1_linkedin_ad_library_ads_search_Query;
export type LinkedInPostTranscriptResponse =
	GET_v1_linkedin_posts_transcript_Response;
export type GetLinkedInPostTranscriptParams =
	GET_v1_linkedin_posts_transcript_Query;
export type LinkedInPeopleSearchResponse =
	GET_v1_linkedin_people_search_Response;
export type SearchLinkedInPeopleParams = GET_v1_linkedin_people_search_Query;
export type LinkedInJobSearchResponse = GET_v1_linkedin_jobs_search_Response;
export type SearchLinkedInJobsParams = GET_v1_linkedin_jobs_search_Query;
export type LinkedInJobsBatchResponse = GET_v1_linkedin_jobs_Response;
export type GetLinkedInJobsParams = { urls: string[] };
export type LinkedInProfilePostsResponse =
	GET_v1_linkedin_profiles_posts_Response;
export type ListLinkedInProfilePostsParams =
	GET_v1_linkedin_profiles_posts_Query;

export type LinkedInJobSingleData = NonNullable<
	GET_v1_linkedin_jobs_Response["data"]["results"][number]
>;
export type LinkedInJobSingleResponse = {
	data: LinkedInJobSingleData;
	meta: LinkedInJobsBatchResponse["meta"];
};

/** Legacy LinkedIn v1 methods. Prefer `client.linkedin.*` (v2) in SDK 0.30. */
export class SocialFetchLinkedInV1Resource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfiles(
		params: GetLinkedInProfilesParams,
	): Promise<Result<LinkedInProfilesBatchResponse, SocialFetchSdkError>> {
		return requestJson<LinkedInProfilesBatchResponse>(
			this.config,
			GET_v1_linkedin_profiles.path,
			{
				method: GET_v1_linkedin_profiles.method,
				query: { url: params.urls },
			},
		);
	}

	async getProfile(
		params: GetLinkedInProfileParams,
	): Promise<Result<LinkedInProfileSingleResponse, SocialFetchSdkError>> {
		const batch = await this.getProfiles({ urls: [params.url] });
		if (!batch.ok) {
			return batch;
		}
		const result = batch.value.data.results[0];
		if (!result) {
			return err(
				clientError({
					code: "invalid_response",
					message: "No profile result was returned for this URL.",
					requestId: batch.value.meta.requestId,
					httpStatus: 502,
				}),
			);
		}
		return ok({
			data: result,
			meta: batch.value.meta,
		});
	}

	getOrganizations(
		params: GetLinkedInOrganizationsParams,
	): Promise<Result<LinkedInOrganizationsBatchResponse, SocialFetchSdkError>> {
		return requestJson<LinkedInOrganizationsBatchResponse>(
			this.config,
			GET_v1_linkedin_organizations.path,
			{
				method: GET_v1_linkedin_organizations.method,
				query: { url: params.urls } as GET_v1_linkedin_organizations_Query,
			},
		);
	}

	async getOrganization(params: {
		url: string;
	}): Promise<Result<LinkedInOrganizationSingleResponse, SocialFetchSdkError>> {
		const batch = await this.getOrganizations({ urls: [params.url] });
		if (!batch.ok) {
			return batch;
		}
		const result = batch.value.data.results[0];
		if (!result) {
			return err(
				clientError({
					code: "invalid_response",
					message: "No organization result was returned for this URL.",
					requestId: batch.value.meta.requestId,
					httpStatus: 502,
				}),
			);
		}
		return ok({
			data: result,
			meta: batch.value.meta,
		});
	}

	getCompany(
		params: GetLinkedInCompanyParams,
	): Promise<Result<LinkedInCompanyResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInCompanyResponse>(
			this.config,
			GET_v1_linkedin_companies.path,
			{
				method: GET_v1_linkedin_companies.method,
				query,
			},
		);
	}

	listCompanyPosts(
		params: ListCompanyPostsParams,
	): Promise<Result<LinkedInCompanyPostsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInCompanyPostsResponse>(
			this.config,
			GET_v1_linkedin_companies_posts.path,
			{
				method: GET_v1_linkedin_companies_posts.method,
				query,
			},
		);
	}

	searchPeople(
		params: SearchLinkedInPeopleParams,
	): Promise<Result<LinkedInPeopleSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInPeopleSearchResponse>(
			this.config,
			GET_v1_linkedin_people_search.path,
			{
				method: GET_v1_linkedin_people_search.method,
				query,
			},
		);
	}

	searchJobs(
		params: SearchLinkedInJobsParams,
	): Promise<Result<LinkedInJobSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInJobSearchResponse>(
			this.config,
			GET_v1_linkedin_jobs_search.path,
			{
				method: GET_v1_linkedin_jobs_search.method,
				query,
			},
		);
	}

	getJobs(
		params: GetLinkedInJobsParams,
	): Promise<Result<LinkedInJobsBatchResponse, SocialFetchSdkError>> {
		return requestJson<LinkedInJobsBatchResponse>(
			this.config,
			GET_v1_linkedin_jobs.path,
			{
				method: GET_v1_linkedin_jobs.method,
				query: { url: params.urls } as GET_v1_linkedin_jobs_Query,
			},
		);
	}

	async getJob(params: {
		url: string;
	}): Promise<Result<LinkedInJobSingleResponse, SocialFetchSdkError>> {
		const batch = await this.getJobs({ urls: [params.url] });
		if (!batch.ok) {
			return batch;
		}
		const result = batch.value.data.results[0];
		if (!result) {
			return err(
				clientError({
					code: "invalid_response",
					message: "No job result was returned for this URL.",
					requestId: batch.value.meta.requestId,
					httpStatus: 502,
				}),
			);
		}
		return ok({
			data: result,
			meta: batch.value.meta,
		});
	}

	listProfilePosts(
		params: ListLinkedInProfilePostsParams,
	): Promise<Result<LinkedInProfilePostsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInProfilePostsResponse>(
			this.config,
			GET_v1_linkedin_profiles_posts.path,
			{
				method: GET_v1_linkedin_profiles_posts.method,
				query,
			},
		);
	}

	getPost(
		params: GetLinkedInPostParams,
	): Promise<Result<LinkedInPostResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_linkedin_posts.path, {});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInPostResponse>(this.config, path, {
			method: GET_v1_linkedin_posts.method,
			query,
		});
	}

	searchPosts(
		params: SearchLinkedInPostsParams,
	): Promise<Result<LinkedInPostsSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInPostsSearchResponse>(
			this.config,
			GET_v1_linkedin_posts_search.path,
			{
				method: GET_v1_linkedin_posts_search.method,
				query,
			},
		);
	}

	getAdLibraryAd(
		params: GetLinkedInAdLibraryAdParams,
	): Promise<Result<LinkedInAdLibraryAdResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInAdLibraryAdResponse>(
			this.config,
			GET_v1_linkedin_ad_library_ads.path,
			{
				method: GET_v1_linkedin_ad_library_ads.method,
				query,
			},
		);
	}

	searchAdLibraryAds(
		params: SearchLinkedInAdLibraryAdsParams,
	): Promise<Result<LinkedInAdLibraryAdsSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInAdLibraryAdsSearchResponse>(
			this.config,
			GET_v1_linkedin_ad_library_ads_search.path,
			{
				method: GET_v1_linkedin_ad_library_ads_search.method,
				query,
			},
		);
	}

	getPostTranscript(
		params: GetLinkedInPostTranscriptParams,
	): Promise<Result<LinkedInPostTranscriptResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_linkedin_posts_transcript.path,
			{},
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<LinkedInPostTranscriptResponse>(this.config, path, {
			method: GET_v1_linkedin_posts_transcript.method,
			query,
		});
	}
}

/** Default LinkedIn surface is v2. Legacy URL-based methods live on `v1`. */
export class SocialFetchLinkedInResource extends SocialFetchLinkedInV2Resource {
	readonly v1: SocialFetchLinkedInV1Resource;
	readonly v2: SocialFetchLinkedInV2Resource;

	constructor(config: ResolvedSocialFetchConfig) {
		super(config);
		this.v1 = new SocialFetchLinkedInV1Resource(config);
		this.v2 = new SocialFetchLinkedInV2Resource(config);
	}

	getCompany(params: GetLinkedInCompanyParams) {
		return this.v1.getCompany(params);
	}

	listCompanyPosts(params: ListCompanyPostsParams) {
		return this.v1.listCompanyPosts(params);
	}

	listProfilePosts(params: ListLinkedInProfilePostsParams) {
		return this.v1.listProfilePosts(params);
	}

	getPost(params: GetLinkedInPostParams) {
		return this.v1.getPost(params);
	}

	searchPosts(params: SearchLinkedInPostsParams) {
		return this.v1.searchPosts(params);
	}

	getAdLibraryAd(params: GetLinkedInAdLibraryAdParams) {
		return this.v1.getAdLibraryAd(params);
	}

	searchAdLibraryAds(params: SearchLinkedInAdLibraryAdsParams) {
		return this.v1.searchAdLibraryAds(params);
	}

	getPostTranscript(params: GetLinkedInPostTranscriptParams) {
		return this.v1.getPostTranscript(params);
	}
}

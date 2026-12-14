import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_dribbble_briefs_briefId_PathParams,
	GET_v1_dribbble_briefs_briefId_Query,
	GET_v1_dribbble_briefs_briefId_Response,
	GET_v1_dribbble_briefs_Query,
	GET_v1_dribbble_briefs_Response,
	GET_v1_dribbble_designers_search_PathParams,
	GET_v1_dribbble_designers_search_Query,
	GET_v1_dribbble_designers_search_Response,
	GET_v1_dribbble_jobs_jobId_PathParams,
	GET_v1_dribbble_jobs_jobId_Query,
	GET_v1_dribbble_jobs_jobId_Response,
	GET_v1_dribbble_jobs_search_PathParams,
	GET_v1_dribbble_jobs_search_Query,
	GET_v1_dribbble_jobs_search_Response,
	GET_v1_dribbble_profiles_handle_articles_PathParams,
	GET_v1_dribbble_profiles_handle_articles_Query,
	GET_v1_dribbble_profiles_handle_articles_Response,
	GET_v1_dribbble_profiles_handle_collections_collectionId_PathParams,
	GET_v1_dribbble_profiles_handle_collections_collectionId_Query,
	GET_v1_dribbble_profiles_handle_collections_collectionId_Response,
	GET_v1_dribbble_profiles_handle_collections_PathParams,
	GET_v1_dribbble_profiles_handle_collections_Query,
	GET_v1_dribbble_profiles_handle_collections_Response,
	GET_v1_dribbble_profiles_handle_members_PathParams,
	GET_v1_dribbble_profiles_handle_members_Query,
	GET_v1_dribbble_profiles_handle_members_Response,
	GET_v1_dribbble_profiles_handle_PathParams,
	GET_v1_dribbble_profiles_handle_Query,
	GET_v1_dribbble_profiles_handle_Response,
	GET_v1_dribbble_profiles_handle_reviews_PathParams,
	GET_v1_dribbble_profiles_handle_reviews_Query,
	GET_v1_dribbble_profiles_handle_reviews_Response,
	GET_v1_dribbble_profiles_handle_services_PathParams,
	GET_v1_dribbble_profiles_handle_services_Query,
	GET_v1_dribbble_profiles_handle_services_Response,
	GET_v1_dribbble_profiles_handle_shots_PathParams,
	GET_v1_dribbble_profiles_handle_shots_Query,
	GET_v1_dribbble_profiles_handle_shots_Response,
	GET_v1_dribbble_services_search_PathParams,
	GET_v1_dribbble_services_search_Query,
	GET_v1_dribbble_services_search_Response,
	GET_v1_dribbble_services_serviceId_PathParams,
	GET_v1_dribbble_services_serviceId_Query,
	GET_v1_dribbble_services_serviceId_Response,
	GET_v1_dribbble_stories_PathParams,
	GET_v1_dribbble_stories_Query,
	GET_v1_dribbble_stories_Response,
	GET_v1_dribbble_stories_slug_PathParams,
	GET_v1_dribbble_stories_slug_Query,
	GET_v1_dribbble_stories_slug_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_dribbble_briefs,
	GET_v1_dribbble_briefs_briefId,
	GET_v1_dribbble_designers_search,
	GET_v1_dribbble_jobs_jobId,
	GET_v1_dribbble_jobs_search,
	GET_v1_dribbble_profiles_handle,
	GET_v1_dribbble_profiles_handle_articles,
	GET_v1_dribbble_profiles_handle_collections,
	GET_v1_dribbble_profiles_handle_collections_collectionId,
	GET_v1_dribbble_profiles_handle_members,
	GET_v1_dribbble_profiles_handle_reviews,
	GET_v1_dribbble_profiles_handle_services,
	GET_v1_dribbble_profiles_handle_shots,
	GET_v1_dribbble_services_search,
	GET_v1_dribbble_services_serviceId,
	GET_v1_dribbble_stories,
	GET_v1_dribbble_stories_slug,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | string[] | undefined> {
	const query: Record<
		string,
		string | number | boolean | string[] | undefined
	> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined) continue;
		query[key] = value as string | number | boolean | string[];
	}
	return query;
}

export type DribbbleProfileResponse = GET_v1_dribbble_profiles_handle_Response;
export type GetDribbbleProfileParams =
	GET_v1_dribbble_profiles_handle_PathParams &
		GET_v1_dribbble_profiles_handle_Query;

export type DribbbleProfileShotsResponse =
	GET_v1_dribbble_profiles_handle_shots_Response;
export type ListDribbbleProfileShotsParams =
	GET_v1_dribbble_profiles_handle_shots_PathParams &
		GET_v1_dribbble_profiles_handle_shots_Query;

export type DribbbleProfileCollectionsResponse =
	GET_v1_dribbble_profiles_handle_collections_Response;
export type ListDribbbleProfileCollectionsParams =
	GET_v1_dribbble_profiles_handle_collections_PathParams &
		GET_v1_dribbble_profiles_handle_collections_Query;

export type DribbbleCollectionResponse =
	GET_v1_dribbble_profiles_handle_collections_collectionId_Response;
export type GetDribbbleCollectionParams =
	GET_v1_dribbble_profiles_handle_collections_collectionId_PathParams &
		GET_v1_dribbble_profiles_handle_collections_collectionId_Query;

export type DribbbleProfileServicesResponse =
	GET_v1_dribbble_profiles_handle_services_Response;
export type ListDribbbleProfileServicesParams =
	GET_v1_dribbble_profiles_handle_services_PathParams &
		GET_v1_dribbble_profiles_handle_services_Query;

export type DribbbleProfileMembersResponse =
	GET_v1_dribbble_profiles_handle_members_Response;
export type ListDribbbleProfileMembersParams =
	GET_v1_dribbble_profiles_handle_members_PathParams &
		GET_v1_dribbble_profiles_handle_members_Query;

export type DribbbleProfileReviewsResponse =
	GET_v1_dribbble_profiles_handle_reviews_Response;
export type GetDribbbleProfileReviewsParams =
	GET_v1_dribbble_profiles_handle_reviews_PathParams &
		GET_v1_dribbble_profiles_handle_reviews_Query;

export type DribbbleProfileArticlesResponse =
	GET_v1_dribbble_profiles_handle_articles_Response;
export type ListDribbbleProfileArticlesParams =
	GET_v1_dribbble_profiles_handle_articles_PathParams &
		GET_v1_dribbble_profiles_handle_articles_Query;

export type DribbbleServiceResponse =
	GET_v1_dribbble_services_serviceId_Response;
export type GetDribbbleServiceParams =
	GET_v1_dribbble_services_serviceId_PathParams &
		GET_v1_dribbble_services_serviceId_Query;

export type DribbbleServicesSearchResponse =
	GET_v1_dribbble_services_search_Response;
export type SearchDribbbleServicesParams =
	GET_v1_dribbble_services_search_PathParams &
		GET_v1_dribbble_services_search_Query;

export type DribbbleDesignersSearchResponse =
	GET_v1_dribbble_designers_search_Response;
export type SearchDribbbleDesignersParams =
	GET_v1_dribbble_designers_search_PathParams &
		GET_v1_dribbble_designers_search_Query;

export type DribbbleJobsSearchResponse = GET_v1_dribbble_jobs_search_Response;
export type SearchDribbbleJobsParams = GET_v1_dribbble_jobs_search_PathParams &
	GET_v1_dribbble_jobs_search_Query;

export type DribbbleJobResponse = GET_v1_dribbble_jobs_jobId_Response;
export type GetDribbbleJobParams = GET_v1_dribbble_jobs_jobId_PathParams &
	GET_v1_dribbble_jobs_jobId_Query;

export type DribbbleStoriesResponse = GET_v1_dribbble_stories_Response;
export type ListDribbbleStoriesParams = GET_v1_dribbble_stories_PathParams &
	GET_v1_dribbble_stories_Query;

export type DribbbleStoryResponse = GET_v1_dribbble_stories_slug_Response;
export type GetDribbbleStoryParams = GET_v1_dribbble_stories_slug_PathParams &
	GET_v1_dribbble_stories_slug_Query;

export type DribbbleBriefsSearchResponse = GET_v1_dribbble_briefs_Response;
export type SearchDribbbleBriefsParams = GET_v1_dribbble_briefs_Query;

export type DribbbleBriefResponse = GET_v1_dribbble_briefs_briefId_Response;
export type GetDribbbleBriefParams = GET_v1_dribbble_briefs_briefId_PathParams &
	GET_v1_dribbble_briefs_briefId_Query;

/** Dribbble profiles, shots, collections, services, designers, jobs and stories. */
export class SocialFetchDribbbleResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a public profile from its About tab. */
	getProfile(
		params: GetDribbbleProfileParams,
	): Promise<Result<DribbbleProfileResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_dribbble_profiles_handle.path, {
			handle,
		});
		return requestJson<DribbbleProfileResponse>(this.config, path, {
			method: GET_v1_dribbble_profiles_handle.method,
			query: toQuery(queryRest),
		});
	}

	/** List a profile's shot tiles, newest or popular, 24 a page. */
	listProfileShots(
		params: ListDribbbleProfileShotsParams,
	): Promise<Result<DribbbleProfileShotsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dribbble_profiles_handle_shots.path,
			{ handle },
		);
		return requestJson<DribbbleProfileShotsResponse>(this.config, path, {
			method: GET_v1_dribbble_profiles_handle_shots.method,
			query: toQuery(queryRest),
		});
	}

	/** List the collections a profile has made, six a page. */
	listProfileCollections(
		params: ListDribbbleProfileCollectionsParams,
	): Promise<Result<DribbbleProfileCollectionsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dribbble_profiles_handle_collections.path,
			{ handle },
		);
		return requestJson<DribbbleProfileCollectionsResponse>(this.config, path, {
			method: GET_v1_dribbble_profiles_handle_collections.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a collection header and a page of its shots. */
	getCollection(
		params: GetDribbbleCollectionParams,
	): Promise<Result<DribbbleCollectionResponse, SocialFetchSdkError>> {
		const { handle, collectionId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dribbble_profiles_handle_collections_collectionId.path,
			{ handle, collectionId },
		);
		return requestJson<DribbbleCollectionResponse>(this.config, path, {
			method: GET_v1_dribbble_profiles_handle_collections_collectionId.method,
			query: toQuery(queryRest),
		});
	}

	/** List the service cards a profile offers. */
	listProfileServices(
		params: ListDribbbleProfileServicesParams,
	): Promise<Result<DribbbleProfileServicesResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dribbble_profiles_handle_services.path,
			{ handle },
		);
		return requestJson<DribbbleProfileServicesResponse>(this.config, path, {
			method: GET_v1_dribbble_profiles_handle_services.method,
			query: toQuery(queryRest),
		});
	}

	/** List the members of a team profile, six a page. */
	listProfileMembers(
		params: ListDribbbleProfileMembersParams,
	): Promise<Result<DribbbleProfileMembersResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dribbble_profiles_handle_members.path,
			{ handle },
		);
		return requestJson<DribbbleProfileMembersResponse>(this.config, path, {
			method: GET_v1_dribbble_profiles_handle_members.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a profile's aggregate rating, rating count and reviews. */
	getProfileReviews(
		params: GetDribbbleProfileReviewsParams,
	): Promise<Result<DribbbleProfileReviewsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dribbble_profiles_handle_reviews.path,
			{ handle },
		);
		return requestJson<DribbbleProfileReviewsResponse>(this.config, path, {
			method: GET_v1_dribbble_profiles_handle_reviews.method,
			query: toQuery(queryRest),
		});
	}

	/** List the article cards a profile has published. */
	listProfileArticles(
		params: ListDribbbleProfileArticlesParams,
	): Promise<Result<DribbbleProfileArticlesResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dribbble_profiles_handle_articles.path,
			{ handle },
		);
		return requestJson<DribbbleProfileArticlesResponse>(this.config, path, {
			method: GET_v1_dribbble_profiles_handle_articles.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a service page with its description, media, price and owner. */
	getService(
		params: GetDribbbleServiceParams,
	): Promise<Result<DribbbleServiceResponse, SocialFetchSdkError>> {
		const { serviceId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_dribbble_services_serviceId.path,
			{ serviceId },
		);
		return requestJson<DribbbleServiceResponse>(this.config, path, {
			method: GET_v1_dribbble_services_serviceId.method,
			query: toQuery(queryRest),
		});
	}

	/** Search services with the site's form filters. */
	searchServices(
		params: SearchDribbbleServicesParams,
	): Promise<Result<DribbbleServicesSearchResponse, SocialFetchSdkError>> {
		return requestJson<DribbbleServicesSearchResponse>(
			this.config,
			GET_v1_dribbble_services_search.path,
			{
				method: GET_v1_dribbble_services_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Search the freelancer directory with the site's form filters. */
	searchDesigners(
		params: SearchDribbbleDesignersParams,
	): Promise<Result<DribbbleDesignersSearchResponse, SocialFetchSdkError>> {
		return requestJson<DribbbleDesignersSearchResponse>(
			this.config,
			GET_v1_dribbble_designers_search.path,
			{
				method: GET_v1_dribbble_designers_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Search the job board by query, location and employment type. */
	searchJobs(
		params: SearchDribbbleJobsParams,
	): Promise<Result<DribbbleJobsSearchResponse, SocialFetchSdkError>> {
		return requestJson<DribbbleJobsSearchResponse>(
			this.config,
			GET_v1_dribbble_jobs_search.path,
			{
				method: GET_v1_dribbble_jobs_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a job posting with its full description and company details. */
	getJob(
		params: GetDribbbleJobParams,
	): Promise<Result<DribbbleJobResponse, SocialFetchSdkError>> {
		const { jobId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_dribbble_jobs_jobId.path, {
			jobId,
		});
		return requestJson<DribbbleJobResponse>(this.config, path, {
			method: GET_v1_dribbble_jobs_jobId.method,
			query: toQuery(queryRest),
		});
	}

	/** List Dribbble stories, twenty a page. */
	listStories(
		params: ListDribbbleStoriesParams,
	): Promise<Result<DribbbleStoriesResponse, SocialFetchSdkError>> {
		return requestJson<DribbbleStoriesResponse>(
			this.config,
			GET_v1_dribbble_stories.path,
			{
				method: GET_v1_dribbble_stories.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a story with its body, author, category, date and view count. */
	getStory(
		params: GetDribbbleStoryParams,
	): Promise<Result<DribbbleStoryResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_dribbble_stories_slug.path, {
			slug,
		});
		return requestJson<DribbbleStoryResponse>(this.config, path, {
			method: GET_v1_dribbble_stories_slug.method,
			query: toQuery(queryRest),
		});
	}
	/** Search open project briefs by category, scope, timeline and client type. */
	searchBriefs(
		params: SearchDribbbleBriefsParams = {},
	): Promise<Result<DribbbleBriefsSearchResponse, SocialFetchSdkError>> {
		return requestJson<DribbbleBriefsSearchResponse>(
			this.config,
			GET_v1_dribbble_briefs.path,
			{
				method: GET_v1_dribbble_briefs.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a project brief with its requirements and verified client details. */
	getBrief(
		params: GetDribbbleBriefParams,
	): Promise<Result<DribbbleBriefResponse, SocialFetchSdkError>> {
		const { briefId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_dribbble_briefs_briefId.path, {
			briefId,
		});
		return requestJson<DribbbleBriefResponse>(this.config, path, {
			method: GET_v1_dribbble_briefs_briefId.method,
			query: toQuery(queryRest),
		});
	}
}

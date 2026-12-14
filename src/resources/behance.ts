import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_behance_freelance_briefs_briefId_PathParams,
	GET_v1_behance_freelance_briefs_briefId_Query,
	GET_v1_behance_freelance_briefs_briefId_Response,
	GET_v1_behance_freelance_briefs_Query,
	GET_v1_behance_freelance_briefs_Response,
	GET_v1_behance_profiles_username_PathParams,
	GET_v1_behance_profiles_username_projects_PathParams,
	GET_v1_behance_profiles_username_projects_Query,
	GET_v1_behance_profiles_username_projects_Response,
	GET_v1_behance_profiles_username_Query,
	GET_v1_behance_profiles_username_Response,
	GET_v1_behance_projects_featured_Response,
	GET_v1_behance_projects_projectId_PathParams,
	GET_v1_behance_projects_projectId_Query,
	GET_v1_behance_projects_projectId_Response,
	GET_v1_behance_projects_recent_Query,
	GET_v1_behance_projects_recent_Response,
	GET_v1_behance_tags_Query,
	GET_v1_behance_tags_Response,
	GET_v1_behance_tags_tag_PathParams,
	GET_v1_behance_tags_tag_Query,
	GET_v1_behance_tags_tag_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_behance_freelance_briefs,
	GET_v1_behance_freelance_briefs_briefId,
	GET_v1_behance_profiles_username,
	GET_v1_behance_profiles_username_projects,
	GET_v1_behance_projects_featured,
	GET_v1_behance_projects_projectId,
	GET_v1_behance_projects_recent,
	GET_v1_behance_tags,
	GET_v1_behance_tags_tag,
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

export type BehanceProfileResponse = GET_v1_behance_profiles_username_Response;
export type GetBehanceProfileParams =
	GET_v1_behance_profiles_username_PathParams &
		GET_v1_behance_profiles_username_Query;

export type BehanceProfileProjectsResponse =
	GET_v1_behance_profiles_username_projects_Response;
export type ListBehanceProfileProjectsParams =
	GET_v1_behance_profiles_username_projects_PathParams &
		GET_v1_behance_profiles_username_projects_Query;

export type BehanceProjectResponse = GET_v1_behance_projects_projectId_Response;
export type GetBehanceProjectParams =
	GET_v1_behance_projects_projectId_PathParams &
		GET_v1_behance_projects_projectId_Query;

export type BehanceTagResponse = GET_v1_behance_tags_tag_Response;
export type GetBehanceTagParams = GET_v1_behance_tags_tag_PathParams &
	GET_v1_behance_tags_tag_Query;

export type BehanceFreelanceBriefResponse =
	GET_v1_behance_freelance_briefs_briefId_Response;
export type GetBehanceFreelanceBriefParams =
	GET_v1_behance_freelance_briefs_briefId_PathParams &
		GET_v1_behance_freelance_briefs_briefId_Query;

export type BehanceProjectsRecentResponse =
	GET_v1_behance_projects_recent_Response;
export type ListBehanceProjectsRecentParams =
	GET_v1_behance_projects_recent_Query;

export type BehanceFreelanceBriefsResponse =
	GET_v1_behance_freelance_briefs_Response;
export type ListBehanceFreelanceBriefsParams =
	GET_v1_behance_freelance_briefs_Query;

export type BehanceTagsResponse = GET_v1_behance_tags_Response;
export type ListBehanceTagsParams = GET_v1_behance_tags_Query;

export type BehanceFeaturedResponse = GET_v1_behance_projects_featured_Response;

/** Behance profiles, project feeds, project records, tag assets, briefs and project lists. */
export class SocialFetchBehanceResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a person or team profile by handle. */
	getProfile(
		params: GetBehanceProfileParams,
	): Promise<Result<BehanceProfileResponse, SocialFetchSdkError>> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_behance_profiles_username.path, {
			username,
		});
		return requestJson<BehanceProfileResponse>(this.config, path, {
			method: GET_v1_behance_profiles_username.method,
			query: toQuery(queryRest),
		});
	}

	/** List a person's projects from their feed, at most 12 rows. */
	listProfileProjects(
		params: ListBehanceProfileProjectsParams,
	): Promise<Result<BehanceProfileProjectsResponse, SocialFetchSdkError>> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_behance_profiles_username_projects.path,
			{ username },
		);
		return requestJson<BehanceProfileProjectsResponse>(this.config, path, {
			method: GET_v1_behance_profiles_username_projects.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one project by id, with covers, owners, stats and source files. */
	getProject(
		params: GetBehanceProjectParams,
	): Promise<Result<BehanceProjectResponse, SocialFetchSdkError>> {
		const { projectId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_behance_projects_projectId.path, {
			projectId: String(projectId),
		});
		return requestJson<BehanceProjectResponse>(this.config, path, {
			method: GET_v1_behance_projects_projectId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a tag record and up to 24 projects carrying downloadable source files. */
	getTag(
		params: GetBehanceTagParams,
	): Promise<Result<BehanceTagResponse, SocialFetchSdkError>> {
		const { tag, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_behance_tags_tag.path, { tag });
		return requestJson<BehanceTagResponse>(this.config, path, {
			method: GET_v1_behance_tags_tag.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one freelance brief by id. */
	getFreelanceBrief(
		params: GetBehanceFreelanceBriefParams,
	): Promise<Result<BehanceFreelanceBriefResponse, SocialFetchSdkError>> {
		const { briefId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_behance_freelance_briefs_briefId.path,
			{ briefId: String(briefId) },
		);
		return requestJson<BehanceFreelanceBriefResponse>(this.config, path, {
			method: GET_v1_behance_freelance_briefs_briefId.method,
			query: toQuery(queryRest),
		});
	}

	/** List a page of the recent-projects sitemap. */
	listProjectsRecent(
		params: ListBehanceProjectsRecentParams = {},
	): Promise<Result<BehanceProjectsRecentResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_behance_projects_recent.path, {});
		return requestJson<BehanceProjectsRecentResponse>(this.config, path, {
			method: GET_v1_behance_projects_recent.method,
			query: toQuery(params),
		});
	}

	/** List a page of the freelance-jobs sitemap. */
	listFreelanceBriefs(
		params: ListBehanceFreelanceBriefsParams = {},
	): Promise<Result<BehanceFreelanceBriefsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_behance_freelance_briefs.path,
			{},
		);
		return requestJson<BehanceFreelanceBriefsResponse>(this.config, path, {
			method: GET_v1_behance_freelance_briefs.method,
			query: toQuery(params),
		});
	}

	/** List a page of the tags sitemap. */
	listTags(
		params: ListBehanceTagsParams = {},
	): Promise<Result<BehanceTagsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_behance_tags.path, {});
		return requestJson<BehanceTagsResponse>(this.config, path, {
			method: GET_v1_behance_tags.method,
			query: toQuery(params),
		});
	}

	/** List the current featured project feed. */
	listFeatured(): Promise<
		Result<BehanceFeaturedResponse, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(
			GET_v1_behance_projects_featured.path,
			{},
		);
		return requestJson<BehanceFeaturedResponse>(this.config, path, {
			method: GET_v1_behance_projects_featured.method,
		});
	}
}

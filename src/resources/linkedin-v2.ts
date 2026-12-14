import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type * as Alias from "../generated/operation-aliases.generated.js";
import * as operation from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

/** The object parameters accepted by a generated LinkedIn v2 operation. */
export type LinkedInV2OperationParams<PathParams, Query> =
	Query extends Record<string, never> ? PathParams : PathParams & Query;

/** The `data` member of a generated LinkedIn v2 success response. */
export type LinkedInV2OperationData<Response extends { data: unknown }> =
	Response["data"];

export type LinkedInV2ProfilesBatchData =
	LinkedInV2OperationData<Alias.GET_v2_linkedin_profiles_batch_Response>;
export type LinkedInV2OrganizationsBatchData =
	LinkedInV2OperationData<Alias.GET_v2_linkedin_organizations_batch_Response>;
export type LinkedInV2JobsBatchData =
	LinkedInV2OperationData<Alias.GET_v2_linkedin_jobs_batch_Response>;

type V2Operation = { method: "GET"; path: string };

function pathValues(
	params: object,
	keys: readonly string[],
): Record<string, string> {
	const values = new Map(Object.entries(params));
	return Object.fromEntries(keys.map((key) => [key, String(values.get(key))]));
}

function queryValues(
	params: object,
	pathKeys: readonly string[],
): Record<string, string | number | boolean | string[] | undefined> {
	const query: Record<
		string,
		string | number | boolean | string[] | undefined
	> = {};
	for (const [key, value] of Object.entries(params)) {
		if (pathKeys.includes(key) || value === undefined) continue;
		if (
			typeof value === "string" ||
			typeof value === "number" ||
			typeof value === "boolean" ||
			(Array.isArray(value) && value.every((item) => typeof item === "string"))
		) {
			query[key] = value;
		}
	}
	return query;
}

class LinkedInV2Transport {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	protected get<R>(
		definition: V2Operation,
		params: object,
		pathKeys: readonly string[] = [],
	): Promise<Result<R, SocialFetchSdkError>> {
		return requestJson<R>(
			this.config,
			buildPathFromTemplate(definition.path, pathValues(params, pathKeys)),
			{ method: definition.method, query: queryValues(params, pathKeys) },
		);
	}
}

/** Typed LinkedIn v2 API surface. Also exposed as the default `client.linkedin.*` methods in 0.30. */
export class SocialFetchLinkedInV2Resource extends LinkedInV2Transport {
	getActivity(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_activities_activityId_PathParams,
			Alias.GET_v2_linkedin_activities_activityId_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_activities_activityId_Response>(
			operation.GET_v2_linkedin_activities_activityId,
			params,
			["activityId"],
		);
	}
	getActivityComments(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_activities_activityId_comments_PathParams,
			Alias.GET_v2_linkedin_activities_activityId_comments_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_activities_activityId_comments_Response>(
			operation.GET_v2_linkedin_activities_activityId_comments,
			params,
			["activityId"],
		);
	}
	getActivityReactions(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_activities_activityId_reactions_PathParams,
			Alias.GET_v2_linkedin_activities_activityId_reactions_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_activities_activityId_reactions_Response>(
			operation.GET_v2_linkedin_activities_activityId_reactions,
			params,
			["activityId"],
		);
	}

	getJobs(params: Alias.GET_v2_linkedin_jobs_batch_Query) {
		return this.get<Alias.GET_v2_linkedin_jobs_batch_Response>(
			operation.GET_v2_linkedin_jobs_batch,
			params,
		);
	}
	searchJobs(params: Alias.GET_v2_linkedin_jobs_search_Query) {
		return this.get<Alias.GET_v2_linkedin_jobs_search_Response>(
			operation.GET_v2_linkedin_jobs_search,
			params,
		);
	}
	getJob(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_jobs_jobId_PathParams,
			Alias.GET_v2_linkedin_jobs_jobId_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_jobs_jobId_Response>(
			operation.GET_v2_linkedin_jobs_jobId,
			params,
			["jobId"],
		);
	}
	getHiringTeam(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_jobs_jobId_hiring_team_PathParams,
			Alias.GET_v2_linkedin_jobs_jobId_hiring_team_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_jobs_jobId_hiring_team_Response>(
			operation.GET_v2_linkedin_jobs_jobId_hiring_team,
			params,
			["jobId"],
		);
	}
	getRelatedJobs(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_jobs_jobId_related_views_PathParams,
			Alias.GET_v2_linkedin_jobs_jobId_related_views_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_jobs_jobId_related_views_Response>(
			operation.GET_v2_linkedin_jobs_jobId_related_views,
			params,
			["jobId"],
		);
	}
	getSimilarJobs(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_jobs_jobId_similar_PathParams,
			Alias.GET_v2_linkedin_jobs_jobId_similar_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_jobs_jobId_similar_Response>(
			operation.GET_v2_linkedin_jobs_jobId_similar,
			params,
			["jobId"],
		);
	}

	getOrganizations(params: Alias.GET_v2_linkedin_organizations_batch_Query) {
		return this.get<Alias.GET_v2_linkedin_organizations_batch_Response>(
			operation.GET_v2_linkedin_organizations_batch,
			params,
		);
	}
	getOrganization(params: Alias.GET_v2_linkedin_organizations_Query) {
		return this.get<Alias.GET_v2_linkedin_organizations_Response>(
			operation.GET_v2_linkedin_organizations,
			params,
		);
	}
	getOrganizationJobs(params: Alias.GET_v2_linkedin_organizations_jobs_Query) {
		return this.get<Alias.GET_v2_linkedin_organizations_jobs_Response>(
			operation.GET_v2_linkedin_organizations_jobs,
			params,
		);
	}
	resolveOrganization(
		params: Alias.GET_v2_linkedin_organizations_resolve_Query,
	) {
		return this.get<Alias.GET_v2_linkedin_organizations_resolve_Response>(
			operation.GET_v2_linkedin_organizations_resolve,
			params,
		);
	}
	searchOrganizations(
		params: Alias.GET_v2_linkedin_organizations_search_Query,
	) {
		return this.get<Alias.GET_v2_linkedin_organizations_search_Response>(
			operation.GET_v2_linkedin_organizations_search,
			params,
		);
	}
	getAffiliatedOrganizations(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_organizations_organizationId_affiliated_PathParams,
			Alias.GET_v2_linkedin_organizations_organizationId_affiliated_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_organizations_organizationId_affiliated_Response>(
			operation.GET_v2_linkedin_organizations_organizationId_affiliated,
			params,
			["organizationId"],
		);
	}
	getOrganizationHeadcount(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_organizations_organizationId_headcount_PathParams,
			Alias.GET_v2_linkedin_organizations_organizationId_headcount_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_organizations_organizationId_headcount_Response>(
			operation.GET_v2_linkedin_organizations_organizationId_headcount,
			params,
			["organizationId"],
		);
	}
	getOrganizationPosts(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_organizations_organizationId_posts_PathParams,
			Alias.GET_v2_linkedin_organizations_organizationId_posts_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_organizations_organizationId_posts_Response>(
			operation.GET_v2_linkedin_organizations_organizationId_posts,
			params,
			["organizationId"],
		);
	}
	getSimilarOrganizations(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_organizations_organizationId_similar_PathParams,
			Alias.GET_v2_linkedin_organizations_organizationId_similar_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_organizations_organizationId_similar_Response>(
			operation.GET_v2_linkedin_organizations_organizationId_similar,
			params,
			["organizationId"],
		);
	}

	resolvePerson(params: Alias.GET_v2_linkedin_people_resolve_Query) {
		return this.get<Alias.GET_v2_linkedin_people_resolve_Response>(
			operation.GET_v2_linkedin_people_resolve,
			params,
		);
	}
	searchPeople(params: Alias.GET_v2_linkedin_people_search_Query) {
		return this.get<Alias.GET_v2_linkedin_people_search_Response>(
			operation.GET_v2_linkedin_people_search,
			params,
		);
	}
	getProfileComments(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_people_entityId_comments_PathParams,
			Alias.GET_v2_linkedin_people_entityId_comments_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_people_entityId_comments_Response>(
			operation.GET_v2_linkedin_people_entityId_comments,
			params,
			["entityId"],
		);
	}
	getEmploymentHistory(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_people_entityId_employment_history_PathParams,
			Alias.GET_v2_linkedin_people_entityId_employment_history_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_people_entityId_employment_history_Response>(
			operation.GET_v2_linkedin_people_entityId_employment_history,
			params,
			["entityId"],
		);
	}
	getInterests(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_people_entityId_interests_PathParams,
			Alias.GET_v2_linkedin_people_entityId_interests_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_people_entityId_interests_Response>(
			operation.GET_v2_linkedin_people_entityId_interests,
			params,
			["entityId"],
		);
	}
	getProfilePosts(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_people_entityId_posts_PathParams,
			Alias.GET_v2_linkedin_people_entityId_posts_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_people_entityId_posts_Response>(
			operation.GET_v2_linkedin_people_entityId_posts,
			params,
			["entityId"],
		);
	}
	getRecommendations(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_people_entityId_recommendations_PathParams,
			Alias.GET_v2_linkedin_people_entityId_recommendations_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_people_entityId_recommendations_Response>(
			operation.GET_v2_linkedin_people_entityId_recommendations,
			params,
			["entityId"],
		);
	}
	getSimilarPeople(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_people_entityId_similar_PathParams,
			Alias.GET_v2_linkedin_people_entityId_similar_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_people_entityId_similar_Response>(
			operation.GET_v2_linkedin_people_entityId_similar,
			params,
			["entityId"],
		);
	}
	getProfiles(params: Alias.GET_v2_linkedin_profiles_batch_Query) {
		return this.get<Alias.GET_v2_linkedin_profiles_batch_Response>(
			operation.GET_v2_linkedin_profiles_batch,
			params,
		);
	}
	getProfile(params: Alias.GET_v2_linkedin_profiles_Query) {
		return this.get<Alias.GET_v2_linkedin_profiles_Response>(
			operation.GET_v2_linkedin_profiles,
			params,
		);
	}
	/** A LinkedIn group by numeric id: name, description, rules, member count and admins. */
	getGroup(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_groups_groupId_PathParams,
			Alias.GET_v2_linkedin_groups_groupId_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_groups_groupId_Response>(
			operation.GET_v2_linkedin_groups_groupId,
			params,
			["groupId"],
		);
	}
	/** Posts in a LinkedIn group, newest pages first; follow `page.nextCursor`. */
	getGroupPosts(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_groups_groupId_posts_PathParams,
			Alias.GET_v2_linkedin_groups_groupId_posts_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_groups_groupId_posts_Response>(
			operation.GET_v2_linkedin_groups_groupId_posts,
			params,
			["groupId"],
		);
	}
	/** Posts a LinkedIn person reacted to, with each reaction. */
	getProfileReactions(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_people_entityId_reactions_PathParams,
			Alias.GET_v2_linkedin_people_entityId_reactions_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_people_entityId_reactions_Response>(
			operation.GET_v2_linkedin_people_entityId_reactions,
			params,
			["entityId"],
		);
	}
	/** Replies to a LinkedIn comment, from its `permalink` or comment URN. */
	getCommentReplies(params: Alias.GET_v2_linkedin_comments_replies_Query) {
		return this.get<Alias.GET_v2_linkedin_comments_replies_Response>(
			operation.GET_v2_linkedin_comments_replies,
			params,
		);
	}
	/** Websites and profile buttons a LinkedIn person lists publicly, by handle or entity id. */
	getProfileContact(params: Alias.GET_v2_linkedin_profiles_contact_Query) {
		return this.get<Alias.GET_v2_linkedin_profiles_contact_Response>(
			operation.GET_v2_linkedin_profiles_contact,
			params,
		);
	}
	/** The items a LinkedIn person features on their profile, by handle or entity id. */
	getProfileFeatured(params: Alias.GET_v2_linkedin_profiles_featured_Query) {
		return this.get<Alias.GET_v2_linkedin_profiles_featured_Response>(
			operation.GET_v2_linkedin_profiles_featured,
			params,
		);
	}
	/** Where a LinkedIn organization's employees live, studied and work, with counts. */
	getOrganizationInsights(
		params: LinkedInV2OperationParams<
			Alias.GET_v2_linkedin_organizations_organizationId_insights_PathParams,
			Alias.GET_v2_linkedin_organizations_organizationId_insights_Query
		>,
	) {
		return this.get<Alias.GET_v2_linkedin_organizations_organizationId_insights_Response>(
			operation.GET_v2_linkedin_organizations_organizationId_insights,
			params,
			["organizationId"],
		);
	}
	/** LinkedIn schools matching a name, with the organization id each one has. */
	searchSchools(params: Alias.GET_v2_linkedin_schools_search_Query) {
		return this.get<Alias.GET_v2_linkedin_schools_search_Response>(
			operation.GET_v2_linkedin_schools_search,
			params,
		);
	}
	/** LinkedIn places matching a name, with the geo IDs search filters take. */
	searchLocations(params: Alias.GET_v2_linkedin_locations_search_Query) {
		return this.get<Alias.GET_v2_linkedin_locations_search_Response>(
			operation.GET_v2_linkedin_locations_search,
			params,
		);
	}
	/**
	 * Finds a person's work email from their LinkedIn profile URL (or bare handle). A fresh lookup
	 * can take up to about a minute. 20 credits, email found or not.
	 */
	findProfileEmail(params: Alias.GET_v2_linkedin_profiles_email_Query) {
		return this.get<Alias.GET_v2_linkedin_profiles_email_Response>(
			operation.GET_v2_linkedin_profiles_email,
			params,
		);
	}
	/**
	 * Finds a person's phone numbers from their LinkedIn profile URL (or bare handle), best first.
	 * 30 credits when numbers are found, 3 when none are.
	 */
	findProfilePhones(params: Alias.GET_v2_linkedin_profiles_phones_Query) {
		return this.get<Alias.GET_v2_linkedin_profiles_phones_Response>(
			operation.GET_v2_linkedin_profiles_phones,
			params,
		);
	}
}

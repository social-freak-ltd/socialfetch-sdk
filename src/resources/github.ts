import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_github_profiles_handle_activity_PathParams,
	GET_v1_github_profiles_handle_activity_Query,
	GET_v1_github_profiles_handle_activity_Response,
	GET_v1_github_profiles_handle_contributions_PathParams,
	GET_v1_github_profiles_handle_contributions_Query,
	GET_v1_github_profiles_handle_contributions_Response,
	GET_v1_github_profiles_handle_followers_PathParams,
	GET_v1_github_profiles_handle_followers_Query,
	GET_v1_github_profiles_handle_followers_Response,
	GET_v1_github_profiles_handle_following_PathParams,
	GET_v1_github_profiles_handle_following_Query,
	GET_v1_github_profiles_handle_following_Response,
	GET_v1_github_profiles_handle_PathParams,
	GET_v1_github_profiles_handle_pull_requests_PathParams,
	GET_v1_github_profiles_handle_pull_requests_Query,
	GET_v1_github_profiles_handle_pull_requests_Response,
	GET_v1_github_profiles_handle_Response,
	GET_v1_github_profiles_handle_repositories_PathParams,
	GET_v1_github_profiles_handle_repositories_Query,
	GET_v1_github_profiles_handle_repositories_Response,
	GET_v1_github_repositories_Query,
	GET_v1_github_repositories_Response,
	GET_v1_github_trending_developers_Query,
	GET_v1_github_trending_developers_Response,
	GET_v1_github_trending_repositories_Query,
	GET_v1_github_trending_repositories_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_github_profiles_handle,
	GET_v1_github_profiles_handle_activity,
	GET_v1_github_profiles_handle_contributions,
	GET_v1_github_profiles_handle_followers,
	GET_v1_github_profiles_handle_following,
	GET_v1_github_profiles_handle_pull_requests,
	GET_v1_github_profiles_handle_repositories,
	GET_v1_github_repositories,
	GET_v1_github_trending_developers,
	GET_v1_github_trending_repositories,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type GitHubProfileResponse = GET_v1_github_profiles_handle_Response;
export type GetGitHubProfileParams = GET_v1_github_profiles_handle_PathParams;

export type GitHubProfileRepositoriesResponse =
	GET_v1_github_profiles_handle_repositories_Response;
export type ListGitHubProfileRepositoriesParams =
	GET_v1_github_profiles_handle_repositories_PathParams &
		GET_v1_github_profiles_handle_repositories_Query;

export type GitHubProfilePullRequestsResponse =
	GET_v1_github_profiles_handle_pull_requests_Response;
export type ListGitHubProfilePullRequestsParams =
	GET_v1_github_profiles_handle_pull_requests_PathParams &
		GET_v1_github_profiles_handle_pull_requests_Query;

export type GitHubProfileActivityResponse =
	GET_v1_github_profiles_handle_activity_Response;
export type ListGitHubProfileActivityParams =
	GET_v1_github_profiles_handle_activity_PathParams &
		GET_v1_github_profiles_handle_activity_Query;

export type GitHubProfileFollowersResponse =
	GET_v1_github_profiles_handle_followers_Response;
export type ListGitHubProfileFollowersParams =
	GET_v1_github_profiles_handle_followers_PathParams &
		GET_v1_github_profiles_handle_followers_Query;

export type GitHubProfileFollowingResponse =
	GET_v1_github_profiles_handle_following_Response;
export type ListGitHubProfileFollowingParams =
	GET_v1_github_profiles_handle_following_PathParams &
		GET_v1_github_profiles_handle_following_Query;

export type GitHubProfileContributionsResponse =
	GET_v1_github_profiles_handle_contributions_Response;
export type GetGitHubProfileContributionsParams =
	GET_v1_github_profiles_handle_contributions_PathParams &
		GET_v1_github_profiles_handle_contributions_Query;

export type GitHubRepositoryResponse = GET_v1_github_repositories_Response;
export type GetGitHubRepositoryParams = GET_v1_github_repositories_Query;

export type GitHubTrendingRepositoriesResponse =
	GET_v1_github_trending_repositories_Response;
export type ListGitHubTrendingRepositoriesParams =
	GET_v1_github_trending_repositories_Query;

export type GitHubTrendingDevelopersResponse =
	GET_v1_github_trending_developers_Response;
export type ListGitHubTrendingDevelopersParams =
	GET_v1_github_trending_developers_Query;

function buildQuery(
	params: Record<string, string | number | boolean | undefined>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) {
			query[key] = value;
		}
	}
	return query;
}

export class SocialFetchGitHubResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getProfile(
		params: GetGitHubProfileParams,
	): Promise<Result<GitHubProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_github_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<GitHubProfileResponse>(this.config, path, {
			method: GET_v1_github_profiles_handle.method,
		});
	}

	listProfileRepositories(
		params: ListGitHubProfileRepositoriesParams,
	): Promise<Result<GitHubProfileRepositoriesResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_github_profiles_handle_repositories.path,
			{ handle },
		);
		return requestJson<GitHubProfileRepositoriesResponse>(this.config, path, {
			method: GET_v1_github_profiles_handle_repositories.method,
			query: buildQuery(queryRest),
		});
	}

	listProfilePullRequests(
		params: ListGitHubProfilePullRequestsParams,
	): Promise<Result<GitHubProfilePullRequestsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_github_profiles_handle_pull_requests.path,
			{ handle },
		);
		return requestJson<GitHubProfilePullRequestsResponse>(this.config, path, {
			method: GET_v1_github_profiles_handle_pull_requests.method,
			query: buildQuery(queryRest),
		});
	}

	listProfileActivity(
		params: ListGitHubProfileActivityParams,
	): Promise<Result<GitHubProfileActivityResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_github_profiles_handle_activity.path,
			{ handle },
		);
		return requestJson<GitHubProfileActivityResponse>(this.config, path, {
			method: GET_v1_github_profiles_handle_activity.method,
			query: buildQuery(queryRest),
		});
	}

	listProfileFollowers(
		params: ListGitHubProfileFollowersParams,
	): Promise<Result<GitHubProfileFollowersResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_github_profiles_handle_followers.path,
			{ handle },
		);
		return requestJson<GitHubProfileFollowersResponse>(this.config, path, {
			method: GET_v1_github_profiles_handle_followers.method,
			query: buildQuery(queryRest),
		});
	}

	listProfileFollowing(
		params: ListGitHubProfileFollowingParams,
	): Promise<Result<GitHubProfileFollowingResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_github_profiles_handle_following.path,
			{ handle },
		);
		return requestJson<GitHubProfileFollowingResponse>(this.config, path, {
			method: GET_v1_github_profiles_handle_following.method,
			query: buildQuery(queryRest),
		});
	}

	getProfileContributions(
		params: GetGitHubProfileContributionsParams,
	): Promise<Result<GitHubProfileContributionsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_github_profiles_handle_contributions.path,
			{ handle },
		);
		return requestJson<GitHubProfileContributionsResponse>(this.config, path, {
			method: GET_v1_github_profiles_handle_contributions.method,
			query: buildQuery(queryRest),
		});
	}

	getRepository(
		params: GetGitHubRepositoryParams,
	): Promise<Result<GitHubRepositoryResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_github_repositories.path, {});
		return requestJson<GitHubRepositoryResponse>(this.config, path, {
			method: GET_v1_github_repositories.method,
			query: buildQuery(params),
		});
	}

	listTrendingRepositories(
		params: ListGitHubTrendingRepositoriesParams = {},
	): Promise<Result<GitHubTrendingRepositoriesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_github_trending_repositories.path,
			{},
		);
		return requestJson<GitHubTrendingRepositoriesResponse>(this.config, path, {
			method: GET_v1_github_trending_repositories.method,
			query: buildQuery(params),
		});
	}

	listTrendingDevelopers(
		params: ListGitHubTrendingDevelopersParams = {},
	): Promise<Result<GitHubTrendingDevelopersResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_github_trending_developers.path,
			{},
		);
		return requestJson<GitHubTrendingDevelopersResponse>(this.config, path, {
			method: GET_v1_github_trending_developers.method,
			query: buildQuery(params),
		});
	}
}

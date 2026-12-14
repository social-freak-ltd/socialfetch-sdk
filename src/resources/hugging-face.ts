import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_hugging_face_accounts_name_activity_PathParams,
	GET_v1_hugging_face_accounts_name_activity_Query,
	GET_v1_hugging_face_accounts_name_activity_Response,
	GET_v1_hugging_face_accounts_name_buckets_PathParams,
	GET_v1_hugging_face_accounts_name_buckets_Query,
	GET_v1_hugging_face_accounts_name_buckets_Response,
	GET_v1_hugging_face_accounts_name_followers_PathParams,
	GET_v1_hugging_face_accounts_name_followers_Query,
	GET_v1_hugging_face_accounts_name_followers_Response,
	GET_v1_hugging_face_accounts_name_PathParams,
	GET_v1_hugging_face_accounts_name_profile_PathParams,
	GET_v1_hugging_face_accounts_name_profile_Query,
	GET_v1_hugging_face_accounts_name_profile_Response,
	GET_v1_hugging_face_accounts_name_Query,
	GET_v1_hugging_face_accounts_name_Response,
	GET_v1_hugging_face_accounts_name_repos_PathParams,
	GET_v1_hugging_face_accounts_name_repos_Query,
	GET_v1_hugging_face_accounts_name_repos_Response,
	GET_v1_hugging_face_blog_posts_Query,
	GET_v1_hugging_face_blog_posts_Response,
	GET_v1_hugging_face_changes_Query,
	GET_v1_hugging_face_changes_Response,
	GET_v1_hugging_face_collections_owner_slug_PathParams,
	GET_v1_hugging_face_collections_owner_slug_Query,
	GET_v1_hugging_face_collections_owner_slug_Response,
	GET_v1_hugging_face_collections_Query,
	GET_v1_hugging_face_collections_Response,
	GET_v1_hugging_face_datasets_owner_name_PathParams,
	GET_v1_hugging_face_datasets_owner_name_Query,
	GET_v1_hugging_face_datasets_owner_name_Response,
	GET_v1_hugging_face_datasets_owner_name_rows_PathParams,
	GET_v1_hugging_face_datasets_owner_name_rows_Query,
	GET_v1_hugging_face_datasets_owner_name_rows_Response,
	GET_v1_hugging_face_datasets_owner_name_statistics_PathParams,
	GET_v1_hugging_face_datasets_owner_name_statistics_Query,
	GET_v1_hugging_face_datasets_owner_name_statistics_Response,
	GET_v1_hugging_face_datasets_owner_name_viewer_PathParams,
	GET_v1_hugging_face_datasets_owner_name_viewer_Query,
	GET_v1_hugging_face_datasets_owner_name_viewer_Response,
	GET_v1_hugging_face_datasets_Query,
	GET_v1_hugging_face_datasets_Response,
	GET_v1_hugging_face_inference_providers_models_Query,
	GET_v1_hugging_face_inference_providers_models_Response,
	GET_v1_hugging_face_kernels_owner_name_PathParams,
	GET_v1_hugging_face_kernels_owner_name_Query,
	GET_v1_hugging_face_kernels_owner_name_Response,
	GET_v1_hugging_face_kernels_Query,
	GET_v1_hugging_face_kernels_Response,
	GET_v1_hugging_face_models_owner_name_PathParams,
	GET_v1_hugging_face_models_owner_name_Query,
	GET_v1_hugging_face_models_owner_name_Response,
	GET_v1_hugging_face_models_Query,
	GET_v1_hugging_face_models_Response,
	GET_v1_hugging_face_organizations_name_members_PathParams,
	GET_v1_hugging_face_organizations_name_members_Query,
	GET_v1_hugging_face_organizations_name_members_Response,
	GET_v1_hugging_face_papers_arxivId_content_PathParams,
	GET_v1_hugging_face_papers_arxivId_content_Query,
	GET_v1_hugging_face_papers_arxivId_content_Response,
	GET_v1_hugging_face_papers_arxivId_PathParams,
	GET_v1_hugging_face_papers_arxivId_Query,
	GET_v1_hugging_face_papers_arxivId_Response,
	GET_v1_hugging_face_papers_arxivId_repos_PathParams,
	GET_v1_hugging_face_papers_arxivId_repos_Query,
	GET_v1_hugging_face_papers_arxivId_repos_Response,
	GET_v1_hugging_face_papers_daily_Query,
	GET_v1_hugging_face_papers_daily_Response,
	GET_v1_hugging_face_papers_Query,
	GET_v1_hugging_face_papers_Response,
	GET_v1_hugging_face_posts_Query,
	GET_v1_hugging_face_posts_Response,
	GET_v1_hugging_face_repos_repoType_owner_name_commits_PathParams,
	GET_v1_hugging_face_repos_repoType_owner_name_commits_Query,
	GET_v1_hugging_face_repos_repoType_owner_name_commits_Response,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_number_PathParams,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_number_Query,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_number_Response,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_PathParams,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_Query,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_Response,
	GET_v1_hugging_face_repos_repoType_owner_name_files_PathParams,
	GET_v1_hugging_face_repos_repoType_owner_name_files_Query,
	GET_v1_hugging_face_repos_repoType_owner_name_files_Response,
	GET_v1_hugging_face_repos_repoType_owner_name_likers_PathParams,
	GET_v1_hugging_face_repos_repoType_owner_name_likers_Query,
	GET_v1_hugging_face_repos_repoType_owner_name_likers_Response,
	GET_v1_hugging_face_repos_repoType_owner_name_readme_PathParams,
	GET_v1_hugging_face_repos_repoType_owner_name_readme_Query,
	GET_v1_hugging_face_repos_repoType_owner_name_readme_Response,
	GET_v1_hugging_face_search_Query,
	GET_v1_hugging_face_search_Response,
	GET_v1_hugging_face_search_readmes_Query,
	GET_v1_hugging_face_search_readmes_Response,
	GET_v1_hugging_face_spaces_owner_name_PathParams,
	GET_v1_hugging_face_spaces_owner_name_Query,
	GET_v1_hugging_face_spaces_owner_name_Response,
	GET_v1_hugging_face_spaces_Query,
	GET_v1_hugging_face_spaces_Response,
	GET_v1_hugging_face_spaces_semantic_search_Query,
	GET_v1_hugging_face_spaces_semantic_search_Response,
	GET_v1_hugging_face_tags_Query,
	GET_v1_hugging_face_tags_Response,
	GET_v1_hugging_face_trending_Query,
	GET_v1_hugging_face_trending_Response,
	GET_v1_hugging_face_users_name_following_PathParams,
	GET_v1_hugging_face_users_name_following_Query,
	GET_v1_hugging_face_users_name_following_Response,
	GET_v1_hugging_face_users_name_likes_PathParams,
	GET_v1_hugging_face_users_name_likes_Query,
	GET_v1_hugging_face_users_name_likes_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_hugging_face_accounts_name,
	GET_v1_hugging_face_accounts_name_activity,
	GET_v1_hugging_face_accounts_name_buckets,
	GET_v1_hugging_face_accounts_name_followers,
	GET_v1_hugging_face_accounts_name_profile,
	GET_v1_hugging_face_accounts_name_repos,
	GET_v1_hugging_face_blog_posts,
	GET_v1_hugging_face_changes,
	GET_v1_hugging_face_collections,
	GET_v1_hugging_face_collections_owner_slug,
	GET_v1_hugging_face_datasets,
	GET_v1_hugging_face_datasets_owner_name,
	GET_v1_hugging_face_datasets_owner_name_rows,
	GET_v1_hugging_face_datasets_owner_name_statistics,
	GET_v1_hugging_face_datasets_owner_name_viewer,
	GET_v1_hugging_face_inference_providers_models,
	GET_v1_hugging_face_kernels,
	GET_v1_hugging_face_kernels_owner_name,
	GET_v1_hugging_face_models,
	GET_v1_hugging_face_models_owner_name,
	GET_v1_hugging_face_organizations_name_members,
	GET_v1_hugging_face_papers,
	GET_v1_hugging_face_papers_arxivId,
	GET_v1_hugging_face_papers_arxivId_content,
	GET_v1_hugging_face_papers_arxivId_repos,
	GET_v1_hugging_face_papers_daily,
	GET_v1_hugging_face_posts,
	GET_v1_hugging_face_repos_repoType_owner_name_commits,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_number,
	GET_v1_hugging_face_repos_repoType_owner_name_files,
	GET_v1_hugging_face_repos_repoType_owner_name_likers,
	GET_v1_hugging_face_repos_repoType_owner_name_readme,
	GET_v1_hugging_face_search,
	GET_v1_hugging_face_search_readmes,
	GET_v1_hugging_face_spaces,
	GET_v1_hugging_face_spaces_owner_name,
	GET_v1_hugging_face_spaces_semantic_search,
	GET_v1_hugging_face_tags,
	GET_v1_hugging_face_trending,
	GET_v1_hugging_face_users_name_following,
	GET_v1_hugging_face_users_name_likes,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

type SdkOperation = {
	method: "GET";
	path: string;
};

/** Splits the path parameters from the query and sends the request. */
function request<TResponse>(
	config: ResolvedSocialFetchConfig,
	operation: SdkOperation,
	params: Record<string, unknown>,
	pathKeys: readonly string[],
): Promise<Result<TResponse, SocialFetchSdkError>> {
	const pathParams: Record<string, string> = {};
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined) continue;
		if (pathKeys.includes(key)) pathParams[key] = String(value);
		else query[key] = value as string | number | boolean;
	}
	return requestJson<TResponse>(
		config,
		buildPathFromTemplate(operation.path, pathParams),
		{ method: operation.method, query },
	);
}

export type HuggingFaceSearchModelsResponse =
	GET_v1_hugging_face_models_Response;
export type HuggingFaceSearchModelsParams = GET_v1_hugging_face_models_Query;
export type HuggingFaceGetModelResponse =
	GET_v1_hugging_face_models_owner_name_Response;
export type HuggingFaceGetModelParams =
	GET_v1_hugging_face_models_owner_name_PathParams &
		GET_v1_hugging_face_models_owner_name_Query;
export type HuggingFaceSearchDatasetsResponse =
	GET_v1_hugging_face_datasets_Response;
export type HuggingFaceSearchDatasetsParams =
	GET_v1_hugging_face_datasets_Query;
export type HuggingFaceGetDatasetResponse =
	GET_v1_hugging_face_datasets_owner_name_Response;
export type HuggingFaceGetDatasetParams =
	GET_v1_hugging_face_datasets_owner_name_PathParams &
		GET_v1_hugging_face_datasets_owner_name_Query;
export type HuggingFaceSearchSpacesResponse =
	GET_v1_hugging_face_spaces_Response;
export type HuggingFaceSearchSpacesParams = GET_v1_hugging_face_spaces_Query;
export type HuggingFaceGetSpaceResponse =
	GET_v1_hugging_face_spaces_owner_name_Response;
export type HuggingFaceGetSpaceParams =
	GET_v1_hugging_face_spaces_owner_name_PathParams &
		GET_v1_hugging_face_spaces_owner_name_Query;
export type HuggingFaceGetReadmeResponse =
	GET_v1_hugging_face_repos_repoType_owner_name_readme_Response;
export type HuggingFaceGetReadmeParams =
	GET_v1_hugging_face_repos_repoType_owner_name_readme_PathParams &
		GET_v1_hugging_face_repos_repoType_owner_name_readme_Query;
export type HuggingFaceListFilesResponse =
	GET_v1_hugging_face_repos_repoType_owner_name_files_Response;
export type HuggingFaceListFilesParams =
	GET_v1_hugging_face_repos_repoType_owner_name_files_PathParams &
		GET_v1_hugging_face_repos_repoType_owner_name_files_Query;
export type HuggingFaceListCommitsResponse =
	GET_v1_hugging_face_repos_repoType_owner_name_commits_Response;
export type HuggingFaceListCommitsParams =
	GET_v1_hugging_face_repos_repoType_owner_name_commits_PathParams &
		GET_v1_hugging_face_repos_repoType_owner_name_commits_Query;
export type HuggingFaceListDiscussionsResponse =
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_Response;
export type HuggingFaceListDiscussionsParams =
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_PathParams &
		GET_v1_hugging_face_repos_repoType_owner_name_discussions_Query;
export type HuggingFaceGetDiscussionResponse =
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_number_Response;
export type HuggingFaceGetDiscussionParams =
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_number_PathParams &
		GET_v1_hugging_face_repos_repoType_owner_name_discussions_number_Query;
export type HuggingFaceListLikersResponse =
	GET_v1_hugging_face_repos_repoType_owner_name_likers_Response;
export type HuggingFaceListLikersParams =
	GET_v1_hugging_face_repos_repoType_owner_name_likers_PathParams &
		GET_v1_hugging_face_repos_repoType_owner_name_likers_Query;
export type HuggingFaceGetAccountResponse =
	GET_v1_hugging_face_accounts_name_Response;
export type HuggingFaceGetAccountParams =
	GET_v1_hugging_face_accounts_name_PathParams &
		GET_v1_hugging_face_accounts_name_Query;
export type HuggingFaceListAccountReposResponse =
	GET_v1_hugging_face_accounts_name_repos_Response;
export type HuggingFaceListAccountReposParams =
	GET_v1_hugging_face_accounts_name_repos_PathParams &
		GET_v1_hugging_face_accounts_name_repos_Query;
export type HuggingFaceListFollowersResponse =
	GET_v1_hugging_face_accounts_name_followers_Response;
export type HuggingFaceListFollowersParams =
	GET_v1_hugging_face_accounts_name_followers_PathParams &
		GET_v1_hugging_face_accounts_name_followers_Query;
export type HuggingFaceListFollowingResponse =
	GET_v1_hugging_face_users_name_following_Response;
export type HuggingFaceListFollowingParams =
	GET_v1_hugging_face_users_name_following_PathParams &
		GET_v1_hugging_face_users_name_following_Query;
export type HuggingFaceListLikesResponse =
	GET_v1_hugging_face_users_name_likes_Response;
export type HuggingFaceListLikesParams =
	GET_v1_hugging_face_users_name_likes_PathParams &
		GET_v1_hugging_face_users_name_likes_Query;
export type HuggingFaceListActivityResponse =
	GET_v1_hugging_face_accounts_name_activity_Response;
export type HuggingFaceListActivityParams =
	GET_v1_hugging_face_accounts_name_activity_PathParams &
		GET_v1_hugging_face_accounts_name_activity_Query;
export type HuggingFaceListOrganizationMembersResponse =
	GET_v1_hugging_face_organizations_name_members_Response;
export type HuggingFaceListOrganizationMembersParams =
	GET_v1_hugging_face_organizations_name_members_PathParams &
		GET_v1_hugging_face_organizations_name_members_Query;
export type HuggingFaceListBucketsResponse =
	GET_v1_hugging_face_accounts_name_buckets_Response;
export type HuggingFaceListBucketsParams =
	GET_v1_hugging_face_accounts_name_buckets_PathParams &
		GET_v1_hugging_face_accounts_name_buckets_Query;
export type HuggingFaceGetProfileResponse =
	GET_v1_hugging_face_accounts_name_profile_Response;
export type HuggingFaceGetProfileParams =
	GET_v1_hugging_face_accounts_name_profile_PathParams &
		GET_v1_hugging_face_accounts_name_profile_Query;
export type HuggingFaceListDailyPapersResponse =
	GET_v1_hugging_face_papers_daily_Response;
export type HuggingFaceListDailyPapersParams =
	GET_v1_hugging_face_papers_daily_Query;
export type HuggingFaceSearchPapersResponse =
	GET_v1_hugging_face_papers_Response;
export type HuggingFaceSearchPapersParams = GET_v1_hugging_face_papers_Query;
export type HuggingFaceGetPaperResponse =
	GET_v1_hugging_face_papers_arxivId_Response;
export type HuggingFaceGetPaperParams =
	GET_v1_hugging_face_papers_arxivId_PathParams &
		GET_v1_hugging_face_papers_arxivId_Query;
export type HuggingFaceListPaperReposResponse =
	GET_v1_hugging_face_papers_arxivId_repos_Response;
export type HuggingFaceListPaperReposParams =
	GET_v1_hugging_face_papers_arxivId_repos_PathParams &
		GET_v1_hugging_face_papers_arxivId_repos_Query;
export type HuggingFaceGetPaperContentResponse =
	GET_v1_hugging_face_papers_arxivId_content_Response;
export type HuggingFaceGetPaperContentParams =
	GET_v1_hugging_face_papers_arxivId_content_PathParams &
		GET_v1_hugging_face_papers_arxivId_content_Query;
export type HuggingFaceSearchCollectionsResponse =
	GET_v1_hugging_face_collections_Response;
export type HuggingFaceSearchCollectionsParams =
	GET_v1_hugging_face_collections_Query;
export type HuggingFaceGetCollectionResponse =
	GET_v1_hugging_face_collections_owner_slug_Response;
export type HuggingFaceGetCollectionParams =
	GET_v1_hugging_face_collections_owner_slug_PathParams &
		GET_v1_hugging_face_collections_owner_slug_Query;
export type HuggingFaceListPostsResponse = GET_v1_hugging_face_posts_Response;
export type HuggingFaceListPostsParams = GET_v1_hugging_face_posts_Query;
export type HuggingFaceListBlogPostsResponse =
	GET_v1_hugging_face_blog_posts_Response;
export type HuggingFaceListBlogPostsParams =
	GET_v1_hugging_face_blog_posts_Query;
export type HuggingFaceListTrendingResponse =
	GET_v1_hugging_face_trending_Response;
export type HuggingFaceListTrendingParams = GET_v1_hugging_face_trending_Query;
export type HuggingFaceSearchAllResponse = GET_v1_hugging_face_search_Response;
export type HuggingFaceSearchAllParams = GET_v1_hugging_face_search_Query;
export type HuggingFaceSearchReadmesResponse =
	GET_v1_hugging_face_search_readmes_Response;
export type HuggingFaceSearchReadmesParams =
	GET_v1_hugging_face_search_readmes_Query;
export type HuggingFaceSearchSpacesByDescriptionResponse =
	GET_v1_hugging_face_spaces_semantic_search_Response;
export type HuggingFaceSearchSpacesByDescriptionParams =
	GET_v1_hugging_face_spaces_semantic_search_Query;
export type HuggingFaceListTagsResponse = GET_v1_hugging_face_tags_Response;
export type HuggingFaceListTagsParams = GET_v1_hugging_face_tags_Query;
export type HuggingFaceListInferenceModelsResponse =
	GET_v1_hugging_face_inference_providers_models_Response;
export type HuggingFaceListInferenceModelsParams =
	GET_v1_hugging_face_inference_providers_models_Query;
export type HuggingFaceListChangesResponse =
	GET_v1_hugging_face_changes_Response;
export type HuggingFaceListChangesParams = GET_v1_hugging_face_changes_Query;
export type HuggingFaceGetDatasetViewerResponse =
	GET_v1_hugging_face_datasets_owner_name_viewer_Response;
export type HuggingFaceGetDatasetViewerParams =
	GET_v1_hugging_face_datasets_owner_name_viewer_PathParams &
		GET_v1_hugging_face_datasets_owner_name_viewer_Query;
export type HuggingFaceListDatasetRowsResponse =
	GET_v1_hugging_face_datasets_owner_name_rows_Response;
export type HuggingFaceListDatasetRowsParams =
	GET_v1_hugging_face_datasets_owner_name_rows_PathParams &
		GET_v1_hugging_face_datasets_owner_name_rows_Query;
export type HuggingFaceGetDatasetStatisticsResponse =
	GET_v1_hugging_face_datasets_owner_name_statistics_Response;
export type HuggingFaceGetDatasetStatisticsParams =
	GET_v1_hugging_face_datasets_owner_name_statistics_PathParams &
		GET_v1_hugging_face_datasets_owner_name_statistics_Query;
export type HuggingFaceSearchKernelsResponse =
	GET_v1_hugging_face_kernels_Response;
export type HuggingFaceSearchKernelsParams = GET_v1_hugging_face_kernels_Query;
export type HuggingFaceGetKernelResponse =
	GET_v1_hugging_face_kernels_owner_name_Response;
export type HuggingFaceGetKernelParams =
	GET_v1_hugging_face_kernels_owner_name_PathParams &
		GET_v1_hugging_face_kernels_owner_name_Query;

/** Hugging Face: models, datasets, Spaces, papers, collections, repository files and accounts. */
export class SocialFetchHuggingFaceResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Search models by keyword and filters. */
	searchModels(
		params: HuggingFaceSearchModelsParams,
	): Promise<Result<HuggingFaceSearchModelsResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_models, params, []);
	}

	/** Get one model with its card, weights and providers. */
	getModel(
		params: HuggingFaceGetModelParams,
	): Promise<Result<HuggingFaceGetModelResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_models_owner_name, params, [
			"owner",
			"name",
		]);
	}

	/** Search datasets by keyword and filters. */
	searchDatasets(
		params: HuggingFaceSearchDatasetsParams,
	): Promise<Result<HuggingFaceSearchDatasetsResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_datasets, params, []);
	}

	/** Get one dataset with its card and sizes. */
	getDataset(
		params: HuggingFaceGetDatasetParams,
	): Promise<Result<HuggingFaceGetDatasetResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_datasets_owner_name,
			params,
			["owner", "name"],
		);
	}

	/** Search Spaces by keyword, SDK and tags. */
	searchSpaces(
		params: HuggingFaceSearchSpacesParams,
	): Promise<Result<HuggingFaceSearchSpacesResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_spaces, params, []);
	}

	/** Get one Space with its app URL and runtime. */
	getSpace(
		params: HuggingFaceGetSpaceParams,
	): Promise<Result<HuggingFaceGetSpaceResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_spaces_owner_name, params, [
			"owner",
			"name",
		]);
	}

	/** Read a repository README as markdown. */
	getReadme(
		params: HuggingFaceGetReadmeParams,
	): Promise<Result<HuggingFaceGetReadmeResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_repos_repoType_owner_name_readme,
			params,
			["repoType", "owner", "name"],
		);
	}

	/** List a repository's files and folders. */
	listFiles(
		params: HuggingFaceListFilesParams,
	): Promise<Result<HuggingFaceListFilesResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_repos_repoType_owner_name_files,
			params,
			["repoType", "owner", "name"],
		);
	}

	/** List a repository's commit history. */
	listCommits(
		params: HuggingFaceListCommitsParams,
	): Promise<Result<HuggingFaceListCommitsResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_repos_repoType_owner_name_commits,
			params,
			["repoType", "owner", "name"],
		);
	}

	/** List a repository's discussions and pull requests. */
	listDiscussions(
		params: HuggingFaceListDiscussionsParams,
	): Promise<Result<HuggingFaceListDiscussionsResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_repos_repoType_owner_name_discussions,
			params,
			["repoType", "owner", "name"],
		);
	}

	/** Get one discussion with its full timeline. */
	getDiscussion(
		params: HuggingFaceGetDiscussionParams,
	): Promise<Result<HuggingFaceGetDiscussionResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_repos_repoType_owner_name_discussions_number,
			params,
			["repoType", "owner", "name", "number"],
		);
	}

	/** List the accounts that liked a repository. */
	listLikers(
		params: HuggingFaceListLikersParams,
	): Promise<Result<HuggingFaceListLikersResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_repos_repoType_owner_name_likers,
			params,
			["repoType", "owner", "name"],
		);
	}

	/** Get a user or organization with its counts. */
	getAccount(
		params: HuggingFaceGetAccountParams,
	): Promise<Result<HuggingFaceGetAccountResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_accounts_name, params, [
			"name",
		]);
	}

	/** List an account's repositories. */
	listAccountRepos(
		params: HuggingFaceListAccountReposParams,
	): Promise<Result<HuggingFaceListAccountReposResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_accounts_name_repos,
			params,
			["name"],
		);
	}

	/** List an account's followers. */
	listFollowers(
		params: HuggingFaceListFollowersParams,
	): Promise<Result<HuggingFaceListFollowersResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_accounts_name_followers,
			params,
			["name"],
		);
	}

	/** List the accounts a user follows. */
	listFollowing(
		params: HuggingFaceListFollowingParams,
	): Promise<Result<HuggingFaceListFollowingResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_users_name_following,
			params,
			["name"],
		);
	}

	/** List the repositories a user liked. */
	listLikes(
		params: HuggingFaceListLikesParams,
	): Promise<Result<HuggingFaceListLikesResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_users_name_likes, params, [
			"name",
		]);
	}

	/** List an account's recent public activity. */
	listActivity(
		params: HuggingFaceListActivityParams,
	): Promise<Result<HuggingFaceListActivityResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_accounts_name_activity,
			params,
			["name"],
		);
	}

	/** List an organization's members. */
	listOrganizationMembers(
		params: HuggingFaceListOrganizationMembersParams,
	): Promise<
		Result<HuggingFaceListOrganizationMembersResponse, SocialFetchSdkError>
	> {
		return request(
			this.config,
			GET_v1_hugging_face_organizations_name_members,
			params,
			["name"],
		);
	}

	/** List an account's public storage buckets. */
	listBuckets(
		params: HuggingFaceListBucketsParams,
	): Promise<Result<HuggingFaceListBucketsResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_accounts_name_buckets,
			params,
			["name"],
		);
	}

	/** Get the data a profile page carries. */
	getProfile(
		params: HuggingFaceGetProfileParams,
	): Promise<Result<HuggingFaceGetProfileResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_accounts_name_profile,
			params,
			["name"],
		);
	}

	/** List the daily papers for a day, week or month. */
	listDailyPapers(
		params: HuggingFaceListDailyPapersParams,
	): Promise<Result<HuggingFaceListDailyPapersResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_papers_daily, params, []);
	}

	/** Search papers, or list the newest. */
	searchPapers(
		params: HuggingFaceSearchPapersParams,
	): Promise<Result<HuggingFaceSearchPapersResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_papers, params, []);
	}

	/** Get one paper with authors and citing repositories. */
	getPaper(
		params: HuggingFaceGetPaperParams,
	): Promise<Result<HuggingFaceGetPaperResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_papers_arxivId, params, [
			"arxivId",
		]);
	}

	/** List repositories that cite a paper. */
	listPaperRepos(
		params: HuggingFaceListPaperReposParams,
	): Promise<Result<HuggingFaceListPaperReposResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_papers_arxivId_repos,
			params,
			["arxivId"],
		);
	}

	/** Get a paper's full text as markdown. */
	getPaperContent(
		params: HuggingFaceGetPaperContentParams,
	): Promise<Result<HuggingFaceGetPaperContentResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_papers_arxivId_content,
			params,
			["arxivId"],
		);
	}

	/** Search curated collections. */
	searchCollections(
		params: HuggingFaceSearchCollectionsParams,
	): Promise<
		Result<HuggingFaceSearchCollectionsResponse, SocialFetchSdkError>
	> {
		return request(this.config, GET_v1_hugging_face_collections, params, []);
	}

	/** Get one collection with every item. */
	getCollection(
		params: HuggingFaceGetCollectionParams,
	): Promise<Result<HuggingFaceGetCollectionResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_collections_owner_slug,
			params,
			["owner", "slug"],
		);
	}

	/** List the community posts feed. */
	listPosts(
		params: HuggingFaceListPostsParams = {},
	): Promise<Result<HuggingFaceListPostsResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_posts, params, []);
	}

	/** List official or community blog posts. */
	listBlogPosts(
		params: HuggingFaceListBlogPostsParams,
	): Promise<Result<HuggingFaceListBlogPostsResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_blog_posts, params, []);
	}

	/** List the repositories trending now. */
	listTrending(
		params: HuggingFaceListTrendingParams,
	): Promise<Result<HuggingFaceListTrendingResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_trending, params, []);
	}

	/** Search every kind of result in one call. */
	searchAll(
		params: HuggingFaceSearchAllParams,
	): Promise<Result<HuggingFaceSearchAllResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_search, params, []);
	}

	/** Search repository files and READMEs. */
	searchReadmes(
		params: HuggingFaceSearchReadmesParams,
	): Promise<Result<HuggingFaceSearchReadmesResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_search_readmes, params, []);
	}

	/** Find Spaces by a plain-language description. */
	searchSpacesByDescription(
		params: HuggingFaceSearchSpacesByDescriptionParams,
	): Promise<
		Result<HuggingFaceSearchSpacesByDescriptionResponse, SocialFetchSdkError>
	> {
		return request(
			this.config,
			GET_v1_hugging_face_spaces_semantic_search,
			params,
			[],
		);
	}

	/** List the tags of one group. */
	listTags(
		params: HuggingFaceListTagsParams,
	): Promise<Result<HuggingFaceListTagsResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_tags, params, []);
	}

	/** List hosted inference models with prices. */
	listInferenceModels(
		params: HuggingFaceListInferenceModelsParams = {},
	): Promise<
		Result<HuggingFaceListInferenceModelsResponse, SocialFetchSdkError>
	> {
		return request(
			this.config,
			GET_v1_hugging_face_inference_providers_models,
			params,
			[],
		);
	}

	/** List recently changed pages. */
	listChanges(
		params: HuggingFaceListChangesParams,
	): Promise<Result<HuggingFaceListChangesResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_changes, params, []);
	}

	/** Get a dataset's row facts. */
	getDatasetViewer(
		params: HuggingFaceGetDatasetViewerParams,
	): Promise<Result<HuggingFaceGetDatasetViewerResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_datasets_owner_name_viewer,
			params,
			["owner", "name"],
		);
	}

	/** Read a page of a dataset's rows. */
	listDatasetRows(
		params: HuggingFaceListDatasetRowsParams,
	): Promise<Result<HuggingFaceListDatasetRowsResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_datasets_owner_name_rows,
			params,
			["owner", "name"],
		);
	}

	/** Get per-column statistics for a split. */
	getDatasetStatistics(
		params: HuggingFaceGetDatasetStatisticsParams,
	): Promise<
		Result<HuggingFaceGetDatasetStatisticsResponse, SocialFetchSdkError>
	> {
		return request(
			this.config,
			GET_v1_hugging_face_datasets_owner_name_statistics,
			params,
			["owner", "name"],
		);
	}

	/** Search compute kernels. */
	searchKernels(
		params: HuggingFaceSearchKernelsParams,
	): Promise<Result<HuggingFaceSearchKernelsResponse, SocialFetchSdkError>> {
		return request(this.config, GET_v1_hugging_face_kernels, params, []);
	}

	/** Get one compute kernel. */
	getKernel(
		params: HuggingFaceGetKernelParams,
	): Promise<Result<HuggingFaceGetKernelResponse, SocialFetchSdkError>> {
		return request(
			this.config,
			GET_v1_hugging_face_kernels_owner_name,
			params,
			["owner", "name"],
		);
	}
}

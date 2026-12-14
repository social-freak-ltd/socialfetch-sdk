import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_fandom_wikis_wiki_activity_PathParams,
	GET_v1_fandom_wikis_wiki_activity_Query,
	GET_v1_fandom_wikis_wiki_activity_Response,
	GET_v1_fandom_wikis_wiki_article_comments_PathParams,
	GET_v1_fandom_wikis_wiki_article_comments_Query,
	GET_v1_fandom_wikis_wiki_article_comments_Response,
	GET_v1_fandom_wikis_wiki_category_members_PathParams,
	GET_v1_fandom_wikis_wiki_category_members_Query,
	GET_v1_fandom_wikis_wiki_category_members_Response,
	GET_v1_fandom_wikis_wiki_discussions_PathParams,
	GET_v1_fandom_wikis_wiki_discussions_Query,
	GET_v1_fandom_wikis_wiki_discussions_Response,
	GET_v1_fandom_wikis_wiki_discussions_threadId_PathParams,
	GET_v1_fandom_wikis_wiki_discussions_threadId_Query,
	GET_v1_fandom_wikis_wiki_discussions_threadId_Response,
	GET_v1_fandom_wikis_wiki_PathParams,
	GET_v1_fandom_wikis_wiki_page_PathParams,
	GET_v1_fandom_wikis_wiki_page_Query,
	GET_v1_fandom_wikis_wiki_page_Response,
	GET_v1_fandom_wikis_wiki_pages_PathParams,
	GET_v1_fandom_wikis_wiki_pages_Query,
	GET_v1_fandom_wikis_wiki_pages_Response,
	GET_v1_fandom_wikis_wiki_Query,
	GET_v1_fandom_wikis_wiki_Response,
	GET_v1_fandom_wikis_wiki_recent_changes_PathParams,
	GET_v1_fandom_wikis_wiki_recent_changes_Query,
	GET_v1_fandom_wikis_wiki_recent_changes_Response,
	GET_v1_fandom_wikis_wiki_search_PathParams,
	GET_v1_fandom_wikis_wiki_search_Query,
	GET_v1_fandom_wikis_wiki_search_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_fandom_wikis_wiki,
	GET_v1_fandom_wikis_wiki_activity,
	GET_v1_fandom_wikis_wiki_article_comments,
	GET_v1_fandom_wikis_wiki_category_members,
	GET_v1_fandom_wikis_wiki_discussions,
	GET_v1_fandom_wikis_wiki_discussions_threadId,
	GET_v1_fandom_wikis_wiki_page,
	GET_v1_fandom_wikis_wiki_pages,
	GET_v1_fandom_wikis_wiki_recent_changes,
	GET_v1_fandom_wikis_wiki_search,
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

export type FandomWikiResponse = GET_v1_fandom_wikis_wiki_Response;
export type GetFandomWikiParams = GET_v1_fandom_wikis_wiki_PathParams &
	GET_v1_fandom_wikis_wiki_Query;

export type FandomPageResponse = GET_v1_fandom_wikis_wiki_page_Response;
export type GetFandomPageParams = GET_v1_fandom_wikis_wiki_page_PathParams &
	GET_v1_fandom_wikis_wiki_page_Query;

export type FandomSearchResponse = GET_v1_fandom_wikis_wiki_search_Response;
export type SearchFandomSearchParams =
	GET_v1_fandom_wikis_wiki_search_PathParams &
		GET_v1_fandom_wikis_wiki_search_Query;

export type FandomPagesResponse = GET_v1_fandom_wikis_wiki_pages_Response;
export type ListFandomPagesParams = GET_v1_fandom_wikis_wiki_pages_PathParams &
	GET_v1_fandom_wikis_wiki_pages_Query;

export type FandomCategoryMembersResponse =
	GET_v1_fandom_wikis_wiki_category_members_Response;
export type ListFandomCategoryMembersParams =
	GET_v1_fandom_wikis_wiki_category_members_PathParams &
		GET_v1_fandom_wikis_wiki_category_members_Query;

export type FandomArticleCommentsResponse =
	GET_v1_fandom_wikis_wiki_article_comments_Response;
export type ListFandomArticleCommentsParams =
	GET_v1_fandom_wikis_wiki_article_comments_PathParams &
		GET_v1_fandom_wikis_wiki_article_comments_Query;

export type FandomDiscussionsResponse =
	GET_v1_fandom_wikis_wiki_discussions_Response;
export type ListFandomDiscussionsParams =
	GET_v1_fandom_wikis_wiki_discussions_PathParams &
		GET_v1_fandom_wikis_wiki_discussions_Query;

export type FandomDiscussionThreadResponse =
	GET_v1_fandom_wikis_wiki_discussions_threadId_Response;
export type GetFandomDiscussionThreadParams =
	GET_v1_fandom_wikis_wiki_discussions_threadId_PathParams &
		GET_v1_fandom_wikis_wiki_discussions_threadId_Query;

export type FandomActivityResponse = GET_v1_fandom_wikis_wiki_activity_Response;
export type ListFandomActivityParams =
	GET_v1_fandom_wikis_wiki_activity_PathParams &
		GET_v1_fandom_wikis_wiki_activity_Query;

export type FandomRecentChangesResponse =
	GET_v1_fandom_wikis_wiki_recent_changes_Response;
export type ListFandomRecentChangesParams =
	GET_v1_fandom_wikis_wiki_recent_changes_PathParams &
		GET_v1_fandom_wikis_wiki_recent_changes_Query;

/** Fandom wikis: pages, search, comments, Discussions, activity and recent changes. */
export class SocialFetchFandomResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a wiki's metadata, statistics and enabled features. */
	getWiki(
		params: GetFandomWikiParams,
	): Promise<Result<FandomWikiResponse, SocialFetchSdkError>> {
		const { wiki, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_fandom_wikis_wiki.path, { wiki });
		return requestJson<FandomWikiResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki.method,
			query: toQuery(queryRest),
		});
	}

	/** Get an article's text, wikitext, infoboxes and metadata. */
	getPage(
		params: GetFandomPageParams,
	): Promise<Result<FandomPageResponse, SocialFetchSdkError>> {
		const { wiki, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_fandom_wikis_wiki_page.path, {
			wiki,
		});
		return requestJson<FandomPageResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki_page.method,
			query: toQuery(queryRest),
		});
	}

	/** Search a wiki's pages. */
	search(
		params: SearchFandomSearchParams,
	): Promise<Result<FandomSearchResponse, SocialFetchSdkError>> {
		const { wiki, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_fandom_wikis_wiki_search.path, {
			wiki,
		});
		return requestJson<FandomSearchResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki_search.method,
			query: toQuery(queryRest),
		});
	}

	/** List every page on a wiki in title order. */
	listPages(
		params: ListFandomPagesParams,
	): Promise<Result<FandomPagesResponse, SocialFetchSdkError>> {
		const { wiki, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_fandom_wikis_wiki_pages.path, {
			wiki,
		});
		return requestJson<FandomPagesResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki_pages.method,
			query: toQuery(queryRest),
		});
	}

	/** List a category's pages, subcategories and files. */
	listCategoryMembers(
		params: ListFandomCategoryMembersParams,
	): Promise<Result<FandomCategoryMembersResponse, SocialFetchSdkError>> {
		const { wiki, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_fandom_wikis_wiki_category_members.path,
			{ wiki },
		);
		return requestJson<FandomCategoryMembersResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki_category_members.method,
			query: toQuery(queryRest),
		});
	}

	/** List comments and replies under an article. */
	listArticleComments(
		params: ListFandomArticleCommentsParams,
	): Promise<Result<FandomArticleCommentsResponse, SocialFetchSdkError>> {
		const { wiki, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_fandom_wikis_wiki_article_comments.path,
			{ wiki },
		);
		return requestJson<FandomArticleCommentsResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki_article_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** List Discussions threads. */
	listDiscussions(
		params: ListFandomDiscussionsParams,
	): Promise<Result<FandomDiscussionsResponse, SocialFetchSdkError>> {
		const { wiki, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_fandom_wikis_wiki_discussions.path,
			{ wiki },
		);
		return requestJson<FandomDiscussionsResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki_discussions.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a Discussions thread and a page of its replies. */
	getDiscussionThread(
		params: GetFandomDiscussionThreadParams,
	): Promise<Result<FandomDiscussionThreadResponse, SocialFetchSdkError>> {
		const { wiki, threadId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_fandom_wikis_wiki_discussions_threadId.path,
			{ wiki, threadId },
		);
		return requestJson<FandomDiscussionThreadResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki_discussions_threadId.method,
			query: toQuery(queryRest),
		});
	}

	/** List every new post: Discussions, article comments and message walls. */
	listActivity(
		params: ListFandomActivityParams,
	): Promise<Result<FandomActivityResponse, SocialFetchSdkError>> {
		const { wiki, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_fandom_wikis_wiki_activity.path, {
			wiki,
		});
		return requestJson<FandomActivityResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki_activity.method,
			query: toQuery(queryRest),
		});
	}

	/** List recent edits, new pages and log events. */
	listRecentChanges(
		params: ListFandomRecentChangesParams,
	): Promise<Result<FandomRecentChangesResponse, SocialFetchSdkError>> {
		const { wiki, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_fandom_wikis_wiki_recent_changes.path,
			{ wiki },
		);
		return requestJson<FandomRecentChangesResponse>(this.config, path, {
			method: GET_v1_fandom_wikis_wiki_recent_changes.method,
			query: toQuery(queryRest),
		});
	}
}

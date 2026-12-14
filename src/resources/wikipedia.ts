import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_wikipedia_categories_title_members_PathParams,
	GET_v1_wikipedia_categories_title_members_Query,
	GET_v1_wikipedia_categories_title_members_Response,
	GET_v1_wikipedia_feed_Query,
	GET_v1_wikipedia_feed_Response,
	GET_v1_wikipedia_geosearch_Query,
	GET_v1_wikipedia_geosearch_Response,
	GET_v1_wikipedia_logs_Query,
	GET_v1_wikipedia_logs_Response,
	GET_v1_wikipedia_on_this_day_Query,
	GET_v1_wikipedia_on_this_day_Response,
	GET_v1_wikipedia_pages_Query,
	GET_v1_wikipedia_pages_Response,
	GET_v1_wikipedia_pages_title_backlinks_PathParams,
	GET_v1_wikipedia_pages_title_backlinks_Query,
	GET_v1_wikipedia_pages_title_backlinks_Response,
	GET_v1_wikipedia_pages_title_content_PathParams,
	GET_v1_wikipedia_pages_title_content_Query,
	GET_v1_wikipedia_pages_title_content_Response,
	GET_v1_wikipedia_pages_title_history_stats_PathParams,
	GET_v1_wikipedia_pages_title_history_stats_Query,
	GET_v1_wikipedia_pages_title_history_stats_Response,
	GET_v1_wikipedia_pages_title_languages_PathParams,
	GET_v1_wikipedia_pages_title_languages_Query,
	GET_v1_wikipedia_pages_title_languages_Response,
	GET_v1_wikipedia_pages_title_links_PathParams,
	GET_v1_wikipedia_pages_title_links_Query,
	GET_v1_wikipedia_pages_title_links_Response,
	GET_v1_wikipedia_pages_title_media_PathParams,
	GET_v1_wikipedia_pages_title_media_Query,
	GET_v1_wikipedia_pages_title_media_Response,
	GET_v1_wikipedia_pages_title_PathParams,
	GET_v1_wikipedia_pages_title_pageviews_PathParams,
	GET_v1_wikipedia_pages_title_pageviews_Query,
	GET_v1_wikipedia_pages_title_pageviews_Response,
	GET_v1_wikipedia_pages_title_Query,
	GET_v1_wikipedia_pages_title_Response,
	GET_v1_wikipedia_pages_title_revisions_PathParams,
	GET_v1_wikipedia_pages_title_revisions_Query,
	GET_v1_wikipedia_pages_title_revisions_Response,
	GET_v1_wikipedia_pageviews_site_Query,
	GET_v1_wikipedia_pageviews_site_Response,
	GET_v1_wikipedia_pageviews_top_Query,
	GET_v1_wikipedia_pageviews_top_Response,
	GET_v1_wikipedia_random_Query,
	GET_v1_wikipedia_random_Response,
	GET_v1_wikipedia_recent_changes_Query,
	GET_v1_wikipedia_recent_changes_Response,
	GET_v1_wikipedia_search_Query,
	GET_v1_wikipedia_search_Response,
	GET_v1_wikipedia_search_suggest_Query,
	GET_v1_wikipedia_search_suggest_Response,
	GET_v1_wikipedia_users_name_contributions_PathParams,
	GET_v1_wikipedia_users_name_contributions_Query,
	GET_v1_wikipedia_users_name_contributions_Response,
	GET_v1_wikipedia_users_name_PathParams,
	GET_v1_wikipedia_users_name_Query,
	GET_v1_wikipedia_users_name_Response,
	GET_v1_wikipedia_wikidata_entities_id_PathParams,
	GET_v1_wikipedia_wikidata_entities_id_Query,
	GET_v1_wikipedia_wikidata_entities_id_Response,
	GET_v1_wikipedia_wikidata_query_Query,
	GET_v1_wikipedia_wikidata_query_Response,
	GET_v1_wikipedia_wikidata_search_Query,
	GET_v1_wikipedia_wikidata_search_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_wikipedia_categories_title_members,
	GET_v1_wikipedia_feed,
	GET_v1_wikipedia_geosearch,
	GET_v1_wikipedia_logs,
	GET_v1_wikipedia_on_this_day,
	GET_v1_wikipedia_pages,
	GET_v1_wikipedia_pages_title,
	GET_v1_wikipedia_pages_title_backlinks,
	GET_v1_wikipedia_pages_title_content,
	GET_v1_wikipedia_pages_title_history_stats,
	GET_v1_wikipedia_pages_title_languages,
	GET_v1_wikipedia_pages_title_links,
	GET_v1_wikipedia_pages_title_media,
	GET_v1_wikipedia_pages_title_pageviews,
	GET_v1_wikipedia_pages_title_revisions,
	GET_v1_wikipedia_pageviews_site,
	GET_v1_wikipedia_pageviews_top,
	GET_v1_wikipedia_random,
	GET_v1_wikipedia_recent_changes,
	GET_v1_wikipedia_search,
	GET_v1_wikipedia_search_suggest,
	GET_v1_wikipedia_users_name,
	GET_v1_wikipedia_users_name_contributions,
	GET_v1_wikipedia_wikidata_entities_id,
	GET_v1_wikipedia_wikidata_query,
	GET_v1_wikipedia_wikidata_search,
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

export type WikipediaPageResponse = GET_v1_wikipedia_pages_title_Response;
export type GetWikipediaPageParams = GET_v1_wikipedia_pages_title_PathParams &
	GET_v1_wikipedia_pages_title_Query;

export type WikipediaPagesResponse = GET_v1_wikipedia_pages_Response;
export type GetWikipediaPagesParams = GET_v1_wikipedia_pages_Query;

export type WikipediaPageContentResponse =
	GET_v1_wikipedia_pages_title_content_Response;
export type GetWikipediaPageContentParams =
	GET_v1_wikipedia_pages_title_content_PathParams &
		GET_v1_wikipedia_pages_title_content_Query;

export type WikipediaPageRevisionsResponse =
	GET_v1_wikipedia_pages_title_revisions_Response;
export type ListWikipediaPageRevisionsParams =
	GET_v1_wikipedia_pages_title_revisions_PathParams &
		GET_v1_wikipedia_pages_title_revisions_Query;

export type WikipediaPageHistoryStatsResponse =
	GET_v1_wikipedia_pages_title_history_stats_Response;
export type GetWikipediaPageHistoryStatsParams =
	GET_v1_wikipedia_pages_title_history_stats_PathParams &
		GET_v1_wikipedia_pages_title_history_stats_Query;

export type WikipediaPageBacklinksResponse =
	GET_v1_wikipedia_pages_title_backlinks_Response;
export type ListWikipediaPageBacklinksParams =
	GET_v1_wikipedia_pages_title_backlinks_PathParams &
		GET_v1_wikipedia_pages_title_backlinks_Query;

export type WikipediaPageLinksResponse =
	GET_v1_wikipedia_pages_title_links_Response;
export type ListWikipediaPageLinksParams =
	GET_v1_wikipedia_pages_title_links_PathParams &
		GET_v1_wikipedia_pages_title_links_Query;

export type WikipediaPageLanguagesResponse =
	GET_v1_wikipedia_pages_title_languages_Response;
export type ListWikipediaPageLanguagesParams =
	GET_v1_wikipedia_pages_title_languages_PathParams &
		GET_v1_wikipedia_pages_title_languages_Query;

export type WikipediaPageMediaResponse =
	GET_v1_wikipedia_pages_title_media_Response;
export type ListWikipediaPageMediaParams =
	GET_v1_wikipedia_pages_title_media_PathParams &
		GET_v1_wikipedia_pages_title_media_Query;

export type WikipediaPagePageviewsResponse =
	GET_v1_wikipedia_pages_title_pageviews_Response;
export type GetWikipediaPagePageviewsParams =
	GET_v1_wikipedia_pages_title_pageviews_PathParams &
		GET_v1_wikipedia_pages_title_pageviews_Query;

export type WikipediaPageviewsTopResponse =
	GET_v1_wikipedia_pageviews_top_Response;
export type ListWikipediaPageviewsTopParams =
	GET_v1_wikipedia_pageviews_top_Query;

export type WikipediaSitePageviewsResponse =
	GET_v1_wikipedia_pageviews_site_Response;
export type GetWikipediaSitePageviewsParams =
	GET_v1_wikipedia_pageviews_site_Query;

export type WikipediaSearchResponse = GET_v1_wikipedia_search_Response;
export type SearchWikipediaParams = GET_v1_wikipedia_search_Query;

export type WikipediaSearchSuggestResponse =
	GET_v1_wikipedia_search_suggest_Response;
export type SuggestWikipediaTitlesParams =
	GET_v1_wikipedia_search_suggest_Query;

export type WikipediaCategoryMembersResponse =
	GET_v1_wikipedia_categories_title_members_Response;
export type ListWikipediaCategoryMembersParams =
	GET_v1_wikipedia_categories_title_members_PathParams &
		GET_v1_wikipedia_categories_title_members_Query;

export type WikipediaGeosearchResponse = GET_v1_wikipedia_geosearch_Response;
export type ListWikipediaNearbyPagesParams = GET_v1_wikipedia_geosearch_Query;

export type WikipediaFeedResponse = GET_v1_wikipedia_feed_Response;
export type GetWikipediaFeedParams = GET_v1_wikipedia_feed_Query;

export type WikipediaOnThisDayResponse = GET_v1_wikipedia_on_this_day_Response;
export type ListWikipediaOnThisDayParams = GET_v1_wikipedia_on_this_day_Query;

export type WikipediaRecentChangesResponse =
	GET_v1_wikipedia_recent_changes_Response;
export type ListWikipediaRecentChangesParams =
	GET_v1_wikipedia_recent_changes_Query;

export type WikipediaLogsResponse = GET_v1_wikipedia_logs_Response;
export type ListWikipediaLogsParams = GET_v1_wikipedia_logs_Query;

export type WikipediaUserResponse = GET_v1_wikipedia_users_name_Response;
export type GetWikipediaUserParams = GET_v1_wikipedia_users_name_PathParams &
	GET_v1_wikipedia_users_name_Query;

export type WikipediaUserContributionsResponse =
	GET_v1_wikipedia_users_name_contributions_Response;
export type ListWikipediaUserContributionsParams =
	GET_v1_wikipedia_users_name_contributions_PathParams &
		GET_v1_wikipedia_users_name_contributions_Query;

export type WikipediaEntityResponse =
	GET_v1_wikipedia_wikidata_entities_id_Response;
export type GetWikipediaEntityParams =
	GET_v1_wikipedia_wikidata_entities_id_PathParams &
		GET_v1_wikipedia_wikidata_entities_id_Query;

export type WikipediaWikidataSearchResponse =
	GET_v1_wikipedia_wikidata_search_Response;
export type SearchWikipediaWikidataParams =
	GET_v1_wikipedia_wikidata_search_Query;

export type WikipediaWikidataQueryResponse =
	GET_v1_wikipedia_wikidata_query_Response;
export type RunWikipediaWikidataQueryParams =
	GET_v1_wikipedia_wikidata_query_Query;

export type WikipediaRandomPagesResponse = GET_v1_wikipedia_random_Response;
export type ListWikipediaRandomPagesParams = GET_v1_wikipedia_random_Query;

/** Wikipedia and Wikidata: pages, content, history, links, pageviews, feeds, users and entities. */
export class SocialFetchWikipediaResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get one Wikipedia page record by title. */
	getPage(
		params: GetWikipediaPageParams,
	): Promise<Result<WikipediaPageResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_wikipedia_pages_title.path, {
			title,
		});
		return requestJson<WikipediaPageResponse>(this.config, path, {
			method: GET_v1_wikipedia_pages_title.method,
			query: toQuery(queryRest),
		});
	}

	/** Get up to 20 Wikipedia page records by title. */
	getPages(
		params: GetWikipediaPagesParams,
	): Promise<Result<WikipediaPagesResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaPagesResponse>(
			this.config,
			GET_v1_wikipedia_pages.path,
			{ method: GET_v1_wikipedia_pages.method, query: toQuery(params) },
		);
	}

	/** Get a page's content as text, HTML or wikitext. */
	getPageContent(
		params: GetWikipediaPageContentParams,
	): Promise<Result<WikipediaPageContentResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_pages_title_content.path,
			{ title },
		);
		return requestJson<WikipediaPageContentResponse>(this.config, path, {
			method: GET_v1_wikipedia_pages_title_content.method,
			query: toQuery(queryRest),
		});
	}

	/** List a page's revisions, newest first by default. */
	listPageRevisions(
		params: ListWikipediaPageRevisionsParams,
	): Promise<Result<WikipediaPageRevisionsResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_pages_title_revisions.path,
			{ title },
		);
		return requestJson<WikipediaPageRevisionsResponse>(this.config, path, {
			method: GET_v1_wikipedia_pages_title_revisions.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a page's edit and editor counts plus its first revision. */
	getPageHistoryStats(
		params: GetWikipediaPageHistoryStatsParams,
	): Promise<Result<WikipediaPageHistoryStatsResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_pages_title_history_stats.path,
			{ title },
		);
		return requestJson<WikipediaPageHistoryStatsResponse>(this.config, path, {
			method: GET_v1_wikipedia_pages_title_history_stats.method,
			query: toQuery(queryRest),
		});
	}

	/** List pages that link to or transclude a page. */
	listPageBacklinks(
		params: ListWikipediaPageBacklinksParams,
	): Promise<Result<WikipediaPageBacklinksResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_pages_title_backlinks.path,
			{ title },
		);
		return requestJson<WikipediaPageBacklinksResponse>(this.config, path, {
			method: GET_v1_wikipedia_pages_title_backlinks.method,
			query: toQuery(queryRest),
		});
	}

	/** List a page's internal, external, template, category or interwiki links. */
	listPageLinks(
		params: ListWikipediaPageLinksParams,
	): Promise<Result<WikipediaPageLinksResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_pages_title_links.path,
			{ title },
		);
		return requestJson<WikipediaPageLinksResponse>(this.config, path, {
			method: GET_v1_wikipedia_pages_title_links.method,
			query: toQuery(queryRest),
		});
	}

	/** List the editions that have a page for a title. */
	listPageLanguages(
		params: ListWikipediaPageLanguagesParams,
	): Promise<Result<WikipediaPageLanguagesResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_pages_title_languages.path,
			{ title },
		);
		return requestJson<WikipediaPageLanguagesResponse>(this.config, path, {
			method: GET_v1_wikipedia_pages_title_languages.method,
			query: toQuery(queryRest),
		});
	}

	/** List the images and media used on a page. */
	listPageMedia(
		params: ListWikipediaPageMediaParams,
	): Promise<Result<WikipediaPageMediaResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_pages_title_media.path,
			{ title },
		);
		return requestJson<WikipediaPageMediaResponse>(this.config, path, {
			method: GET_v1_wikipedia_pages_title_media.method,
			query: toQuery(queryRest),
		});
	}

	/** Get daily or monthly views of one page. */
	getPagePageviews(
		params: GetWikipediaPagePageviewsParams,
	): Promise<Result<WikipediaPagePageviewsResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_pages_title_pageviews.path,
			{ title },
		);
		return requestJson<WikipediaPagePageviewsResponse>(this.config, path, {
			method: GET_v1_wikipedia_pages_title_pageviews.method,
			query: toQuery(queryRest),
		});
	}

	/** List the most-viewed articles or countries for a day or month. */
	listPageviewsTop(
		params: ListWikipediaPageviewsTopParams,
	): Promise<Result<WikipediaPageviewsTopResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaPageviewsTopResponse>(
			this.config,
			GET_v1_wikipedia_pageviews_top.path,
			{
				method: GET_v1_wikipedia_pageviews_top.method,
				query: toQuery(params),
			},
		);
	}

	/** Get an edition's site-wide views or unique-device totals. */
	getSitePageviews(
		params: GetWikipediaSitePageviewsParams,
	): Promise<Result<WikipediaSitePageviewsResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaSitePageviewsResponse>(
			this.config,
			GET_v1_wikipedia_pageviews_site.path,
			{
				method: GET_v1_wikipedia_pageviews_site.method,
				query: toQuery(params),
			},
		);
	}

	/** Search an edition with full-text search. */
	search(
		params: SearchWikipediaParams,
	): Promise<Result<WikipediaSearchResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaSearchResponse>(
			this.config,
			GET_v1_wikipedia_search.path,
			{ method: GET_v1_wikipedia_search.method, query: toQuery(params) },
		);
	}

	/** Get title suggestions for a prefix. */
	suggestTitles(
		params: SuggestWikipediaTitlesParams,
	): Promise<Result<WikipediaSearchSuggestResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaSearchSuggestResponse>(
			this.config,
			GET_v1_wikipedia_search_suggest.path,
			{
				method: GET_v1_wikipedia_search_suggest.method,
				query: toQuery(params),
			},
		);
	}

	/** List a category's pages, subcategories and files. */
	listCategoryMembers(
		params: ListWikipediaCategoryMembersParams,
	): Promise<Result<WikipediaCategoryMembersResponse, SocialFetchSdkError>> {
		const { title, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_categories_title_members.path,
			{ title },
		);
		return requestJson<WikipediaCategoryMembersResponse>(this.config, path, {
			method: GET_v1_wikipedia_categories_title_members.method,
			query: toQuery(queryRest),
		});
	}

	/** List pages near a coordinate or a named page. */
	listNearbyPages(
		params: ListWikipediaNearbyPagesParams,
	): Promise<Result<WikipediaGeosearchResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaGeosearchResponse>(
			this.config,
			GET_v1_wikipedia_geosearch.path,
			{ method: GET_v1_wikipedia_geosearch.method, query: toQuery(params) },
		);
	}

	/** Get an edition's featured feed for a day. */
	getFeed(
		params: GetWikipediaFeedParams,
	): Promise<Result<WikipediaFeedResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaFeedResponse>(
			this.config,
			GET_v1_wikipedia_feed.path,
			{ method: GET_v1_wikipedia_feed.method, query: toQuery(params) },
		);
	}

	/** Get on-this-day entries for a month and day. */
	listOnThisDay(
		params: ListWikipediaOnThisDayParams,
	): Promise<Result<WikipediaOnThisDayResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaOnThisDayResponse>(
			this.config,
			GET_v1_wikipedia_on_this_day.path,
			{ method: GET_v1_wikipedia_on_this_day.method, query: toQuery(params) },
		);
	}

	/** List recent changes on an edition. */
	listRecentChanges(
		params: ListWikipediaRecentChangesParams,
	): Promise<Result<WikipediaRecentChangesResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaRecentChangesResponse>(
			this.config,
			GET_v1_wikipedia_recent_changes.path,
			{
				method: GET_v1_wikipedia_recent_changes.method,
				query: toQuery(params),
			},
		);
	}

	/** List public log events on an edition. */
	listLogs(
		params: ListWikipediaLogsParams,
	): Promise<Result<WikipediaLogsResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaLogsResponse>(
			this.config,
			GET_v1_wikipedia_logs.path,
			{ method: GET_v1_wikipedia_logs.method, query: toQuery(params) },
		);
	}

	/** Get a Wikipedia user's public record. */
	getUser(
		params: GetWikipediaUserParams,
	): Promise<Result<WikipediaUserResponse, SocialFetchSdkError>> {
		const { name, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_wikipedia_users_name.path, {
			name,
		});
		return requestJson<WikipediaUserResponse>(this.config, path, {
			method: GET_v1_wikipedia_users_name.method,
			query: toQuery(queryRest),
		});
	}

	/** List a Wikipedia user's contributions. */
	listUserContributions(
		params: ListWikipediaUserContributionsParams,
	): Promise<Result<WikipediaUserContributionsResponse, SocialFetchSdkError>> {
		const { name, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_users_name_contributions.path,
			{ name },
		);
		return requestJson<WikipediaUserContributionsResponse>(this.config, path, {
			method: GET_v1_wikipedia_users_name_contributions.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a Wikidata entity by id or by a wiki title. */
	getWikidataEntity(
		params: GetWikipediaEntityParams,
	): Promise<Result<WikipediaEntityResponse, SocialFetchSdkError>> {
		const { id, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_wikipedia_wikidata_entities_id.path,
			{ id },
		);
		return requestJson<WikipediaEntityResponse>(this.config, path, {
			method: GET_v1_wikipedia_wikidata_entities_id.method,
			query: toQuery(queryRest),
		});
	}

	/** Search Wikidata entities. */
	searchWikidata(
		params: SearchWikipediaWikidataParams,
	): Promise<Result<WikipediaWikidataSearchResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaWikidataSearchResponse>(
			this.config,
			GET_v1_wikipedia_wikidata_search.path,
			{
				method: GET_v1_wikipedia_wikidata_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Run a read-only Wikidata SPARQL query. */
	runWikidataQuery(
		params: RunWikipediaWikidataQueryParams,
	): Promise<Result<WikipediaWikidataQueryResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaWikidataQueryResponse>(
			this.config,
			GET_v1_wikipedia_wikidata_query.path,
			{
				method: GET_v1_wikipedia_wikidata_query.method,
				query: toQuery(params),
			},
		);
	}

	/** List random pages from an edition and namespace. */
	listRandomPages(
		params: ListWikipediaRandomPagesParams,
	): Promise<Result<WikipediaRandomPagesResponse, SocialFetchSdkError>> {
		return requestJson<WikipediaRandomPagesResponse>(
			this.config,
			GET_v1_wikipedia_random.path,
			{ method: GET_v1_wikipedia_random.method, query: toQuery(params) },
		);
	}
}

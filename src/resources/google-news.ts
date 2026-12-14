import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_google_news_articles_resolve_Query,
	GET_v1_google_news_articles_resolve_Response,
	GET_v1_google_news_headlines_Query,
	GET_v1_google_news_headlines_Response,
	GET_v1_google_news_home_Query,
	GET_v1_google_news_home_Response,
	GET_v1_google_news_publishers_publicationId_PathParams,
	GET_v1_google_news_publishers_publicationId_Query,
	GET_v1_google_news_publishers_publicationId_Response,
	GET_v1_google_news_search_Query,
	GET_v1_google_news_search_Response,
	GET_v1_google_news_sections_Query,
	GET_v1_google_news_sections_Response,
	GET_v1_google_news_stories_storyId_PathParams,
	GET_v1_google_news_stories_storyId_Query,
	GET_v1_google_news_stories_storyId_Response,
	GET_v1_google_news_suggest_Query,
	GET_v1_google_news_suggest_Response,
	GET_v1_google_news_top_stories_Query,
	GET_v1_google_news_top_stories_Response,
	GET_v1_google_news_topics_resolve_Query,
	GET_v1_google_news_topics_resolve_Response,
	GET_v1_google_news_topics_topicId_PathParams,
	GET_v1_google_news_topics_topicId_Query,
	GET_v1_google_news_topics_topicId_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_google_news_articles_resolve,
	GET_v1_google_news_headlines,
	GET_v1_google_news_home,
	GET_v1_google_news_publishers_publicationId,
	GET_v1_google_news_search,
	GET_v1_google_news_sections,
	GET_v1_google_news_stories_storyId,
	GET_v1_google_news_suggest,
	GET_v1_google_news_top_stories,
	GET_v1_google_news_topics_resolve,
	GET_v1_google_news_topics_topicId,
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

export type GoogleNewsSearchResponse = GET_v1_google_news_search_Response;
export type SearchGoogleNewsParams = GET_v1_google_news_search_Query;

export type GoogleNewsTopStoriesResponse =
	GET_v1_google_news_top_stories_Response;
export type ListGoogleNewsTopStoriesParams =
	GET_v1_google_news_top_stories_Query;

export type GoogleNewsTopicArticlesResponse =
	GET_v1_google_news_topics_topicId_Response;
export type ListGoogleNewsTopicArticlesParams =
	GET_v1_google_news_topics_topicId_PathParams &
		GET_v1_google_news_topics_topicId_Query;

export type GoogleNewsTopicResolveResponse =
	GET_v1_google_news_topics_resolve_Response;
export type ResolveGoogleNewsTopicParams =
	GET_v1_google_news_topics_resolve_Query;

export type GoogleNewsStoryResponse =
	GET_v1_google_news_stories_storyId_Response;
export type GetGoogleNewsStoryParams =
	GET_v1_google_news_stories_storyId_PathParams &
		GET_v1_google_news_stories_storyId_Query;

export type GoogleNewsPublisherArticlesResponse =
	GET_v1_google_news_publishers_publicationId_Response;
export type ListGoogleNewsPublisherArticlesParams =
	GET_v1_google_news_publishers_publicationId_PathParams &
		GET_v1_google_news_publishers_publicationId_Query;

export type GoogleNewsSectionsResponse = GET_v1_google_news_sections_Response;
export type ListGoogleNewsSectionsParams = GET_v1_google_news_sections_Query;

export type GoogleNewsHomeResponse = GET_v1_google_news_home_Response;
export type GetGoogleNewsHomeParams = GET_v1_google_news_home_Query;

export type GoogleNewsArticlesResolveResponse =
	GET_v1_google_news_articles_resolve_Response;
export type ResolveGoogleNewsArticlesParams =
	GET_v1_google_news_articles_resolve_Query;

export type GoogleNewsSuggestResponse = GET_v1_google_news_suggest_Response;
export type SuggestGoogleNewsParams = GET_v1_google_news_suggest_Query;

export type GoogleNewsHeadlinesResponse = GET_v1_google_news_headlines_Response;
export type ListGoogleNewsHeadlinesParams = GET_v1_google_news_headlines_Query;

/** Google News: search, stories, topics, publishers, Headlines and article links. */
export class SocialFetchGoogleNewsResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Search an edition by words, operators and time window. */
	search(
		params: SearchGoogleNewsParams,
	): Promise<Result<GoogleNewsSearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_google_news_search.path, {});
		return requestJson<GoogleNewsSearchResponse>(this.config, path, {
			method: GET_v1_google_news_search.method,
			query: toQuery(params),
		});
	}

	/** List an edition's top-story clusters. */
	listTopStories(
		params: ListGoogleNewsTopStoriesParams = {},
	): Promise<Result<GoogleNewsTopStoriesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_google_news_top_stories.path, {});
		return requestJson<GoogleNewsTopStoriesResponse>(this.config, path, {
			method: GET_v1_google_news_top_stories.method,
			query: toQuery(params),
		});
	}

	/** List a topic's, tab's or publisher's articles. */
	listTopicArticles(
		params: ListGoogleNewsTopicArticlesParams,
	): Promise<Result<GoogleNewsTopicArticlesResponse, SocialFetchSdkError>> {
		const { topicId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_google_news_topics_topicId.path, {
			topicId,
		});
		return requestJson<GoogleNewsTopicArticlesResponse>(this.config, path, {
			method: GET_v1_google_news_topics_topicId.method,
			query: toQuery(queryRest),
		});
	}

	/** Resolve a place, section, MID or name to a topic or publisher id. */
	resolveTopic(
		params: ResolveGoogleNewsTopicParams,
	): Promise<Result<GoogleNewsTopicResolveResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_google_news_topics_resolve.path,
			{},
		);
		return requestJson<GoogleNewsTopicResolveResponse>(this.config, path, {
			method: GET_v1_google_news_topics_resolve.method,
			query: toQuery(params),
		});
	}

	/** Get a Full Coverage story and its articles. */
	getStory(
		params: GetGoogleNewsStoryParams,
	): Promise<Result<GoogleNewsStoryResponse, SocialFetchSdkError>> {
		const { storyId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_google_news_stories_storyId.path,
			{ storyId },
		);
		return requestJson<GoogleNewsStoryResponse>(this.config, path, {
			method: GET_v1_google_news_stories_storyId.method,
			query: toQuery(queryRest),
		});
	}

	/** List a publisher's recent articles. */
	listPublisherArticles(
		params: ListGoogleNewsPublisherArticlesParams,
	): Promise<Result<GoogleNewsPublisherArticlesResponse, SocialFetchSdkError>> {
		const { publicationId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_google_news_publishers_publicationId.path,
			{ publicationId },
		);
		return requestJson<GoogleNewsPublisherArticlesResponse>(this.config, path, {
			method: GET_v1_google_news_publishers_publicationId.method,
			query: toQuery(queryRest),
		});
	}

	/** List an edition's navigation sections. */
	listSections(
		params: ListGoogleNewsSectionsParams = {},
	): Promise<Result<GoogleNewsSectionsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_google_news_sections.path, {});
		return requestJson<GoogleNewsSectionsResponse>(this.config, path, {
			method: GET_v1_google_news_sections.method,
			query: toQuery(params),
		});
	}

	/** Get an edition's home briefing and navigation. */
	getHome(
		params: GetGoogleNewsHomeParams = {},
	): Promise<Result<GoogleNewsHomeResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_google_news_home.path, {});
		return requestJson<GoogleNewsHomeResponse>(this.config, path, {
			method: GET_v1_google_news_home.method,
			query: toQuery(params),
		});
	}

	/** Resolve 1 to 10 article ids to publisher URLs. */
	resolveArticles(
		params: ResolveGoogleNewsArticlesParams,
	): Promise<Result<GoogleNewsArticlesResolveResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_google_news_articles_resolve.path,
			{},
		);
		return requestJson<GoogleNewsArticlesResolveResponse>(this.config, path, {
			method: GET_v1_google_news_articles_resolve.method,
			query: toQuery(params),
		});
	}

	/** Ask for topics and publishers matching a name. */
	suggest(
		params: SuggestGoogleNewsParams,
	): Promise<Result<GoogleNewsSuggestResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_google_news_suggest.path, {});
		return requestJson<GoogleNewsSuggestResponse>(this.config, path, {
			method: GET_v1_google_news_suggest.method,
			query: toQuery(params),
		});
	}

	/** List an edition's headlines grouped by section. */
	listHeadlines(
		params: ListGoogleNewsHeadlinesParams = {},
	): Promise<Result<GoogleNewsHeadlinesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_google_news_headlines.path, {});
		return requestJson<GoogleNewsHeadlinesResponse>(this.config, path, {
			method: GET_v1_google_news_headlines.method,
			query: toQuery(params),
		});
	}
}

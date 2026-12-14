import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_dev_to_article_comments_Query,
	GET_v1_dev_to_article_comments_Response,
	GET_v1_dev_to_article_details_Query,
	GET_v1_dev_to_article_details_Response,
	GET_v1_dev_to_article_Query,
	GET_v1_dev_to_article_Response,
	GET_v1_dev_to_articles_Query,
	GET_v1_dev_to_articles_Response,
	GET_v1_dev_to_articles_search_Query,
	GET_v1_dev_to_articles_search_Response,
	GET_v1_dev_to_comment_Query,
	GET_v1_dev_to_comment_Response,
	GET_v1_dev_to_communities_Response,
	GET_v1_dev_to_events_Query,
	GET_v1_dev_to_events_Response,
	GET_v1_dev_to_feed_Query,
	GET_v1_dev_to_feed_Response,
	GET_v1_dev_to_organization_members_Query,
	GET_v1_dev_to_organization_members_Response,
	GET_v1_dev_to_organization_Query,
	GET_v1_dev_to_organization_Response,
	GET_v1_dev_to_organizations_Query,
	GET_v1_dev_to_organizations_Response,
	GET_v1_dev_to_podcast_episode_Query,
	GET_v1_dev_to_podcast_episode_Response,
	GET_v1_dev_to_podcast_episodes_Query,
	GET_v1_dev_to_podcast_episodes_Response,
	GET_v1_dev_to_tag_Query,
	GET_v1_dev_to_tag_Response,
	GET_v1_dev_to_tags_Query,
	GET_v1_dev_to_tags_Response,
	GET_v1_dev_to_trend_Query,
	GET_v1_dev_to_trend_Response,
	GET_v1_dev_to_trends_Query,
	GET_v1_dev_to_trends_Response,
	GET_v1_dev_to_user_profile_Query,
	GET_v1_dev_to_user_profile_Response,
	GET_v1_dev_to_user_Query,
	GET_v1_dev_to_user_Response,
	GET_v1_dev_to_videos_Query,
	GET_v1_dev_to_videos_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_dev_to_article,
	GET_v1_dev_to_article_comments,
	GET_v1_dev_to_article_details,
	GET_v1_dev_to_articles,
	GET_v1_dev_to_articles_search,
	GET_v1_dev_to_comment,
	GET_v1_dev_to_communities,
	GET_v1_dev_to_events,
	GET_v1_dev_to_feed,
	GET_v1_dev_to_organization,
	GET_v1_dev_to_organization_members,
	GET_v1_dev_to_organizations,
	GET_v1_dev_to_podcast_episode,
	GET_v1_dev_to_podcast_episodes,
	GET_v1_dev_to_tag,
	GET_v1_dev_to_tags,
	GET_v1_dev_to_trend,
	GET_v1_dev_to_trends,
	GET_v1_dev_to_user,
	GET_v1_dev_to_user_profile,
	GET_v1_dev_to_videos,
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

export type DevToArticleResponse = GET_v1_dev_to_article_Response;
export type GetDevToArticleParams = GET_v1_dev_to_article_Query;

export type DevToArticlesResponse = GET_v1_dev_to_articles_Response;
export type ListDevToArticlesParams = GET_v1_dev_to_articles_Query;

export type DevToSearchResponse = GET_v1_dev_to_articles_search_Response;
export type SearchDevToArticlesParams = GET_v1_dev_to_articles_search_Query;

export type DevToArticleCommentsResponse =
	GET_v1_dev_to_article_comments_Response;
export type ListDevToArticleCommentsParams =
	GET_v1_dev_to_article_comments_Query;

export type DevToCommentResponse = GET_v1_dev_to_comment_Response;
export type GetDevToCommentParams = GET_v1_dev_to_comment_Query;

export type DevToArticleDetailsResponse =
	GET_v1_dev_to_article_details_Response;
export type GetDevToArticleDetailsParams = GET_v1_dev_to_article_details_Query;

export type DevToUserResponse = GET_v1_dev_to_user_Response;
export type GetDevToUserParams = GET_v1_dev_to_user_Query;

export type DevToUserProfileResponse = GET_v1_dev_to_user_profile_Response;
export type GetDevToUserProfileParams = GET_v1_dev_to_user_profile_Query;

export type DevToOrganizationResponse = GET_v1_dev_to_organization_Response;
export type GetDevToOrganizationParams = GET_v1_dev_to_organization_Query;

export type DevToOrganizationMembersResponse =
	GET_v1_dev_to_organization_members_Response;
export type ListDevToOrganizationMembersParams =
	GET_v1_dev_to_organization_members_Query;

export type DevToOrganizationsResponse = GET_v1_dev_to_organizations_Response;
export type ListDevToOrganizationsParams = GET_v1_dev_to_organizations_Query;

export type DevToTagsResponse = GET_v1_dev_to_tags_Response;
export type ListDevToTagsParams = GET_v1_dev_to_tags_Query;

export type DevToTagResponse = GET_v1_dev_to_tag_Response;
export type GetDevToTagParams = GET_v1_dev_to_tag_Query;

export type DevToPodcastEpisodesResponse =
	GET_v1_dev_to_podcast_episodes_Response;
export type ListDevToPodcastEpisodesParams =
	GET_v1_dev_to_podcast_episodes_Query;

export type DevToPodcastEpisodeResponse =
	GET_v1_dev_to_podcast_episode_Response;
export type GetDevToPodcastEpisodeParams = GET_v1_dev_to_podcast_episode_Query;

export type DevToVideosResponse = GET_v1_dev_to_videos_Response;
export type ListDevToVideosParams = GET_v1_dev_to_videos_Query;

export type DevToTrendsResponse = GET_v1_dev_to_trends_Response;
export type ListDevToTrendsParams = GET_v1_dev_to_trends_Query;

export type DevToTrendResponse = GET_v1_dev_to_trend_Response;
export type GetDevToTrendParams = GET_v1_dev_to_trend_Query;

export type DevToEventsResponse = GET_v1_dev_to_events_Response;
export type ListDevToEventsParams = GET_v1_dev_to_events_Query;

export type DevToFeedResponse = GET_v1_dev_to_feed_Response;
export type ListDevToFeedParams = GET_v1_dev_to_feed_Query;

export type DevToCommunitiesResponse = GET_v1_dev_to_communities_Response;

/** Dev.to posts, comments, people, tags, trends, feeds, videos, podcasts and events. */
export class SocialFetchDevToResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get one post with its full body. */
	getArticle(
		params: GetDevToArticleParams,
	): Promise<Result<DevToArticleResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_article.path, {});
		return requestJson<DevToArticleResponse>(this.config, path, {
			method: GET_v1_dev_to_article.method,
			query: toQuery(params),
		});
	}

	/** List posts from the front page, a tag, a user, a series or a top window. */
	listArticles(
		params: ListDevToArticlesParams,
	): Promise<Result<DevToArticlesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_articles.path, {});
		return requestJson<DevToArticlesResponse>(this.config, path, {
			method: GET_v1_dev_to_articles.method,
			query: toQuery(params),
		});
	}

	/** Search posts by keyword. */
	searchArticles(
		params: SearchDevToArticlesParams,
	): Promise<Result<DevToSearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_articles_search.path, {});
		return requestJson<DevToSearchResponse>(this.config, path, {
			method: GET_v1_dev_to_articles_search.method,
			query: toQuery(params),
		});
	}

	/** List comments for a post or podcast episode in reading order. */
	listArticleComments(
		params: ListDevToArticleCommentsParams,
	): Promise<Result<DevToArticleCommentsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_article_comments.path, {});
		return requestJson<DevToArticleCommentsResponse>(this.config, path, {
			method: GET_v1_dev_to_article_comments.method,
			query: toQuery(params),
		});
	}

	/** Get one comment and its replies. */
	getComment(
		params: GetDevToCommentParams,
	): Promise<Result<DevToCommentResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_comment.path, {});
		return requestJson<DevToCommentResponse>(this.config, path, {
			method: GET_v1_dev_to_comment.method,
			query: toQuery(params),
		});
	}

	/** Get the page-only details of one post: series, co-authors and comment metrics. */
	getArticleDetails(
		params: GetDevToArticleDetailsParams,
	): Promise<Result<DevToArticleDetailsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_article_details.path, {});
		return requestJson<DevToArticleDetailsResponse>(this.config, path, {
			method: GET_v1_dev_to_article_details.method,
			query: toQuery(params),
		});
	}

	/** Get one user by username or id. */
	getUser(
		params: GetDevToUserParams,
	): Promise<Result<DevToUserResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_user.path, {});
		return requestJson<DevToUserResponse>(this.config, path, {
			method: GET_v1_dev_to_user.method,
			query: toQuery(params),
		});
	}

	/** Get a user's profile page fields: counts, badges, pinned posts and repositories. */
	getUserProfile(
		params: GetDevToUserProfileParams,
	): Promise<Result<DevToUserProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_user_profile.path, {});
		return requestJson<DevToUserProfileResponse>(this.config, path, {
			method: GET_v1_dev_to_user_profile.method,
			query: toQuery(params),
		});
	}

	/** Get one organization. */
	getOrganization(
		params: GetDevToOrganizationParams,
	): Promise<Result<DevToOrganizationResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_organization.path, {});
		return requestJson<DevToOrganizationResponse>(this.config, path, {
			method: GET_v1_dev_to_organization.method,
			query: toQuery(params),
		});
	}

	/** List the members of an organization. */
	listOrganizationMembers(
		params: ListDevToOrganizationMembersParams,
	): Promise<Result<DevToOrganizationMembersResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_dev_to_organization_members.path,
			{},
		);
		return requestJson<DevToOrganizationMembersResponse>(this.config, path, {
			method: GET_v1_dev_to_organization_members.method,
			query: toQuery(params),
		});
	}

	/** List organizations. */
	listOrganizations(
		params: ListDevToOrganizationsParams,
	): Promise<Result<DevToOrganizationsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_organizations.path, {});
		return requestJson<DevToOrganizationsResponse>(this.config, path, {
			method: GET_v1_dev_to_organizations.method,
			query: toQuery(params),
		});
	}

	/** List tags, most used first. */
	listTags(
		params: ListDevToTagsParams,
	): Promise<Result<DevToTagsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_tags.path, {});
		return requestJson<DevToTagsResponse>(this.config, path, {
			method: GET_v1_dev_to_tags.method,
			query: toQuery(params),
		});
	}

	/** Get one tag with its guidelines, about text and page count. */
	getTag(
		params: GetDevToTagParams,
	): Promise<Result<DevToTagResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_tag.path, {});
		return requestJson<DevToTagResponse>(this.config, path, {
			method: GET_v1_dev_to_tag.method,
			query: toQuery(params),
		});
	}

	/** List the episodes of a podcast, newest first. */
	listPodcastEpisodes(
		params: ListDevToPodcastEpisodesParams,
	): Promise<Result<DevToPodcastEpisodesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_podcast_episodes.path, {});
		return requestJson<DevToPodcastEpisodesResponse>(this.config, path, {
			method: GET_v1_dev_to_podcast_episodes.method,
			query: toQuery(params),
		});
	}

	/** Get one podcast episode by path or URL. */
	getPodcastEpisode(
		params: GetDevToPodcastEpisodeParams,
	): Promise<Result<DevToPodcastEpisodeResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_podcast_episode.path, {});
		return requestJson<DevToPodcastEpisodeResponse>(this.config, path, {
			method: GET_v1_dev_to_podcast_episode.method,
			query: toQuery(params),
		});
	}

	/** List posts that carry a video. */
	listVideos(
		params: ListDevToVideosParams,
	): Promise<Result<DevToVideosResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_videos.path, {});
		return requestJson<DevToVideosResponse>(this.config, path, {
			method: GET_v1_dev_to_videos.method,
			query: toQuery(params),
		});
	}

	/** List trending topics, hottest first. */
	listTrends(
		params: ListDevToTrendsParams,
	): Promise<Result<DevToTrendsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_trends.path, {});
		return requestJson<DevToTrendsResponse>(this.config, path, {
			method: GET_v1_dev_to_trends.method,
			query: toQuery(params),
		});
	}

	/** Get one trend, optionally with a page of its posts. */
	getTrend(
		params: GetDevToTrendParams,
	): Promise<Result<DevToTrendResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_trend.path, {});
		return requestJson<DevToTrendResponse>(this.config, path, {
			method: GET_v1_dev_to_trend.method,
			query: toQuery(params),
		});
	}

	/** List events, optionally filtered by type. */
	listEvents(
		params: ListDevToEventsParams,
	): Promise<Result<DevToEventsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_events.path, {});
		return requestJson<DevToEventsResponse>(this.config, path, {
			method: GET_v1_dev_to_events.method,
			query: toQuery(params),
		});
	}

	/** Read the home feed or a popular window. */
	listFeed(
		params: ListDevToFeedParams,
	): Promise<Result<DevToFeedResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_dev_to_feed.path, {});
		return requestJson<DevToFeedResponse>(this.config, path, {
			method: GET_v1_dev_to_feed.method,
			query: toQuery(params),
		});
	}

	/** List public communities. */
	listCommunities(): Promise<
		Result<DevToCommunitiesResponse, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(GET_v1_dev_to_communities.path, {});
		return requestJson<DevToCommunitiesResponse>(this.config, path, {
			method: GET_v1_dev_to_communities.method,
		});
	}
}

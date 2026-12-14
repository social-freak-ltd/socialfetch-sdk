import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_substack_categories_categoryId_publications_PathParams,
	GET_v1_substack_categories_categoryId_publications_Query,
	GET_v1_substack_categories_categoryId_publications_Response,
	GET_v1_substack_categories_Response,
	GET_v1_substack_directory_Query,
	GET_v1_substack_directory_Response,
	GET_v1_substack_notes_explore_Query,
	GET_v1_substack_notes_explore_Response,
	GET_v1_substack_notes_noteId_PathParams,
	GET_v1_substack_notes_noteId_Response,
	GET_v1_substack_notes_noteId_replies_PathParams,
	GET_v1_substack_notes_noteId_replies_Response,
	GET_v1_substack_notes_noteId_restacks_PathParams,
	GET_v1_substack_notes_noteId_restacks_Query,
	GET_v1_substack_notes_noteId_restacks_Response,
	GET_v1_substack_posts_post_comments_PathParams,
	GET_v1_substack_posts_post_comments_Query,
	GET_v1_substack_posts_post_comments_Response,
	GET_v1_substack_posts_post_PathParams,
	GET_v1_substack_posts_post_Response,
	GET_v1_substack_posts_post_reactors_PathParams,
	GET_v1_substack_posts_post_reactors_Response,
	GET_v1_substack_posts_post_restackers_PathParams,
	GET_v1_substack_posts_post_restackers_Response,
	GET_v1_substack_profiles_handle_notes_PathParams,
	GET_v1_substack_profiles_handle_notes_Query,
	GET_v1_substack_profiles_handle_notes_Response,
	GET_v1_substack_profiles_handle_PathParams,
	GET_v1_substack_profiles_handle_posts_PathParams,
	GET_v1_substack_profiles_handle_posts_Query,
	GET_v1_substack_profiles_handle_posts_Response,
	GET_v1_substack_profiles_handle_Response,
	GET_v1_substack_profiles_handle_subscriptions_PathParams,
	GET_v1_substack_profiles_handle_subscriptions_Query,
	GET_v1_substack_profiles_handle_subscriptions_Response,
	GET_v1_substack_publications_publication_feed_PathParams,
	GET_v1_substack_publications_publication_feed_Response,
	GET_v1_substack_publications_publication_PathParams,
	GET_v1_substack_publications_publication_posts_bodies_PathParams,
	GET_v1_substack_publications_publication_posts_bodies_Query,
	GET_v1_substack_publications_publication_posts_bodies_Response,
	GET_v1_substack_publications_publication_posts_index_PathParams,
	GET_v1_substack_publications_publication_posts_index_Response,
	GET_v1_substack_publications_publication_posts_PathParams,
	GET_v1_substack_publications_publication_posts_Query,
	GET_v1_substack_publications_publication_posts_Response,
	GET_v1_substack_publications_publication_posts_search_PathParams,
	GET_v1_substack_publications_publication_posts_search_Query,
	GET_v1_substack_publications_publication_posts_search_Response,
	GET_v1_substack_publications_publication_Response,
	GET_v1_substack_publications_publication_recommendations_PathParams,
	GET_v1_substack_publications_publication_recommendations_Query,
	GET_v1_substack_publications_publication_recommendations_Response,
	GET_v1_substack_search_podcasts_Query,
	GET_v1_substack_search_podcasts_Response,
	GET_v1_substack_search_profiles_Query,
	GET_v1_substack_search_profiles_Response,
	GET_v1_substack_search_publications_Query,
	GET_v1_substack_search_publications_Response,
	GET_v1_substack_search_Query,
	GET_v1_substack_search_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_substack_categories,
	GET_v1_substack_categories_categoryId_publications,
	GET_v1_substack_directory,
	GET_v1_substack_notes_explore,
	GET_v1_substack_notes_noteId,
	GET_v1_substack_notes_noteId_replies,
	GET_v1_substack_notes_noteId_restacks,
	GET_v1_substack_posts_post,
	GET_v1_substack_posts_post_comments,
	GET_v1_substack_posts_post_reactors,
	GET_v1_substack_posts_post_restackers,
	GET_v1_substack_profiles_handle,
	GET_v1_substack_profiles_handle_notes,
	GET_v1_substack_profiles_handle_posts,
	GET_v1_substack_profiles_handle_subscriptions,
	GET_v1_substack_publications_publication,
	GET_v1_substack_publications_publication_feed,
	GET_v1_substack_publications_publication_posts,
	GET_v1_substack_publications_publication_posts_bodies,
	GET_v1_substack_publications_publication_posts_index,
	GET_v1_substack_publications_publication_posts_search,
	GET_v1_substack_publications_publication_recommendations,
	GET_v1_substack_search,
	GET_v1_substack_search_podcasts,
	GET_v1_substack_search_profiles,
	GET_v1_substack_search_publications,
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

export type GetPublicationResponse =
	GET_v1_substack_publications_publication_Response;
export type GetPublicationParams =
	GET_v1_substack_publications_publication_PathParams;

export type ListPublicationPostsResponse =
	GET_v1_substack_publications_publication_posts_Response;
export type ListPublicationPostsParams =
	GET_v1_substack_publications_publication_posts_PathParams &
		GET_v1_substack_publications_publication_posts_Query;

export type ListPublicationPostBodiesResponse =
	GET_v1_substack_publications_publication_posts_bodies_Response;
export type ListPublicationPostBodiesParams =
	GET_v1_substack_publications_publication_posts_bodies_PathParams &
		GET_v1_substack_publications_publication_posts_bodies_Query;

export type ListPublicationPostIndexResponse =
	GET_v1_substack_publications_publication_posts_index_Response;
export type ListPublicationPostIndexParams =
	GET_v1_substack_publications_publication_posts_index_PathParams;

export type SearchPublicationPostsResponse =
	GET_v1_substack_publications_publication_posts_search_Response;
export type SearchPublicationPostsParams =
	GET_v1_substack_publications_publication_posts_search_PathParams &
		GET_v1_substack_publications_publication_posts_search_Query;

export type ListPublicationRecommendationsResponse =
	GET_v1_substack_publications_publication_recommendations_Response;
export type ListPublicationRecommendationsParams =
	GET_v1_substack_publications_publication_recommendations_PathParams &
		GET_v1_substack_publications_publication_recommendations_Query;

export type GetPublicationFeedResponse =
	GET_v1_substack_publications_publication_feed_Response;
export type GetPublicationFeedParams =
	GET_v1_substack_publications_publication_feed_PathParams;

export type GetPostResponse = GET_v1_substack_posts_post_Response;
export type GetPostParams = GET_v1_substack_posts_post_PathParams;

export type ListPostCommentsResponse =
	GET_v1_substack_posts_post_comments_Response;
export type ListPostCommentsParams =
	GET_v1_substack_posts_post_comments_PathParams &
		GET_v1_substack_posts_post_comments_Query;

export type ListPostReactorsResponse =
	GET_v1_substack_posts_post_reactors_Response;
export type ListPostReactorsParams =
	GET_v1_substack_posts_post_reactors_PathParams;

export type ListPostRestackersResponse =
	GET_v1_substack_posts_post_restackers_Response;
export type ListPostRestackersParams =
	GET_v1_substack_posts_post_restackers_PathParams;

export type GetProfileResponse = GET_v1_substack_profiles_handle_Response;
export type GetProfileParams = GET_v1_substack_profiles_handle_PathParams;

export type ListProfilePostsResponse =
	GET_v1_substack_profiles_handle_posts_Response;
export type ListProfilePostsParams =
	GET_v1_substack_profiles_handle_posts_PathParams &
		GET_v1_substack_profiles_handle_posts_Query;

export type ListProfileNotesResponse =
	GET_v1_substack_profiles_handle_notes_Response;
export type ListProfileNotesParams =
	GET_v1_substack_profiles_handle_notes_PathParams &
		GET_v1_substack_profiles_handle_notes_Query;

export type ListProfileSubscriptionsResponse =
	GET_v1_substack_profiles_handle_subscriptions_Response;
export type ListProfileSubscriptionsParams =
	GET_v1_substack_profiles_handle_subscriptions_PathParams &
		GET_v1_substack_profiles_handle_subscriptions_Query;

export type GetNoteResponse = GET_v1_substack_notes_noteId_Response;
export type GetNoteParams = GET_v1_substack_notes_noteId_PathParams;

export type ListNoteRepliesResponse =
	GET_v1_substack_notes_noteId_replies_Response;
export type ListNoteRepliesParams =
	GET_v1_substack_notes_noteId_replies_PathParams;

export type ListNoteRestacksResponse =
	GET_v1_substack_notes_noteId_restacks_Response;
export type ListNoteRestacksParams =
	GET_v1_substack_notes_noteId_restacks_PathParams &
		GET_v1_substack_notes_noteId_restacks_Query;

export type SearchProfilesResponse = GET_v1_substack_search_profiles_Response;
export type SearchProfilesParams = GET_v1_substack_search_profiles_Query;

export type SearchTopResponse = GET_v1_substack_search_Response;
export type SearchTopParams = GET_v1_substack_search_Query;

export type SearchPublicationsResponse =
	GET_v1_substack_search_publications_Response;
export type SearchPublicationsParams =
	GET_v1_substack_search_publications_Query;

export type SearchPodcastsResponse = GET_v1_substack_search_podcasts_Response;
export type SearchPodcastsParams = GET_v1_substack_search_podcasts_Query;

export type ListCategoriesResponse = GET_v1_substack_categories_Response;

export type ListCategoryPublicationsResponse =
	GET_v1_substack_categories_categoryId_publications_Response;
export type ListCategoryPublicationsParams =
	GET_v1_substack_categories_categoryId_publications_PathParams &
		GET_v1_substack_categories_categoryId_publications_Query;

export type ListExploreNotesResponse = GET_v1_substack_notes_explore_Response;
export type ListExploreNotesParams = GET_v1_substack_notes_explore_Query;

export type ListDirectoryResponse = GET_v1_substack_directory_Response;
export type ListDirectoryParams = GET_v1_substack_directory_Query;

/** Substack publications, posts, comments, readers, Notes, search and categories. */
export class SocialFetchSubstackResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a publication's metadata, plans, audience bands and sections. */
	getPublication(
		params: GetPublicationParams,
	): Promise<Result<GetPublicationResponse, SocialFetchSdkError>> {
		const { publication } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_publications_publication.path,
			{ publication },
		);
		return requestJson<GetPublicationResponse>(this.config, path, {
			method: GET_v1_substack_publications_publication.method,
		});
	}

	/** List a publication's archive in newest, top or pinned order. */
	listPublicationPosts(
		params: ListPublicationPostsParams,
	): Promise<Result<ListPublicationPostsResponse, SocialFetchSdkError>> {
		const { publication, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_publications_publication_posts.path,
			{ publication },
		);
		return requestJson<ListPublicationPostsResponse>(this.config, path, {
			method: GET_v1_substack_publications_publication_posts.method,
			query: toQuery(queryRest),
		});
	}

	/** List a publication's posts with their full free bodies. */
	listPublicationPostBodies(
		params: ListPublicationPostBodiesParams,
	): Promise<Result<ListPublicationPostBodiesResponse, SocialFetchSdkError>> {
		const { publication, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_publications_publication_posts_bodies.path,
			{ publication },
		);
		return requestJson<ListPublicationPostBodiesResponse>(this.config, path, {
			method: GET_v1_substack_publications_publication_posts_bodies.method,
			query: toQuery(queryRest),
		});
	}

	/** List every post URL in a publication's sitemap. */
	listPublicationPostIndex(
		params: ListPublicationPostIndexParams,
	): Promise<Result<ListPublicationPostIndexResponse, SocialFetchSdkError>> {
		const { publication } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_publications_publication_posts_index.path,
			{ publication },
		);
		return requestJson<ListPublicationPostIndexResponse>(this.config, path, {
			method: GET_v1_substack_publications_publication_posts_index.method,
		});
	}

	/** Search inside a publication's posts and get highlighted snippets. */
	searchPublicationPosts(
		params: SearchPublicationPostsParams,
	): Promise<Result<SearchPublicationPostsResponse, SocialFetchSdkError>> {
		const { publication, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_publications_publication_posts_search.path,
			{ publication },
		);
		return requestJson<SearchPublicationPostsResponse>(this.config, path, {
			method: GET_v1_substack_publications_publication_posts_search.method,
			query: toQuery(queryRest),
		});
	}

	/** List the publications a publication recommends. */
	listPublicationRecommendations(
		params: ListPublicationRecommendationsParams,
	): Promise<
		Result<ListPublicationRecommendationsResponse, SocialFetchSdkError>
	> {
		const { publication, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_publications_publication_recommendations.path,
			{ publication },
		);
		return requestJson<ListPublicationRecommendationsResponse>(
			this.config,
			path,
			{
				method: GET_v1_substack_publications_publication_recommendations.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Get a publication's RSS feed as JSON. */
	getPublicationFeed(
		params: GetPublicationFeedParams,
	): Promise<Result<GetPublicationFeedResponse, SocialFetchSdkError>> {
		const { publication } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_publications_publication_feed.path,
			{ publication },
		);
		return requestJson<GetPublicationFeedResponse>(this.config, path, {
			method: GET_v1_substack_publications_publication_feed.method,
		});
	}

	/** Get a post by id or URL. */
	getPost(
		params: GetPostParams,
	): Promise<Result<GetPostResponse, SocialFetchSdkError>> {
		const { post } = params;
		const path = buildPathFromTemplate(GET_v1_substack_posts_post.path, {
			post,
		});
		return requestJson<GetPostResponse>(this.config, path, {
			method: GET_v1_substack_posts_post.method,
		});
	}

	/** List the whole nested comment tree of a post. */
	listPostComments(
		params: ListPostCommentsParams,
	): Promise<Result<ListPostCommentsResponse, SocialFetchSdkError>> {
		const { post, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_posts_post_comments.path,
			{ post },
		);
		return requestJson<ListPostCommentsResponse>(this.config, path, {
			method: GET_v1_substack_posts_post_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** List every person who reacted to a post. */
	listPostReactors(
		params: ListPostReactorsParams,
	): Promise<Result<ListPostReactorsResponse, SocialFetchSdkError>> {
		const { post } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_posts_post_reactors.path,
			{ post },
		);
		return requestJson<ListPostReactorsResponse>(this.config, path, {
			method: GET_v1_substack_posts_post_reactors.method,
		});
	}

	/** List every person who restacked a post. */
	listPostRestackers(
		params: ListPostRestackersParams,
	): Promise<Result<ListPostRestackersResponse, SocialFetchSdkError>> {
		const { post } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_posts_post_restackers.path,
			{ post },
		);
		return requestJson<ListPostRestackersResponse>(this.config, path, {
			method: GET_v1_substack_posts_post_restackers.method,
		});
	}

	/** Get a reader's public profile. */
	getProfile(
		params: GetProfileParams,
	): Promise<Result<GetProfileResponse, SocialFetchSdkError>> {
		const { handle } = params;
		const path = buildPathFromTemplate(GET_v1_substack_profiles_handle.path, {
			handle,
		});
		return requestJson<GetProfileResponse>(this.config, path, {
			method: GET_v1_substack_profiles_handle.method,
		});
	}

	/** List the posts a reader published across their publications. */
	listProfilePosts(
		params: ListProfilePostsParams,
	): Promise<Result<ListProfilePostsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_profiles_handle_posts.path,
			{ handle },
		);
		return requestJson<ListProfilePostsResponse>(this.config, path, {
			method: GET_v1_substack_profiles_handle_posts.method,
			query: toQuery(queryRest),
		});
	}

	/** List a reader's public Notes and replies. */
	listProfileNotes(
		params: ListProfileNotesParams,
	): Promise<Result<ListProfileNotesResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_profiles_handle_notes.path,
			{ handle },
		);
		return requestJson<ListProfileNotesResponse>(this.config, path, {
			method: GET_v1_substack_profiles_handle_notes.method,
			query: toQuery(queryRest),
		});
	}

	/** List the publications a reader shows publicly. */
	listProfileSubscriptions(
		params: ListProfileSubscriptionsParams,
	): Promise<Result<ListProfileSubscriptionsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_profiles_handle_subscriptions.path,
			{ handle },
		);
		return requestJson<ListProfileSubscriptionsResponse>(this.config, path, {
			method: GET_v1_substack_profiles_handle_subscriptions.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one note by id. */
	getNote(
		params: GetNoteParams,
	): Promise<Result<GetNoteResponse, SocialFetchSdkError>> {
		const { noteId } = params;
		const path = buildPathFromTemplate(GET_v1_substack_notes_noteId.path, {
			noteId,
		});
		return requestJson<GetNoteResponse>(this.config, path, {
			method: GET_v1_substack_notes_noteId.method,
		});
	}

	/** List the reply branches of a note. */
	listNoteReplies(
		params: ListNoteRepliesParams,
	): Promise<Result<ListNoteRepliesResponse, SocialFetchSdkError>> {
		const { noteId } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_notes_noteId_replies.path,
			{ noteId },
		);
		return requestJson<ListNoteRepliesResponse>(this.config, path, {
			method: GET_v1_substack_notes_noteId_replies.method,
		});
	}

	/** List the notes that restacked a note. */
	listNoteRestacks(
		params: ListNoteRestacksParams,
	): Promise<Result<ListNoteRestacksResponse, SocialFetchSdkError>> {
		const { noteId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_notes_noteId_restacks.path,
			{ noteId },
		);
		return requestJson<ListNoteRestacksResponse>(this.config, path, {
			method: GET_v1_substack_notes_noteId_restacks.method,
			query: toQuery(queryRest),
		});
	}

	/** Search reader profiles by text. */
	searchProfiles(
		params: SearchProfilesParams,
	): Promise<Result<SearchProfilesResponse, SocialFetchSdkError>> {
		const path = GET_v1_substack_search_profiles.path;
		return requestJson<SearchProfilesResponse>(this.config, path, {
			method: GET_v1_substack_search_profiles.method,
			query: toQuery(params),
		});
	}

	/** Search posts, notes and profiles across the site. */
	searchTop(
		params: SearchTopParams,
	): Promise<Result<SearchTopResponse, SocialFetchSdkError>> {
		const path = GET_v1_substack_search.path;
		return requestJson<SearchTopResponse>(this.config, path, {
			method: GET_v1_substack_search.method,
			query: toQuery(params),
		});
	}

	/** Search publications by text. */
	searchPublications(
		params: SearchPublicationsParams,
	): Promise<Result<SearchPublicationsResponse, SocialFetchSdkError>> {
		const path = GET_v1_substack_search_publications.path;
		return requestJson<SearchPublicationsResponse>(this.config, path, {
			method: GET_v1_substack_search_publications.method,
			query: toQuery(params),
		});
	}

	/** Search podcast shows by text. */
	searchPodcasts(
		params: SearchPodcastsParams,
	): Promise<Result<SearchPodcastsResponse, SocialFetchSdkError>> {
		const path = GET_v1_substack_search_podcasts.path;
		return requestJson<SearchPodcastsResponse>(this.config, path, {
			method: GET_v1_substack_search_podcasts.method,
			query: toQuery(params),
		});
	}

	/** List categories with their subcategories and the recommended view. */
	listCategories(): Promise<
		Result<ListCategoriesResponse, SocialFetchSdkError>
	> {
		const path = GET_v1_substack_categories.path;
		return requestJson<ListCategoriesResponse>(this.config, path, {
			method: GET_v1_substack_categories.method,
		});
	}

	/** List one page of a category leaderboard. */
	listCategoryPublications(
		params: ListCategoryPublicationsParams,
	): Promise<Result<ListCategoryPublicationsResponse, SocialFetchSdkError>> {
		const { categoryId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_substack_categories_categoryId_publications.path,
			{ categoryId: String(categoryId) },
		);
		return requestJson<ListCategoryPublicationsResponse>(this.config, path, {
			method: GET_v1_substack_categories_categoryId_publications.method,
			query: toQuery(queryRest),
		});
	}

	/** List the anonymous explore feed of notes and posts. */
	listExploreNotes(
		params: ListExploreNotesParams,
	): Promise<Result<ListExploreNotesResponse, SocialFetchSdkError>> {
		const path = GET_v1_substack_notes_explore.path;
		return requestJson<ListExploreNotesResponse>(this.config, path, {
			method: GET_v1_substack_notes_explore.method,
			query: toQuery(params),
		});
	}

	/** List publication subdomains from the global directory. */
	listDirectory(
		params: ListDirectoryParams,
	): Promise<Result<ListDirectoryResponse, SocialFetchSdkError>> {
		const path = GET_v1_substack_directory.path;
		return requestJson<ListDirectoryResponse>(this.config, path, {
			method: GET_v1_substack_directory.method,
			query: toQuery(params),
		});
	}
}

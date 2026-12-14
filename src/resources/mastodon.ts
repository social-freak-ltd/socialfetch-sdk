import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_mastodon_directory_PathParams,
	GET_v1_mastodon_directory_Query,
	GET_v1_mastodon_directory_Response,
	GET_v1_mastodon_hashtags_tag_PathParams,
	GET_v1_mastodon_hashtags_tag_Query,
	GET_v1_mastodon_hashtags_tag_Response,
	GET_v1_mastodon_posts_batch_PathParams,
	GET_v1_mastodon_posts_batch_Query,
	GET_v1_mastodon_posts_batch_Response,
	GET_v1_mastodon_posts_context_PathParams,
	GET_v1_mastodon_posts_context_Query,
	GET_v1_mastodon_posts_context_Response,
	GET_v1_mastodon_posts_edits_PathParams,
	GET_v1_mastodon_posts_edits_Query,
	GET_v1_mastodon_posts_edits_Response,
	GET_v1_mastodon_posts_PathParams,
	GET_v1_mastodon_posts_Query,
	GET_v1_mastodon_posts_Response,
	GET_v1_mastodon_posts_reactions_PathParams,
	GET_v1_mastodon_posts_reactions_Query,
	GET_v1_mastodon_posts_reactions_Response,
	GET_v1_mastodon_profiles_batch_PathParams,
	GET_v1_mastodon_profiles_batch_Query,
	GET_v1_mastodon_profiles_batch_Response,
	GET_v1_mastodon_profiles_handle_collections_PathParams,
	GET_v1_mastodon_profiles_handle_collections_Query,
	GET_v1_mastodon_profiles_handle_collections_Response,
	GET_v1_mastodon_profiles_handle_followers_PathParams,
	GET_v1_mastodon_profiles_handle_followers_Query,
	GET_v1_mastodon_profiles_handle_followers_Response,
	GET_v1_mastodon_profiles_handle_following_PathParams,
	GET_v1_mastodon_profiles_handle_following_Query,
	GET_v1_mastodon_profiles_handle_following_Response,
	GET_v1_mastodon_profiles_handle_PathParams,
	GET_v1_mastodon_profiles_handle_posts_PathParams,
	GET_v1_mastodon_profiles_handle_posts_Query,
	GET_v1_mastodon_profiles_handle_posts_Response,
	GET_v1_mastodon_profiles_handle_Query,
	GET_v1_mastodon_profiles_handle_Response,
	GET_v1_mastodon_search_PathParams,
	GET_v1_mastodon_search_Query,
	GET_v1_mastodon_search_Response,
	GET_v1_mastodon_servers_host_activity_PathParams,
	GET_v1_mastodon_servers_host_activity_Query,
	GET_v1_mastodon_servers_host_activity_Response,
	GET_v1_mastodon_servers_host_blocks_PathParams,
	GET_v1_mastodon_servers_host_blocks_Query,
	GET_v1_mastodon_servers_host_blocks_Response,
	GET_v1_mastodon_servers_host_emojis_PathParams,
	GET_v1_mastodon_servers_host_emojis_Query,
	GET_v1_mastodon_servers_host_emojis_Response,
	GET_v1_mastodon_servers_host_PathParams,
	GET_v1_mastodon_servers_host_peers_PathParams,
	GET_v1_mastodon_servers_host_peers_Query,
	GET_v1_mastodon_servers_host_peers_Response,
	GET_v1_mastodon_servers_host_Query,
	GET_v1_mastodon_servers_host_Response,
	GET_v1_mastodon_timelines_hashtags_tag_PathParams,
	GET_v1_mastodon_timelines_hashtags_tag_Query,
	GET_v1_mastodon_timelines_hashtags_tag_Response,
	GET_v1_mastodon_timelines_public_PathParams,
	GET_v1_mastodon_timelines_public_Query,
	GET_v1_mastodon_timelines_public_Response,
	GET_v1_mastodon_trends_hashtags_PathParams,
	GET_v1_mastodon_trends_hashtags_Query,
	GET_v1_mastodon_trends_hashtags_Response,
	GET_v1_mastodon_trends_links_PathParams,
	GET_v1_mastodon_trends_links_Query,
	GET_v1_mastodon_trends_links_Response,
	GET_v1_mastodon_trends_posts_PathParams,
	GET_v1_mastodon_trends_posts_Query,
	GET_v1_mastodon_trends_posts_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_mastodon_directory,
	GET_v1_mastodon_hashtags_tag,
	GET_v1_mastodon_posts,
	GET_v1_mastodon_posts_batch,
	GET_v1_mastodon_posts_context,
	GET_v1_mastodon_posts_edits,
	GET_v1_mastodon_posts_reactions,
	GET_v1_mastodon_profiles_batch,
	GET_v1_mastodon_profiles_handle,
	GET_v1_mastodon_profiles_handle_collections,
	GET_v1_mastodon_profiles_handle_followers,
	GET_v1_mastodon_profiles_handle_following,
	GET_v1_mastodon_profiles_handle_posts,
	GET_v1_mastodon_search,
	GET_v1_mastodon_servers_host,
	GET_v1_mastodon_servers_host_activity,
	GET_v1_mastodon_servers_host_blocks,
	GET_v1_mastodon_servers_host_emojis,
	GET_v1_mastodon_servers_host_peers,
	GET_v1_mastodon_timelines_hashtags_tag,
	GET_v1_mastodon_timelines_public,
	GET_v1_mastodon_trends_hashtags,
	GET_v1_mastodon_trends_links,
	GET_v1_mastodon_trends_posts,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined) continue;
		query[key] = Array.isArray(value)
			? value.map(String).join(",")
			: (value as string | number | boolean);
	}
	return query;
}

export type MastodonProfileResponse = GET_v1_mastodon_profiles_handle_Response;
export type GetMastodonProfileParams =
	GET_v1_mastodon_profiles_handle_PathParams &
		GET_v1_mastodon_profiles_handle_Query;

export type MastodonProfilePostsResponse =
	GET_v1_mastodon_profiles_handle_posts_Response;
export type ListMastodonProfilePostsParams =
	GET_v1_mastodon_profiles_handle_posts_PathParams &
		GET_v1_mastodon_profiles_handle_posts_Query;

export type MastodonProfileFollowersResponse =
	GET_v1_mastodon_profiles_handle_followers_Response;
export type ListMastodonProfileFollowersParams =
	GET_v1_mastodon_profiles_handle_followers_PathParams &
		GET_v1_mastodon_profiles_handle_followers_Query;

export type MastodonProfileFollowingResponse =
	GET_v1_mastodon_profiles_handle_following_Response;
export type ListMastodonProfileFollowingParams =
	GET_v1_mastodon_profiles_handle_following_PathParams &
		GET_v1_mastodon_profiles_handle_following_Query;

export type MastodonProfileCollectionsResponse =
	GET_v1_mastodon_profiles_handle_collections_Response;
export type GetMastodonProfileCollectionsParams =
	GET_v1_mastodon_profiles_handle_collections_PathParams &
		GET_v1_mastodon_profiles_handle_collections_Query;

export type MastodonProfilesBatchResponse =
	GET_v1_mastodon_profiles_batch_Response;
export type GetMastodonProfilesBatchParams =
	GET_v1_mastodon_profiles_batch_PathParams &
		GET_v1_mastodon_profiles_batch_Query;

export type MastodonPostResponse = GET_v1_mastodon_posts_Response;
export type GetMastodonPostParams = GET_v1_mastodon_posts_PathParams &
	GET_v1_mastodon_posts_Query;

export type MastodonPostContextResponse =
	GET_v1_mastodon_posts_context_Response;
export type GetMastodonPostContextParams =
	GET_v1_mastodon_posts_context_PathParams &
		GET_v1_mastodon_posts_context_Query;

export type MastodonPostEditsResponse = GET_v1_mastodon_posts_edits_Response;
export type ListMastodonPostEditsParams =
	GET_v1_mastodon_posts_edits_PathParams & GET_v1_mastodon_posts_edits_Query;

export type MastodonPostReactionsResponse =
	GET_v1_mastodon_posts_reactions_Response;
export type ListMastodonPostReactionsParams =
	GET_v1_mastodon_posts_reactions_PathParams &
		GET_v1_mastodon_posts_reactions_Query;

export type MastodonPostsBatchResponse = GET_v1_mastodon_posts_batch_Response;
export type GetMastodonPostsBatchParams =
	GET_v1_mastodon_posts_batch_PathParams & GET_v1_mastodon_posts_batch_Query;

export type MastodonHashtagTimelineResponse =
	GET_v1_mastodon_timelines_hashtags_tag_Response;
export type ListMastodonHashtagTimelineParams =
	GET_v1_mastodon_timelines_hashtags_tag_PathParams &
		GET_v1_mastodon_timelines_hashtags_tag_Query;

export type MastodonPublicTimelineResponse =
	GET_v1_mastodon_timelines_public_Response;
export type ListMastodonPublicTimelineParams =
	GET_v1_mastodon_timelines_public_PathParams &
		GET_v1_mastodon_timelines_public_Query;

export type MastodonHashtagResponse = GET_v1_mastodon_hashtags_tag_Response;
export type GetMastodonHashtagParams = GET_v1_mastodon_hashtags_tag_PathParams &
	GET_v1_mastodon_hashtags_tag_Query;

export type MastodonTrendingPostsResponse =
	GET_v1_mastodon_trends_posts_Response;
export type ListMastodonTrendingPostsParams =
	GET_v1_mastodon_trends_posts_PathParams & GET_v1_mastodon_trends_posts_Query;

export type MastodonTrendingHashtagsResponse =
	GET_v1_mastodon_trends_hashtags_Response;
export type ListMastodonTrendingHashtagsParams =
	GET_v1_mastodon_trends_hashtags_PathParams &
		GET_v1_mastodon_trends_hashtags_Query;

export type MastodonTrendingLinksResponse =
	GET_v1_mastodon_trends_links_Response;
export type ListMastodonTrendingLinksParams =
	GET_v1_mastodon_trends_links_PathParams & GET_v1_mastodon_trends_links_Query;

export type MastodonDirectoryResponse = GET_v1_mastodon_directory_Response;
export type ListMastodonDirectoryParams = GET_v1_mastodon_directory_PathParams &
	GET_v1_mastodon_directory_Query;

export type MastodonSearchResponse = GET_v1_mastodon_search_Response;
export type SearchMastodonParams = GET_v1_mastodon_search_PathParams &
	GET_v1_mastodon_search_Query;

export type MastodonServerResponse = GET_v1_mastodon_servers_host_Response;
export type GetMastodonServerParams = GET_v1_mastodon_servers_host_PathParams &
	GET_v1_mastodon_servers_host_Query;

export type MastodonServerActivityResponse =
	GET_v1_mastodon_servers_host_activity_Response;
export type ListMastodonServerActivityParams =
	GET_v1_mastodon_servers_host_activity_PathParams &
		GET_v1_mastodon_servers_host_activity_Query;

export type MastodonServerPeersResponse =
	GET_v1_mastodon_servers_host_peers_Response;
export type ListMastodonServerPeersParams =
	GET_v1_mastodon_servers_host_peers_PathParams &
		GET_v1_mastodon_servers_host_peers_Query;

export type MastodonServerEmojisResponse =
	GET_v1_mastodon_servers_host_emojis_Response;
export type ListMastodonServerEmojisParams =
	GET_v1_mastodon_servers_host_emojis_PathParams &
		GET_v1_mastodon_servers_host_emojis_Query & {
			/** Page size, 1 to 1000. Default: 200. */
			limit?: number;
			/** `page.nextCursor` from the previous response. */
			cursor?: string;
		};

export type MastodonServerBlocksResponse =
	GET_v1_mastodon_servers_host_blocks_Response;
export type ListMastodonServerBlocksParams =
	GET_v1_mastodon_servers_host_blocks_PathParams &
		GET_v1_mastodon_servers_host_blocks_Query;

/** Mastodon: profiles, posts, timelines, trends and server details from any compatible server. */
export class SocialFetchMastodonResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get an account by handle or profile URL. */
	getProfile(
		params: GetMastodonProfileParams,
	): Promise<Result<MastodonProfileResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_mastodon_profiles_handle.path, {
			handle,
		});
		return requestJson<MastodonProfileResponse>(this.config, path, {
			method: GET_v1_mastodon_profiles_handle.method,
			query: toQuery(queryRest),
		});
	}

	/** List an account's public posts. */
	listProfilePosts(
		params: ListMastodonProfilePostsParams,
	): Promise<Result<MastodonProfilePostsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_mastodon_profiles_handle_posts.path,
			{ handle },
		);
		return requestJson<MastodonProfilePostsResponse>(this.config, path, {
			method: GET_v1_mastodon_profiles_handle_posts.method,
			query: toQuery(queryRest),
		});
	}

	/** List an account's followers. */
	listProfileFollowers(
		params: ListMastodonProfileFollowersParams,
	): Promise<Result<MastodonProfileFollowersResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_mastodon_profiles_handle_followers.path,
			{ handle },
		);
		return requestJson<MastodonProfileFollowersResponse>(this.config, path, {
			method: GET_v1_mastodon_profiles_handle_followers.method,
			query: toQuery(queryRest),
		});
	}

	/** List the accounts an account follows. */
	listProfileFollowing(
		params: ListMastodonProfileFollowingParams,
	): Promise<Result<MastodonProfileFollowingResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_mastodon_profiles_handle_following.path,
			{ handle },
		);
		return requestJson<MastodonProfileFollowingResponse>(this.config, path, {
			method: GET_v1_mastodon_profiles_handle_following.method,
			query: toQuery(queryRest),
		});
	}

	/** List an account's curated collections. */
	listProfileCollections(
		params: GetMastodonProfileCollectionsParams,
	): Promise<Result<MastodonProfileCollectionsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_mastodon_profiles_handle_collections.path,
			{ handle },
		);
		return requestJson<MastodonProfileCollectionsResponse>(this.config, path, {
			method: GET_v1_mastodon_profiles_handle_collections.method,
			query: toQuery(queryRest),
		});
	}

	/** Get accounts by id from one server. */
	getProfilesBatch(
		params: GetMastodonProfilesBatchParams,
	): Promise<Result<MastodonProfilesBatchResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_profiles_batch.path;
		return requestJson<MastodonProfilesBatchResponse>(this.config, path, {
			method: GET_v1_mastodon_profiles_batch.method,
			query: toQuery(params),
		});
	}

	/** Get one post by its public URL. */
	getPost(
		params: GetMastodonPostParams,
	): Promise<Result<MastodonPostResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_posts.path;
		return requestJson<MastodonPostResponse>(this.config, path, {
			method: GET_v1_mastodon_posts.method,
			query: toQuery(params),
		});
	}

	/** Get the reply tree around a post. */
	getPostContext(
		params: GetMastodonPostContextParams,
	): Promise<Result<MastodonPostContextResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_posts_context.path;
		return requestJson<MastodonPostContextResponse>(this.config, path, {
			method: GET_v1_mastodon_posts_context.method,
			query: toQuery(params),
		});
	}

	/** List the saved versions of a post, oldest first. */
	listPostEdits(
		params: ListMastodonPostEditsParams,
	): Promise<Result<MastodonPostEditsResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_posts_edits.path;
		return requestJson<MastodonPostEditsResponse>(this.config, path, {
			method: GET_v1_mastodon_posts_edits.method,
			query: toQuery(params),
		});
	}

	/** List the accounts that boosted or favourited a post. */
	listPostReactions(
		params: ListMastodonPostReactionsParams,
	): Promise<Result<MastodonPostReactionsResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_posts_reactions.path;
		return requestJson<MastodonPostReactionsResponse>(this.config, path, {
			method: GET_v1_mastodon_posts_reactions.method,
			query: toQuery(params),
		});
	}

	/** Get posts by id from one server. */
	getPostsBatch(
		params: GetMastodonPostsBatchParams,
	): Promise<Result<MastodonPostsBatchResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_posts_batch.path;
		return requestJson<MastodonPostsBatchResponse>(this.config, path, {
			method: GET_v1_mastodon_posts_batch.method,
			query: toQuery(params),
		});
	}

	/** List posts with a hashtag on one server. */
	listHashtagTimeline(
		params: ListMastodonHashtagTimelineParams,
	): Promise<Result<MastodonHashtagTimelineResponse, SocialFetchSdkError>> {
		const { tag, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_mastodon_timelines_hashtags_tag.path,
			{ tag },
		);
		return requestJson<MastodonHashtagTimelineResponse>(this.config, path, {
			method: GET_v1_mastodon_timelines_hashtags_tag.method,
			query: toQuery(queryRest),
		});
	}

	/** List a server's public timeline. */
	listPublicTimeline(
		params: ListMastodonPublicTimelineParams,
	): Promise<Result<MastodonPublicTimelineResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_timelines_public.path;
		return requestJson<MastodonPublicTimelineResponse>(this.config, path, {
			method: GET_v1_mastodon_timelines_public.method,
			query: toQuery(params),
		});
	}

	/** Get a hashtag and its last seven days of use on one server. */
	getHashtag(
		params: GetMastodonHashtagParams,
	): Promise<Result<MastodonHashtagResponse, SocialFetchSdkError>> {
		const { tag, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_mastodon_hashtags_tag.path, {
			tag,
		});
		return requestJson<MastodonHashtagResponse>(this.config, path, {
			method: GET_v1_mastodon_hashtags_tag.method,
			query: toQuery(queryRest),
		});
	}

	/** List the posts trending on one server. */
	listTrendingPosts(
		params: ListMastodonTrendingPostsParams,
	): Promise<Result<MastodonTrendingPostsResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_trends_posts.path;
		return requestJson<MastodonTrendingPostsResponse>(this.config, path, {
			method: GET_v1_mastodon_trends_posts.method,
			query: toQuery(params),
		});
	}

	/** List the hashtags trending on one server. */
	listTrendingHashtags(
		params: ListMastodonTrendingHashtagsParams,
	): Promise<Result<MastodonTrendingHashtagsResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_trends_hashtags.path;
		return requestJson<MastodonTrendingHashtagsResponse>(this.config, path, {
			method: GET_v1_mastodon_trends_hashtags.method,
			query: toQuery(params),
		});
	}

	/** List the links trending on one server. */
	listTrendingLinks(
		params: ListMastodonTrendingLinksParams,
	): Promise<Result<MastodonTrendingLinksResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_trends_links.path;
		return requestJson<MastodonTrendingLinksResponse>(this.config, path, {
			method: GET_v1_mastodon_trends_links.method,
			query: toQuery(params),
		});
	}

	/** List a server's profile directory. */
	listDirectory(
		params: ListMastodonDirectoryParams,
	): Promise<Result<MastodonDirectoryResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_directory.path;
		return requestJson<MastodonDirectoryResponse>(this.config, path, {
			method: GET_v1_mastodon_directory.method,
			query: toQuery(params),
		});
	}

	/** Search one server for accounts, hashtags or posts. */
	search(
		params: SearchMastodonParams,
	): Promise<Result<MastodonSearchResponse, SocialFetchSdkError>> {
		const path = GET_v1_mastodon_search.path;
		return requestJson<MastodonSearchResponse>(this.config, path, {
			method: GET_v1_mastodon_search.method,
			query: toQuery(params),
		});
	}

	/** Get one server's public profile. */
	getServer(
		params: GetMastodonServerParams,
	): Promise<Result<MastodonServerResponse, SocialFetchSdkError>> {
		const { host, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_mastodon_servers_host.path, {
			host,
		});
		return requestJson<MastodonServerResponse>(this.config, path, {
			method: GET_v1_mastodon_servers_host.method,
			query: toQuery(queryRest),
		});
	}

	/** List a server's weekly activity. */
	listServerActivity(
		params: ListMastodonServerActivityParams,
	): Promise<Result<MastodonServerActivityResponse, SocialFetchSdkError>> {
		const { host, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_mastodon_servers_host_activity.path,
			{ host },
		);
		return requestJson<MastodonServerActivityResponse>(this.config, path, {
			method: GET_v1_mastodon_servers_host_activity.method,
			query: toQuery(queryRest),
		});
	}

	/** List the domains a server has federated with. */
	listServerPeers(
		params: ListMastodonServerPeersParams,
	): Promise<Result<MastodonServerPeersResponse, SocialFetchSdkError>> {
		const { host, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_mastodon_servers_host_peers.path,
			{ host },
		);
		return requestJson<MastodonServerPeersResponse>(this.config, path, {
			method: GET_v1_mastodon_servers_host_peers.method,
			query: toQuery(queryRest),
		});
	}

	/** List a server's custom emoji. */
	listServerEmojis(
		params: ListMastodonServerEmojisParams,
	): Promise<Result<MastodonServerEmojisResponse, SocialFetchSdkError>> {
		const { host, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_mastodon_servers_host_emojis.path,
			{ host },
		);
		return requestJson<MastodonServerEmojisResponse>(this.config, path, {
			method: GET_v1_mastodon_servers_host_emojis.method,
			query: toQuery(queryRest),
		});
	}

	/** List the domains a server publicly blocks. */
	listServerBlocks(
		params: ListMastodonServerBlocksParams,
	): Promise<Result<MastodonServerBlocksResponse, SocialFetchSdkError>> {
		const { host, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_mastodon_servers_host_blocks.path,
			{ host },
		);
		return requestJson<MastodonServerBlocksResponse>(this.config, path, {
			method: GET_v1_mastodon_servers_host_blocks.method,
			query: toQuery(queryRest),
		});
	}
}

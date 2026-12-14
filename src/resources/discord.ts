import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_discord_announcement_channels_channelId_PathParams,
	GET_v1_discord_announcement_channels_channelId_posts_messageId_PathParams,
	GET_v1_discord_announcement_channels_channelId_posts_messageId_Query,
	GET_v1_discord_announcement_channels_channelId_posts_messageId_Response,
	GET_v1_discord_announcement_channels_channelId_Query,
	GET_v1_discord_announcement_channels_channelId_Response,
	GET_v1_discord_announcements_index_Query,
	GET_v1_discord_announcements_index_Response,
	GET_v1_discord_applications_applicationId_PathParams,
	GET_v1_discord_applications_applicationId_Query,
	GET_v1_discord_applications_applicationId_Response,
	GET_v1_discord_applications_applicationId_similar_PathParams,
	GET_v1_discord_applications_applicationId_similar_Query,
	GET_v1_discord_applications_applicationId_similar_Response,
	GET_v1_discord_applications_collections_Query,
	GET_v1_discord_applications_collections_Response,
	GET_v1_discord_applications_index_Query,
	GET_v1_discord_applications_index_Response,
	GET_v1_discord_games_applicationId_PathParams,
	GET_v1_discord_games_applicationId_Query,
	GET_v1_discord_games_applicationId_Response,
	GET_v1_discord_games_index_Query,
	GET_v1_discord_games_index_Response,
	GET_v1_discord_games_trending_Query,
	GET_v1_discord_games_trending_Response,
	GET_v1_discord_invites_code_PathParams,
	GET_v1_discord_invites_code_Query,
	GET_v1_discord_invites_code_Response,
	GET_v1_discord_servers_index_PathParams,
	GET_v1_discord_servers_index_Query,
	GET_v1_discord_servers_index_Response,
	GET_v1_discord_servers_PathParams,
	GET_v1_discord_servers_Query,
	GET_v1_discord_servers_Response,
	GET_v1_discord_servers_search_Query,
	GET_v1_discord_servers_search_Response,
	GET_v1_discord_servers_serverId_PathParams,
	GET_v1_discord_servers_serverId_Query,
	GET_v1_discord_servers_serverId_Response,
	GET_v1_discord_servers_serverId_widget_PathParams,
	GET_v1_discord_servers_serverId_widget_Query,
	GET_v1_discord_servers_serverId_widget_Response,
	GET_v1_discord_templates_code_PathParams,
	GET_v1_discord_templates_code_Query,
	GET_v1_discord_templates_code_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_discord_announcement_channels_channelId,
	GET_v1_discord_announcement_channels_channelId_posts_messageId,
	GET_v1_discord_announcements_index,
	GET_v1_discord_applications_applicationId,
	GET_v1_discord_applications_applicationId_similar,
	GET_v1_discord_applications_collections,
	GET_v1_discord_applications_index,
	GET_v1_discord_games_applicationId,
	GET_v1_discord_games_index,
	GET_v1_discord_games_trending,
	GET_v1_discord_invites_code,
	GET_v1_discord_servers,
	GET_v1_discord_servers_index,
	GET_v1_discord_servers_search,
	GET_v1_discord_servers_serverId,
	GET_v1_discord_servers_serverId_widget,
	GET_v1_discord_templates_code,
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

export type DiscordInviteResponse = GET_v1_discord_invites_code_Response;
export type GetDiscordInviteParams = GET_v1_discord_invites_code_PathParams &
	GET_v1_discord_invites_code_Query;

export type DiscordServerResponse = GET_v1_discord_servers_serverId_Response;
export type GetDiscordServerParams =
	GET_v1_discord_servers_serverId_PathParams &
		GET_v1_discord_servers_serverId_Query;

export type DiscordServersResponse = GET_v1_discord_servers_Response;
export type ListDiscordServersParams = GET_v1_discord_servers_PathParams &
	GET_v1_discord_servers_Query;

export type DiscordServersSearchResponse =
	GET_v1_discord_servers_search_Response;
export type SearchDiscordServersParams = GET_v1_discord_servers_search_Query;

export type DiscordServerWidgetResponse =
	GET_v1_discord_servers_serverId_widget_Response;
export type GetDiscordServerWidgetParams =
	GET_v1_discord_servers_serverId_widget_PathParams &
		GET_v1_discord_servers_serverId_widget_Query;

export type DiscordServerIndexResponse = GET_v1_discord_servers_index_Response;
export type ListDiscordServerIndexParams =
	GET_v1_discord_servers_index_PathParams & GET_v1_discord_servers_index_Query;

export type DiscordTrendingGamesResponse =
	GET_v1_discord_games_trending_Response;
export type ListDiscordTrendingGamesParams =
	GET_v1_discord_games_trending_Query;

export type DiscordGameResponse = GET_v1_discord_games_applicationId_Response;
export type GetDiscordGameParams =
	GET_v1_discord_games_applicationId_PathParams &
		GET_v1_discord_games_applicationId_Query;

export type DiscordApplicationResponse =
	GET_v1_discord_applications_applicationId_Response;
export type GetDiscordApplicationParams =
	GET_v1_discord_applications_applicationId_PathParams &
		GET_v1_discord_applications_applicationId_Query;

export type DiscordSimilarApplicationsResponse =
	GET_v1_discord_applications_applicationId_similar_Response;
export type ListDiscordSimilarApplicationsParams =
	GET_v1_discord_applications_applicationId_similar_PathParams &
		GET_v1_discord_applications_applicationId_similar_Query;

export type DiscordApplicationCollectionsResponse =
	GET_v1_discord_applications_collections_Response;
export type ListDiscordApplicationCollectionsParams =
	GET_v1_discord_applications_collections_Query;

export type DiscordTemplateResponse = GET_v1_discord_templates_code_Response;
export type GetDiscordTemplateParams =
	GET_v1_discord_templates_code_PathParams &
		GET_v1_discord_templates_code_Query;

export type DiscordAnnouncementsResponse =
	GET_v1_discord_announcement_channels_channelId_Response;
export type ListDiscordAnnouncementsParams =
	GET_v1_discord_announcement_channels_channelId_PathParams &
		GET_v1_discord_announcement_channels_channelId_Query;

export type DiscordAnnouncementResponse =
	GET_v1_discord_announcement_channels_channelId_posts_messageId_Response;
export type GetDiscordAnnouncementParams =
	GET_v1_discord_announcement_channels_channelId_posts_messageId_PathParams &
		GET_v1_discord_announcement_channels_channelId_posts_messageId_Query;

export type DiscordGameIndexResponse = GET_v1_discord_games_index_Response;
export type ListDiscordGameIndexParams = GET_v1_discord_games_index_Query;

export type DiscordApplicationIndexResponse =
	GET_v1_discord_applications_index_Response;
export type ListDiscordApplicationIndexParams =
	GET_v1_discord_applications_index_Query;

export type DiscordAnnouncementIndexResponse =
	GET_v1_discord_announcements_index_Response;
export type ListDiscordAnnouncementIndexParams =
	GET_v1_discord_announcements_index_Query;

/** Discord: invites, public servers, the directory, games, applications, templates and announcements. */
export class SocialFetchDiscordResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Resolve an invite code to its server and live member counts. */
	getInvite(
		params: GetDiscordInviteParams,
	): Promise<Result<DiscordInviteResponse, SocialFetchSdkError>> {
		const { code, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_discord_invites_code.path, {
			code,
		});
		return requestJson<DiscordInviteResponse>(this.config, path, {
			method: GET_v1_discord_invites_code.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a public server page, or the subscription store page it serves. */
	getServer(
		params: GetDiscordServerParams,
	): Promise<Result<DiscordServerResponse, SocialFetchSdkError>> {
		const { serverId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_discord_servers_serverId.path, {
			serverId,
		});
		return requestJson<DiscordServerResponse>(this.config, path, {
			method: GET_v1_discord_servers_serverId.method,
			query: toQuery(queryRest),
		});
	}

	/** Browse the public server directory, ordered by member count. */
	listServers(
		params: ListDiscordServersParams,
	): Promise<Result<DiscordServersResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_discord_servers.path, {});
		return requestJson<DiscordServersResponse>(this.config, path, {
			method: GET_v1_discord_servers.method,
			query: toQuery(params),
		});
	}

	/** Search the public server directory by relevance. */
	searchServers(
		params: SearchDiscordServersParams,
	): Promise<Result<DiscordServersSearchResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_discord_servers_search.path, {});
		return requestJson<DiscordServersSearchResponse>(this.config, path, {
			method: GET_v1_discord_servers_search.method,
			query: toQuery(params),
		});
	}

	/** Get a server's public widget, or a typed restricted answer when it is off. */
	getServerWidget(
		params: GetDiscordServerWidgetParams,
	): Promise<Result<DiscordServerWidgetResponse, SocialFetchSdkError>> {
		const { serverId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_discord_servers_serverId_widget.path,
			{ serverId },
		);
		return requestJson<DiscordServerWidgetResponse>(this.config, path, {
			method: GET_v1_discord_servers_serverId_widget.method,
			query: toQuery(queryRest),
		});
	}

	/** List server ids from the public directory sitemap, 500 a page. */
	listServerIndex(
		params: ListDiscordServerIndexParams,
	): Promise<Result<DiscordServerIndexResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_discord_servers_index.path, {});
		return requestJson<DiscordServerIndexResponse>(this.config, path, {
			method: GET_v1_discord_servers_index.method,
			query: toQuery(params),
		});
	}

	/** List the ten trending games for a published week. */
	listTrendingGames(
		params: ListDiscordTrendingGamesParams = {},
	): Promise<Result<DiscordTrendingGamesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_discord_games_trending.path, {});
		return requestJson<DiscordTrendingGamesResponse>(this.config, path, {
			method: GET_v1_discord_games_trending.method,
			query: toQuery(params),
		});
	}

	/** Get a public game page by application id. */
	getGame(
		params: GetDiscordGameParams,
	): Promise<Result<DiscordGameResponse, SocialFetchSdkError>> {
		const { applicationId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_discord_games_applicationId.path,
			{ applicationId },
		);
		return requestJson<DiscordGameResponse>(this.config, path, {
			method: GET_v1_discord_games_applicationId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a public application record, merged with its app-directory detail. */
	getApplication(
		params: GetDiscordApplicationParams,
	): Promise<Result<DiscordApplicationResponse, SocialFetchSdkError>> {
		const { applicationId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_discord_applications_applicationId.path,
			{ applicationId },
		);
		return requestJson<DiscordApplicationResponse>(this.config, path, {
			method: GET_v1_discord_applications_applicationId.method,
			query: toQuery(queryRest),
		});
	}

	/** List the applications the app directory shows as similar to one application. */
	listSimilarApplications(
		params: ListDiscordSimilarApplicationsParams,
	): Promise<Result<DiscordSimilarApplicationsResponse, SocialFetchSdkError>> {
		const { applicationId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_discord_applications_applicationId_similar.path,
			{ applicationId },
		);
		return requestJson<DiscordSimilarApplicationsResponse>(this.config, path, {
			method: GET_v1_discord_applications_applicationId_similar.method,
			query: toQuery(queryRest),
		});
	}

	/** List the app directory's curated collections and their applications. */
	listApplicationCollections(
		params: ListDiscordApplicationCollectionsParams = {},
	): Promise<
		Result<DiscordApplicationCollectionsResponse, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(
			GET_v1_discord_applications_collections.path,
			{},
		);
		return requestJson<DiscordApplicationCollectionsResponse>(
			this.config,
			path,
			{
				method: GET_v1_discord_applications_collections.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a guild template by code, with its serialized roles and channels. */
	getTemplate(
		params: GetDiscordTemplateParams,
	): Promise<Result<DiscordTemplateResponse, SocialFetchSdkError>> {
		const { code, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_discord_templates_code.path, {
			code,
		});
		return requestJson<DiscordTemplateResponse>(this.config, path, {
			method: GET_v1_discord_templates_code.method,
			query: toQuery(queryRest),
		});
	}

	/** List the latest public posts of an announcement channel. */
	listAnnouncements(
		params: ListDiscordAnnouncementsParams,
	): Promise<Result<DiscordAnnouncementsResponse, SocialFetchSdkError>> {
		const { channelId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_discord_announcement_channels_channelId.path,
			{ channelId },
		);
		return requestJson<DiscordAnnouncementsResponse>(this.config, path, {
			method: GET_v1_discord_announcement_channels_channelId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one public announcement post by channel and message id. */
	getAnnouncement(
		params: GetDiscordAnnouncementParams,
	): Promise<Result<DiscordAnnouncementResponse, SocialFetchSdkError>> {
		const { channelId, messageId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_discord_announcement_channels_channelId_posts_messageId.path,
			{ channelId, messageId },
		);
		return requestJson<DiscordAnnouncementResponse>(this.config, path, {
			method:
				GET_v1_discord_announcement_channels_channelId_posts_messageId.method,
			query: toQuery(queryRest),
		});
	}
	/** List game ids from the public directory sitemap, a page at a time. */
	listGameIndex(
		params: ListDiscordGameIndexParams = {},
	): Promise<Result<DiscordGameIndexResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_discord_games_index.path, {});
		return requestJson<DiscordGameIndexResponse>(this.config, path, {
			method: GET_v1_discord_games_index.method,
			query: toQuery(params),
		});
	}

	/** List application ids from the public directory sitemap, a page at a time. */
	listApplicationIndex(
		params: ListDiscordApplicationIndexParams = {},
	): Promise<Result<DiscordApplicationIndexResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_discord_applications_index.path,
			{},
		);
		return requestJson<DiscordApplicationIndexResponse>(this.config, path, {
			method: GET_v1_discord_applications_index.method,
			query: toQuery(params),
		});
	}

	/** List announcement channel ids from the public directory sitemap, a page at a time. */
	listAnnouncementIndex(
		params: ListDiscordAnnouncementIndexParams = {},
	): Promise<Result<DiscordAnnouncementIndexResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			GET_v1_discord_announcements_index.path,
			{},
		);
		return requestJson<DiscordAnnouncementIndexResponse>(this.config, path, {
			method: GET_v1_discord_announcements_index.method,
			query: toQuery(params),
		});
	}
}

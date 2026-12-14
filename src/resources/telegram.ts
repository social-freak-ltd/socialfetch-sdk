import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_telegram_channels_handle_PathParams,
	GET_v1_telegram_channels_handle_posts_PathParams,
	GET_v1_telegram_channels_handle_posts_postId_PathParams,
	GET_v1_telegram_channels_handle_posts_postId_Response,
	GET_v1_telegram_channels_handle_posts_Query,
	GET_v1_telegram_channels_handle_posts_Response,
	GET_v1_telegram_channels_handle_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_telegram_channels_handle,
	GET_v1_telegram_channels_handle_posts,
	GET_v1_telegram_channels_handle_posts_postId,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type TelegramChannelResponse = GET_v1_telegram_channels_handle_Response;
export type GetTelegramChannelParams =
	GET_v1_telegram_channels_handle_PathParams;

export type TelegramChannelPostsResponse =
	GET_v1_telegram_channels_handle_posts_Response;
export type GetTelegramChannelPostsParams =
	GET_v1_telegram_channels_handle_posts_PathParams &
		GET_v1_telegram_channels_handle_posts_Query;

export class SocialFetchTelegramResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getChannel(
		params: GetTelegramChannelParams,
	): Promise<Result<TelegramChannelResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_telegram_channels_handle.path, {
			handle: params.handle,
		});
		return requestJson<TelegramChannelResponse>(this.config, path, {
			method: GET_v1_telegram_channels_handle.method,
		});
	}

	getChannelPosts(
		params: GetTelegramChannelPostsParams,
	): Promise<Result<TelegramChannelPostsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_telegram_channels_handle_posts.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<TelegramChannelPostsResponse>(this.config, path, {
			method: GET_v1_telegram_channels_handle_posts.method,
			query,
		});
	}

	getChannelPost(
		params: GET_v1_telegram_channels_handle_posts_postId_PathParams,
	): Promise<
		Result<
			GET_v1_telegram_channels_handle_posts_postId_Response,
			SocialFetchSdkError
		>
	> {
		const path = buildPathFromTemplate(
			GET_v1_telegram_channels_handle_posts_postId.path,
			{
				handle: params.handle,
				postId: params.postId,
			},
		);
		return requestJson<GET_v1_telegram_channels_handle_posts_postId_Response>(
			this.config,
			path,
			{
				method: GET_v1_telegram_channels_handle_posts_postId.method,
			},
		);
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_pinterest_boards_pins_Query,
	GET_v1_pinterest_boards_pins_Response,
	GET_v1_pinterest_pins_Query,
	GET_v1_pinterest_pins_Response,
	GET_v1_pinterest_profiles_handle_boards_PathParams,
	GET_v1_pinterest_profiles_handle_boards_Query,
	GET_v1_pinterest_profiles_handle_boards_Response,
	GET_v1_pinterest_profiles_handle_PathParams,
	GET_v1_pinterest_profiles_handle_Response,
	GET_v1_pinterest_search_Query,
	GET_v1_pinterest_search_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_pinterest_boards_pins,
	GET_v1_pinterest_pins,
	GET_v1_pinterest_profiles_handle,
	GET_v1_pinterest_profiles_handle_boards,
	GET_v1_pinterest_search,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type PinterestSearchPinsResponse = GET_v1_pinterest_search_Response;
export type SearchPinterestPinsParams = GET_v1_pinterest_search_Query;

export type PinterestPinResponse = GET_v1_pinterest_pins_Response;
export type GetPinterestPinParams = GET_v1_pinterest_pins_Query;

const PINTEREST_TOPICS_PATH = "/v1/pinterest/topics";

export type GetPinterestTopicParams = { url: string };

export type PinterestTopicResponse = {
	data: {
		lookupStatus: "found" | "not_found";
		topic: {
			id: string;
			name: string;
			url: string;
			searchCount: number | null;
			updatedAt: string | null;
			refinements: { label: string; name: string; url: string }[] | null;
		} | null;
	};
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetPinterestProfileParams =
	GET_v1_pinterest_profiles_handle_PathParams;
export type PinterestProfileResponse =
	GET_v1_pinterest_profiles_handle_Response;

const PINTEREST_PROFILE_PINS_PATH = "/v1/pinterest/profiles/{handle}/pins";

export type ListPinterestProfilePinsParams = {
	handle: string;
	feed?: "profile" | "created";
	cursor?: string;
};

export type PinterestProfilePinsResponse = {
	data: {
		lookupStatus: "found" | "not_found" | "private";
		/** The same compact pin as `listBoardPins`. */
		pins: GET_v1_pinterest_boards_pins_Response["data"]["pins"];
		page: { nextCursor: string | null; hasMore: boolean };
	};
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type PinterestProfileBoardsResponse =
	GET_v1_pinterest_profiles_handle_boards_Response;
export type ListPinterestProfileBoardsParams =
	GET_v1_pinterest_profiles_handle_boards_PathParams &
		GET_v1_pinterest_profiles_handle_boards_Query;

export type PinterestBoardPinsResponse = GET_v1_pinterest_boards_pins_Response;
export type ListPinterestBoardPinsParams = GET_v1_pinterest_boards_pins_Query;

export class SocialFetchPinterestResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	searchPins(
		params: SearchPinterestPinsParams,
	): Promise<Result<PinterestSearchPinsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<PinterestSearchPinsResponse>(
			this.config,
			GET_v1_pinterest_search.path,
			{
				method: GET_v1_pinterest_search.method,
				query,
			},
		);
	}

	getTopic(
		params: GetPinterestTopicParams,
	): Promise<Result<PinterestTopicResponse, SocialFetchSdkError>> {
		return requestJson<PinterestTopicResponse>(
			this.config,
			PINTEREST_TOPICS_PATH,
			{ method: "GET", query: { url: params.url } },
		);
	}

	getPin(
		params: GetPinterestPinParams,
	): Promise<Result<PinterestPinResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<PinterestPinResponse>(
			this.config,
			GET_v1_pinterest_pins.path,
			{
				method: GET_v1_pinterest_pins.method,
				query,
			},
		);
	}

	getProfile(
		params: GetPinterestProfileParams,
	): Promise<Result<PinterestProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_pinterest_profiles_handle.path, {
			handle: params.handle,
		});
		return requestJson<PinterestProfileResponse>(this.config, path, {
			method: GET_v1_pinterest_profiles_handle.method,
		});
	}

	listProfilePins(
		params: ListPinterestProfilePinsParams,
	): Promise<Result<PinterestProfilePinsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(PINTEREST_PROFILE_PINS_PATH, {
			handle: params.handle,
		});
		const query: Record<string, string | number | boolean | undefined> = {};
		if (params.feed !== undefined) query.feed = params.feed;
		if (params.cursor !== undefined) query.cursor = params.cursor;
		return requestJson<PinterestProfilePinsResponse>(this.config, path, {
			method: "GET",
			query,
		});
	}

	listProfileBoards(
		params: ListPinterestProfileBoardsParams,
	): Promise<Result<PinterestProfileBoardsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_pinterest_profiles_handle_boards.path,
			{ handle },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(queryRest)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<PinterestProfileBoardsResponse>(this.config, path, {
			method: GET_v1_pinterest_profiles_handle_boards.method,
			query,
		});
	}

	listBoardPins(
		params: ListPinterestBoardPinsParams,
	): Promise<Result<PinterestBoardPinsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<PinterestBoardPinsResponse>(
			this.config,
			GET_v1_pinterest_boards_pins.path,
			{
				method: GET_v1_pinterest_boards_pins.method,
				query,
			},
		);
	}
}

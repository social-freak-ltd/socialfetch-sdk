import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

/** The success envelope every Douyin endpoint answers with. */
type DouyinEnvelope<T> = {
	data: T;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type DouyinRecord = Record<string, unknown>;
type DouyinPage = { hasMore: boolean; nextCursor: string | null };

export type DouyinProfileResponse = DouyinEnvelope<{
	lookupStatus: "found" | "private" | "not_found";
	profile: DouyinRecord | null;
}>;
/** `secUid`: Douyin's public user id (the id in a douyin.com/user/ link), or the profile link. */
export type GetDouyinProfileParams = { secUid: string };

export type DouyinProfileVideosResponse = DouyinEnvelope<{
	lookupStatus: "found" | "private" | "not_found";
	profile: DouyinRecord | null;
	videos: DouyinRecord[];
	truncated: boolean;
	page: DouyinPage;
}>;
export type ListDouyinProfileVideosParams = { secUid: string };

export type DouyinVideoResponse = DouyinEnvelope<{
	lookupStatus: "found" | "not_found";
	video: DouyinRecord | null;
}>;
export type GetDouyinVideoParams = { url: string };

export type DouyinVideoCommentsResponse = DouyinEnvelope<{
	lookupStatus: "found" | "not_found";
	videoId: string;
	totalComments: number | null;
	comments: DouyinRecord[];
	page: DouyinPage;
}>;
export type ListDouyinVideoCommentsParams = { url: string; cursor?: string };

export type DouyinTrendingResponse = DouyinEnvelope<{
	updatedAt: string | null;
	items: DouyinRecord[];
	rising: DouyinRecord[];
}>;

/** Douyin: creator profiles, a creator's videos as signed-out visitors see them, videos, comments and the hot search board. */
export class SocialFetchDouyinResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a creator profile by Douyin user id or profile link, with its counts. */
	getProfile(
		params: GetDouyinProfileParams,
	): Promise<Result<DouyinProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/douyin/profiles/{secUid}", {
			secUid: params.secUid,
		});
		return requestJson<DouyinProfileResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** List the videos Douyin shows signed-out visitors on a creator's page (about 20; can lag their newest posts by days); `truncated` says whether there are more. */
	listProfileVideos(
		params: ListDouyinProfileVideosParams,
	): Promise<Result<DouyinProfileVideosResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/douyin/profiles/{secUid}/videos", {
			secUid: params.secUid,
		});
		return requestJson<DouyinProfileVideosResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** Get one video or photo post by link or id, with its counts, sound and files. */
	getVideo(
		params: GetDouyinVideoParams,
	): Promise<Result<DouyinVideoResponse, SocialFetchSdkError>> {
		return requestJson<DouyinVideoResponse>(this.config, "/v1/douyin/videos", {
			method: "GET",
			query: { url: params.url },
		});
	}

	/** List a video's comments, 20 a page; pass `page.nextCursor` for the next page. */
	listVideoComments(
		params: ListDouyinVideoCommentsParams,
	): Promise<Result<DouyinVideoCommentsResponse, SocialFetchSdkError>> {
		return requestJson<DouyinVideoCommentsResponse>(
			this.config,
			"/v1/douyin/videos/comments",
			{
				method: "GET",
				query: {
					url: params.url,
					...(params.cursor !== undefined ? { cursor: params.cursor } : {}),
				},
			},
		);
	}

	/** Get Douyin's hot search board and its rising phrases. */
	getTrending(): Promise<Result<DouyinTrendingResponse, SocialFetchSdkError>> {
		return requestJson<DouyinTrendingResponse>(
			this.config,
			"/v1/douyin/trending",
			{ method: "GET" },
		);
	}
}

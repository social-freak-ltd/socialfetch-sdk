import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

/** The success envelope every Kwai endpoint answers with. */
type KwaiEnvelope<T> = {
	data: T;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type KwaiRecord = Record<string, unknown>;

export type KwaiProfileResponse = KwaiEnvelope<{
	lookupStatus: "found" | "private" | "not_found";
	profile: KwaiRecord | null;
}>;
export type GetKwaiProfileParams = { handle: string };

export type KwaiProfileVideosResponse = KwaiEnvelope<{
	lookupStatus: "found" | "private" | "not_found";
	profile: KwaiRecord | null;
	videos: KwaiRecord[];
	page: { hasMore: boolean; nextCursor: string | null };
}>;
export type ListKwaiProfileVideosParams = { handle: string; cursor?: string };

export type KwaiVideoResponse = KwaiEnvelope<{
	lookupStatus: "found" | "not_found";
	video: KwaiRecord | null;
}>;
export type GetKwaiVideoParams = { url: string };

/** Kwai: creator profiles, a creator's videos and single videos. */
export class SocialFetchKwaiResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a creator profile by Kwai id, with its counts. */
	getProfile(
		params: GetKwaiProfileParams,
	): Promise<Result<KwaiProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/kwai/profiles/{handle}", {
			handle: params.handle,
		});
		return requestJson<KwaiProfileResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** List a creator's videos, about 20 a page, newest first. */
	listProfileVideos(
		params: ListKwaiProfileVideosParams,
	): Promise<Result<KwaiProfileVideosResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/kwai/profiles/{handle}/videos", {
			handle: params.handle,
		});
		return requestJson<KwaiProfileVideosResponse>(this.config, path, {
			method: "GET",
			query: params.cursor !== undefined ? { cursor: params.cursor } : {},
		});
	}

	/** Get one video by link, with its counts, files and transcript. */
	getVideo(
		params: GetKwaiVideoParams,
	): Promise<Result<KwaiVideoResponse, SocialFetchSdkError>> {
		return requestJson<KwaiVideoResponse>(this.config, "/v1/kwai/videos", {
			method: "GET",
			query: { url: params.url },
		});
	}
}

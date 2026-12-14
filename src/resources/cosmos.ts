import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

/** The success envelope every Cosmos endpoint answers with. */
type CosmosEnvelope<T> = {
	data: T;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type CosmosRecord = Record<string, unknown>;
type CosmosStatus = "found" | "not_found";
/** `truncated` is true when the list stops before its end. */
type CosmosPage = {
	hasMore: boolean;
	nextCursor: string | null;
	truncated: boolean;
};

export type CosmosProfileResponse = CosmosEnvelope<{
	lookupStatus: CosmosStatus;
	profile: CosmosRecord | null;
}>;
export type CosmosProfilePostsResponse = CosmosEnvelope<{
	lookupStatus: CosmosStatus;
	profile: CosmosRecord | null;
	posts: CosmosRecord[];
	total: number | null;
	page: CosmosPage;
}>;
export type CosmosProfileCollectionsResponse = CosmosEnvelope<{
	lookupStatus: CosmosStatus;
	profile: CosmosRecord | null;
	collections: CosmosRecord[];
	total: number | null;
	page: CosmosPage;
}>;
export type CosmosPostResponse = CosmosEnvelope<{
	lookupStatus: CosmosStatus;
	post: CosmosRecord | null;
}>;
export type CosmosCollectionResponse = CosmosEnvelope<{
	lookupStatus: CosmosStatus;
	collection: CosmosRecord | null;
}>;
export type CosmosCollectionPostsResponse = CosmosEnvelope<{
	lookupStatus: CosmosStatus;
	posts: CosmosRecord[];
	total: number | null;
	page: CosmosPage;
}>;
export type CosmosSearchPostsResponse = CosmosEnvelope<{
	lookupStatus: "found";
	query: string;
	posts: CosmosRecord[];
	total: number | null;
	page: CosmosPage;
}>;

export type CosmosHandleParams = { handle: string };
export type CosmosUrlParams = { url: string };
/** `cursor`: `page.nextCursor` from the previous page of the same list. */
export type ListCosmosProfileParams = { handle: string; cursor?: string };
export type ListCosmosCollectionPostsParams = { url: string; cursor?: string };
export type SearchCosmosPostsParams = { query: string; cursor?: string };

function withCursor(
	query: Record<string, string>,
	cursor: string | undefined,
): Record<string, string> {
	return cursor !== undefined ? { ...query, cursor } : query;
}

/** Cosmos: curator profiles, collections, posts and search. */
export class SocialFetchCosmosResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	private byHandle<T>(
		template: string,
		params: CosmosHandleParams & { cursor?: string },
	) {
		const path = buildPathFromTemplate(template, { handle: params.handle });
		return requestJson<T>(this.config, path, {
			method: "GET",
			...(params.cursor !== undefined
				? { query: { cursor: params.cursor } }
				: {}),
		});
	}

	private byQuery<T>(path: string, query: Record<string, string>) {
		return requestJson<T>(this.config, path, { method: "GET", query });
	}

	/** Get a curator profile by username, with its links and counts. */
	getProfile(
		params: CosmosHandleParams,
	): Promise<Result<CosmosProfileResponse, SocialFetchSdkError>> {
		return this.byHandle("/v1/cosmos/profiles/{handle}", params);
	}

	/** List a curator's public posts, 40 a page. */
	listProfilePosts(
		params: ListCosmosProfileParams,
	): Promise<Result<CosmosProfilePostsResponse, SocialFetchSdkError>> {
		return this.byHandle("/v1/cosmos/profiles/{handle}/posts", params);
	}

	/** List a curator's public collections, 20 a page. */
	listProfileCollections(
		params: ListCosmosProfileParams,
	): Promise<Result<CosmosProfileCollectionsResponse, SocialFetchSdkError>> {
		return this.byHandle("/v1/cosmos/profiles/{handle}/collections", params);
	}

	/** Get one post by link or id. */
	getPost(
		params: CosmosUrlParams,
	): Promise<Result<CosmosPostResponse, SocialFetchSdkError>> {
		return this.byQuery("/v1/cosmos/posts", { url: params.url });
	}

	/** Get one collection by link. */
	getCollection(
		params: CosmosUrlParams,
	): Promise<Result<CosmosCollectionResponse, SocialFetchSdkError>> {
		return this.byQuery("/v1/cosmos/collections", { url: params.url });
	}

	/** List a collection's posts, 32 a page. */
	listCollectionPosts(
		params: ListCosmosCollectionPostsParams,
	): Promise<Result<CosmosCollectionPostsResponse, SocialFetchSdkError>> {
		return this.byQuery(
			"/v1/cosmos/collections/posts",
			withCursor({ url: params.url }, params.cursor),
		);
	}

	/** Search posts by meaning. */
	searchPosts(
		params: SearchCosmosPostsParams,
	): Promise<Result<CosmosSearchPostsResponse, SocialFetchSdkError>> {
		return this.byQuery(
			"/v1/cosmos/search/posts",
			withCursor({ query: params.query }, params.cursor),
		);
	}
}

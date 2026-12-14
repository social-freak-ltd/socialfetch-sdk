import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_medium_authors_username_posts_PathParams,
	GET_v1_medium_authors_username_posts_Query,
	GET_v1_medium_authors_username_posts_Response,
	GET_v1_medium_discover_kind_PathParams,
	GET_v1_medium_discover_kind_Query,
	GET_v1_medium_discover_kind_Response,
	GET_v1_medium_posts_PathParams,
	GET_v1_medium_posts_Query,
	GET_v1_medium_posts_Response,
	GET_v1_medium_publications_slug_posts_PathParams,
	GET_v1_medium_publications_slug_posts_Query,
	GET_v1_medium_publications_slug_posts_Response,
	GET_v1_medium_sitemap_PathParams,
	GET_v1_medium_sitemap_Query,
	GET_v1_medium_sitemap_Response,
	GET_v1_medium_tags_tag_posts_PathParams,
	GET_v1_medium_tags_tag_posts_Query,
	GET_v1_medium_tags_tag_posts_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_medium_authors_username_posts,
	GET_v1_medium_discover_kind,
	GET_v1_medium_posts,
	GET_v1_medium_publications_slug_posts,
	GET_v1_medium_sitemap,
	GET_v1_medium_tags_tag_posts,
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

export type MediumTagPostsResponse = GET_v1_medium_tags_tag_posts_Response;
export type ListMediumTagPostsParams = GET_v1_medium_tags_tag_posts_PathParams &
	GET_v1_medium_tags_tag_posts_Query;

export type MediumAuthorPostsResponse =
	GET_v1_medium_authors_username_posts_Response;
export type ListMediumAuthorPostsParams =
	GET_v1_medium_authors_username_posts_PathParams &
		GET_v1_medium_authors_username_posts_Query;

export type MediumPublicationPostsResponse =
	GET_v1_medium_publications_slug_posts_Response;
export type ListMediumPublicationPostsParams =
	GET_v1_medium_publications_slug_posts_PathParams &
		GET_v1_medium_publications_slug_posts_Query;

export type MediumSitemapPostsResponse = GET_v1_medium_posts_Response;
export type ListMediumSitemapPostsParams = GET_v1_medium_posts_PathParams &
	GET_v1_medium_posts_Query;

export type MediumSitemapEntitiesResponse =
	GET_v1_medium_discover_kind_Response;
export type ListMediumSitemapEntitiesParams =
	GET_v1_medium_discover_kind_PathParams & GET_v1_medium_discover_kind_Query;

export type MediumSitemapIndexResponse = GET_v1_medium_sitemap_Response;
export type GetMediumSitemapIndexParams = GET_v1_medium_sitemap_PathParams &
	GET_v1_medium_sitemap_Query;

/** Medium: posts and the sitemap tree. */
export class SocialFetchMediumResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** List a tag's ten newest posts. */
	listTagPosts(
		params: ListMediumTagPostsParams,
	): Promise<Result<MediumTagPostsResponse, SocialFetchSdkError>> {
		const { tag, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_medium_tags_tag_posts.path, {
			tag,
		});
		return requestJson<MediumTagPostsResponse>(this.config, path, {
			method: GET_v1_medium_tags_tag_posts.method,
			query: toQuery(queryRest),
		});
	}

	/** List an author's ten newest posts. */
	listAuthorPosts(
		params: ListMediumAuthorPostsParams,
	): Promise<Result<MediumAuthorPostsResponse, SocialFetchSdkError>> {
		const { username, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_medium_authors_username_posts.path,
			{ username },
		);
		return requestJson<MediumAuthorPostsResponse>(this.config, path, {
			method: GET_v1_medium_authors_username_posts.method,
			query: toQuery(queryRest),
		});
	}

	/** List a publication's ten newest posts, optionally filtered by tag. */
	listPublicationPosts(
		params: ListMediumPublicationPostsParams,
	): Promise<Result<MediumPublicationPostsResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_medium_publications_slug_posts.path,
			{ slug },
		);
		return requestJson<MediumPublicationPostsResponse>(this.config, path, {
			method: GET_v1_medium_publications_slug_posts.method,
			query: toQuery(queryRest),
		});
	}

	/** List one day's post sitemap. */
	listSitemapPosts(
		params: ListMediumSitemapPostsParams,
	): Promise<Result<MediumSitemapPostsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_medium_posts.path, {});
		return requestJson<MediumSitemapPostsResponse>(this.config, path, {
			method: GET_v1_medium_posts.method,
			query: toQuery(params),
		});
	}

	/** List one day's entity sitemap of a kind. */
	listSitemapEntities(
		params: ListMediumSitemapEntitiesParams,
	): Promise<Result<MediumSitemapEntitiesResponse, SocialFetchSdkError>> {
		const { kind, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_medium_discover_kind.path, {
			kind,
		});
		return requestJson<MediumSitemapEntitiesResponse>(this.config, path, {
			method: GET_v1_medium_discover_kind.method,
			query: toQuery(queryRest),
		});
	}

	/** List the sitemap files available for one kind. */
	getSitemapIndex(
		params: GetMediumSitemapIndexParams,
	): Promise<Result<MediumSitemapIndexResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_medium_sitemap.path, {});
		return requestJson<MediumSitemapIndexResponse>(this.config, path, {
			method: GET_v1_medium_sitemap.method,
			query: toQuery(params),
		});
	}
}

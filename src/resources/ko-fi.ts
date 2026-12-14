import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_ko_fi_albums_slug_PathParams,
	GET_v1_ko_fi_albums_slug_Query,
	GET_v1_ko_fi_albums_slug_Response,
	GET_v1_ko_fi_gallery_items_id_PathParams,
	GET_v1_ko_fi_gallery_items_id_Response,
	GET_v1_ko_fi_posts_slug_comments_PathParams,
	GET_v1_ko_fi_posts_slug_comments_Query,
	GET_v1_ko_fi_posts_slug_comments_Response,
	GET_v1_ko_fi_posts_slug_PathParams,
	GET_v1_ko_fi_posts_slug_Response,
	GET_v1_ko_fi_profiles_handle_albums_PathParams,
	GET_v1_ko_fi_profiles_handle_albums_Response,
	GET_v1_ko_fi_profiles_handle_commissions_PathParams,
	GET_v1_ko_fi_profiles_handle_commissions_Query,
	GET_v1_ko_fi_profiles_handle_commissions_Response,
	GET_v1_ko_fi_profiles_handle_gallery_PathParams,
	GET_v1_ko_fi_profiles_handle_gallery_Query,
	GET_v1_ko_fi_profiles_handle_gallery_Response,
	GET_v1_ko_fi_profiles_handle_PathParams,
	GET_v1_ko_fi_profiles_handle_posts_PathParams,
	GET_v1_ko_fi_profiles_handle_posts_Query,
	GET_v1_ko_fi_profiles_handle_posts_Response,
	GET_v1_ko_fi_profiles_handle_Query,
	GET_v1_ko_fi_profiles_handle_Response,
	GET_v1_ko_fi_profiles_handle_shop_PathParams,
	GET_v1_ko_fi_profiles_handle_shop_Query,
	GET_v1_ko_fi_profiles_handle_shop_Response,
	GET_v1_ko_fi_profiles_handle_supporters_PathParams,
	GET_v1_ko_fi_profiles_handle_supporters_Response,
	GET_v1_ko_fi_profiles_handle_tiers_PathParams,
	GET_v1_ko_fi_profiles_handle_tiers_Response,
	GET_v1_ko_fi_shop_items_alias_PathParams,
	GET_v1_ko_fi_shop_items_alias_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_ko_fi_albums_slug,
	GET_v1_ko_fi_gallery_items_id,
	GET_v1_ko_fi_posts_slug,
	GET_v1_ko_fi_posts_slug_comments,
	GET_v1_ko_fi_profiles_handle,
	GET_v1_ko_fi_profiles_handle_albums,
	GET_v1_ko_fi_profiles_handle_commissions,
	GET_v1_ko_fi_profiles_handle_gallery,
	GET_v1_ko_fi_profiles_handle_posts,
	GET_v1_ko_fi_profiles_handle_shop,
	GET_v1_ko_fi_profiles_handle_supporters,
	GET_v1_ko_fi_profiles_handle_tiers,
	GET_v1_ko_fi_shop_items_alias,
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

export type KoFiProfileResponse = GET_v1_ko_fi_profiles_handle_Response;
export type GetKoFiProfileParams = GET_v1_ko_fi_profiles_handle_PathParams &
	GET_v1_ko_fi_profiles_handle_Query;

export type KoFiTiersResponse = GET_v1_ko_fi_profiles_handle_tiers_Response;
export type ListKoFiTiersParams = GET_v1_ko_fi_profiles_handle_tiers_PathParams;

export type KoFiSupportersResponse =
	GET_v1_ko_fi_profiles_handle_supporters_Response;
export type ListKoFiSupportersParams =
	GET_v1_ko_fi_profiles_handle_supporters_PathParams;

export type KoFiPostsResponse = GET_v1_ko_fi_profiles_handle_posts_Response;
export type ListKoFiPostsParams =
	GET_v1_ko_fi_profiles_handle_posts_PathParams &
		GET_v1_ko_fi_profiles_handle_posts_Query;

export type KoFiPostResponse = GET_v1_ko_fi_posts_slug_Response;
export type GetKoFiPostParams = GET_v1_ko_fi_posts_slug_PathParams;

export type KoFiCommentsResponse = GET_v1_ko_fi_posts_slug_comments_Response;
export type ListKoFiCommentsParams =
	GET_v1_ko_fi_posts_slug_comments_PathParams &
		GET_v1_ko_fi_posts_slug_comments_Query;

export type KoFiShopResponse = GET_v1_ko_fi_profiles_handle_shop_Response;
export type ListKoFiShopItemsParams =
	GET_v1_ko_fi_profiles_handle_shop_PathParams &
		GET_v1_ko_fi_profiles_handle_shop_Query;

export type KoFiShopItemResponse = GET_v1_ko_fi_shop_items_alias_Response;
export type GetKoFiShopItemParams = GET_v1_ko_fi_shop_items_alias_PathParams;

export type KoFiCommissionsResponse =
	GET_v1_ko_fi_profiles_handle_commissions_Response;
export type ListKoFiCommissionsParams =
	GET_v1_ko_fi_profiles_handle_commissions_PathParams &
		GET_v1_ko_fi_profiles_handle_commissions_Query;

export type KoFiGalleryResponse = GET_v1_ko_fi_profiles_handle_gallery_Response;
export type ListKoFiGalleryParams =
	GET_v1_ko_fi_profiles_handle_gallery_PathParams &
		GET_v1_ko_fi_profiles_handle_gallery_Query;

export type KoFiGalleryItemResponse = GET_v1_ko_fi_gallery_items_id_Response;
export type GetKoFiGalleryItemParams = GET_v1_ko_fi_gallery_items_id_PathParams;

export type KoFiAlbumsResponse = GET_v1_ko_fi_profiles_handle_albums_Response;
export type ListKoFiAlbumsParams =
	GET_v1_ko_fi_profiles_handle_albums_PathParams;

export type KoFiAlbumResponse = GET_v1_ko_fi_albums_slug_Response;
export type GetKoFiAlbumParams = GET_v1_ko_fi_albums_slug_PathParams &
	GET_v1_ko_fi_albums_slug_Query;

/** Ko-fi creator pages: profile, posts, comments, membership, shop, commissions, gallery and albums. */
export class SocialFetchKoFiResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get a creator's public profile, links, support settings and goal. */
	getProfile(
		params: GetKoFiProfileParams,
	): Promise<Result<KoFiProfileResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_ko_fi_profiles_handle.path, {
			handle,
		});
		return requestJson<KoFiProfileResponse>(this.config, path, {
			method: GET_v1_ko_fi_profiles_handle.method,
			query: toQuery(queryRest),
		});
	}

	/** List a creator's membership tiers with prices, benefits and active member counts. */
	listTiers(
		params: ListKoFiTiersParams,
	): Promise<Result<KoFiTiersResponse, SocialFetchSdkError>> {
		const { handle } = params;
		const path = buildPathFromTemplate(
			GET_v1_ko_fi_profiles_handle_tiers.path,
			{ handle },
		);
		return requestJson<KoFiTiersResponse>(this.config, path, {
			method: GET_v1_ko_fi_profiles_handle_tiers.method,
		});
	}

	/** List a creator's top three supporters. */
	listSupporters(
		params: ListKoFiSupportersParams,
	): Promise<Result<KoFiSupportersResponse, SocialFetchSdkError>> {
		const { handle } = params;
		const path = buildPathFromTemplate(
			GET_v1_ko_fi_profiles_handle_supporters.path,
			{ handle },
		);
		return requestJson<KoFiSupportersResponse>(this.config, path, {
			method: GET_v1_ko_fi_profiles_handle_supporters.method,
		});
	}

	/** List a creator's posts feed, filtered by type, audience or tag. */
	listPosts(
		params: ListKoFiPostsParams,
	): Promise<Result<KoFiPostsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_ko_fi_profiles_handle_posts.path,
			{ handle },
		);
		return requestJson<KoFiPostsResponse>(this.config, path, {
			method: GET_v1_ko_fi_profiles_handle_posts.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one post with its full body, author, date and tags. */
	getPost(
		params: GetKoFiPostParams,
	): Promise<Result<KoFiPostResponse, SocialFetchSdkError>> {
		const { slug } = params;
		const path = buildPathFromTemplate(GET_v1_ko_fi_posts_slug.path, {
			slug,
		});
		return requestJson<KoFiPostResponse>(this.config, path, {
			method: GET_v1_ko_fi_posts_slug.method,
		});
	}

	/** List a post's comments and one level of replies. */
	listComments(
		params: ListKoFiCommentsParams,
	): Promise<Result<KoFiCommentsResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_ko_fi_posts_slug_comments.path, {
			slug,
		});
		return requestJson<KoFiCommentsResponse>(this.config, path, {
			method: GET_v1_ko_fi_posts_slug_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** List a creator's shop items with price, stock, images and audience. */
	listShopItems(
		params: ListKoFiShopItemsParams,
	): Promise<Result<KoFiShopResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_ko_fi_profiles_handle_shop.path, {
			handle,
		});
		return requestJson<KoFiShopResponse>(this.config, path, {
			method: GET_v1_ko_fi_profiles_handle_shop.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one shop item with its full description, stock, shipping and contents. */
	getShopItem(
		params: GetKoFiShopItemParams,
	): Promise<Result<KoFiShopItemResponse, SocialFetchSdkError>> {
		const { alias } = params;
		const path = buildPathFromTemplate(GET_v1_ko_fi_shop_items_alias.path, {
			alias,
		});
		return requestJson<KoFiShopItemResponse>(this.config, path, {
			method: GET_v1_ko_fi_shop_items_alias.method,
		});
	}

	/** List a creator's public commissions, including waitlists and membership requirements. */
	listCommissions(
		params: ListKoFiCommissionsParams,
	): Promise<Result<KoFiCommissionsResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_ko_fi_profiles_handle_commissions.path,
			{ handle },
		);
		return requestJson<KoFiCommissionsResponse>(this.config, path, {
			method: GET_v1_ko_fi_profiles_handle_commissions.method,
			query: toQuery(queryRest),
		});
	}

	/** List a creator's gallery tiles, 20 at a time. */
	listGallery(
		params: ListKoFiGalleryParams,
	): Promise<Result<KoFiGalleryResponse, SocialFetchSdkError>> {
		const { handle, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_ko_fi_profiles_handle_gallery.path,
			{ handle },
		);
		return requestJson<KoFiGalleryResponse>(this.config, path, {
			method: GET_v1_ko_fi_profiles_handle_gallery.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one gallery item with every image, its owner and likes. */
	getGalleryItem(
		params: GetKoFiGalleryItemParams,
	): Promise<Result<KoFiGalleryItemResponse, SocialFetchSdkError>> {
		const { id } = params;
		const path = buildPathFromTemplate(GET_v1_ko_fi_gallery_items_id.path, {
			id,
		});
		return requestJson<KoFiGalleryItemResponse>(this.config, path, {
			method: GET_v1_ko_fi_gallery_items_id.method,
		});
	}

	/** List a creator's public albums with titles, covers and slugs. */
	listAlbums(
		params: ListKoFiAlbumsParams,
	): Promise<Result<KoFiAlbumsResponse, SocialFetchSdkError>> {
		const { handle } = params;
		const path = buildPathFromTemplate(
			GET_v1_ko_fi_profiles_handle_albums.path,
			{ handle },
		);
		return requestJson<KoFiAlbumsResponse>(this.config, path, {
			method: GET_v1_ko_fi_profiles_handle_albums.method,
		});
	}
	/** Get one album with its gallery tiles, fifteen a page. */
	getAlbum(
		params: GetKoFiAlbumParams,
	): Promise<Result<KoFiAlbumResponse, SocialFetchSdkError>> {
		const { slug, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_ko_fi_albums_slug.path, {
			slug,
		});
		return requestJson<KoFiAlbumResponse>(this.config, path, {
			method: GET_v1_ko_fi_albums_slug.method,
			query: toQuery(queryRest),
		});
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_flickr_albums_albumId_PathParams,
	GET_v1_flickr_albums_albumId_Query,
	GET_v1_flickr_albums_albumId_Response,
	GET_v1_flickr_commons_institutions_PathParams,
	GET_v1_flickr_commons_institutions_Query,
	GET_v1_flickr_commons_institutions_Response,
	GET_v1_flickr_explore_PathParams,
	GET_v1_flickr_explore_Query,
	GET_v1_flickr_explore_Response,
	GET_v1_flickr_galleries_galleryId_comments_PathParams,
	GET_v1_flickr_galleries_galleryId_comments_Query,
	GET_v1_flickr_galleries_galleryId_comments_Response,
	GET_v1_flickr_galleries_galleryId_PathParams,
	GET_v1_flickr_galleries_galleryId_Query,
	GET_v1_flickr_galleries_galleryId_Response,
	GET_v1_flickr_groups_groupId_discussions_PathParams,
	GET_v1_flickr_groups_groupId_discussions_Query,
	GET_v1_flickr_groups_groupId_discussions_Response,
	GET_v1_flickr_groups_groupId_discussions_topicId_replies_PathParams,
	GET_v1_flickr_groups_groupId_discussions_topicId_replies_Query,
	GET_v1_flickr_groups_groupId_discussions_topicId_replies_Response,
	GET_v1_flickr_groups_groupId_PathParams,
	GET_v1_flickr_groups_groupId_photos_PathParams,
	GET_v1_flickr_groups_groupId_photos_Query,
	GET_v1_flickr_groups_groupId_photos_Response,
	GET_v1_flickr_groups_groupId_Query,
	GET_v1_flickr_groups_groupId_Response,
	GET_v1_flickr_groups_search_PathParams,
	GET_v1_flickr_groups_search_Query,
	GET_v1_flickr_groups_search_Response,
	GET_v1_flickr_photos_latest_PathParams,
	GET_v1_flickr_photos_latest_Query,
	GET_v1_flickr_photos_latest_Response,
	GET_v1_flickr_photos_photoId_comments_PathParams,
	GET_v1_flickr_photos_photoId_comments_Query,
	GET_v1_flickr_photos_photoId_comments_Response,
	GET_v1_flickr_photos_photoId_contexts_PathParams,
	GET_v1_flickr_photos_photoId_contexts_Query,
	GET_v1_flickr_photos_photoId_contexts_Response,
	GET_v1_flickr_photos_photoId_exif_PathParams,
	GET_v1_flickr_photos_photoId_exif_Query,
	GET_v1_flickr_photos_photoId_exif_Response,
	GET_v1_flickr_photos_photoId_favorites_PathParams,
	GET_v1_flickr_photos_photoId_favorites_Query,
	GET_v1_flickr_photos_photoId_favorites_Response,
	GET_v1_flickr_photos_photoId_PathParams,
	GET_v1_flickr_photos_photoId_Query,
	GET_v1_flickr_photos_photoId_Response,
	GET_v1_flickr_photos_search_PathParams,
	GET_v1_flickr_photos_search_Query,
	GET_v1_flickr_photos_search_Response,
	GET_v1_flickr_tags_tag_photos_PathParams,
	GET_v1_flickr_tags_tag_photos_Query,
	GET_v1_flickr_tags_tag_photos_Response,
	GET_v1_flickr_tags_tag_related_PathParams,
	GET_v1_flickr_tags_tag_related_Query,
	GET_v1_flickr_tags_tag_related_Response,
	GET_v1_flickr_tags_trending_PathParams,
	GET_v1_flickr_tags_trending_Query,
	GET_v1_flickr_tags_trending_Response,
	GET_v1_flickr_users_search_PathParams,
	GET_v1_flickr_users_search_Query,
	GET_v1_flickr_users_search_Response,
	GET_v1_flickr_users_userId_albums_PathParams,
	GET_v1_flickr_users_userId_albums_Query,
	GET_v1_flickr_users_userId_albums_Response,
	GET_v1_flickr_users_userId_favorites_PathParams,
	GET_v1_flickr_users_userId_favorites_Query,
	GET_v1_flickr_users_userId_favorites_Response,
	GET_v1_flickr_users_userId_following_PathParams,
	GET_v1_flickr_users_userId_following_Query,
	GET_v1_flickr_users_userId_following_Response,
	GET_v1_flickr_users_userId_galleries_PathParams,
	GET_v1_flickr_users_userId_galleries_Query,
	GET_v1_flickr_users_userId_galleries_Response,
	GET_v1_flickr_users_userId_groups_PathParams,
	GET_v1_flickr_users_userId_groups_Query,
	GET_v1_flickr_users_userId_groups_Response,
	GET_v1_flickr_users_userId_PathParams,
	GET_v1_flickr_users_userId_photos_of_PathParams,
	GET_v1_flickr_users_userId_photos_of_Query,
	GET_v1_flickr_users_userId_photos_of_Response,
	GET_v1_flickr_users_userId_photos_PathParams,
	GET_v1_flickr_users_userId_photos_Query,
	GET_v1_flickr_users_userId_photos_Response,
	GET_v1_flickr_users_userId_photos_search_PathParams,
	GET_v1_flickr_users_userId_photos_search_Query,
	GET_v1_flickr_users_userId_photos_search_Response,
	GET_v1_flickr_users_userId_Query,
	GET_v1_flickr_users_userId_Response,
	GET_v1_flickr_users_userId_tags_PathParams,
	GET_v1_flickr_users_userId_tags_Query,
	GET_v1_flickr_users_userId_tags_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_flickr_albums_albumId,
	GET_v1_flickr_commons_institutions,
	GET_v1_flickr_explore,
	GET_v1_flickr_galleries_galleryId,
	GET_v1_flickr_galleries_galleryId_comments,
	GET_v1_flickr_groups_groupId,
	GET_v1_flickr_groups_groupId_discussions,
	GET_v1_flickr_groups_groupId_discussions_topicId_replies,
	GET_v1_flickr_groups_groupId_photos,
	GET_v1_flickr_groups_search,
	GET_v1_flickr_photos_latest,
	GET_v1_flickr_photos_photoId,
	GET_v1_flickr_photos_photoId_comments,
	GET_v1_flickr_photos_photoId_contexts,
	GET_v1_flickr_photos_photoId_exif,
	GET_v1_flickr_photos_photoId_favorites,
	GET_v1_flickr_photos_search,
	GET_v1_flickr_tags_tag_photos,
	GET_v1_flickr_tags_tag_related,
	GET_v1_flickr_tags_trending,
	GET_v1_flickr_users_search,
	GET_v1_flickr_users_userId,
	GET_v1_flickr_users_userId_albums,
	GET_v1_flickr_users_userId_favorites,
	GET_v1_flickr_users_userId_following,
	GET_v1_flickr_users_userId_galleries,
	GET_v1_flickr_users_userId_groups,
	GET_v1_flickr_users_userId_photos,
	GET_v1_flickr_users_userId_photos_of,
	GET_v1_flickr_users_userId_photos_search,
	GET_v1_flickr_users_userId_tags,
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

export type FlickrPhotosPhotoIdResponse = GET_v1_flickr_photos_photoId_Response;
export type GetFlickrPhotosPhotoIdParams =
	GET_v1_flickr_photos_photoId_PathParams & GET_v1_flickr_photos_photoId_Query;

export type FlickrUsersUserIdResponse = GET_v1_flickr_users_userId_Response;
export type GetFlickrUsersUserIdParams = GET_v1_flickr_users_userId_PathParams &
	GET_v1_flickr_users_userId_Query;

export type FlickrUsersUserIdPhotosResponse =
	GET_v1_flickr_users_userId_photos_Response;
export type GetFlickrUsersUserIdPhotosParams =
	GET_v1_flickr_users_userId_photos_PathParams &
		GET_v1_flickr_users_userId_photos_Query;

export type FlickrUsersUserIdAlbumsResponse =
	GET_v1_flickr_users_userId_albums_Response;
export type GetFlickrUsersUserIdAlbumsParams =
	GET_v1_flickr_users_userId_albums_PathParams &
		GET_v1_flickr_users_userId_albums_Query;

export type FlickrUsersUserIdGalleriesResponse =
	GET_v1_flickr_users_userId_galleries_Response;
export type GetFlickrUsersUserIdGalleriesParams =
	GET_v1_flickr_users_userId_galleries_PathParams &
		GET_v1_flickr_users_userId_galleries_Query;

export type FlickrUsersUserIdFavoritesResponse =
	GET_v1_flickr_users_userId_favorites_Response;
export type GetFlickrUsersUserIdFavoritesParams =
	GET_v1_flickr_users_userId_favorites_PathParams &
		GET_v1_flickr_users_userId_favorites_Query;

export type FlickrUsersUserIdPhotosSearchResponse =
	GET_v1_flickr_users_userId_photos_search_Response;
export type GetFlickrUsersUserIdPhotosSearchParams =
	GET_v1_flickr_users_userId_photos_search_PathParams &
		GET_v1_flickr_users_userId_photos_search_Query;

export type FlickrAlbumsAlbumIdResponse = GET_v1_flickr_albums_albumId_Response;
export type GetFlickrAlbumsAlbumIdParams =
	GET_v1_flickr_albums_albumId_PathParams & GET_v1_flickr_albums_albumId_Query;

export type FlickrGalleriesGalleryIdResponse =
	GET_v1_flickr_galleries_galleryId_Response;
export type GetFlickrGalleriesGalleryIdParams =
	GET_v1_flickr_galleries_galleryId_PathParams &
		GET_v1_flickr_galleries_galleryId_Query;

export type FlickrPhotosSearchResponse = GET_v1_flickr_photos_search_Response;
export type SearchFlickrPhotosSearchParams =
	GET_v1_flickr_photos_search_PathParams & GET_v1_flickr_photos_search_Query;

export type FlickrTagsTagPhotosResponse =
	GET_v1_flickr_tags_tag_photos_Response;
export type GetFlickrTagsTagPhotosParams =
	GET_v1_flickr_tags_tag_photos_PathParams &
		GET_v1_flickr_tags_tag_photos_Query;

export type FlickrExploreResponse = GET_v1_flickr_explore_Response;
export type SearchFlickrExploreParams = GET_v1_flickr_explore_PathParams &
	GET_v1_flickr_explore_Query;

export type FlickrTagsTrendingResponse = GET_v1_flickr_tags_trending_Response;
export type SearchFlickrTagsTrendingParams =
	GET_v1_flickr_tags_trending_PathParams & GET_v1_flickr_tags_trending_Query;

export type FlickrPhotosLatestResponse = GET_v1_flickr_photos_latest_Response;
export type SearchFlickrPhotosLatestParams =
	GET_v1_flickr_photos_latest_PathParams & GET_v1_flickr_photos_latest_Query;

export type FlickrUsersSearchResponse = GET_v1_flickr_users_search_Response;
export type SearchFlickrUsersSearchParams =
	GET_v1_flickr_users_search_PathParams & GET_v1_flickr_users_search_Query;

export type FlickrGroupsSearchResponse = GET_v1_flickr_groups_search_Response;
export type SearchFlickrGroupsSearchParams =
	GET_v1_flickr_groups_search_PathParams & GET_v1_flickr_groups_search_Query;

export type FlickrGroupsGroupIdResponse = GET_v1_flickr_groups_groupId_Response;
export type GetFlickrGroupsGroupIdParams =
	GET_v1_flickr_groups_groupId_PathParams & GET_v1_flickr_groups_groupId_Query;

export type FlickrGroupsGroupIdPhotosResponse =
	GET_v1_flickr_groups_groupId_photos_Response;
export type GetFlickrGroupsGroupIdPhotosParams =
	GET_v1_flickr_groups_groupId_photos_PathParams &
		GET_v1_flickr_groups_groupId_photos_Query;

export type FlickrGroupsGroupIdDiscussionsResponse =
	GET_v1_flickr_groups_groupId_discussions_Response;
export type GetFlickrGroupsGroupIdDiscussionsParams =
	GET_v1_flickr_groups_groupId_discussions_PathParams &
		GET_v1_flickr_groups_groupId_discussions_Query;

export type FlickrPhotosPhotoIdCommentsResponse =
	GET_v1_flickr_photos_photoId_comments_Response;
export type GetFlickrPhotosPhotoIdCommentsParams =
	GET_v1_flickr_photos_photoId_comments_PathParams &
		GET_v1_flickr_photos_photoId_comments_Query;

export type FlickrPhotosPhotoIdExifResponse =
	GET_v1_flickr_photos_photoId_exif_Response;
export type GetFlickrPhotosPhotoIdExifParams =
	GET_v1_flickr_photos_photoId_exif_PathParams &
		GET_v1_flickr_photos_photoId_exif_Query;

export type FlickrPhotosPhotoIdFavoritesResponse =
	GET_v1_flickr_photos_photoId_favorites_Response;
export type GetFlickrPhotosPhotoIdFavoritesParams =
	GET_v1_flickr_photos_photoId_favorites_PathParams &
		GET_v1_flickr_photos_photoId_favorites_Query;

export type FlickrPhotosPhotoIdContextsResponse =
	GET_v1_flickr_photos_photoId_contexts_Response;
export type GetFlickrPhotosPhotoIdContextsParams =
	GET_v1_flickr_photos_photoId_contexts_PathParams &
		GET_v1_flickr_photos_photoId_contexts_Query;

export type FlickrUsersUserIdFollowingResponse =
	GET_v1_flickr_users_userId_following_Response;
export type GetFlickrUsersUserIdFollowingParams =
	GET_v1_flickr_users_userId_following_PathParams &
		GET_v1_flickr_users_userId_following_Query;

export type FlickrUsersUserIdGroupsResponse =
	GET_v1_flickr_users_userId_groups_Response;
export type GetFlickrUsersUserIdGroupsParams =
	GET_v1_flickr_users_userId_groups_PathParams &
		GET_v1_flickr_users_userId_groups_Query;

export type FlickrUsersUserIdTagsResponse =
	GET_v1_flickr_users_userId_tags_Response;
export type GetFlickrUsersUserIdTagsParams =
	GET_v1_flickr_users_userId_tags_PathParams &
		GET_v1_flickr_users_userId_tags_Query;

export type FlickrUsersUserIdPhotosOfResponse =
	GET_v1_flickr_users_userId_photos_of_Response;
export type GetFlickrUsersUserIdPhotosOfParams =
	GET_v1_flickr_users_userId_photos_of_PathParams &
		GET_v1_flickr_users_userId_photos_of_Query;

export type FlickrGalleriesGalleryIdCommentsResponse =
	GET_v1_flickr_galleries_galleryId_comments_Response;
export type GetFlickrGalleriesGalleryIdCommentsParams =
	GET_v1_flickr_galleries_galleryId_comments_PathParams &
		GET_v1_flickr_galleries_galleryId_comments_Query;

export type FlickrGroupsGroupIdDiscussionsTopicIdRepliesResponse =
	GET_v1_flickr_groups_groupId_discussions_topicId_replies_Response;
export type ListFlickrGroupsGroupIdDiscussionsTopicIdRepliesParams =
	GET_v1_flickr_groups_groupId_discussions_topicId_replies_PathParams &
		GET_v1_flickr_groups_groupId_discussions_topicId_replies_Query;

export type FlickrTagsTagRelatedResponse =
	GET_v1_flickr_tags_tag_related_Response;
export type GetFlickrTagsTagRelatedParams =
	GET_v1_flickr_tags_tag_related_PathParams &
		GET_v1_flickr_tags_tag_related_Query;

export type FlickrCommonsInstitutionsResponse =
	GET_v1_flickr_commons_institutions_Response;
export type SearchFlickrCommonsInstitutionsParams =
	GET_v1_flickr_commons_institutions_PathParams &
		GET_v1_flickr_commons_institutions_Query;

/** Flickr photos, people, albums, galleries, groups, tags and search. */
export class SocialFetchFlickrResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get one photo with sizes, counts, dates and owner. */
	getPhoto(
		params: GetFlickrPhotosPhotoIdParams,
	): Promise<Result<FlickrPhotosPhotoIdResponse, SocialFetchSdkError>> {
		const { photoId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_photos_photoId.path, {
			photoId,
		});
		return requestJson<FlickrPhotosPhotoIdResponse>(this.config, path, {
			method: GET_v1_flickr_photos_photoId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a public profile with counts and profile text. */
	getUser(
		params: GetFlickrUsersUserIdParams,
	): Promise<Result<FlickrUsersUserIdResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_users_userId.path, {
			userId,
		});
		return requestJson<FlickrUsersUserIdResponse>(this.config, path, {
			method: GET_v1_flickr_users_userId.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's photostream, newest first. */
	listUserPhotos(
		params: GetFlickrUsersUserIdPhotosParams,
	): Promise<Result<FlickrUsersUserIdPhotosResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_users_userId_photos.path, {
			userId,
		});
		return requestJson<FlickrUsersUserIdPhotosResponse>(this.config, path, {
			method: GET_v1_flickr_users_userId_photos.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's albums. */
	listUserAlbums(
		params: GetFlickrUsersUserIdAlbumsParams,
	): Promise<Result<FlickrUsersUserIdAlbumsResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_users_userId_albums.path, {
			userId,
		});
		return requestJson<FlickrUsersUserIdAlbumsResponse>(this.config, path, {
			method: GET_v1_flickr_users_userId_albums.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's galleries. */
	listUserGalleries(
		params: GetFlickrUsersUserIdGalleriesParams,
	): Promise<Result<FlickrUsersUserIdGalleriesResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_users_userId_galleries.path,
			{
				userId,
			},
		);
		return requestJson<FlickrUsersUserIdGalleriesResponse>(this.config, path, {
			method: GET_v1_flickr_users_userId_galleries.method,
			query: toQuery(queryRest),
		});
	}

	/** List the photos a user has favourited. */
	listUserFavorites(
		params: GetFlickrUsersUserIdFavoritesParams,
	): Promise<Result<FlickrUsersUserIdFavoritesResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_users_userId_favorites.path,
			{
				userId,
			},
		);
		return requestJson<FlickrUsersUserIdFavoritesResponse>(this.config, path, {
			method: GET_v1_flickr_users_userId_favorites.method,
			query: toQuery(queryRest),
		});
	}

	/** Search within one user's photos. */
	searchUserPhotos(
		params: GetFlickrUsersUserIdPhotosSearchParams,
	): Promise<
		Result<FlickrUsersUserIdPhotosSearchResponse, SocialFetchSdkError>
	> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_users_userId_photos_search.path,
			{
				userId,
			},
		);
		return requestJson<FlickrUsersUserIdPhotosSearchResponse>(
			this.config,
			path,
			{
				method: GET_v1_flickr_users_userId_photos_search.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Get one album and its photos. */
	getAlbum(
		params: GetFlickrAlbumsAlbumIdParams,
	): Promise<Result<FlickrAlbumsAlbumIdResponse, SocialFetchSdkError>> {
		const { albumId, userId: _userId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_albums_albumId.path, {
			albumId,
		});
		return requestJson<FlickrAlbumsAlbumIdResponse>(this.config, path, {
			method: GET_v1_flickr_albums_albumId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one gallery and its photos. */
	getGallery(
		params: GetFlickrGalleriesGalleryIdParams,
	): Promise<Result<FlickrGalleriesGalleryIdResponse, SocialFetchSdkError>> {
		const { galleryId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_galleries_galleryId.path, {
			galleryId,
		});
		return requestJson<FlickrGalleriesGalleryIdResponse>(this.config, path, {
			method: GET_v1_flickr_galleries_galleryId.method,
			query: toQuery(queryRest),
		});
	}

	/** Search public photos. */
	searchPhotos(
		params: SearchFlickrPhotosSearchParams,
	): Promise<Result<FlickrPhotosSearchResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = GET_v1_flickr_photos_search.path;
		return requestJson<FlickrPhotosSearchResponse>(this.config, path, {
			method: GET_v1_flickr_photos_search.method,
			query: toQuery(queryRest),
		});
	}

	/** List photos for a tag. */
	listTagPhotos(
		params: GetFlickrTagsTagPhotosParams,
	): Promise<Result<FlickrTagsTagPhotosResponse, SocialFetchSdkError>> {
		const { tag, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_tags_tag_photos.path, {
			tag,
		});
		return requestJson<FlickrTagsTagPhotosResponse>(this.config, path, {
			method: GET_v1_flickr_tags_tag_photos.method,
			query: toQuery(queryRest),
		});
	}

	/** List a day of Explore. */
	listExplore(
		params: SearchFlickrExploreParams,
	): Promise<Result<FlickrExploreResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = GET_v1_flickr_explore.path;
		return requestJson<FlickrExploreResponse>(this.config, path, {
			method: GET_v1_flickr_explore.method,
			query: toQuery(queryRest),
		});
	}

	/** List trending tags. */
	listTrendingTags(
		params: SearchFlickrTagsTrendingParams,
	): Promise<Result<FlickrTagsTrendingResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = GET_v1_flickr_tags_trending.path;
		return requestJson<FlickrTagsTrendingResponse>(this.config, path, {
			method: GET_v1_flickr_tags_trending.method,
			query: toQuery(queryRest),
		});
	}

	/** List the newest public uploads. */
	listLatest(
		params: SearchFlickrPhotosLatestParams,
	): Promise<Result<FlickrPhotosLatestResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = GET_v1_flickr_photos_latest.path;
		return requestJson<FlickrPhotosLatestResponse>(this.config, path, {
			method: GET_v1_flickr_photos_latest.method,
			query: toQuery(queryRest),
		});
	}

	/** Search people by name or username. */
	searchUsers(
		params: SearchFlickrUsersSearchParams,
	): Promise<Result<FlickrUsersSearchResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = GET_v1_flickr_users_search.path;
		return requestJson<FlickrUsersSearchResponse>(this.config, path, {
			method: GET_v1_flickr_users_search.method,
			query: toQuery(queryRest),
		});
	}

	/** Search groups by name or description. */
	searchGroups(
		params: SearchFlickrGroupsSearchParams,
	): Promise<Result<FlickrGroupsSearchResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = GET_v1_flickr_groups_search.path;
		return requestJson<FlickrGroupsSearchResponse>(this.config, path, {
			method: GET_v1_flickr_groups_search.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one group with counts, rules and activity. */
	getGroup(
		params: GetFlickrGroupsGroupIdParams,
	): Promise<Result<FlickrGroupsGroupIdResponse, SocialFetchSdkError>> {
		const { groupId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_groups_groupId.path, {
			groupId,
		});
		return requestJson<FlickrGroupsGroupIdResponse>(this.config, path, {
			method: GET_v1_flickr_groups_groupId.method,
			query: toQuery(queryRest),
		});
	}

	/** List a group pool. */
	listGroupPhotos(
		params: GetFlickrGroupsGroupIdPhotosParams,
	): Promise<Result<FlickrGroupsGroupIdPhotosResponse, SocialFetchSdkError>> {
		const { groupId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_groups_groupId_photos.path,
			{
				groupId,
			},
		);
		return requestJson<FlickrGroupsGroupIdPhotosResponse>(this.config, path, {
			method: GET_v1_flickr_groups_groupId_photos.method,
			query: toQuery(queryRest),
		});
	}

	/** List a group discussion topics. */
	listGroupDiscussions(
		params: GetFlickrGroupsGroupIdDiscussionsParams,
	): Promise<
		Result<FlickrGroupsGroupIdDiscussionsResponse, SocialFetchSdkError>
	> {
		const { groupId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_groups_groupId_discussions.path,
			{
				groupId,
			},
		);
		return requestJson<FlickrGroupsGroupIdDiscussionsResponse>(
			this.config,
			path,
			{
				method: GET_v1_flickr_groups_groupId_discussions.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List a photo's comments. */
	listPhotoComments(
		params: GetFlickrPhotosPhotoIdCommentsParams,
	): Promise<Result<FlickrPhotosPhotoIdCommentsResponse, SocialFetchSdkError>> {
		const { photoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_photos_photoId_comments.path,
			{
				photoId,
			},
		);
		return requestJson<FlickrPhotosPhotoIdCommentsResponse>(this.config, path, {
			method: GET_v1_flickr_photos_photoId_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a photo's EXIF with sensitive tags removed. */
	getPhotoExif(
		params: GetFlickrPhotosPhotoIdExifParams,
	): Promise<Result<FlickrPhotosPhotoIdExifResponse, SocialFetchSdkError>> {
		const { photoId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_photos_photoId_exif.path, {
			photoId,
		});
		return requestJson<FlickrPhotosPhotoIdExifResponse>(this.config, path, {
			method: GET_v1_flickr_photos_photoId_exif.method,
			query: toQuery(queryRest),
		});
	}

	/** List the people who favourited a photo. */
	listPhotoFavorites(
		params: GetFlickrPhotosPhotoIdFavoritesParams,
	): Promise<
		Result<FlickrPhotosPhotoIdFavoritesResponse, SocialFetchSdkError>
	> {
		const { photoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_photos_photoId_favorites.path,
			{
				photoId,
			},
		);
		return requestJson<FlickrPhotosPhotoIdFavoritesResponse>(
			this.config,
			path,
			{
				method: GET_v1_flickr_photos_photoId_favorites.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Get the albums and groups holding a photo. */
	getPhotoContexts(
		params: GetFlickrPhotosPhotoIdContextsParams,
	): Promise<Result<FlickrPhotosPhotoIdContextsResponse, SocialFetchSdkError>> {
		const { photoId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_photos_photoId_contexts.path,
			{
				photoId,
			},
		);
		return requestJson<FlickrPhotosPhotoIdContextsResponse>(this.config, path, {
			method: GET_v1_flickr_photos_photoId_contexts.method,
			query: toQuery(queryRest),
		});
	}

	/** List the people a user follows. */
	listUserFollowing(
		params: GetFlickrUsersUserIdFollowingParams,
	): Promise<Result<FlickrUsersUserIdFollowingResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_users_userId_following.path,
			{
				userId,
			},
		);
		return requestJson<FlickrUsersUserIdFollowingResponse>(this.config, path, {
			method: GET_v1_flickr_users_userId_following.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's groups. */
	listUserGroups(
		params: GetFlickrUsersUserIdGroupsParams,
	): Promise<Result<FlickrUsersUserIdGroupsResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_users_userId_groups.path, {
			userId,
		});
		return requestJson<FlickrUsersUserIdGroupsResponse>(this.config, path, {
			method: GET_v1_flickr_users_userId_groups.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's tags. */
	listUserTags(
		params: GetFlickrUsersUserIdTagsParams,
	): Promise<Result<FlickrUsersUserIdTagsResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_users_userId_tags.path, {
			userId,
		});
		return requestJson<FlickrUsersUserIdTagsResponse>(this.config, path, {
			method: GET_v1_flickr_users_userId_tags.method,
			query: toQuery(queryRest),
		});
	}

	/** List photos a user is tagged in. */
	listUserPhotosOf(
		params: GetFlickrUsersUserIdPhotosOfParams,
	): Promise<Result<FlickrUsersUserIdPhotosOfResponse, SocialFetchSdkError>> {
		const { userId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_users_userId_photos_of.path,
			{
				userId,
			},
		);
		return requestJson<FlickrUsersUserIdPhotosOfResponse>(this.config, path, {
			method: GET_v1_flickr_users_userId_photos_of.method,
			query: toQuery(queryRest),
		});
	}

	/** List a gallery's comments. */
	listGalleryComments(
		params: GetFlickrGalleriesGalleryIdCommentsParams,
	): Promise<
		Result<FlickrGalleriesGalleryIdCommentsResponse, SocialFetchSdkError>
	> {
		const { galleryId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_galleries_galleryId_comments.path,
			{
				galleryId,
			},
		);
		return requestJson<FlickrGalleriesGalleryIdCommentsResponse>(
			this.config,
			path,
			{
				method: GET_v1_flickr_galleries_galleryId_comments.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List replies in a group discussion topic. */
	listGroupDiscussionReplies(
		params: ListFlickrGroupsGroupIdDiscussionsTopicIdRepliesParams,
	): Promise<
		Result<
			FlickrGroupsGroupIdDiscussionsTopicIdRepliesResponse,
			SocialFetchSdkError
		>
	> {
		const { groupId, topicId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_flickr_groups_groupId_discussions_topicId_replies.path,
			{
				groupId,
				topicId,
			},
		);
		return requestJson<FlickrGroupsGroupIdDiscussionsTopicIdRepliesResponse>(
			this.config,
			path,
			{
				method: GET_v1_flickr_groups_groupId_discussions_topicId_replies.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List tags related to a tag. */
	listRelatedTags(
		params: GetFlickrTagsTagRelatedParams,
	): Promise<Result<FlickrTagsTagRelatedResponse, SocialFetchSdkError>> {
		const { tag, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_flickr_tags_tag_related.path, {
			tag,
		});
		return requestJson<FlickrTagsTagRelatedResponse>(this.config, path, {
			method: GET_v1_flickr_tags_tag_related.method,
			query: toQuery(queryRest),
		});
	}

	/** List the Commons institutions. */
	listCommonsInstitutions(
		params: SearchFlickrCommonsInstitutionsParams,
	): Promise<Result<FlickrCommonsInstitutionsResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = GET_v1_flickr_commons_institutions.path;
		return requestJson<FlickrCommonsInstitutionsResponse>(this.config, path, {
			method: GET_v1_flickr_commons_institutions.method,
			query: toQuery(queryRest),
		});
	}
}

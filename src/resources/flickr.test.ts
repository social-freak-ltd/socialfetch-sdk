import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch(data: unknown) {
	const fetchMock = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data,
				meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

describe("SocialFetchFlickrResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/flickr/photos/{photoId} with getPhoto", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.getPhoto({ photoId: "2362225867" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/photos/2362225867");
	});

	it("calls GET /v1/flickr/users/{userId} with getUser", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.getUser({ userId: "bees" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/bees");
	});

	it("calls GET /v1/flickr/users/{userId}/photos with listUserPhotos", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listUserPhotos({
			userId: "bees",
			limit: 50,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/bees/photos");
		expect(url).toContain("limit=50");
	});

	it("calls GET /v1/flickr/users/{userId}/albums with listUserAlbums", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listUserAlbums({ userId: "bees" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/bees/albums");
	});

	it("calls GET /v1/flickr/users/{userId}/galleries with listUserGalleries", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listUserGalleries({ userId: "bees" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/bees/galleries");
	});

	it("calls GET /v1/flickr/users/{userId}/favorites with listUserFavorites", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listUserFavorites({ userId: "bees" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/bees/favorites");
	});

	it("calls GET /v1/flickr/users/{userId}/photos/search with searchUserPhotos", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.searchUserPhotos({
			userId: "bees",
			tag: "cat",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/bees/photos/search");
		expect(url).toContain("tag=cat");
	});

	it("calls GET /v1/flickr/albums/{albumId} with getAlbum", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.getAlbum({
			albumId: "72157604453927898",
			userId: "bees",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/albums/72157604453927898");
	});

	it("calls GET /v1/flickr/galleries/{galleryId} with getGallery", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.getGallery({
			galleryId: "72157716271339617",
			limit: 25,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/galleries/72157716271339617");
		expect(url).toContain("limit=25");
	});

	it("calls GET /v1/flickr/photos/search with searchPhotos", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.searchPhotos({
			query: "sunset",
			limit: 25,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/photos/search");
		expect(url).toContain("query=sunset");
	});

	it("calls GET /v1/flickr/tags/{tag}/photos with listTagPhotos", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listTagPhotos({ tag: "sunset" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/tags/sunset/photos");
	});

	it("calls GET /v1/flickr/explore with listExplore", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listExplore({ date: "2026-11-01" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/explore");
		expect(url).toContain("date=2026-11-01");
	});

	it("calls GET /v1/flickr/tags/trending with listTrendingTags", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listTrendingTags({ period: "week" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/tags/trending");
		expect(url).toContain("period=week");
	});

	it("calls GET /v1/flickr/photos/latest with listLatest", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listLatest({ tags: "sunset" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/photos/latest");
		expect(url).toContain("tags=sunset");
	});

	it("calls GET /v1/flickr/users/search with searchUsers", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.searchUsers({ query: "nasa" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/search");
		expect(url).toContain("query=nasa");
	});

	it("calls GET /v1/flickr/groups/search with searchGroups", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.searchGroups({ query: "sunset" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/groups/search");
		expect(url).toContain("query=sunset");
	});

	it("calls GET /v1/flickr/groups/{groupId} with getGroup", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.getGroup({ groupId: "central" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/groups/central");
	});

	it("calls GET /v1/flickr/groups/{groupId}/photos with listGroupPhotos", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listGroupPhotos({ groupId: "central" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/groups/central/photos");
	});

	it("calls GET /v1/flickr/groups/{groupId}/discussions with listGroupDiscussions", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listGroupDiscussions({
			groupId: "central",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/groups/central/discussions");
	});

	it("calls GET /v1/flickr/photos/{photoId}/comments with listPhotoComments", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listPhotoComments({
			photoId: "2162652567",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/photos/2162652567/comments");
	});

	it("calls GET /v1/flickr/photos/{photoId}/exif with getPhotoExif", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.getPhotoExif({ photoId: "2362225867" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/photos/2362225867/exif");
	});

	it("calls GET /v1/flickr/photos/{photoId}/favorites with listPhotoFavorites", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listPhotoFavorites({
			photoId: "55621782155",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/photos/55621782155/favorites");
	});

	it("calls GET /v1/flickr/photos/{photoId}/contexts with getPhotoContexts", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.getPhotoContexts({
			photoId: "2362225867",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/photos/2362225867/contexts");
	});

	it("calls GET /v1/flickr/users/{userId}/following with listUserFollowing", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listUserFollowing({ userId: "bees" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/bees/following");
	});

	it("calls GET /v1/flickr/users/{userId}/groups with listUserGroups", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listUserGroups({
			userId: "library_of_congress",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/library_of_congress/groups");
	});

	it("calls GET /v1/flickr/users/{userId}/tags with listUserTags", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listUserTags({ userId: "bees" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/bees/tags");
	});

	it("calls GET /v1/flickr/users/{userId}/photos-of with listUserPhotosOf", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listUserPhotosOf({ userId: "bees" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/users/bees/photos-of");
	});

	it("calls GET /v1/flickr/galleries/{galleryId}/comments with listGalleryComments", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listGalleryComments({
			galleryId: "72157716271339617",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/galleries/72157716271339617/comments");
	});

	it("calls GET /v1/flickr/groups/{groupId}/discussions/{topicId}/replies with listGroupDiscussionReplies", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listGroupDiscussionReplies({
			groupId: "central",
			topicId: "72157627531743181",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/flickr/groups/central/discussions/72157627531743181/replies",
		);
	});

	it("calls GET /v1/flickr/tags/{tag}/related with listRelatedTags", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listRelatedTags({ tag: "sunset" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/tags/sunset/related");
	});

	it("calls GET /v1/flickr/commons/institutions with listCommonsInstitutions", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found" });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.flickr.listCommonsInstitutions({});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/flickr/commons/institutions");
	});
});

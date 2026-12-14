import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch() {
	const fetchMock = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data: {},
				meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

type Case = {
	name: string;
	call: (client: SocialFetchClient) => Promise<unknown>;
	path: string;
	query: string | null;
};

const CASES: readonly Case[] = [
	{
		name: "getAnime",
		call: (client) => client.myanimelist.getAnime({ id: 1 }),
		path: "/v1/myanimelist/anime/1",
		query: null,
	},
	{
		name: "getManga",
		call: (client) => client.myanimelist.getManga({ id: 2 }),
		path: "/v1/myanimelist/manga/2",
		query: null,
	},
	{
		name: "listAnimeCharacters",
		call: (client) => client.myanimelist.listAnimeCharacters({ id: 1 }),
		path: "/v1/myanimelist/anime/1/characters",
		query: null,
	},
	{
		name: "listMangaCharacters",
		call: (client) => client.myanimelist.listMangaCharacters({ id: 13 }),
		path: "/v1/myanimelist/manga/13/characters",
		query: null,
	},
	{
		name: "getAnimeStatistics",
		call: (client) => client.myanimelist.getAnimeStatistics({ id: 1 }),
		path: "/v1/myanimelist/anime/1/statistics",
		query: null,
	},
	{
		name: "getMangaStatistics",
		call: (client) => client.myanimelist.getMangaStatistics({ id: 13 }),
		path: "/v1/myanimelist/manga/13/statistics",
		query: null,
	},
	{
		name: "listAnimeReviews",
		call: (client) =>
			client.myanimelist.listAnimeReviews({
				id: 1,
				sort: "newest",
				includeSpoilers: true,
			}),
		path: "/v1/myanimelist/anime/1/reviews",
		query: "sort=newest",
	},
	{
		name: "listMangaReviews",
		call: (client) =>
			client.myanimelist.listMangaReviews({ id: 23390, sort: "mostvoted" }),
		path: "/v1/myanimelist/manga/23390/reviews",
		query: "sort=mostvoted",
	},
	{
		name: "listAnimeRecommendations",
		call: (client) => client.myanimelist.listAnimeRecommendations({ id: 1 }),
		path: "/v1/myanimelist/anime/1/recommendations",
		query: null,
	},
	{
		name: "listMangaRecommendations",
		call: (client) => client.myanimelist.listMangaRecommendations({ id: 13 }),
		path: "/v1/myanimelist/manga/13/recommendations",
		query: null,
	},
	{
		name: "listAnimeEpisodes",
		call: (client) =>
			client.myanimelist.listAnimeEpisodes({ id: 21, cursor: "eyJuIjoxfQ" }),
		path: "/v1/myanimelist/anime/21/episodes",
		query: "cursor=eyJuIjoxfQ",
	},
	{
		name: "getAnimeEpisode",
		call: (client) => client.myanimelist.getAnimeEpisode({ id: 1, number: 1 }),
		path: "/v1/myanimelist/anime/1/episodes/1",
		query: null,
	},
	{
		name: "listAnimePictures",
		call: (client) => client.myanimelist.listAnimePictures({ id: 1 }),
		path: "/v1/myanimelist/anime/1/pictures",
		query: null,
	},
	{
		name: "listMangaPictures",
		call: (client) => client.myanimelist.listMangaPictures({ id: 2 }),
		path: "/v1/myanimelist/manga/2/pictures",
		query: null,
	},
	{
		name: "listAnimeVideos",
		call: (client) => client.myanimelist.listAnimeVideos({ id: 21 }),
		path: "/v1/myanimelist/anime/21/videos",
		query: null,
	},
	{
		name: "getCharacter",
		call: (client) => client.myanimelist.getCharacter({ id: 1 }),
		path: "/v1/myanimelist/characters/1",
		query: null,
	},
	{
		name: "getPerson",
		call: (client) => client.myanimelist.getPerson({ id: 1 }),
		path: "/v1/myanimelist/people/1",
		query: null,
	},
	{
		name: "getCompany",
		call: (client) => client.myanimelist.getCompany({ id: 21 }),
		path: "/v1/myanimelist/companies/21",
		query: null,
	},
	{
		name: "search",
		call: (client) =>
			client.myanimelist.search({ query: "cowboy bebop", kind: "anime" }),
		path: "/v1/myanimelist/search",
		query: "kind=anime",
	},
	{
		name: "suggest",
		call: (client) =>
			client.myanimelist.suggest({ query: "love", kind: "all" }),
		path: "/v1/myanimelist/suggest",
		query: "kind=all",
	},
	{
		name: "listTop",
		call: (client) => client.myanimelist.listTop({ kind: "anime", type: "tv" }),
		path: "/v1/myanimelist/top",
		query: "type=tv",
	},
	{
		name: "getSeason",
		call: (client) =>
			client.myanimelist.getSeason({ year: 2018, season: "summer" }),
		path: "/v1/myanimelist/seasons/2018/summer",
		query: null,
	},
	{
		name: "listSeasons",
		call: (client) => client.myanimelist.listSeasons({ view: "archive" }),
		path: "/v1/myanimelist/seasons",
		query: "view=archive",
	},
	{
		name: "listGenreTitles",
		call: (client) =>
			client.myanimelist.listGenreTitles({ id: 1, kind: "anime" }),
		path: "/v1/myanimelist/genres/1/titles",
		query: "kind=anime",
	},
	{
		name: "listNews",
		call: (client) => client.myanimelist.listNews({}),
		path: "/v1/myanimelist/news",
		query: "",
	},
	{
		name: "getNews",
		call: (client) => client.myanimelist.getNews({ id: 74904410 }),
		path: "/v1/myanimelist/news/74904410",
		query: null,
	},
	{
		name: "getFeatured",
		call: (client) => client.myanimelist.getFeatured({ id: 2422 }),
		path: "/v1/myanimelist/featured/2422",
		query: null,
	},
	{
		name: "listFeatured",
		call: (client) => client.myanimelist.listFeatured({}),
		path: "/v1/myanimelist/featured",
		query: "",
	},
	{
		name: "getUser",
		call: (client) => client.myanimelist.getUser({ username: "TheLlama" }),
		path: "/v1/myanimelist/users/TheLlama",
		query: null,
	},
	{
		name: "listUserAnimeList",
		call: (client) =>
			client.myanimelist.listUserAnimeList({ username: "bordo12", status: 7 }),
		path: "/v1/myanimelist/users/bordo12/anime-list",
		query: "status=7",
	},
	{
		name: "listUserMangaList",
		call: (client) =>
			client.myanimelist.listUserMangaList({
				username: "MrBadguyy",
				status: 2,
			}),
		path: "/v1/myanimelist/users/MrBadguyy/manga-list",
		query: "status=2",
	},
	{
		name: "listUserActivity",
		call: (client) =>
			client.myanimelist.listUserActivity({
				username: "bordo12",
				kind: "anime",
			}),
		path: "/v1/myanimelist/users/bordo12/activity",
		query: "kind=anime",
	},
	{
		name: "listUserReviews",
		call: (client) =>
			client.myanimelist.listUserReviews({ username: "TheLlama" }),
		path: "/v1/myanimelist/users/TheLlama/reviews",
		query: null,
	},
	{
		name: "getForumTopic",
		call: (client) => client.myanimelist.getForumTopic({ id: 3 }),
		path: "/v1/myanimelist/forum/topics/3",
		query: null,
	},
	{
		name: "getClub",
		call: (client) => client.myanimelist.getClub({ id: 1 }),
		path: "/v1/myanimelist/clubs/1",
		query: null,
	},
	{
		name: "getStack",
		call: (client) => client.myanimelist.getStack({ id: 2 }),
		path: "/v1/myanimelist/stacks/2",
		query: null,
	},
];

describe("SocialFetchMyanimelistResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it.each(CASES)("$name calls $path", async ({ call, path, query }) => {
		const fetchMock = stubFetch();
		const client = new SocialFetchClient({ apiKey: "sk_test" });
		await call(client);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(path);
		if (query) expect(url).toContain(query);
	});
});

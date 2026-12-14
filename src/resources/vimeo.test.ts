import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function clientWithFetch() {
	const fetchImpl = vi.fn().mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					data: {},
					meta: {
						requestId: "req_sdk",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
	);
	const client = new SocialFetchClient({
		apiKey: "sk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchImpl,
	});
	return { client, fetchImpl };
}

async function expectRequest(
	run: (client: SocialFetchClient) => Promise<{ ok: boolean }>,
	path: string,
	query: Record<string, string> = {},
) {
	const { client, fetchImpl } = clientWithFetch();
	const result = await run(client);
	expect(result.ok).toBe(true);
	const url = new URL(String(fetchImpl.mock.calls[0]?.[0]));
	expect(url.pathname).toBe(path);
	for (const [key, value] of Object.entries(query)) {
		expect(url.searchParams.get(key)).toBe(value);
	}
}

describe("SocialFetchVimeoResource", () => {
	it("getVideo calls GET /v1/vimeo/videos/{videoId}", async () => {
		await expectRequest(
			(client) => client.vimeo.getVideo({ videoId: "76979871" }),
			"/v1/vimeo/videos/76979871",
		);
	});

	it("getVideoEmbed calls GET /v1/vimeo/videos/{videoId}/embed", async () => {
		await expectRequest(
			(client) =>
				client.vimeo.getVideoEmbed({ videoId: "22439234", width: 640 }),
			"/v1/vimeo/videos/22439234/embed",
			{ width: "640" },
		);
	});

	it("getVideoCaptions calls GET /v1/vimeo/videos/{videoId}/captions", async () => {
		await expectRequest(
			(client) =>
				client.vimeo.getVideoCaptions({
					videoId: "22439234",
					language: "en",
				}),
			"/v1/vimeo/videos/22439234/captions",
			{ language: "en" },
		);
	});

	it("listVideoComments calls GET /v1/vimeo/videos/{videoId}/comments", async () => {
		await expectRequest(
			(client) =>
				client.vimeo.listVideoComments({
					videoId: "22439234",
					limit: 25,
				}),
			"/v1/vimeo/videos/22439234/comments",
			{ limit: "25" },
		);
	});

	it("listVideoCredits calls GET /v1/vimeo/videos/{videoId}/credits", async () => {
		await expectRequest(
			(client) => client.vimeo.listVideoCredits({ videoId: "317655" }),
			"/v1/vimeo/videos/317655/credits",
		);
	});

	it("listVideoLikes calls GET /v1/vimeo/videos/{videoId}/likes", async () => {
		await expectRequest(
			(client) =>
				client.vimeo.listVideoLikes({ videoId: "76979871", limit: 25 }),
			"/v1/vimeo/videos/76979871/likes",
			{ limit: "25" },
		);
	});

	it("getUser calls GET /v1/vimeo/users/{user}", async () => {
		await expectRequest(
			(client) => client.vimeo.getUser({ user: "staff" }),
			"/v1/vimeo/users/staff",
		);
	});

	it("listUserVideos calls GET /v1/vimeo/users/{user}/videos", async () => {
		await expectRequest(
			(client) => client.vimeo.listUserVideos({ user: "staff" }),
			"/v1/vimeo/users/staff/videos",
		);
	});

	it("listUserLikes calls GET /v1/vimeo/users/{user}/likes", async () => {
		await expectRequest(
			(client) => client.vimeo.listUserLikes({ user: "staff" }),
			"/v1/vimeo/users/staff/likes",
		);
	});

	it("listUserAppearances calls GET /v1/vimeo/users/{user}/appearances", async () => {
		await expectRequest(
			(client) => client.vimeo.listUserAppearances({ user: "staff" }),
			"/v1/vimeo/users/staff/appearances",
		);
	});

	it("listUserShowcases calls GET /v1/vimeo/users/{user}/showcases", async () => {
		await expectRequest(
			(client) => client.vimeo.listUserShowcases({ user: "staff" }),
			"/v1/vimeo/users/staff/showcases",
		);
	});

	it("listUserChannels calls GET /v1/vimeo/users/{user}/channels", async () => {
		await expectRequest(
			(client) => client.vimeo.listUserChannels({ user: "staff" }),
			"/v1/vimeo/users/staff/channels",
		);
	});

	it("listUserGroups calls GET /v1/vimeo/users/{user}/groups", async () => {
		await expectRequest(
			(client) => client.vimeo.listUserGroups({ user: "staff" }),
			"/v1/vimeo/users/staff/groups",
		);
	});

	it("listUserFollowers calls GET /v1/vimeo/users/{user}/followers", async () => {
		await expectRequest(
			(client) =>
				client.vimeo.listUserFollowers({ user: "152184", limit: 100 }),
			"/v1/vimeo/users/152184/followers",
			{ limit: "100" },
		);
	});

	it("listUserFollowing calls GET /v1/vimeo/users/{user}/following", async () => {
		await expectRequest(
			(client) =>
				client.vimeo.listUserFollowing({ user: "152184", limit: 100 }),
			"/v1/vimeo/users/152184/following",
			{ limit: "100" },
		);
	});

	it("getChannel calls GET /v1/vimeo/channels/{channel}", async () => {
		await expectRequest(
			(client) => client.vimeo.getChannel({ channel: "staffpicks" }),
			"/v1/vimeo/channels/staffpicks",
		);
	});

	it("listChannelVideos calls GET /v1/vimeo/channels/{channel}/videos", async () => {
		await expectRequest(
			(client) => client.vimeo.listChannelVideos({ channel: "staffpicks" }),
			"/v1/vimeo/channels/staffpicks/videos",
		);
	});

	it("listChannelSubscribers calls GET /v1/vimeo/channels/{channel}/subscribers", async () => {
		await expectRequest(
			(client) =>
				client.vimeo.listChannelSubscribers({
					channel: "staffpicks",
					limit: 25,
				}),
			"/v1/vimeo/channels/staffpicks/subscribers",
			{ limit: "25" },
		);
	});

	it("getGroup calls GET /v1/vimeo/groups/{group}", async () => {
		await expectRequest(
			(client) => client.vimeo.getGroup({ group: "creativeapps" }),
			"/v1/vimeo/groups/creativeapps",
		);
	});

	it("listGroupVideos calls GET /v1/vimeo/groups/{group}/videos", async () => {
		await expectRequest(
			(client) => client.vimeo.listGroupVideos({ group: "creativeapps" }),
			"/v1/vimeo/groups/creativeapps/videos",
		);
	});

	it("listGroupMembers calls GET /v1/vimeo/groups/{group}/members", async () => {
		await expectRequest(
			(client) => client.vimeo.listGroupMembers({ group: "creativeapps" }),
			"/v1/vimeo/groups/creativeapps/members",
		);
	});

	it("getShowcase calls GET /v1/vimeo/showcases/{showcaseId}", async () => {
		await expectRequest(
			(client) => client.vimeo.getShowcase({ showcaseId: "11959649" }),
			"/v1/vimeo/showcases/11959649",
		);
	});

	it("listShowcaseVideos calls GET /v1/vimeo/showcases/{showcaseId}/videos", async () => {
		await expectRequest(
			(client) => client.vimeo.listShowcaseVideos({ showcaseId: "11959649" }),
			"/v1/vimeo/showcases/11959649/videos",
		);
	});

	it("searchVideos calls GET /v1/vimeo/videos/search", async () => {
		await expectRequest(
			(client) => client.vimeo.searchVideos({ query: "cats", limit: 25 }),
			"/v1/vimeo/videos/search",
			{ query: "cats", limit: "25" },
		);
	});

	it("searchUsers calls GET /v1/vimeo/users/search", async () => {
		await expectRequest(
			(client) => client.vimeo.searchUsers({ query: "猫", limit: 25 }),
			"/v1/vimeo/users/search",
			{ query: "猫", limit: "25" },
		);
	});

	it("searchChannels calls GET /v1/vimeo/channels/search", async () => {
		await expectRequest(
			(client) => client.vimeo.searchChannels({ query: "staff", limit: 25 }),
			"/v1/vimeo/channels/search",
			{ query: "staff", limit: "25" },
		);
	});

	it("searchGroups calls GET /v1/vimeo/groups/search", async () => {
		await expectRequest(
			(client) => client.vimeo.searchGroups({ query: "film", limit: 25 }),
			"/v1/vimeo/groups/search",
			{ query: "film", limit: "25" },
		);
	});

	it("listCategories calls GET /v1/vimeo/categories", async () => {
		await expectRequest(
			(client) => client.vimeo.listCategories(),
			"/v1/vimeo/categories",
		);
	});

	it("listTagVideos calls GET /v1/vimeo/tags/{tag}/videos", async () => {
		await expectRequest(
			(client) => client.vimeo.listTagVideos({ tag: "cats", limit: 25 }),
			"/v1/vimeo/tags/cats/videos",
			{ limit: "25" },
		);
	});

	it("getOnDemand calls GET /v1/vimeo/ondemand/{slug}", async () => {
		await expectRequest(
			(client) => client.vimeo.getOnDemand({ slug: "pariah" }),
			"/v1/vimeo/ondemand/pariah",
		);
	});

	it("browseVideos calls GET /v1/vimeo/videos/browse", async () => {
		await expectRequest(
			(client) => client.vimeo.browseVideos({ tag: "cats" }),
			"/v1/vimeo/videos/browse",
			{ tag: "cats" },
		);
	});
});

import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalGitHubJson = {
	data: {
		lookupStatus: "found",
		profile: {
			platform: "github",
			handle: "torvalds",
			displayName: "Linus Torvalds",
			bio: null,
			avatarUrl: null,
			profileUrl: "https://github.com/torvalds",
			accountType: "User",
		},
		metrics: {
			followers: 1,
			following: 0,
			publicRepos: 1,
			publicGists: 0,
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalListJson = {
	data: {
		lookupStatus: "found",
		repositories: [],
		page: { nextCursor: null, hasMore: false },
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchGitHubResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getProfile encodes handle in path", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalGitHubJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.github.getProfile({ handle: "torvalds" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/github/profiles/");
		expect(url).toContain("torvalds");
	});

	it("listProfileRepositories hits repositories subpath with query", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalListJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.github.listProfileRepositories({
			handle: "torvalds",
			cursor: "2",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/github/profiles/torvalds/repositories");
		expect(url).toContain("cursor=2");
	});

	it("listProfilePullRequests hits pull-requests subpath with query", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalListJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.github.listProfilePullRequests({
			handle: "torvalds",
			cursor: "2",
			since: "2024-01-01",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/github/profiles/torvalds/pull-requests");
		expect(url).toContain("cursor=2");
		expect(url).toContain("since=2024-01-01");
	});

	it("getRepository sends url query param", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalListJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.github.getRepository({
			url: "https://github.com/torvalds/linux",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/github/repositories");
		expect(url).toContain("url=");
	});

	it("listTrendingRepositories hits trending repositories path", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						language: "javascript",
						since: "daily",
						repositories: [],
						totalResults: 0,
					},
					meta: minimalGitHubJson.meta,
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.github.listTrendingRepositories({
			language: "javascript",
			since: "daily",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/github/trending/repositories");
		expect(url).toContain("language=javascript");
	});
});

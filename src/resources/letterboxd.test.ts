import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function clientWithFetch() {
	const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(
		new Response(
			JSON.stringify({
				data: { lookupStatus: "found" },
				meta: { requestId: "req_sdk", creditsCharged: 1, version: "v1" },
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

function requestedUrl(
	fetchImpl: ReturnType<typeof clientWithFetch>["fetchImpl"],
) {
	return new URL(String(fetchImpl.mock.calls[0]?.[0]));
}

describe("SocialFetchLetterboxdResource", () => {
	it("calls GET /v1/letterboxd/films/{slug}", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.getFilm({ slug: "parasite-2019" });
		expect(result.ok).toBe(true);
		expect(requestedUrl(fetchImpl).pathname).toBe(
			"/v1/letterboxd/films/parasite-2019",
		);
	});

	it("calls GET /v1/letterboxd/people/{role}/{slug}/films and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listPersonFilms({
			role: "director",
			slug: "bong-joon-ho",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe(
			"/v1/letterboxd/people/director/bong-joon-ho/films",
		);
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});

	it("calls GET /v1/letterboxd/users/{username}", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.getUser({ username: "dave" });
		expect(result.ok).toBe(true);
		expect(requestedUrl(fetchImpl).pathname).toBe("/v1/letterboxd/users/dave");
	});

	it("calls GET /v1/letterboxd/users/{username}/films and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listUserFilms({
			username: "jay",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/users/jay/films");
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});

	it("calls GET /v1/letterboxd/users/{username}/diary and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listUserDiary({
			username: "dave",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/users/dave/diary");
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});

	it("calls GET /v1/letterboxd/users/{username}/reviews and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listUserReviews({
			username: "davidehrlich",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/users/davidehrlich/reviews");
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});

	it("calls GET /v1/letterboxd/users/{username}/films/{slug}/review with an entry", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.getReview({
			username: "dave",
			slug: "avatar-fire-and-ash",
			entry: 1,
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe(
			"/v1/letterboxd/users/dave/films/avatar-fire-and-ash/review",
		);
		expect(url.searchParams.get("entry")).toBe("1");
	});

	it("calls GET /v1/letterboxd/users/{username}/watchlist and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listUserWatchlist({
			username: "dave",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/users/dave/watchlist");
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});

	it("calls GET /v1/letterboxd/users/{username}/lists and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listUserLists({
			username: "dave",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/users/dave/lists");
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});

	it("calls GET /v1/letterboxd/users/{username}/lists/{slug} and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.getList({
			username: "dave",
			slug: "oscars-2027-priority-watchlist",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe(
			"/v1/letterboxd/users/dave/lists/oscars-2027-priority-watchlist",
		);
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});

	it("calls GET /v1/letterboxd/users/{username}/followers and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listUserFollowers({
			username: "dave",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/users/dave/followers");
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});

	it("calls GET /v1/letterboxd/users/{username}/following and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listUserFollowing({
			username: "dave",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/users/dave/following");
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});

	it("calls GET /v1/letterboxd/users/{username}/activity", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.getUserActivity({
			username: "dave",
		});
		expect(result.ok).toBe(true);
		expect(requestedUrl(fetchImpl).pathname).toBe(
			"/v1/letterboxd/users/dave/activity",
		);
	});

	it("calls GET /v1/letterboxd/users/{username}/tags and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listUserTags({
			username: "dave",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/users/dave/tags");
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});
	it("calls GET /v1/letterboxd/users/{username}/stats", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.getUserStats({ username: "dave" });
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/users/dave/stats");
		expect(url.search).toBe("");
	});

	it("calls GET /v1/letterboxd/members/popular and asks for no page", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.letterboxd.listPopularMembers();
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/letterboxd/members/popular");
		expect(url.searchParams.has("page")).toBe(false);
		expect(url.searchParams.has("cursor")).toBe(false);
	});
});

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

describe("SocialFetchGoodreadsResource", () => {
	const cases: [
		string,
		(client: SocialFetchClient) => Promise<{ ok: boolean }>,
		string,
		Record<string, string>,
	][] = [
		[
			"getBook",
			(c) => c.goodreads.getBook({ bookId: 2767052 }),
			"/v1/goodreads/books/2767052",
			{},
		],
		[
			"listBookReviews",
			(c) =>
				c.goodreads.listBookReviews({
					bookId: 2767052,
					sort: "newest",
					limit: 50,
				}),
			"/v1/goodreads/books/2767052/reviews",
			{ sort: "newest", limit: "50" },
		],
		[
			"listBookEditions",
			(c) => c.goodreads.listBookEditions({ bookId: "2767052", cursor: "abc" }),
			"/v1/goodreads/books/2767052/editions",
			{ cursor: "abc" },
		],
		[
			"listReviewComments",
			(c) =>
				c.goodreads.listReviewComments({
					reviewId: "-GjjHy9iBCConbkcwszIsw",
					sort: "oldest",
				}),
			"/v1/goodreads/reviews/comments",
			{ reviewId: "-GjjHy9iBCConbkcwszIsw", sort: "oldest" },
		],
		[
			"searchBooks",
			(c) => c.goodreads.searchBooks({ query: "dune" }),
			"/v1/goodreads/search",
			{ query: "dune" },
		],
		[
			"getAuthor",
			(c) => c.goodreads.getAuthor({ authorId: 153394 }),
			"/v1/goodreads/authors/153394",
			{},
		],
		[
			"listAuthorBooks",
			(c) => c.goodreads.listAuthorBooks({ authorId: 153394, page: 2 }),
			"/v1/goodreads/authors/153394/books",
			{ page: "2" },
		],
		[
			"listQuotes",
			(c) => c.goodreads.listQuotes({ tag: "love" }),
			"/v1/goodreads/quotes",
			{ tag: "love" },
		],
		[
			"getSeries",
			(c) => c.goodreads.getSeries({ seriesId: 73758 }),
			"/v1/goodreads/series/73758",
			{},
		],
		[
			"listLists",
			(c) => c.goodreads.listLists({ tag: "fantasy" }),
			"/v1/goodreads/lists",
			{ tag: "fantasy" },
		],
		[
			"getList",
			(c) => c.goodreads.getList({ listId: 1, page: 2 }),
			"/v1/goodreads/lists/1",
			{ page: "2" },
		],
	];

	for (const [name, call, pathname, query] of cases) {
		it(`${name} calls GET ${pathname}`, async () => {
			const { client, fetchImpl } = clientWithFetch();
			const result = await call(client);
			expect(result.ok).toBe(true);
			const url = requestedUrl(fetchImpl);
			expect(url.pathname).toBe(pathname);
			expect(Object.fromEntries(url.searchParams)).toEqual(query);
		});
	}
});

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const PATHS = {
	book: "/v1/goodreads/books/{bookId}",
	bookReviews: "/v1/goodreads/books/{bookId}/reviews",
	bookEditions: "/v1/goodreads/books/{bookId}/editions",
	reviewComments: "/v1/goodreads/reviews/comments",
	search: "/v1/goodreads/search",
	author: "/v1/goodreads/authors/{authorId}",
	authorBooks: "/v1/goodreads/authors/{authorId}/books",
	quotes: "/v1/goodreads/quotes",
	series: "/v1/goodreads/series/{seriesId}",
	lists: "/v1/goodreads/lists",
	list: "/v1/goodreads/lists/{listId}",
} as const;

/** A Goodreads answer: `data` as the endpoint documents it, and `meta`. */
export type GoodreadsResponse = {
	data: Record<string, unknown>;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type Id = number | string;
type Query = Record<string, string | number | boolean | undefined>;

export type GetGoodreadsBookParams = { bookId: Id };
export type ListGoodreadsBookReviewsParams = {
	bookId: Id;
	sort?: "default" | "newest" | "oldest";
	rating?: number;
	language?: string;
	query?: string;
	limit?: number;
	cursor?: string;
};
export type ListGoodreadsBookEditionsParams = {
	bookId: Id;
	limit?: number;
	cursor?: string;
};
export type ListGoodreadsReviewCommentsParams = {
	reviewId: string;
	sort?: "newest" | "oldest";
	cursor?: string;
};
export type SearchGoodreadsBooksParams = { query: string };
export type GetGoodreadsAuthorParams = { authorId: Id };
export type ListGoodreadsAuthorBooksParams = { authorId: Id; page?: number };
export type ListGoodreadsQuotesParams =
	| { tag: string; authorId?: never; page?: number }
	| { authorId: Id; tag?: never; page?: number };
export type GetGoodreadsSeriesParams = { seriesId: Id; page?: number };
export type ListGoodreadsListsParams = { tag: string; page?: number };
export type GetGoodreadsListParams = { listId: Id; page?: number };

function toQuery(params: Record<string, unknown>, skip: string[]): Query {
	const query: Query = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined && !skip.includes(key)) {
			query[key] = value as string | number | boolean;
		}
	}
	return query;
}

/** `client.goodreads`: Goodreads books, reviews, editions, authors, series, quotes and lists. */
export class SocialFetchGoodreadsResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	#get(
		template: string,
		pathParams: Record<string, string>,
		query?: Query,
	): Promise<Result<GoodreadsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(template, pathParams);
		return requestJson<GoodreadsResponse>(this.config, path, {
			method: "GET",
			...(query && Object.keys(query).length > 0 ? { query } : {}),
		});
	}

	getBook(params: GetGoodreadsBookParams) {
		return this.#get(PATHS.book, { bookId: String(params.bookId) });
	}

	listBookReviews(params: ListGoodreadsBookReviewsParams) {
		return this.#get(
			PATHS.bookReviews,
			{ bookId: String(params.bookId) },
			toQuery(params, ["bookId"]),
		);
	}

	listBookEditions(params: ListGoodreadsBookEditionsParams) {
		return this.#get(
			PATHS.bookEditions,
			{ bookId: String(params.bookId) },
			toQuery(params, ["bookId"]),
		);
	}

	listReviewComments(params: ListGoodreadsReviewCommentsParams) {
		return this.#get(PATHS.reviewComments, {}, toQuery(params, []));
	}

	searchBooks(params: SearchGoodreadsBooksParams) {
		return this.#get(PATHS.search, {}, toQuery(params, []));
	}

	getAuthor(params: GetGoodreadsAuthorParams) {
		return this.#get(PATHS.author, { authorId: String(params.authorId) });
	}

	listAuthorBooks(params: ListGoodreadsAuthorBooksParams) {
		return this.#get(
			PATHS.authorBooks,
			{ authorId: String(params.authorId) },
			toQuery(params, ["authorId"]),
		);
	}

	listQuotes(params: ListGoodreadsQuotesParams) {
		return this.#get(PATHS.quotes, {}, toQuery(params, []));
	}

	getSeries(params: GetGoodreadsSeriesParams) {
		return this.#get(
			PATHS.series,
			{ seriesId: String(params.seriesId) },
			toQuery(params, ["seriesId"]),
		);
	}

	listLists(params: ListGoodreadsListsParams) {
		return this.#get(PATHS.lists, {}, toQuery(params, []));
	}

	getList(params: GetGoodreadsListParams) {
		return this.#get(
			PATHS.list,
			{ listId: String(params.listId) },
			toQuery(params, ["listId"]),
		);
	}
}

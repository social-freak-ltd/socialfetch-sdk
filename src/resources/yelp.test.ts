import { afterEach, describe, expect, expectTypeOf, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";
import type {
	YelpBusiness,
	YelpBusinessListing,
	YelpBusinessPhoto,
	YelpBusinessPhotosResponse,
	YelpReview,
} from "./yelp.js";
import { parseYelpBusinessAlias } from "./yelp-url.js";

describe("SocialFetchYelpResource", () => {
	afterEach(() => vi.unstubAllGlobals());

	it("exposes concrete review and listing fields from the public contract", () => {
		expectTypeOf<YelpReview["reviewId"]>().toEqualTypeOf<string | null>();
		expectTypeOf<YelpReview["reactions"]["helpful"]>().toEqualTypeOf<
			number | null
		>();
		expectTypeOf<YelpBusinessListing["overallRating"]>().toEqualTypeOf<
			number | null
		>();
		expectTypeOf<YelpBusinessListing["stars"]["five"]>().toEqualTypeOf<
			number | null
		>();
		expectTypeOf<YelpBusiness["coordinates"]>().toEqualTypeOf<{
			latitude: number;
			longitude: number;
		} | null>();
		expectTypeOf<YelpBusinessPhoto["uploadedAt"]>().toEqualTypeOf<
			string | null
		>();
		expectTypeOf<
			YelpBusinessPhotosResponse["data"]["page"]["nextCursor"]
		>().toEqualTypeOf<string | null>();
	});

	it("accepts only canonical Yelp business URLs when extracting aliases", () => {
		expect(
			parseYelpBusinessAlias(
				"https://www.yelp.com/biz/new-york-city-guitar-school-new-york?utm_source=test",
			),
		).toBe("new-york-city-guitar-school-new-york");
		expect(
			parseYelpBusinessAlias("https://www.yelp.co.uk/biz/london-school/"),
		).toBe("london-school");
		expect(parseYelpBusinessAlias("https://yelp.com/biz/some-business")).toBe(
			"some-business",
		);
		expect(
			parseYelpBusinessAlias(
				"https://www.yelp.co.uk/not_recommended_reviews/le-petit-nantais-east-molesey?not_recommended_start=10#reviews",
			),
		).toBe("le-petit-nantais-east-molesey");
		for (const host of [
			"fr.yelp.ca",
			"de.yelp.ch",
			"fr.yelp.ch",
			"it.yelp.ch",
			"en.yelp.be",
			"fr.yelp.be",
			"nl.yelp.be",
			"fi.yelp.fi",
			"sv.yelp.fi",
			"nz.yelp.com",
			"en.yelp.com.hk",
			"zh.yelp.com.hk",
			"yelp.co.jp",
			"yelp.com.sg",
			"yelp.com.br",
		]) {
			expect(
				parseYelpBusinessAlias(`https://${host}/biz/example-business`),
			).toBe("example-business");
		}
		expect(
			parseYelpBusinessAlias(
				"https://www.yelp.com.evil.test/biz/some-business",
			),
		).toBe(undefined);
		expect(
			parseYelpBusinessAlias("https://yelp.com.fake/biz/some-business"),
		).toBe(undefined);
		expect(
			parseYelpBusinessAlias("http://www.yelp.com/biz/some-business"),
		).toBe(undefined);
		expect(
			parseYelpBusinessAlias("https://www.yelp.com/user_details?userid=123"),
		).toBe(undefined);
		expect(
			parseYelpBusinessAlias("https://www.yelp.com/search?find_desc=coffee"),
		).toBe(undefined);
		expect(
			parseYelpBusinessAlias("https://www.yelp.com/biz/../user_details"),
		).toBe(undefined);
		expect(
			parseYelpBusinessAlias("https://user@www.yelp.com/biz/some-business"),
		).toBe(undefined);
	});

	it("requests one review page with its category and cursor", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {},
					meta: { requestId: "request-1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "key" });
		const result = await client.yelp.getReviews("business-alias", {
			category: "not_recommended",
			cursor: "opaque-cursor",
		});
		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/yelp/businesses/business-alias/reviews?");
		expect(url).toContain("category=not_recommended");
		expect(url).toContain("cursor=opaque-cursor");
		expect(init.method).toBe("GET");
	});

	it("retries a temporarily unavailable review page on the same cursor", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						error: {
							code: "temporarily_unavailable",
							message: "Yelp is temporarily unavailable.",
							requestId: "request-1",
						},
						meta: { requestId: "request-1", creditsCharged: 0, version: "v1" },
					}),
					{ status: 503, headers: { "Retry-After": "0" } },
				),
			)
			.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						data: {
							alias: "business-alias",
							category: "recommended",
							listing: null,
							discoveredCount: 0,
							reviews: [],
							page: { hasMore: false, nextCursor: null },
						},
						meta: { requestId: "request-2", creditsCharged: 12, version: "v1" },
					}),
					{ status: 200 },
				),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({
			apiKey: "key",
			// Yelp's fixed retry policy takes precedence over this broader setting.
			retryOnRetryAfter: { maxRetries: 5 },
		});
		const result = await client.yelp.getReviews("business-alias", {
			category: "recommended",
			cursor: "cursor-10",
		});

		expect(result.ok).toBe(true);
		expect(fetchMock).toHaveBeenCalledTimes(2);
		const urls = fetchMock.mock.calls.map(([url]) => String(url));
		expect(urls[0]).toContain("category=recommended");
		expect(urls[0]).toContain("cursor=cursor-10");
		expect(urls[1]).toBe(urls[0]);
	});

	it("stops after two retries when Yelp remains temporarily unavailable", async () => {
		const fetchMock = vi
			.fn()
			.mockImplementation(() =>
				Promise.resolve(temporaryUnavailableResponse()),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "key" });
		const result = await client.yelp.getReviews("business-alias", {
			category: "recommended",
			cursor: "cursor-10",
		});

		expect(result.ok).toBe(false);
		expect(fetchMock).toHaveBeenCalledTimes(3);
		const urls = fetchMock.mock.calls.map(([url]) => String(url));
		expect(urls.every((url) => url === urls[0])).toBe(true);
	});

	it("does not retry a 503 with a different API error code", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(temporaryUnavailableResponse("source_blocked"));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "key" });
		const result = await client.yelp.getReviews("business-alias", {
			category: "recommended",
		});

		expect(result.ok).toBe(false);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it("does not retry when Retry-After is missing", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(temporaryUnavailableResponse(undefined, false));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "key" });
		const result = await client.yelp.getReviews("business-alias", {
			category: "recommended",
		});

		expect(result.ok).toBe(false);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it("requests business details and the first photo preview synchronously", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {},
					meta: { requestId: "request-1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "key" });
		await client.yelp.getBusiness("business-alias");
		await client.yelp.getPhotos("business-alias");

		const urls = fetchMock.mock.calls.map(([url]) => String(url));
		expect(urls).toEqual([
			expect.stringContaining("/v1/yelp/businesses/business-alias"),
			expect.stringContaining("/v1/yelp/businesses/business-alias/photos"),
		]);
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it("passes the photo continuation cursor as a query parameter", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						page: { hasMore: true, nextCursor: "next-photo-page" },
					},
					meta: { requestId: "request-1", creditsCharged: 12, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "key" });
		await client.yelp.getPhotos("business-alias", {
			cursor: "next-photo-page",
		});

		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/yelp/businesses/business-alias/photos?");
		expect(url).toContain("cursor=next-photo-page");
	});

	it("normalizes canonical business URLs to existing alias routes", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {},
					meta: { requestId: "request-1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "key" });
		const url = "https://www.yelp.com/biz/new-york-city-guitar-school-new-york";
		await client.yelp.getBusiness(url);
		await client.yelp.getPhotos(url);
		await client.yelp.getReviews(url, { category: "recommended" });
		await client.yelp.getReviews(
			"https://www.yelp.co.uk/not_recommended_reviews/london-school",
			{ category: "not_recommended" },
		);

		const urls = fetchMock.mock.calls.map(([target]) => String(target));
		expect(urls).toEqual([
			expect.stringContaining(
				"/v1/yelp/businesses/new-york-city-guitar-school-new-york",
			),
			expect.stringContaining(
				"/v1/yelp/businesses/new-york-city-guitar-school-new-york/photos",
			),
			expect.stringContaining(
				"/v1/yelp/businesses/new-york-city-guitar-school-new-york/reviews?",
			),
			expect.stringContaining(
				"/v1/yelp/businesses/london-school/reviews?category=not_recommended",
			),
		]);
		expect(fetchMock).toHaveBeenCalledTimes(4);
	});

	it("discovers business pages with query, location, and page", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "guitar lessons",
						location: "New York",
						businesses: [],
						page: { page: 2, hasMore: false, nextPage: null },
					},
					meta: { requestId: "request-1", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);
		const client = new SocialFetchClient({ apiKey: "key" });
		const result = await client.yelp.searchBusinesses({
			query: "guitar lessons",
			location: "New York",
			page: 2,
		});
		expect(result.ok).toBe(true);
		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/yelp/businesses/search?");
		expect(url).toContain("query=guitar+lessons");
		expect(url).toContain("location=New+York");
		expect(url).toContain("page=2");
	});
});

function temporaryUnavailableResponse(
	code = "temporarily_unavailable",
	includeRetryAfter = true,
): Response {
	return new Response(
		JSON.stringify({
			error: {
				code,
				message: "Yelp is temporarily unavailable.",
				requestId: "request-1",
			},
			meta: { requestId: "request-1", creditsCharged: 0, version: "v1" },
		}),
		{
			status: 503,
			headers: includeRetryAfter ? { "Retry-After": "0" } : undefined,
		},
	);
}

describe("parseYelpBusinessAlias non-ASCII aliases", () => {
	it("accepts accented aliases and their encoded URLs", async () => {
		const { parseYelpBusinessAlias } = await import("./yelp-url.js");
		expect(parseYelpBusinessAlias("kioskafé-london-2")).toBe(
			"kioskafé-london-2",
		);
		expect(
			parseYelpBusinessAlias(
				"https://www.yelp.co.uk/biz/kioskaf%C3%A9-london-2",
			),
		).toBe("kioskafé-london-2");
		expect(parseYelpBusinessAlias("Kioskafé-london-2")).toBeUndefined();
		expect(
			parseYelpBusinessAlias("https://www.yelp.com/biz/a%2Fb"),
		).toBeUndefined();
	});
});

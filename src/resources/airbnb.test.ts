import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubClient() {
	const fetchImpl = vi.fn().mockResolvedValue(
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

function calledUrl(fetchImpl: ReturnType<typeof vi.fn>): URL {
	return new URL(String(fetchImpl.mock.calls[0]?.[0]));
}

describe("SocialFetchAirbnbResource", () => {
	it("searchStays calls GET /v1/airbnb/search with the stay", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.airbnb.searchStays({
			location: "London",
			checkIn: "2027-03-01",
			checkOut: "2027-03-04",
			adults: 2,
			currency: "EUR",
		});
		expect(result.ok).toBe(true);
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/airbnb/search");
		expect(url.searchParams.get("location")).toBe("London");
		expect(url.searchParams.get("checkIn")).toBe("2027-03-01");
		expect(url.searchParams.get("adults")).toBe("2");
		expect(url.searchParams.has("pets")).toBe(false);
		expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({ method: "GET" });
	});

	it("getListing calls GET /v1/airbnb/listings/{listingId}", async () => {
		const { client, fetchImpl } = stubClient();
		await client.airbnb.getListing({ listingId: "1900063" });
		expect(calledUrl(fetchImpl).pathname).toBe("/v1/airbnb/listings/1900063");
	});

	it("listListingReviews calls GET /v1/airbnb/listings/{listingId}/reviews", async () => {
		const { client, fetchImpl } = stubClient();
		await client.airbnb.listListingReviews({
			listingId: "1900063",
			sort: "lowest_rated",
			limit: 50,
			language: "de",
		});
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/airbnb/listings/1900063/reviews");
		expect(url.searchParams.get("sort")).toBe("lowest_rated");
		expect(url.searchParams.get("limit")).toBe("50");
		expect(url.searchParams.get("language")).toBe("de");
		expect(url.searchParams.has("listingId")).toBe(false);
	});

	it("getListingAvailability calls GET /v1/airbnb/listings/{listingId}/availability", async () => {
		const { client, fetchImpl } = stubClient();
		await client.airbnb.getListingAvailability({
			listingId: "1900063",
			months: 3,
		});
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/airbnb/listings/1900063/availability");
		expect(url.searchParams.get("months")).toBe("3");
	});
});

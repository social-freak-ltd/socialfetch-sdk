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

describe("SocialFetchBookingResource", () => {
	it("searchProperties calls GET /v1/booking/search with lists comma-separated", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.booking.searchProperties({
			query: "London",
			checkIn: "2027-09-01",
			checkOut: "2027-09-04",
			childrenAges: [5, 9],
			currency: "EUR",
			filters: ["class=5", "fc=2"],
			sort: "price_lowest_first",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/booking/search");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "London",
			checkIn: "2027-09-01",
			checkOut: "2027-09-04",
			childrenAges: "5,9",
			currency: "EUR",
			filters: "class=5,fc=2",
			sort: "price_lowest_first",
		});
	});

	it("getProperty calls GET /v1/booking/property with the url as a query value", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.booking.getProperty({
			url: "https://www.booking.com/hotel/gb/shangri-la-at-the-shard-london.html",
			currency: "GBP",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/booking/property");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			url: "https://www.booking.com/hotel/gb/shangri-la-at-the-shard-london.html",
			currency: "GBP",
		});
	});

	it("listPropertyReviews calls GET /v1/booking/properties/{propertyId}/reviews", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.booking.listPropertyReviews({
			propertyId: 280149,
			sort: "newest",
			travellerType: "couples",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/booking/properties/280149/reviews");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			sort: "newest",
			travellerType: "couples",
		});
	});
});

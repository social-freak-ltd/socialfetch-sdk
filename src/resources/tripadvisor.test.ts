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

type Client = ReturnType<typeof clientWithFetch>["client"];

describe("SocialFetchTripadvisorResource", () => {
	it("search calls GET /v1/tripadvisor/search", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const result = await client.tripadvisor.search({
			query: "eiffel tower",
			type: "attraction",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/tripadvisor/search");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "eiffel tower",
			type: "attraction",
		});
	});

	it("getPlace sends the page link as url", async () => {
		const { client, fetchImpl } = clientWithFetch();
		const link =
			"https://www.tripadvisor.com/Attraction_Review-g187147-d188151-Reviews-Eiffel_Tower-Paris_Ile_de_France.html";
		await client.tripadvisor.getPlace({ url: link });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/tripadvisor/place");
		expect(Object.fromEntries(url.searchParams)).toEqual({ url: link });
	});

	it.each([
		["listHotels", "/v1/tripadvisor/hotels"],
		["listRestaurants", "/v1/tripadvisor/restaurants"],
		["listAttractions", "/v1/tripadvisor/attractions"],
	] as const)("%s calls GET %s with geoId and cursor", async (method, path) => {
		const { client, fetchImpl } = clientWithFetch();
		await (client.tripadvisor[method] as Client["tripadvisor"]["listHotels"])({
			geoId: 186338,
			cursor: "abc",
		});
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe(path);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			geoId: "186338",
			cursor: "abc",
		});
	});

	it("listAttractionTypes calls GET /v1/tripadvisor/attractions/types", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.tripadvisor.listAttractionTypes({ geoId: 187147 });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/tripadvisor/attractions/types");
		expect(Object.fromEntries(url.searchParams)).toEqual({ geoId: "187147" });
	});

	it("searchCruises calls GET /v1/tripadvisor/cruises with its filters", async () => {
		const { client, fetchImpl } = clientWithFetch();
		await client.tripadvisor.searchCruises({
			geoId: 147237,
			departureMonth: "2027-01",
			cabinType: "balcony",
			length: "6-9",
		});
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/tripadvisor/cruises");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			geoId: "147237",
			departureMonth: "2027-01",
			cabinType: "balcony",
			length: "6-9",
		});
	});

	it.each([
		["getHotel", "/v1/tripadvisor/hotels/93450"],
		["getRestaurant", "/v1/tripadvisor/restaurants/93450"],
		["getAttraction", "/v1/tripadvisor/attractions/93450"],
		["getCruiseShip", "/v1/tripadvisor/cruise-ships/93450"],
	] as const)("%s calls GET %s", async (method, path) => {
		const { client, fetchImpl } = clientWithFetch();
		await client.tripadvisor[method]({ locationId: 93450 });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe(path);
		expect(url.search).toBe("");
	});

	it.each([
		["listPlaceReviews", "/v1/tripadvisor/places/93450/reviews"],
		["listHotelReviews", "/v1/tripadvisor/hotels/93450/reviews"],
		["listRestaurantReviews", "/v1/tripadvisor/restaurants/93450/reviews"],
		["listAttractionReviews", "/v1/tripadvisor/attractions/93450/reviews"],
		["listCruiseShipReviews", "/v1/tripadvisor/cruise-ships/93450/reviews"],
	] as const)("%s calls GET %s with the cursor", async (method, path) => {
		const { client, fetchImpl } = clientWithFetch();
		await client.tripadvisor[method]({ locationId: "93450", cursor: "next" });
		const url = requestedUrl(fetchImpl);
		expect(url.pathname).toBe(path);
		expect(Object.fromEntries(url.searchParams)).toEqual({ cursor: "next" });
	});
});

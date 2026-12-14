import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalCompanyAdsJson = {
	data: {
		lookupStatus: "found" as const,
		ads: [
			{
				advertiserId: "AR01614014350098432001",
				creativeId: "CR08567627846124568577",
				format: "image",
				adUrl:
					"https://adstransparency.google.com/advertiser/AR01614014350098432001/creative/CR08567627846124568577",
				advertiserName: "lululemon athletica canada inc.",
				domain: "lululemon.com",
				imageUrl: null,
				firstShown: "2026-03-11T17:08:22.000Z",
				lastShown: "2026-05-04T17:59:12.000Z",
			},
		],
		adsEstimate: 20000,
		page: {
			nextCursor: null,
			hasMore: false,
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 25,
		version: "v1" as const,
	},
};

const minimalAdJson = {
	data: {
		lookupStatus: "found" as const,
		ad: {
			advertiserId: "AR01614014350098432001",
			creativeId: "CR07443539616616939521",
			format: "text",
			firstShown: null,
			lastShown: "2025-06-18T18:09:00.000Z",
			overallImpressions: { min: null, max: null },
			creativeRegions: [],
			regionStats: [],
			variations: [],
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1" as const,
	},
};

const minimalAdvertisersJson = {
	data: {
		query: "lululemon",
		advertisers: [
			{
				name: "lululemon athletica canada inc.",
				advertiserId: "AR01614014350098432001",
				region: "CA",
				adsEstimate: 7000,
			},
		],
		websites: [{ domain: "lululemon.com" }],
		totalAdvertisers: 1,
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1" as const,
	},
};

describe("SocialFetchGoogleResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
		vi.restoreAllMocks();
	});

	it("listCompanyAds calls GET /v1/google/ad-library/companies/ads", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalCompanyAdsJson), {
				status: 200,
				headers: { "content-type": "application/json" },
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({
			apiKey: "sfk_test",
			baseUrl: "https://api.example.com",
		});
		const result = await client.google.listCompanyAds({
			domain: "lululemon.com",
		});
		expect(result.ok).toBe(true);
		expect(fetchMock).toHaveBeenCalled();
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/google/ad-library/companies/ads");
		expect(url).toContain("domain=lululemon.com");
	});

	it("getAdLibraryAd calls GET /v1/google/ad-library/ads", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalAdJson), {
				status: 200,
				headers: { "content-type": "application/json" },
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({
			apiKey: "sfk_test",
			baseUrl: "https://api.example.com",
		});
		const result = await client.google.getAdLibraryAd({
			url: "https://adstransparency.google.com/advertiser/AR01614014350098432001/creative/CR07443539616616939521",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/google/ad-library/ads");
	});

	it("searchAdLibraryAdvertisers calls GET /v1/google/ad-library/advertisers/search", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalAdvertisersJson), {
				status: 200,
				headers: { "content-type": "application/json" },
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({
			apiKey: "sfk_test",
			baseUrl: "https://api.example.com",
		});
		const result = await client.google.searchAdLibraryAdvertisers({
			query: "lululemon",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/google/ad-library/advertisers/search");
		expect(url).toContain("query=lululemon");
	});
});

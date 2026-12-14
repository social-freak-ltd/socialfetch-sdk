import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch() {
	return vi.fn(
		async () =>
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found" },
					meta: { requestId: "req_1" },
				}),
				{
					status: 200,
					headers: { "content-type": "application/json" },
				},
			),
	);
}

function clientWith(fetchMock: ReturnType<typeof stubFetch>) {
	return new SocialFetchClient({
		apiKey: "sfk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchMock as unknown as typeof fetch,
	});
}

function requestUrl(fetchMock: ReturnType<typeof stubFetch>): URL {
	return new URL(String(fetchMock.mock.calls[0]?.[0]));
}

describe("SocialFetchTrustpilotResource", () => {
	it("searchBusinesses calls GET /v1/trustpilot/search with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).trustpilot.searchBusinesses({
			query: "coffee",
			minTrustScore: "4.5",
			claimed: true,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/trustpilot/search");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			query: "coffee",
			minTrustScore: "4.5",
			claimed: "true",
		});
	});

	it("getBusiness calls GET /v1/trustpilot/business with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).trustpilot.getBusiness({
			domain: "www.amazon.com",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/trustpilot/business");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			domain: "www.amazon.com",
		});
	});

	it("listBusinessReviews calls GET /v1/trustpilot/business/reviews with its parameters", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).trustpilot.listBusinessReviews({
			domain: "www.revolut.com",
			stars: [1, 2],
			language: "en",
			withReplies: true,
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/trustpilot/business/reviews");
		expect(Object.fromEntries(url.searchParams)).toEqual({
			domain: "www.revolut.com",
			stars: "1,2",
			language: "en",
			withReplies: "true",
		});
	});
});

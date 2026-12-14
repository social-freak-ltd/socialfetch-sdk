import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

describe("SocialFetchAmazonResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getShop encodes url and optional cursor", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						profile: null,
						lists: [],
						trendingPicks: [],
						curations: [],
						page: { hasMore: false, nextCursor: null },
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const shopUrl = "https://www.amazon.com/shop/sydneydelrey";
		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.amazon.getShop({
			url: shopUrl,
			cursor: "amzn1.ideas.token",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/amazon/shop");
		expect(url).toContain(`url=${encodeURIComponent(shopUrl)}`);
		expect(url).toContain(`cursor=${encodeURIComponent("amzn1.ideas.token")}`);
	});
});

import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch() {
	const fetchMock = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data: { lookupStatus: "found" },
				meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

function requestedUrl(fetchMock: ReturnType<typeof stubFetch>): URL {
	return new URL(String(fetchMock.mock.calls[0]?.[0]));
}

describe("SocialFetchAppleAppStoreResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("gets one app by path and sends the storefront as a query param", async () => {
		const fetchMock = stubFetch();
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.appleAppStore.getApp({
			appId: "284882215",
			country: "gb",
		});
		expect(result.ok).toBe(true);
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/apple-app-store/apps/284882215");
		expect(url.searchParams.get("country")).toBe("gb");
		expect(url.searchParams.has("appId")).toBe(false);
	});

	it("gets app details from the details path", async () => {
		const fetchMock = stubFetch();
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.appleAppStore.getAppDetails({
			appId: "284882215",
			country: "jp",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/apple-app-store/apps/284882215/details");
		expect(url.searchParams.get("country")).toBe("jp");
	});

	it("lists reviews with sort and page", async () => {
		const fetchMock = stubFetch();
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.appleAppStore.listReviews({
			appId: "284882215",
			sort: "helpful",
			page: 2,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/apple-app-store/apps/284882215/reviews");
		expect(url.searchParams.get("sort")).toBe("helpful");
		expect(url.searchParams.get("page")).toBe("2");
	});

	it("lists in-app purchases with its page", async () => {
		const fetchMock = stubFetch();
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.appleAppStore.listInAppPurchases({
			appId: "553834731",
			page: 2,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe(
			"/v1/apple-app-store/apps/553834731/in-app-purchases",
		);
		expect(url.searchParams.get("page")).toBe("2");
	});

	it("searches apps with the query, platform and limit", async () => {
		const fetchMock = stubFetch();
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.appleAppStore.searchApps({
			query: "photo editor",
			country: "gb",
			platform: "ipad",
			limit: 25,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/apple-app-store/apps/search");
		expect(url.searchParams.get("query")).toBe("photo editor");
		expect(url.searchParams.get("country")).toBe("gb");
		expect(url.searchParams.get("platform")).toBe("ipad");
		expect(url.searchParams.get("limit")).toBe("25");
	});

	it("repeats url for a batch of apps", async () => {
		const fetchMock = stubFetch();
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.appleAppStore.getApps({
			url: ["284882215", "com.google.ios.youtube"],
			country: "us",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/apple-app-store/apps");
		expect(url.searchParams.getAll("url")).toEqual([
			"284882215",
			"com.google.ios.youtube",
		]);
		expect(url.searchParams.get("country")).toBe("us");
	});

	it("gets a developer by path", async () => {
		const fetchMock = stubFetch();
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.appleAppStore.getDeveloper({
			developerId: "284882218",
			country: "us",
			language: "en-us",
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/apple-app-store/developers/284882218");
		expect(url.searchParams.get("language")).toBe("en-us");
	});

	it("lists charts with chart, platform, genre and limit", async () => {
		const fetchMock = stubFetch();
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.appleAppStore.listCharts({
			chart: "top-paid",
			platform: "ipad",
			genre: 6014,
			limit: 25,
		});
		const url = requestedUrl(fetchMock);
		expect(url.pathname).toBe("/v1/apple-app-store/charts");
		expect(url.searchParams.get("chart")).toBe("top-paid");
		expect(url.searchParams.get("platform")).toBe("ipad");
		expect(url.searchParams.get("genre")).toBe("6014");
		expect(url.searchParams.get("limit")).toBe("25");
	});
});

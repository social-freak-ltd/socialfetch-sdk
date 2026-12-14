import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalSearchJson = {
	data: {
		query: "Social media scraping API",
		results: [
			{
				title: "Example",
				url: "https://example.com",
				content: "snippet",
			},
		],
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalScreenshotJson = {
	data: {
		lookupStatus: "found",
		url: "https://www.socialfetch.dev/",
		finalUrl: "https://www.socialfetch.dev/",
		status: 200,
		title: "Social Fetch",
		artifact: {
			url: "https://cdn.example/shot.png",
			format: "png",
			mime: "image/png",
			bytes: 1000,
			width: 1280,
			height: 800,
			expiresAt: "2026-08-10T12:00:00.000Z",
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchWebResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("captureNetwork sends url, match and the optional limits", async () => {
		const body = {
			data: {
				lookupStatus: "found",
				url: "https://www.socialfetch.dev/pricing",
				status: 200,
				proxy: "datacenter",
				budgetExceeded: false,
				bytesTransferred: 88271,
				requests: [
					{
						url: "https://www.socialfetch.dev/api/prices",
						method: "POST",
						status: 200,
						contentType: "application/json",
						body: { plans: [] },
						bodyBytes: 12,
						truncated: false,
					},
				],
			},
			meta: { requestId: "r", creditsCharged: 1, version: "v1" },
		};
		const fetchMock = vi
			.fn()
			.mockResolvedValue(new Response(JSON.stringify(body), { status: 200 }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.web.captureNetwork({
			url: "https://www.socialfetch.dev/pricing",
			match: "/api/",
			waitMs: 8000,
			proxy: "residential",
			maxCredits: 6,
		});

		expect(result.ok).toBe(true);
		if (result.ok) {
			expect(result.value.data.requests[0]?.body).toEqual({ plans: [] });
		}
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/web/network");
		expect(url.searchParams.get("url")).toBe(
			"https://www.socialfetch.dev/pricing",
		);
		expect(url.searchParams.get("match")).toBe("/api/");
		expect(url.searchParams.get("waitMs")).toBe("8000");
		expect(url.searchParams.get("proxy")).toBe("residential");
		expect(url.searchParams.get("maxCredits")).toBe("6");
	});

	it("auditSeo sends url and the optional limits", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						url: "https://www.socialfetch.dev/pricing",
						finalUrl: "https://www.socialfetch.dev/pricing",
						status: 200,
						redirects: [],
						proxy: "datacenter",
						budgetExceeded: false,
						bytesTransferred: 53796,
						audit: null,
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.web.auditSeo({
			url: "https://www.socialfetch.dev/pricing",
			proxy: "residential",
			maxCredits: 3,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/web/seo");
		expect(url.searchParams.get("url")).toBe(
			"https://www.socialfetch.dev/pricing",
		);
		expect(url.searchParams.get("proxy")).toBe("residential");
		expect(url.searchParams.get("maxCredits")).toBe("3");
	});

	it("map sends url, limit and the filters", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						url: "https://www.socialfetch.dev/",
						source: "sitemap",
						urls: [],
						truncated: false,
						sitemaps: [],
						robotsTxt: null,
						proxy: "datacenter",
						budgetExceeded: false,
						bytesTransferred: 7125,
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.web.map({
			url: "https://www.socialfetch.dev/",
			limit: 50,
			query: "/blog/",
			sitemap: "only",
			includeSubdomains: false,
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/web/map");
		expect(url.searchParams.get("limit")).toBe("50");
		expect(url.searchParams.get("query")).toBe("/blog/");
		expect(url.searchParams.get("sitemap")).toBe("only");
		expect(url.searchParams.get("includeSubdomains")).toBe("false");
	});

	it("search sends query and optional region, datePosted, page", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalSearchJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.web.search({
			query: "weather",
			region: "US",
			datePosted: "last-week",
			page: 2,
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/web/search");
		expect(url).toContain("query=weather");
		expect(url).toContain("region=US");
		expect(url).toContain("datePosted=last-week");
		expect(url).toContain("page=2");
	});

	it("search sends query only when optional params are omitted", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalSearchJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.web.search({
			query: "Social media scraping API",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("query=Social+media+scraping+API");
		expect(url).not.toContain("region=");
		expect(url).not.toContain("datePosted=");
	});

	it("getScreenshot sends url and optional capture params", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalScreenshotJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.web.getScreenshot({
			url: "https://www.socialfetch.dev/",
			fullPage: true,
			format: "jpeg",
			region: "US",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/web/screenshot");
		expect(url).toContain("url=https%3A%2F%2Fwww.socialfetch.dev%2F");
		expect(url).toContain("fullPage=true");
		expect(url).toContain("format=jpeg");
		expect(url).toContain("region=US");
	});

	it("getScreenshot omits optional params when not provided", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalScreenshotJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.web.getScreenshot({
			url: "https://www.socialfetch.dev/",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/web/screenshot");
		expect(url).toContain("url=https%3A%2F%2Fwww.socialfetch.dev%2F");
		expect(url).not.toContain("fullPage=");
		expect(url).not.toContain("format=");
		expect(url).not.toContain("region=");
	});
});

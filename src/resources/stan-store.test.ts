import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch(data: unknown) {
	const fetchMock = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data,
				meta: { requestId: "req_stan", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

describe("SocialFetchStanStoreResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/stan-store/creators/{handle}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", profile: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.stanStore.getCreator({ handle: "-Nett" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stan-store/creators/-Nett");
		expect(url).not.toContain("handle=");
	});

	it("calls GET /v1/stan-store/creators/{handle}/products", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", products: [] });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.stanStore.listProducts({ handle: "-Nett" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stan-store/creators/-Nett/products");
	});

	it("calls GET /v1/stan-store/creators/{handle}/products/{slug}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", product: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.stanStore.getProduct({
			handle: "-Nett",
			slug: "the-financial-selfcare-experience--audio-series",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/stan-store/creators/-Nett/products/the-financial-selfcare-experience--audio-series",
		);
	});

	it("calls GET /v1/stan-store/creators/{handle}/products/{slug}/availability with the window", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			kind: "meeting",
			slots: [],
			sessions: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.stanStore.getAvailability({
			handle: "talkyourwalk",
			slug: "book-a-11-call-with-mk",
			timezone: "America/New_York",
			startDate: "2026-12-01",
			endDate: "2026-12-15",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/stan-store/creators/talkyourwalk/products/book-a-11-call-with-mk/availability",
		);
		expect(url).toContain("timezone=America%2FNew_York");
		expect(url).toContain("startDate=2026-12-01");
		expect(url).toContain("endDate=2026-12-15");
	});

	it("calls GET /v1/stan-store/creators with directory filters", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			creators: [],
			page: { hasMore: false, nextCursor: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.stanStore.listCreators({
			prefix: "The",
			hasProducts: true,
			limit: 2,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/stan-store/creators");
		expect(url).toContain("prefix=The");
		expect(url).toContain("hasProducts=true");
		expect(url).toContain("limit=2");
	});
});

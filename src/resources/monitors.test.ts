import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function jsonResponse(data: unknown, status = 200): Response {
	return new Response(
		JSON.stringify({
			data,
			meta: { requestId: "r", creditsCharged: 0, version: "v1" },
		}),
		{ status },
	);
}

describe("SocialFetchMonitorsResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("listSources hits GET /v1/monitors/sources", async () => {
		const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ sources: [] }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.monitors.listSources();

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/monitors/sources");
		expect(init.method).toBe("GET");
	});

	it("list sends an optional status query param", async () => {
		const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ monitors: [] }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.monitors.list({ status: "active" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/monitors");
		expect(url).toContain("status=active");
	});

	it("create POSTs to /v1/monitors with the body and dryRun query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			jsonResponse({
				id: "mon_1",
				name: "@elonmusk tweets",
				operationId: "twitter.profile.tweets.list",
				params: { handle: "elonmusk" },
				schedule: { type: "interval", minutes: 60 },
				nextRunAt: "2026-08-14T12:00:00.000Z",
				costPreview: {
					perCheckCredits: 1,
					perDayCredits: 24,
					perMonthCredits: 720,
				},
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.monitors.create(
			{
				operationId: "twitter.profile.tweets.list",
				params: { handle: "elonmusk" },
				schedule: { type: "interval", minutes: 60 },
			},
			{ dryRun: true },
		);

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/monitors");
		expect(url).toContain("dryRun=true");
		expect(init.method).toBe("POST");
		expect(JSON.parse(init.body as string)).toEqual({
			operationId: "twitter.profile.tweets.list",
			params: { handle: "elonmusk" },
			schedule: { type: "interval", minutes: 60 },
		});
	});

	it("get hits GET /v1/monitors/{id}", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			jsonResponse({
				id: "mon_1",
				name: "@elonmusk tweets",
				operationId: "twitter.profile.tweets.list",
				params: {},
				schedule: { type: "interval", minutes: 60 },
				nextRunAt: "2026-08-14T12:00:00.000Z",
				spendCapCredits: null,
				spendThisMonth: 0,
				status: "active",
				statusReason: null,
				createdAt: "2026-08-01T00:00:00.000Z",
				updatedAt: "2026-08-01T00:00:00.000Z",
				webhookEndpointId: null,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.monitors.get("mon_1");

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/monitors/mon_1");
		expect(init.method).toBe("GET");
	});

	it("update PATCHes /v1/monitors/{id} with the body", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			jsonResponse({
				id: "mon_1",
				name: "renamed",
				operationId: "twitter.profile.tweets.list",
				params: {},
				schedule: { type: "interval", minutes: 60 },
				nextRunAt: "2026-08-14T12:00:00.000Z",
				spendCapCredits: null,
				spendThisMonth: 0,
				status: "paused",
				statusReason: null,
				createdAt: "2026-08-01T00:00:00.000Z",
				updatedAt: "2026-08-01T00:00:00.000Z",
				webhookEndpointId: null,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.monitors.update("mon_1", {
			status: "paused",
		});

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/monitors/mon_1");
		expect(init.method).toBe("PATCH");
		expect(JSON.parse(init.body as string)).toEqual({ status: "paused" });
	});

	it("delete DELETEs /v1/monitors/{id}", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(jsonResponse({ deleted: true }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.monitors.delete("mon_1");

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/monitors/mon_1");
		expect(init.method).toBe("DELETE");
	});

	it("trigger POSTs /v1/monitors/{id}/trigger", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(jsonResponse({ triggered: true }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.monitors.trigger("mon_1");

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/monitors/mon_1/trigger");
		expect(init.method).toBe("POST");
	});

	it("listChecks hits GET /v1/monitors/{id}/checks", async () => {
		const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ checks: [] }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.monitors.listChecks("mon_1");

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/monitors/mon_1/checks");
	});

	it("listEvents sends cursor and limit query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			jsonResponse({
				events: [],
				page: { hasMore: false, nextCursor: null },
				nextCursor: null,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.monitors.listEvents("mon_1", {
			cursor: "abc",
			limit: 10,
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/monitors/mon_1/events");
		expect(url).toContain("cursor=abc");
		expect(url).toContain("limit=10");
	});
});

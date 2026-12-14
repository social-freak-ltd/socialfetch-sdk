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

describe("SocialFetchWebhookEndpointsResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("list hits GET /v1/webhook-endpoints", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(jsonResponse({ endpoints: [] }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.webhookEndpoints.list();

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/webhook-endpoints");
		expect(init.method).toBe("GET");
	});

	it("create POSTs the body to /v1/webhook-endpoints", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			jsonResponse({
				id: "wh_1",
				kind: "http",
				url: "https://example.com/hook",
				secret: "sfwh_secret",
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.webhookEndpoints.create({
			kind: "http",
			url: "https://example.com/hook",
		});

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/webhook-endpoints");
		expect(init.method).toBe("POST");
		expect(JSON.parse(init.body as string)).toEqual({
			kind: "http",
			url: "https://example.com/hook",
		});
	});

	it("get hits GET /v1/webhook-endpoints/{id}", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			jsonResponse({
				id: "wh_1",
				kind: "http",
				url: "https://example.com/hook",
				status: "active",
				description: null,
				consecutiveFailures: 0,
				failingSince: null,
				createdAt: "2026-08-01T00:00:00.000Z",
				updatedAt: "2026-08-01T00:00:00.000Z",
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.webhookEndpoints.get("wh_1");

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/webhook-endpoints/wh_1");
		expect(init.method).toBe("GET");
	});

	it("update PATCHes /v1/webhook-endpoints/{id} with the body", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			jsonResponse({
				id: "wh_1",
				kind: "http",
				url: "https://example.com/hook",
				status: "disabled_by_user",
				description: null,
				consecutiveFailures: 0,
				failingSince: null,
				createdAt: "2026-08-01T00:00:00.000Z",
				updatedAt: "2026-08-01T00:00:00.000Z",
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.webhookEndpoints.update("wh_1", {
			status: "disabled_by_user",
		});

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/webhook-endpoints/wh_1");
		expect(init.method).toBe("PATCH");
		expect(JSON.parse(init.body as string)).toEqual({
			status: "disabled_by_user",
		});
	});

	it("delete DELETEs /v1/webhook-endpoints/{id}", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(jsonResponse({ deleted: true }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.webhookEndpoints.delete("wh_1");

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/webhook-endpoints/wh_1");
		expect(init.method).toBe("DELETE");
	});

	it("listDeliveries sends after and status query params", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(jsonResponse({ deliveries: [] }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.webhookEndpoints.listDeliveries("wh_1", {
			after: "2026-08-01T00:00:00.000Z",
			status: "success",
		});

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/webhook-endpoints/wh_1/deliveries");
		expect(url).toContain("status=success");
		expect(url).toContain(encodeURIComponent("2026-08-01T00:00:00.000Z"));
	});

	it("rotateSecret POSTs /v1/webhook-endpoints/{id}/rotate-secret", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			jsonResponse({
				secret: "sfwh_new",
				previousSecretExpiresAt: "2026-08-15T00:00:00.000Z",
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.webhookEndpoints.rotateSecret("wh_1");

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/webhook-endpoints/wh_1/rotate-secret");
		expect(init.method).toBe("POST");
	});

	it("sendTest POSTs /v1/webhook-endpoints/{id}/test with an optional sampleType", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			jsonResponse({
				status: "success",
				responseStatus: 200,
				responseBodySnippet: "ok",
				durationMs: 42,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.webhookEndpoints.sendTest("wh_1", {
			sampleType: "twitter.profile.tweets.list",
		});

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/webhook-endpoints/wh_1/test");
		expect(init.method).toBe("POST");
		expect(JSON.parse(init.body as string)).toEqual({
			sampleType: "twitter.profile.tweets.list",
		});
	});
});

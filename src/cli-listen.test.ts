import { describe, expect, it, vi } from "vitest";

import { runListen } from "./cli-listen.js";

function jsonResponse(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json" },
	});
}

function delivery(overrides: Partial<Record<string, unknown>> = {}) {
	return {
		id: "whd_1",
		eventId: "evt_1",
		endpointId: "we_1",
		attempt: 1,
		status: "success" as const,
		requestHeaders: {
			"content-type": "application/json",
			"socialfetch-event-id": "evt_1",
			"socialfetch-event-type": "twitter.profile.tweets.list.new_items",
			"socialfetch-signature": "t=1,v1=deadbeef",
		},
		payloadText: '{"id":"evt_1"}',
		createdAt: "2026-08-01T00:00:01.000Z",
		...overrides,
	};
}

describe("runListen", () => {
	it("creates a cli-listen test inbox when none exists and prints its secret", async () => {
		const lines: string[] = [];
		const requests: { method: string; url: string; body?: unknown }[] = [];

		const fetchImpl = vi.fn(async (input: string | URL, init?: RequestInit) => {
			const url = String(input);
			const method = init?.method ?? "GET";
			requests.push({
				method,
				url,
				body: init?.body ? JSON.parse(String(init.body)) : undefined,
			});

			if (
				method === "GET" &&
				url.includes("/v1/webhook-endpoints") &&
				!url.includes("/deliveries")
			) {
				return jsonResponse({ data: { endpoints: [] } });
			}
			if (method === "POST" && url.endsWith("/v1/webhook-endpoints")) {
				return jsonResponse({
					data: {
						id: "we_new",
						kind: "sink",
						description: "cli-listen",
						url: null,
						secret: "sfwh_secret_abc",
					},
				});
			}
			if (url.includes("/deliveries")) {
				return jsonResponse({ data: { deliveries: [] } });
			}
			throw new Error(`unexpected fetch: ${method} ${url}`);
		});

		await runListen({
			apiKey: "sfk_test",
			forwardTo: "http://localhost:3000/hook",
			fetchImpl: fetchImpl as unknown as typeof fetch,
			log: (line) => lines.push(line),
			maxTicks: 1,
		});

		expect(requests[0]).toMatchObject({
			method: "GET",
			url: "https://api.socialfetch.dev/v1/webhook-endpoints",
		});
		expect(requests[1]).toMatchObject({
			method: "POST",
			url: "https://api.socialfetch.dev/v1/webhook-endpoints",
			body: { kind: "sink", description: "cli-listen" },
		});
		expect(lines.some((l) => l.includes("Created test inbox we_new"))).toBe(
			true,
		);
		expect(lines.some((l) => l.includes("sfwh_secret_abc"))).toBe(true);
	});

	it("reuses an existing cli-listen endpoint without printing a secret", async () => {
		const lines: string[] = [];
		const fetchImpl = vi.fn(async (input: string | URL, init?: RequestInit) => {
			const url = String(input);
			const method = init?.method ?? "GET";
			if (
				method === "GET" &&
				url.includes("/v1/webhook-endpoints") &&
				!url.includes("/deliveries")
			) {
				return jsonResponse({
					data: {
						endpoints: [
							{ id: "we_existing", kind: "sink", description: "cli-listen" },
							{ id: "we_other", kind: "http", description: "prod" },
						],
					},
				});
			}
			if (url.includes("/deliveries")) {
				return jsonResponse({ data: { deliveries: [] } });
			}
			throw new Error(`unexpected fetch: ${method} ${url}`);
		});

		await runListen({
			apiKey: "sfk_test",
			forwardTo: "http://localhost:3000/hook",
			fetchImpl: fetchImpl as unknown as typeof fetch,
			log: (line) => lines.push(line),
			maxTicks: 1,
		});

		expect(
			lines.some((l) => l.includes("Using existing test inbox we_existing")),
		).toBe(true);
		expect(lines.some((l) => l.includes("secret"))).toBe(
			lines.some((l) => l.includes("was only shown")),
		);
	});

	it("forwards captured deliveries byte-exact and advances the cursor", async () => {
		const lines: string[] = [];
		const forwardCalls: { headers: Record<string, string>; body: string }[] =
			[];
		const deliveryUrls: string[] = [];
		let deliveriesTick = 0;

		const fetchImpl = vi.fn(async (input: string | URL, init?: RequestInit) => {
			const url = String(input);
			const method = init?.method ?? "GET";

			if (url === "http://localhost:3000/hook") {
				forwardCalls.push({
					headers: init?.headers as Record<string, string>,
					body: String(init?.body),
				});
				return new Response("ok", { status: 200 });
			}
			if (
				method === "GET" &&
				url.includes("/v1/webhook-endpoints") &&
				!url.includes("/deliveries")
			) {
				return jsonResponse({
					data: {
						endpoints: [
							{ id: "we_1", kind: "sink", description: "cli-listen" },
						],
					},
				});
			}
			if (url.includes("/deliveries")) {
				deliveryUrls.push(url);
				deliveriesTick++;
				if (deliveriesTick === 1) {
					return jsonResponse({ data: { deliveries: [delivery()] } });
				}
				return jsonResponse({ data: { deliveries: [] } });
			}
			throw new Error(`unexpected fetch: ${method} ${url}`);
		});

		await runListen({
			apiKey: "sfk_test",
			forwardTo: "http://localhost:3000/hook",
			fetchImpl: fetchImpl as unknown as typeof fetch,
			log: (line) => lines.push(line),
			maxTicks: 2,
			pollIntervalMs: 0,
		});

		expect(forwardCalls).toHaveLength(1);
		expect(forwardCalls[0]?.body).toBe('{"id":"evt_1"}');
		expect(forwardCalls[0]?.headers).toMatchObject({
			"socialfetch-signature": "t=1,v1=deadbeef",
		});
		expect(
			lines.some((l) => l.includes("twitter.profile.tweets.list.new_items")),
		).toBe(true);
		// Cursor advances by +1ms past the delivery createdAt.
		expect(deliveryUrls[1]).toContain(
			encodeURIComponent("2026-08-01T00:00:01.001Z"),
		);
	});

	it("does not re-forward the same delivery when the API keeps returning it", async () => {
		const forwardCalls: unknown[] = [];
		const sticky = delivery();

		const fetchImpl = vi.fn(async (input: string | URL, init?: RequestInit) => {
			const url = String(input);
			const method = init?.method ?? "GET";

			if (url === "http://localhost:3000/hook") {
				forwardCalls.push(init?.body);
				return new Response("ok", { status: 200 });
			}
			if (
				method === "GET" &&
				url.includes("/v1/webhook-endpoints") &&
				!url.includes("/deliveries")
			) {
				return jsonResponse({
					data: {
						endpoints: [
							{ id: "we_1", kind: "sink", description: "cli-listen" },
						],
					},
				});
			}
			if (url.includes("/deliveries")) {
				return jsonResponse({ data: { deliveries: [sticky] } });
			}
			throw new Error(`unexpected fetch: ${method} ${url}`);
		});

		await runListen({
			apiKey: "sfk_test",
			forwardTo: "http://localhost:3000/hook",
			fetchImpl: fetchImpl as unknown as typeof fetch,
			log: () => {},
			maxTicks: 3,
			pollIntervalMs: 0,
		});

		expect(forwardCalls).toHaveLength(1);
	});

	it("logs a forward error without throwing when the local server is unreachable", async () => {
		const lines: string[] = [];
		let deliveriesTick = 0;

		const fetchImpl = vi.fn(async (input: string | URL, init?: RequestInit) => {
			const url = String(input);
			const method = init?.method ?? "GET";

			if (url === "http://localhost:3000/hook") {
				throw new Error("ECONNREFUSED");
			}
			if (
				method === "GET" &&
				url.includes("/v1/webhook-endpoints") &&
				!url.includes("/deliveries")
			) {
				return jsonResponse({
					data: {
						endpoints: [
							{ id: "we_1", kind: "sink", description: "cli-listen" },
						],
					},
				});
			}
			if (url.includes("/deliveries")) {
				deliveriesTick++;
				if (deliveriesTick === 1) {
					return jsonResponse({ data: { deliveries: [delivery()] } });
				}
				return jsonResponse({ data: { deliveries: [] } });
			}
			throw new Error(`unexpected fetch: ${method} ${url}`);
		});

		await expect(
			runListen({
				apiKey: "sfk_test",
				forwardTo: "http://localhost:3000/hook",
				fetchImpl: fetchImpl as unknown as typeof fetch,
				log: (line) => lines.push(line),
				maxTicks: 2,
				pollIntervalMs: 0,
			}),
		).resolves.toBeUndefined();

		expect(lines.some((l) => l.includes("ECONNREFUSED"))).toBe(true);
	});

	it("logs a poll error and keeps ticking instead of throwing", async () => {
		const lines: string[] = [];
		let pollTick = 0;

		const fetchImpl = vi.fn(async (input: string | URL, init?: RequestInit) => {
			const url = String(input);
			const method = init?.method ?? "GET";
			if (
				method === "GET" &&
				url.includes("/v1/webhook-endpoints") &&
				!url.includes("/deliveries")
			) {
				return jsonResponse({
					data: {
						endpoints: [
							{ id: "we_1", kind: "sink", description: "cli-listen" },
						],
					},
				});
			}
			if (url.includes("/deliveries")) {
				pollTick++;
				return jsonResponse(
					{
						error: {
							code: "internal_error",
							message: "boom",
							requestId: "req_x",
						},
					},
					500,
				);
			}
			throw new Error(`unexpected fetch: ${method} ${url}`);
		});

		await runListen({
			apiKey: "sfk_test",
			forwardTo: "http://localhost:3000/hook",
			fetchImpl: fetchImpl as unknown as typeof fetch,
			log: (line) => lines.push(line),
			maxTicks: 3,
			pollIntervalMs: 0,
		});

		expect(pollTick).toBe(3);
		expect(lines.filter((l) => l.includes("Poll failed"))).toHaveLength(3);
	});
});

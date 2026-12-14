import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "./client.js";
import { SDK_VERSION } from "./generated/sdk-version.generated.js";
import {
	formatSdkUpdateWarning,
	resetSdkUpdateWarningForTests,
	SOCIALFETCH_SDK_LATEST_HEADER,
	SOCIALFETCH_SDK_UPDATE_HEADER,
	SOCIALFETCH_SDK_UPDATE_RECOMMENDED,
} from "./sdk-update-warning.js";

describe("SocialFetchClient", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
		resetSdkUpdateWarningForTests();
	});

	it("sends x-api-key and uses default base URL for whoami", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						user: { id: "u1", name: null, email: null },
					},
					meta: {
						requestId: "req_1",
						creditsCharged: 0,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.auth.whoami();

		expect(result.ok).toBe(true);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0] as [
			string,
			RequestInit | undefined,
		];
		expect(url).toBe("https://api.socialfetch.dev/v1/whoami");
		expect(init?.headers).toMatchObject({
			"x-api-key": "sfk_test",
			"User-Agent": expect.stringMatching(/^socialfetch-typescript-sdk\/.+/),
		});
	});

	it("respects custom baseUrl", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { balance: 0 },
					meta: {
						requestId: "r",
						creditsCharged: 0,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({
			apiKey: "k",
			baseUrl: "https://example.test",
		});
		await client.billing.getBalance();

		expect(fetchMock.mock.calls[0]?.[0]).toBe(
			"https://example.test/v1/balance",
		);
	});

	it("health() requests GET /health with x-api-key", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify({ status: "ok" }), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.health();

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value).toEqual({ status: "ok" });
		const [url, init] = fetchMock.mock.calls[0] as [
			string,
			RequestInit | undefined,
		];
		expect(url).toBe("https://api.socialfetch.dev/health");
		expect(init?.headers).toMatchObject({
			"x-api-key": "sfk_test",
			"User-Agent": expect.stringMatching(/^socialfetch-typescript-sdk\/.+/),
		});
	});

	it("ask() posts JSON to /v1/ask", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "How many TikTok followers does MrBeast have?",
						routedOperation: {
							operationId: "youtube.channel.get",
							method: "GET",
							path: "/v1/youtube/channels",
							params: { handle: "MrBeast" },
						},
						lookup: {
							data: { lookupStatus: "found" },
							meta: {
								requestId: "req_lookup",
								creditsCharged: 1,
								version: "v1",
							},
						},
					},
					meta: {
						requestId: "req_1",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.ask({
			query: "How many TikTok followers does MrBeast have?",
		});

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [
			string,
			RequestInit | undefined,
		];
		expect(url).toBe("https://api.socialfetch.dev/v1/ask");
		expect(init?.method).toBe("POST");
		expect(init?.body).toBe(
			JSON.stringify({
				query: "How many TikTok followers does MrBeast have?",
			}),
		);
	});

	it("uses injected fetch implementation", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						user: { id: "u", name: null, email: null },
					},
					meta: {
						requestId: "r",
						creditsCharged: 0,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);

		const client = new SocialFetchClient({
			apiKey: "k",
			fetch: fetchMock as unknown as typeof fetch,
		});
		await client.auth.whoami();

		expect(fetchMock).toHaveBeenCalled();
	});

	it("retryOnRetryAfter honors 503 Retry-After then succeeds (opt-in)", async () => {
		vi.useFakeTimers();
		try {
			const fetchMock = vi
				.fn()
				.mockResolvedValueOnce(
					new Response(
						JSON.stringify({
							error: {
								code: "temporarily_unavailable",
								message: "busy",
								requestId: "req_busy",
							},
						}),
						{
							status: 503,
							headers: { "Retry-After": "1" },
						},
					),
				)
				.mockResolvedValueOnce(
					new Response(
						JSON.stringify({
							data: {
								user: { id: "u1", name: null, email: null },
							},
							meta: {
								requestId: "req_ok",
								creditsCharged: 0,
								version: "v1",
							},
						}),
						{ status: 200 },
					),
				);

			const client = new SocialFetchClient({
				apiKey: "sfk_test",
				fetch: fetchMock as unknown as typeof fetch,
				retryOnRetryAfter: true,
			});
			const pending = client.auth.whoami();
			await vi.advanceTimersByTimeAsync(1_000);
			const result = await pending;

			expect(result.ok).toBe(true);
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			vi.useRealTimers();
		}
	});

	it("does not retry 503 when retryOnRetryAfter is off (default)", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					error: {
						code: "temporarily_unavailable",
						message: "busy",
						requestId: "req_busy",
					},
				}),
				{
					status: 503,
					headers: { "Retry-After": "1" },
				},
			),
		);

		const client = new SocialFetchClient({
			apiKey: "sfk_test",
			fetch: fetchMock as unknown as typeof fetch,
		});
		const result = await client.auth.whoami();

		expect(result.ok).toBe(false);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it("warns once when the API recommends an SDK update", async () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify({ status: "ok" }), {
				status: 200,
				headers: {
					[SOCIALFETCH_SDK_LATEST_HEADER]: "9.9.9",
					[SOCIALFETCH_SDK_UPDATE_HEADER]: SOCIALFETCH_SDK_UPDATE_RECOMMENDED,
				},
			}),
		);

		const client = new SocialFetchClient({
			apiKey: "sfk_test",
			fetch: fetchMock as unknown as typeof fetch,
		});
		await client.health();
		await client.health();

		expect(warn).toHaveBeenCalledTimes(1);
		expect(warn).toHaveBeenCalledWith(
			formatSdkUpdateWarning(SDK_VERSION, "9.9.9"),
		);
		warn.mockRestore();
	});

	it("does not warn when warnOnSdkUpdate is false", async () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify({ status: "ok" }), {
				status: 200,
				headers: {
					[SOCIALFETCH_SDK_LATEST_HEADER]: "9.9.9",
					[SOCIALFETCH_SDK_UPDATE_HEADER]: SOCIALFETCH_SDK_UPDATE_RECOMMENDED,
				},
			}),
		);

		const client = new SocialFetchClient({
			apiKey: "sfk_test",
			warnOnSdkUpdate: false,
			fetch: fetchMock as unknown as typeof fetch,
		});
		await client.health();

		expect(warn).not.toHaveBeenCalled();
		warn.mockRestore();
	});
});

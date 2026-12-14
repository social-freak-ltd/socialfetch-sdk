import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

describe("SocialFetchAuthResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("whoami returns ok result on 200", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(
				new Response(
					JSON.stringify({
						data: {
							user: { id: "u1", name: "Ada", email: "a@ex.com" },
						},
						meta: {
							requestId: "req_1",
							creditsCharged: 0,
							version: "v1",
						},
					}),
					{ status: 200 },
				),
			),
		);

		const client = new SocialFetchClient({ apiKey: "sfk_x" });
		const result = await client.auth.whoami();

		expect(result.ok).toBe(true);
		if (result.ok) {
			expect(result.value.data.user.id).toBe("u1");
			expect(result.value.meta.requestId).toBe("req_1");
		}
	});

	it("whoami returns err on 401", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(
				new Response(
					JSON.stringify({
						error: {
							code: "unauthorized",
							message: "Invalid API key.",
							requestId: "req_e",
						},
					}),
					{ status: 401 },
				),
			),
		);

		const client = new SocialFetchClient({ apiKey: "bad" });
		const result = await client.auth.whoami();

		expect(result.ok).toBe(false);
		if (!result.ok) {
			expect(result.error.kind).toBe("api");
			if (result.error.kind === "api") {
				expect(result.error.code).toBe("unauthorized");
				expect(result.error.requestId).toBe("req_e");
			}
		}
	});
});

import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

describe("SocialFetchBillingResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("getBalance hits /v1/balance", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { balance: 42 },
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

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.billing.getBalance();

		expect(result.ok).toBe(true);
		expect(fetchMock.mock.calls[0]?.[0]).toContain("/v1/balance");
		if (result.ok) {
			expect(result.value.data.balance).toBe(42);
		}
	});
});

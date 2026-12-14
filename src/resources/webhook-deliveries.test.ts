import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

describe("SocialFetchWebhookDeliveriesResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("redeliver POSTs /v1/webhook-deliveries/{id}/redeliver", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { attempt: 3 },
					meta: { requestId: "r", creditsCharged: 0, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.webhookDeliveries.redeliver("del_1");

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/webhook-deliveries/del_1/redeliver");
		expect(init.method).toBe("POST");
		if (result.ok) {
			expect(result.value.data.attempt).toBe(3);
		}
	});
});

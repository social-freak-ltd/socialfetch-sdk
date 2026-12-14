import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubClient() {
	const fetchImpl = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data: { lookupStatus: "not_found", company: null },
				meta: { requestId: "req_sdk", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	const client = new SocialFetchClient({
		apiKey: "sk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchImpl,
	});
	return { client, fetchImpl };
}

function calledUrl(fetchImpl: ReturnType<typeof vi.fn>): URL {
	return new URL(String(fetchImpl.mock.calls[0]?.[0]));
}

describe("SocialFetchEconomyResource", () => {
	it("calls GET /v1/economy/consumer-spend", async () => {
		const { client, fetchImpl } = stubClient();
		await client.economy.getConsumerSpend({
			country: "DE,FR",
			category: "total,transport",
			fromYear: 2020,
		});
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/economy/consumer-spend");
		expect(url.searchParams.get("country")).toBe("DE,FR");
		expect(url.searchParams.get("fromYear")).toBe("2020");
	});

	it("calls GET /v1/economy/tourism-spend", async () => {
		const { client, fetchImpl } = stubClient();
		await client.economy.getTourismSpend({
			country: "IT",
			purpose: "business",
		});
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/economy/tourism-spend");
		expect(url.searchParams.get("purpose")).toBe("business");
	});

	it("calls GET /v1/economy/government-spend", async () => {
		const { client, fetchImpl } = stubClient();
		await client.economy.getGovernmentSpend({ level: "county", state: "CA" });
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/economy/government-spend");
		expect(url.searchParams.get("level")).toBe("county");
	});

	it("calls GET /v1/economy/government-contracts", async () => {
		const { client, fetchImpl } = stubClient();
		await client.economy.searchGovernmentContracts({
			recipient: "Lockheed Martin",
			limit: 5,
		});
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/economy/government-contracts");
		expect(url.searchParams.get("recipient")).toBe("Lockheed Martin");
		expect(url.searchParams.get("limit")).toBe("5");
	});

	it("calls GET /v1/economy/imports", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.economy.getImports({ company: "Nike" });
		expect(result.ok).toBe(true);
		const url = calledUrl(fetchImpl);
		expect(url.pathname).toBe("/v1/economy/imports");
		expect(url.searchParams.get("company")).toBe("Nike");
	});
});

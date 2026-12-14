import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function clientWith() {
	const fetchImpl = vi.fn().mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found" },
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
	const lastUrl = () => new URL(String(fetchImpl.mock.calls.at(-1)?.[0]));
	return { client, lastUrl };
}

describe("SocialFetchGooglePlayResource", () => {
	it("getApp calls GET /v1/google-play/apps/{appId}", async () => {
		const { client, lastUrl } = clientWith();
		const result = await client.googlePlay.getApp({
			appId: "com.spotify.music",
			country: "gb",
		});
		expect(result.ok).toBe(true);
		expect(lastUrl().pathname).toBe("/v1/google-play/apps/com.spotify.music");
		expect(lastUrl().searchParams.get("country")).toBe("gb");
	});

	it("listReviews calls GET /v1/google-play/apps/{appId}/reviews", async () => {
		const { client, lastUrl } = clientWith();
		await client.googlePlay.listReviews({
			appId: "com.spotify.music",
			stars: 1,
			limit: 20,
		});
		expect(lastUrl().pathname).toBe(
			"/v1/google-play/apps/com.spotify.music/reviews",
		);
		expect(lastUrl().searchParams.get("stars")).toBe("1");
	});

	it("getDeveloper calls GET /v1/google-play/developers/{developerId}", async () => {
		const { client, lastUrl } = clientWith();
		await client.googlePlay.getDeveloper({ developerId: "Spotify AB" });
		expect(lastUrl().pathname).toBe("/v1/google-play/developers/Spotify%20AB");
	});

	it("searchApps calls GET /v1/google-play/apps/search", async () => {
		const { client, lastUrl } = clientWith();
		await client.googlePlay.searchApps({ query: "notes", price: "free" });
		expect(lastUrl().pathname).toBe("/v1/google-play/apps/search");
		expect(lastUrl().searchParams.get("query")).toBe("notes");
	});

	it("listSuggestions calls GET /v1/google-play/suggestions", async () => {
		const { client, lastUrl } = clientWith();
		await client.googlePlay.listSuggestions({ query: "spot" });
		expect(lastUrl().pathname).toBe("/v1/google-play/suggestions");
	});

	it("listCharts calls GET /v1/google-play/charts", async () => {
		const { client, lastUrl } = clientWith();
		await client.googlePlay.listCharts({ chart: "top-paid", category: "GAME" });
		expect(lastUrl().pathname).toBe("/v1/google-play/charts");
		expect(lastUrl().searchParams.get("category")).toBe("GAME");
	});

	it.each([
		["listCategories", "/v1/google-play/categories"],
		["listStorefronts", "/v1/google-play/storefronts"],
		["listLanguages", "/v1/google-play/languages"],
	] as const)("%s calls GET %s", async (method, path) => {
		const { client, lastUrl } = clientWith();
		await client.googlePlay[method]();
		expect(lastUrl().pathname).toBe(path);
	});
});

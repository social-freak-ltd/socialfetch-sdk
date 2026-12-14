import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubClient() {
	const fetchImpl = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data: { lookupStatus: "not_found" },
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

describe("SocialFetchLnkBioResource", () => {
	it("calls GET /v1/lnk-bio/profiles/{handle}", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.lnkBio.getProfile({
			handle: "sportsillustrated",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/lnk-bio/profiles/sportsillustrated");
		expect(url).not.toContain("handle=");
	});

	it("calls GET /v1/lnk-bio/profiles/{handle}/links with limit and cursor", async () => {
		const { client, fetchImpl } = stubClient();
		await client.lnkBio.listLinks({
			handle: "sportsillustrated",
			limit: 48,
			cursor: "eyJvIjo0OCwiZiI6InNwb3J0c2lsbHVzdHJhdGVkIn0",
		});
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/lnk-bio/profiles/sportsillustrated/links");
		expect(url).toContain("limit=48");
		expect(url).toContain("cursor=eyJvIjo0OCwiZiI6InNwb3J0c2lsbHVzdHJhdGVkIn0");
		expect(url).not.toContain("handle=");
	});

	it("calls GET /v1/lnk-bio/profiles/{handle}/links/search with the query", async () => {
		const { client, fetchImpl } = stubClient();
		await client.lnkBio.searchLinks({
			handle: "sportsillustrated",
			query: "draft",
		});
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/lnk-bio/profiles/sportsillustrated/links/search",
		);
		expect(url).toContain("query=draft");
		expect(url).not.toContain("handle=");
	});

	it("calls GET /v1/lnk-bio/profiles with limit and modifiedSince", async () => {
		const { client, fetchImpl } = stubClient();
		await client.lnkBio.listProfiles({
			limit: 500,
			modifiedSince: "2026-01-01T00:00:00Z",
		});
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/lnk-bio/profiles");
		expect(url).toContain("limit=500");
		expect(url).toContain("modifiedSince=2026-01-01");
	});
});

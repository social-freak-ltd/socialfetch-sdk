import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubClient() {
	const fetchImpl = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data: { lookupStatus: "not_found", job: null },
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

describe("SocialFetchXingResource", () => {
	it("calls GET /v1/xing/jobs/search with the filters", async () => {
		const { client, fetchImpl } = stubClient();
		await client.xing.searchJobs({
			query: "software engineer",
			location: "Berlin",
			remote: "hybrid",
		});
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/xing/jobs/search");
		expect(url).toMatch(/query=software(\+|%20)engineer/);
		expect(url).toContain("location=Berlin");
		expect(url).toContain("remote=hybrid");
	});

	it("calls GET /v1/xing/jobs/{jobId}", async () => {
		const { client, fetchImpl } = stubClient();
		const result = await client.xing.getJob({
			jobId: "berlin-senior-solution-engineer-159150774",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/xing/jobs/berlin-senior-solution-engineer-159150774",
		);
	});
});

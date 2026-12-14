import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch(data: unknown) {
	const fetchMock = vi.fn().mockResolvedValue(
		new Response(
			JSON.stringify({
				data,
				meta: { requestId: "req_1", creditsCharged: 1, version: "v1" },
			}),
			{ status: 200, headers: { "content-type": "application/json" } },
		),
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

function client() {
	return new SocialFetchClient({
		apiKey: "sfk_test",
		baseUrl: "https://api.example.com",
	});
}

describe("SocialFetchBehanceResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/behance/profiles/{username}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", profile: null });
		const result = await client().behance.getProfile({
			username: "chrisd3b8",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/behance/profiles/chrisd3b8");
	});

	it("calls GET /v1/behance/profiles/{username}/projects", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			username: "lina31",
			displayName: "Nur Adlina Noordin",
			projects: [],
			hasMore: false,
		});
		const result = await client().behance.listProfileProjects({
			username: "lina31",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/behance/profiles/lina31/projects");
		expect(url).not.toContain("username=");
	});

	it("calls GET /v1/behance/projects/{projectId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", project: null });
		const result = await client().behance.getProject({ projectId: 77359879 });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/behance/projects/77359879");
		expect(url).not.toContain("projectId=");
	});

	it("calls GET /v1/behance/tags/{tag}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			tag: null,
			isEmpty: true,
			projects: [],
		});
		const result = await client().behance.getTag({ tag: "2d-animation" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/behance/tags/2d-animation");
	});

	it("calls GET /v1/behance/freelance-briefs/{briefId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", brief: null });
		const result = await client().behance.getFreelanceBrief({
			briefId: 301549,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/behance/freelance-briefs/301549");
	});

	it("passes limit and cursor through GET /v1/behance/projects/recent", async () => {
		const fetchMock = stubFetch({
			projects: [],
			page: { hasMore: false, nextCursor: null },
		});
		const result = await client().behance.listProjectsRecent({
			limit: 5,
			cursor: "eyJvIjo1LCJmIjoicmVjZW50X3Byb2plY3RzOnYxIn0",
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/behance/projects/recent");
		expect(url).toContain("limit=5");
		expect(url).toContain("cursor=eyJvIjo1LCJmIjoicmVjZW50X3Byb2plY3RzOnYxIn0");
	});

	it("passes limit through GET /v1/behance/freelance-briefs", async () => {
		const fetchMock = stubFetch({
			briefs: [],
			page: { hasMore: false, nextCursor: null },
		});
		const result = await client().behance.listFreelanceBriefs({ limit: 5 });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/behance/freelance-briefs");
		expect(url).toContain("limit=5");
	});

	it("passes limit through GET /v1/behance/tags", async () => {
		const fetchMock = stubFetch({
			tags: [],
			page: { hasMore: false, nextCursor: null },
		});
		const result = await client().behance.listTags({ limit: 5 });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/behance/tags");
		expect(url).toContain("limit=5");
	});

	it("calls GET /v1/behance/projects/featured with no query", async () => {
		const fetchMock = stubFetch({ projects: [] });
		const result = await client().behance.listFeatured();
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/behance/projects/featured");
		expect(url).not.toContain("?");
	});
});

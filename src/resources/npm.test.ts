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
	return new SocialFetchClient({ apiKey: "sfk_test" });
}

describe("SocialFetchNpmResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/npm/package with the package name", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", package: null });
		const result = await client().npm.getPackage({ name: "express" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/package");
		expect(url).toContain("name=express");
	});

	it("calls GET /v1/npm/package/details with the package name", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", package: null });
		const result = await client().npm.getPackageDetails({ name: "express" });
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/package/details");
		expect(url).toContain("name=express");
	});

	it("calls GET /v1/npm/package/versions with the limit", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			versions: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().npm.listVersions({ name: "express", limit: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/package/versions");
		expect(url).toContain("limit=2");
	});

	it("calls GET /v1/npm/package/version with the version", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", version: null });
		await client().npm.getVersion({ name: "express", version: "5.3.0" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/package/version");
		expect(url).toContain("version=5.3.0");
	});

	it("calls GET /v1/npm/package/downloads with the period", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", total: 1 });
		await client().npm.getDownloads({
			name: "express",
			period: "last-week",
			granularity: "total",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/package/downloads");
		expect(url).toContain("period=last-week");
		expect(url).toContain("granularity=total");
	});

	it("calls GET /v1/npm/package/downloads/versions with the name", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", downloads: {} });
		await client().npm.getVersionDownloads({ name: "express" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/package/downloads/versions");
		expect(url).toContain("name=express");
	});

	it("calls GET /v1/npm/packages/downloads with several names", async () => {
		const fetchMock = stubFetch({ results: [], summary: {} });
		await client().npm.getPackagesDownloads({
			names: ["express", "react"],
			period: "last-week",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/packages/downloads");
		expect(url).toContain("period=last-week");
		expect(url).toContain("express");
	});

	it("calls GET /v1/npm/package/advisories with the version", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			advisories: [],
		});
		await client().npm.listAdvisories({
			name: "lodash",
			version: "4.17.15",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/package/advisories");
		expect(url).toContain("name=lodash");
		expect(url).toContain("version=4.17.15");
	});

	it("calls GET /v1/npm/package/provenance with the version", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			attestations: [],
		});
		await client().npm.getProvenance({
			name: "express",
			version: "5.3.0",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/package/provenance");
		expect(url).toContain("version=5.3.0");
	});

	it("calls GET /v1/npm/package/dependents with the page", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			dependents: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().npm.listDependents({ name: "express", page: 1 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/package/dependents");
		expect(url).toContain("page=1");
	});

	it("calls GET /v1/npm/packages/search with the query", async () => {
		const fetchMock = stubFetch({ results: [], total: 0 });
		await client().npm.search({ query: "react", limit: 2 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/packages/search");
		expect(url).toContain("query=react");
		expect(url).toContain("limit=2");
	});

	it("calls GET /v1/npm/user with the username", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", user: null });
		await client().npm.getUser({ username: "sindresorhus" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/user");
		expect(url).toContain("username=sindresorhus");
	});

	it("calls GET /v1/npm/user/packages with the page", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			packages: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().npm.listUserPackages({
			username: "sindresorhus",
			page: 1,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/user/packages");
		expect(url).toContain("username=sindresorhus");
		expect(url).toContain("page=1");
	});

	it("calls GET /v1/npm/org with the org name", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", org: null });
		await client().npm.getOrg({ name: "babel" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/org");
		expect(url).toContain("name=babel");
	});

	it("calls GET /v1/npm/org/packages with the page", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			packages: [],
			page: { hasMore: false, nextCursor: null },
		});
		await client().npm.listOrgPackages({ name: "babel", page: 1 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/org/packages");
		expect(url).toContain("name=babel");
		expect(url).toContain("page=1");
	});

	it("calls GET /v1/npm/registry/packages with the start key", async () => {
		const fetchMock = stubFetch({ packages: [], total: 0 });
		await client().npm.listRegistryPackages({
			after: "express",
			limit: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/registry/packages");
		expect(url).toContain("after=express");
		expect(url).toContain("limit=2");
	});

	it("calls GET /v1/npm/registry/changes with the sequence", async () => {
		const fetchMock = stubFetch({ changes: [], lastSeq: 1 });
		await client().npm.listRegistryChanges({
			since: 141000000,
			limit: 2,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/registry/changes");
		expect(url).toContain("since=141000000");
		expect(url).toContain("limit=2");
	});

	it("calls GET /v1/npm/registry/recent with no query", async () => {
		const fetchMock = stubFetch({ items: [], count: 0 });
		const result = await client().npm.listRegistryRecent();
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/npm/registry/recent");
		expect(url).not.toContain("?");
	});
});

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

describe("SocialFetchDribbbleResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/dribbble/profiles/{handle}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", profile: null });
		await client().dribbble.getProfile({ handle: "simplebits" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/profiles/simplebits");
		expect(url).not.toContain("handle=");
	});

	it("pages and sorts GET /v1/dribbble/profiles/{handle}/shots", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			shots: [],
			page: {},
		});
		await client().dribbble.listProfileShots({
			handle: "simplebits",
			page: 2,
			sort: "popular",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/profiles/simplebits/shots");
		expect(url).toContain("page=2");
		expect(url).toContain("sort=popular");
	});

	it("calls GET /v1/dribbble/profiles/{handle}/collections", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			collections: [],
			page: {},
		});
		await client().dribbble.listProfileCollections({
			handle: "simplebits",
			page: 1,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/profiles/simplebits/collections");
		expect(url).toContain("page=1");
	});

	it("puts handle and collectionId into GET /v1/dribbble/profiles/{handle}/collections/{collectionId}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			collection: null,
			page: {},
		});
		await client().dribbble.getCollection({
			handle: "simplebits",
			collectionId: "4582-Data-Viz",
			page: 1,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/dribbble/profiles/simplebits/collections/4582-Data-Viz",
		);
		expect(url).toContain("page=1");
	});

	it("calls GET /v1/dribbble/profiles/{handle}/services", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			services: [],
		});
		await client().dribbble.listProfileServices({ handle: "Tubik" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/profiles/Tubik/services");
	});

	it("sorts and pages GET /v1/dribbble/profiles/{handle}/members", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			totalCount: null,
			members: [],
			page: {},
		});
		await client().dribbble.listProfileMembers({
			handle: "dribbble",
			sort: "trending",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/profiles/dribbble/members");
		expect(url).toContain("sort=trending");
	});

	it("calls GET /v1/dribbble/profiles/{handle}/reviews", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			rating: null,
			ratingCount: null,
			reviews: [],
			reviewsComplete: false,
		});
		await client().dribbble.getProfileReviews({ handle: "Tubik" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/profiles/Tubik/reviews");
	});

	it("calls GET /v1/dribbble/profiles/{handle}/articles", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			articles: [],
		});
		await client().dribbble.listProfileArticles({ handle: "simplebits" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/profiles/simplebits/articles");
	});

	it("calls GET /v1/dribbble/services/{serviceId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", service: null });
		await client().dribbble.getService({
			serviceId: "165194-High-Converting-Landing-Page-Design",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/dribbble/services/165194-High-Converting-Landing-Page-Design",
		);
	});

	it("passes filters to GET /v1/dribbble/services/search", async () => {
		const fetchMock = stubFetch({ services: [], total: null, page: {} });
		await client().dribbble.searchServices({
			query: "logo",
			budgetMin: 1000,
			budgetMax: 5000,
			proOnly: true,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/services/search");
		expect(url).toContain("query=logo");
		expect(url).toContain("budgetMin=1000");
		expect(url).toContain("budgetMax=5000");
		expect(url).toContain("proOnly=true");
	});

	it("passes filters to GET /v1/dribbble/designers/search", async () => {
		const fetchMock = stubFetch({ designers: [], total: null, page: {} });
		await client().dribbble.searchDesigners({
			query: "mobile app",
			availableForWork: true,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/designers/search");
		expect(url).toContain("query=mobile+app");
		expect(url).toContain("availableForWork=true");
	});

	it("passes filters to GET /v1/dribbble/jobs/search", async () => {
		const fetchMock = stubFetch({ jobs: [], page: {} });
		await client().dribbble.searchJobs({
			query: "designer",
			fulltime: true,
			page: 1,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/jobs/search");
		expect(url).toContain("query=designer");
		expect(url).toContain("fulltime=true");
		expect(url).toContain("page=1");
	});

	it("calls GET /v1/dribbble/jobs/{jobId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", job: null });
		await client().dribbble.getJob({ jobId: "183719-Graphic-Designer" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/jobs/183719-Graphic-Designer");
	});

	it("passes the category and page to GET /v1/dribbble/stories", async () => {
		const fetchMock = stubFetch({ stories: [], page: {} });
		await client().dribbble.listStories({ category: "design", page: 1 });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/stories");
		expect(url).toContain("category=design");
		expect(url).toContain("page=1");
	});

	it("encodes the date path in GET /v1/dribbble/stories/{slug}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", story: null });
		await client().dribbble.getStory({
			slug: "2026/10/31/ai-and-robotics-branding",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/dribbble/stories/2026%2F10%2F31%2Fai-and-robotics-branding",
		);
	});
	it("calls GET /v1/dribbble/briefs with filters", async () => {
		const fetchMock = stubFetch({ briefs: [] });
		await client().dribbble.searchBriefs({
			categories: "branding",
			timeline: "few_weeks",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/briefs?");
		expect(url).toContain("categories=branding");
		expect(url).toContain("timeline=few_weeks");
	});

	it("calls GET /v1/dribbble/briefs/{briefId}", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", brief: null });
		await client().dribbble.getBrief({ briefId: "160006" });
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/dribbble/briefs/160006");
		expect(url).not.toContain("briefId=");
	});
});

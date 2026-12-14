import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const minimalCompanyPostsJson = {
	data: {
		lookupStatus: "found" as const,
		posts: [],
		page: {
			currentPage: 1,
			nextPage: null,
			hasMore: false,
			maxPage: 7,
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

const minimalLinkedInProfileBatchJson = {
	data: {
		results: [
			{
				url: "https://www.linkedin.com/in/h/",
				lookupStatus: "found",
				error: null,
				profile: {
					platform: "linkedin",
					handle: "h",
					displayName: "D",
					bio: null,
					avatarUrl: null,
					profileUrl: "https://www.linkedin.com/in/h/",
					location: null,
				},
				metrics: {
					followers: 1,
					connections: null,
					recommendationsCount: null,
				},
				activity: [],
				posts: [],
				relatedProfiles: [],
			},
		],
		summary: {
			requestedUrls: 1,
			found: 1,
			notFound: 0,
			errored: 0,
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 2,
		version: "v1",
	},
};

const minimalLinkedInOrganizationBatchJson = {
	data: {
		results: [
			{
				url: "https://www.linkedin.com/school/uxdesigninstitute/",
				lookupStatus: "found",
				error: null,
				organization: {
					platform: "linkedin",
					pageType: "school",
					id: "3208135",
					slug: "uxdesigninstitute",
					name: "UX Design Institute",
					pageUrl: "https://www.linkedin.com/school/uxdesigninstitute/",
					about: null,
					slogan: null,
					website: null,
					websiteDomain: null,
					logoUrl: null,
					coverImageUrl: null,
					industries: null,
					specialties: [],
					organizationType: null,
					employeeRange: null,
					foundedYear: null,
					headquarters: null,
					countryCode: null,
					crunchbaseUrl: null,
				},
				metrics: { followers: 1, employeesOnLinkedIn: null, alumni: null },
				locations: [],
				featuredEmployees: [],
				similarOrganizations: [],
				affiliatedOrganizations: [],
				recentPosts: [],
			},
		],
		summary: {
			requestedUrls: 1,
			found: 1,
			notFound: 0,
			errored: 0,
		},
	},
	meta: {
		requestId: "r",
		creditsCharged: 2,
		version: "v1",
	},
};

const minimalLinkedInCompanyJson = {
	data: {
		lookupStatus: "found",
		company: {
			platform: "linkedin",
			id: "1",
			handle: "shopify",
			name: "Shopify",
			companyUrl: "https://www.linkedin.com/company/shopify/",
			description: null,
			slogan: null,
			website: null,
			logoUrl: null,
			coverImageUrl: null,
			industry: null,
			companyType: null,
			foundedYear: null,
			headquarters: null,
			employeeRange: null,
			specialties: [],
			location: null,
		},
		metrics: null,
		similarCompanies: [],
		featuredEmployees: [],
		recentPosts: [],
		funding: null,
	},
	meta: {
		requestId: "r",
		creditsCharged: 1,
		version: "v1",
	},
};

describe("SocialFetchLinkedInResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	const minimalPostJson = {
		data: {
			lookupStatus: "found",
			post: {
				contentType: "post",
				url: "https://www.linkedin.com/posts/example",
				title: null,
				headline: null,
				description: "Hi",
				publishedAt: "2026-01-01T00:00:00.000Z",
			},
			author: null,
			metrics: { reactions: 1, comments: 0 },
			comments: [],
			relatedArticles: [],
		},
		meta: { requestId: "r", creditsCharged: 1, version: "v1" },
	};

	it("getCompany passes url as query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalLinkedInCompanyJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const url = "https://www.linkedin.com/company/shopify/?trk=foo";
		const result = await client.linkedin.getCompany({ url });

		expect(result.ok).toBe(true);
		const reqUrl = fetchMock.mock.calls[0]?.[0] as string;
		expect(reqUrl).toContain("/v1/linkedin/companies");
		expect(reqUrl).toContain(encodeURIComponent(url));
	});

	it("getOrganizations passes repeated url query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalLinkedInOrganizationBatchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const orgUrl = "https://www.linkedin.com/school/uxdesigninstitute/";
		const result = await client.linkedin.v1.getOrganizations({
			urls: [orgUrl],
		});

		expect(result.ok).toBe(true);
		const rawUrl = fetchMock.mock.calls[0]?.[0] as string;
		const url = new URL(rawUrl);
		expect(url.pathname).toBe("/v1/linkedin/organizations");
		expect(url.searchParams.get("url")).toBe(orgUrl);
	});

	it("getOrganization sends one url and unwraps the first result", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalLinkedInOrganizationBatchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const orgUrl = "https://www.linkedin.com/school/uxdesigninstitute/";
		const result = await client.linkedin.v1.getOrganization({ url: orgUrl });

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("found");
		expect(result.value.data.organization?.slug).toBe("uxdesigninstitute");
		expect(result.value.meta.creditsCharged).toBe(2);
	});

	it("getProfiles passes repeated url query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalLinkedInProfileBatchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const profileUrl = "https://www.linkedin.com/in/user%40name/";
		const result = await client.linkedin.v1.getProfiles({ urls: [profileUrl] });

		expect(result.ok).toBe(true);
		const rawUrl = fetchMock.mock.calls[0]?.[0] as string;
		const url = new URL(rawUrl);
		expect(url.pathname).toBe("/v1/linkedin/profiles");
		expect(url.searchParams.get("url")).toBe(profileUrl);
	});

	it("getProfile sends one url and unwraps the first result", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalLinkedInProfileBatchJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const profileUrl = "https://www.linkedin.com/in/h/";
		const result = await client.linkedin.v1.getProfile({ url: profileUrl });

		expect(result.ok).toBe(true);
		if (!result.ok) return;
		expect(result.value.data.lookupStatus).toBe("found");
		expect(result.value.data.profile?.handle).toBe("h");
		expect(result.value.meta.creditsCharged).toBe(2);
	});

	it("listCompanyPosts sends url and optional page as query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify(minimalCompanyPostsJson), {
				status: 200,
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const companyUrl = "https://www.linkedin.com/company/example-corp/?trk=foo";
		const result = await client.linkedin.listCompanyPosts({
			url: companyUrl,
			page: 2,
		});

		expect(result.ok).toBe(true);
		const rawUrl = fetchMock.mock.calls[0]?.[0] as string;
		const url = new URL(rawUrl);
		expect(url.pathname).toBe("/v1/linkedin/companies/posts");
		expect(url.searchParams.get("url")).toBe(companyUrl);
		expect(url.searchParams.get("page")).toBe("2");
	});

	it("searchPeople calls people search route with query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						people: [],
						summary: { returned: 0 },
					},
					meta: { requestId: "r", creditsCharged: 2, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.linkedin.v1.searchPeople({
			firstName: "Marc",
		});

		expect(result.ok).toBe(true);
		const rawUrl = fetchMock.mock.calls[0]?.[0] as string;
		const url = new URL(rawUrl);
		expect(url.pathname).toBe("/v1/linkedin/people/search");
		expect(url.searchParams.get("url")).toBeNull();
		expect(url.searchParams.get("firstName")).toBe("Marc");
	});

	it("searchPosts calls posts search route with query params", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						query: "ai agents",
						posts: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.linkedin.searchPosts({
			query: "ai agents",
			datePosted: "last-week",
		});

		expect(result.ok).toBe(true);
		const rawUrl = fetchMock.mock.calls[0]?.[0] as string;
		const url = new URL(rawUrl);
		expect(url.pathname).toBe("/v1/linkedin/posts/search");
		expect(url.searchParams.get("query")).toBe("ai agents");
		expect(url.searchParams.get("datePosted")).toBe("last-week");
	});

	it("getJob returns invalid_response when batch has no results", async () => {
		const jobUrl = "https://www.linkedin.com/jobs/view/example-1/";
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						results: [],
						summary: {
							requestedUrls: 0,
							found: 0,
							notFound: 0,
							errored: 0,
						},
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.linkedin.v1.getJob({ url: jobUrl });

		expect(result.ok).toBe(false);
		if (result.ok) return;
		expect(result.error.code).toBe("invalid_response");
	});

	it("getJobs passes repeated url query params", async () => {
		const jobUrl = "https://www.linkedin.com/jobs/view/example-1/";
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						results: [
							{
								url: jobUrl,
								lookupStatus: "found",
								error: null,
								job: { title: "Engineer", url: jobUrl },
							},
						],
						summary: {
							requestedUrls: 1,
							found: 1,
							notFound: 0,
							errored: 0,
						},
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.linkedin.v1.getJobs({ urls: [jobUrl] });

		expect(result.ok).toBe(true);
		const rawUrl = fetchMock.mock.calls[0]?.[0] as string;
		const url = new URL(rawUrl);
		expect(url.pathname).toBe("/v1/linkedin/jobs");
		expect(url.searchParams.get("url")).toBe(jobUrl);
	});

	it("getPost passes url query", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(
				new Response(JSON.stringify(minimalPostJson), { status: 200 }),
			);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const postUrl = "https://www.linkedin.com/posts/example-activity-1";
		const result = await client.linkedin.getPost({ url: postUrl });

		expect(result.ok).toBe(true);
		const rawUrl = fetchMock.mock.calls[0]?.[0] as string;
		const url = new URL(rawUrl);
		expect(url.pathname).toBe("/v1/linkedin/posts");
		expect(url.searchParams.get("url")).toBe(postUrl);
	});

	it("getPostTranscript sends url as query param", async () => {
		const postUrl =
			"https://www.linkedin.com/posts/artificial-analysis_gemini-35-flash-is-a-step-forward-for-google-activity-7465082408409870337-4Pm-";
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "found",
						post: { url: postUrl },
						transcript: "hello",
					},
					meta: {
						requestId: "r",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.linkedin.getPostTranscript({ url: postUrl });

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/linkedin/posts/transcript");
		expect(url.searchParams.get("url")).toBe(postUrl);
	});

	it("searchAdLibraryAds calls ad library search with company", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						ads: [],
						page: { nextCursor: null, hasMore: false, totalResults: 0 },
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.linkedin.searchAdLibraryAds({
			company: "microsoft",
		});

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/linkedin/ad-library/ads/search");
		expect(url.searchParams.get("company")).toBe("microsoft");
	});

	it("getAdLibraryAd passes adId query", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found", ad: { id: "664291126" } },
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.linkedin.getAdLibraryAd({ adId: "664291126" });

		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/linkedin/ad-library/ads");
		expect(url.searchParams.get("adId")).toBe("664291126");
	});

	it("default LinkedIn methods call v2 routes", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(new Response(JSON.stringify({}), { status: 200 }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.linkedin.getProfile({ handle: "ryanroslansky" });
		await client.linkedin.getProfiles({
			url: ["https://www.linkedin.com/in/ryanroslansky/"],
		});
		await client.linkedin.searchPeople({ keyword: "engineer" });
		await client.linkedin.getJob({ jobId: "4468687278" });

		expect(fetchMock).toHaveBeenCalledTimes(4);
		const paths = fetchMock.mock.calls.map(
			([url]) => new URL(url as string).pathname,
		);
		expect(paths).toEqual([
			"/v2/linkedin/profiles",
			"/v2/linkedin/profiles/batch",
			"/v2/linkedin/people/search",
			"/v2/linkedin/jobs/4468687278",
		]);
	});

	it("exposes every generated LinkedIn v2 route through typed v2 resources", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(new Response(JSON.stringify({}), { status: 200 }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const v2 = client.linkedin.v2;
		const paramsFor = (method: string): object => {
			if (method.includes("Activity")) return { activityId: "activity id" };
			if (
				[
					"getJob",
					"getHiringTeam",
					"getRelatedJobs",
					"getSimilarJobs",
				].includes(method)
			)
				return { jobId: "job id" };
			if (method === "getOrganization") return { id: "1441" };
			if (method === "getOrganizationJobs") return { organizationIds: "1441" };
			if (
				method.startsWith("getOrganization") ||
				method === "getAffiliatedOrganizations" ||
				method === "getSimilarOrganizations"
			)
				return { organizationId: "organization id" };
			if (
				[
					"getProfileComments",
					"getEmploymentHistory",
					"getInterests",
					"getProfilePosts",
					"getRecommendations",
					"getSimilarPeople",
				].includes(method)
			)
				return { entityId: "person id" };
			if (method === "getProfile") return { handle: "person handle" };
			if (method === "resolvePerson") return { handle: "person handle" };
			if (method === "resolveOrganization") return { slug: "stripe" };
			if (method === "searchPeople") return { keyword: "engineer" };
			if (method === "searchOrganizations") return { keyword: "stripe" };
			if (method === "searchJobs") return { keyword: "engineer" };
			if (method === "getGroup" || method === "getGroupPosts")
				return { groupId: "1898033" };
			if (method === "getProfileReactions") return { entityId: "person id" };
			if (method === "getCommentReplies")
				return {
					url: "urn:li:comment:(activity:7510310093402329088,7510325550390026240)",
				};
			if (method === "getProfileContact" || method === "getProfileFeatured")
				return { handle: "williamhgates" };
			if (method === "searchSchools") return { keyword: "stanford" };
			if (method === "searchLocations") return { keyword: "London" };
			if (method === "findProfileEmail")
				return { url: "https://www.linkedin.com/in/satyanadella/" };
			if (method === "findProfilePhones")
				return { url: "https://www.linkedin.com/in/ryanroslansky/" };
			if (["getJobs", "getOrganizations", "getProfiles"].includes(method))
				return {
					url: [
						"https://www.linkedin.com/in/a",
						"https://www.linkedin.com/in/b",
					],
				};
			return {};
		};
		const invoke = async (resource: object, method: string) => {
			const call = (
				resource as Record<string, (params: never) => Promise<unknown>>
			)[method];
			if (!call) throw new Error(`Missing v2 route method: ${method}`);
			await call.call(resource, paramsFor(method) as never);
		};
		const methods = Object.getOwnPropertyNames(
			Object.getPrototypeOf(v2),
		).filter((name) => name !== "constructor");

		// The 37 catalog routes, and the email and phone lookups beside them.
		expect(methods).toHaveLength(39);
		for (const method of methods) await invoke(v2, method);
		expect(fetchMock).toHaveBeenCalledTimes(39);

		const paths = fetchMock.mock.calls.map(
			([url]) => new URL(url as string).pathname,
		);
		expect(paths).toContain("/v2/linkedin/profiles");
		expect(paths).toContain("/v2/linkedin/profiles/batch");
		expect(paths).toContain("/v2/linkedin/organizations");
		expect(paths).toContain("/v2/linkedin/people/resolve");
		expect(paths).toContain("/v2/linkedin/people/search");
		expect(paths).toContain("/v2/linkedin/jobs/search");
		expect(paths).toContain("/v2/linkedin/jobs/batch");
		expect(paths).toContain("/v2/linkedin/organizations/search");
		expect(paths).toContain("/v2/linkedin/organizations/jobs");
		expect(paths).toContain("/v2/linkedin/groups/1898033");
		expect(paths).toContain("/v2/linkedin/groups/1898033/posts");
		expect(paths).toContain("/v2/linkedin/comments/replies");
		expect(paths).toContain("/v2/linkedin/profiles/contact");
		expect(paths).toContain("/v2/linkedin/profiles/featured");
		expect(paths).toContain("/v2/linkedin/schools/search");
		expect(paths).toContain("/v2/linkedin/locations/search");

		const byPath = new Map(
			fetchMock.mock.calls.map(([url]) => {
				const parsed = new URL(url as string);
				return [parsed.pathname, parsed];
			}),
		);
		expect(
			byPath.get("/v2/linkedin/people/resolve")?.searchParams.get("handle"),
		).toBe("person handle");
		expect(
			byPath.get("/v2/linkedin/profiles/email")?.searchParams.get("url"),
		).toBe("https://www.linkedin.com/in/satyanadella/");
		expect(
			byPath.get("/v2/linkedin/profiles/phones")?.searchParams.get("url"),
		).toBe("https://www.linkedin.com/in/ryanroslansky/");
		expect(
			byPath.get("/v2/linkedin/people/search")?.searchParams.get("keyword"),
		).toBe("engineer");
		expect(
			byPath.get("/v2/linkedin/jobs/search")?.searchParams.get("keyword"),
		).toBe("engineer");
		expect(
			byPath
				.get("/v2/linkedin/organizations/search")
				?.searchParams.get("keyword"),
		).toBe("stripe");
		expect(
			byPath.get("/v2/linkedin/jobs/batch")?.searchParams.getAll("url"),
		).toEqual([
			"https://www.linkedin.com/in/a",
			"https://www.linkedin.com/in/b",
		]);
	});

	it("serializes v2 repeated URL query values", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(new Response(JSON.stringify({}), { status: 200 }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.linkedin.v2.getProfiles({
			url: [
				"https://www.linkedin.com/in/first",
				"https://www.linkedin.com/in/second",
			],
		});

		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v2/linkedin/profiles/batch");
		expect(url.searchParams.getAll("url")).toEqual([
			"https://www.linkedin.com/in/first",
			"https://www.linkedin.com/in/second",
		]);
	});
});

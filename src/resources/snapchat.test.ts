import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";
import {
	GET_v1_snapchat_profiles_handle,
	GET_v1_snapchat_spotlights,
	GET_v1_snapchat_spotlights_comments,
	sdkOperationList,
} from "../generated/operation-registry.generated.js";

const SPOTLIGHT_URL =
	"https://www.snapchat.com/spotlight/W7_EDlXWTBiXAEEniNoMPwAAYb3djZ3FqY2VhAZXDhShdAZXDhPWfAAAAAQ";

const meta = { requestId: "r", creditsCharged: 1, version: "v1" };

function stubFetch(body: unknown, status = 200) {
	const fetchMock = vi
		.fn()
		.mockResolvedValue(new Response(JSON.stringify(body), { status }));
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

describe("SocialFetchSnapchatResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("registers the Snapchat operations", () => {
		const keys = sdkOperationList.map((op) => op.operationKey);
		expect(keys).toContain("GET /v1/snapchat/profiles/{handle}");
		expect(keys).toContain("GET /v1/snapchat/spotlights");
		expect(keys).toContain("GET /v1/snapchat/spotlights/comments");
		expect(GET_v1_snapchat_profiles_handle.method).toBe("GET");
		expect(GET_v1_snapchat_spotlights.method).toBe("GET");
		expect(GET_v1_snapchat_spotlights_comments.method).toBe("GET");
	});

	it("getProfile builds the path from the handle", async () => {
		const fetchMock = stubFetch({
			data: {
				lookupStatus: "not_found",
				profile: null,
				metrics: null,
				spotlights: [],
				spotlightHighlights: [],
				curatedHighlights: [],
				story: null,
				relatedAccounts: [],
			},
			meta,
		});

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.snapchat.getProfile({ handle: "jack.scalise" });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/snapchat/profiles/jack.scalise");
	});

	it("getSpotlight sends the url query", async () => {
		const fetchMock = stubFetch({
			data: { lookupStatus: "not_found", spotlight: null },
			meta,
		});

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.snapchat.getSpotlight({ url: SPOTLIGHT_URL });

		expect(result.ok).toBe(true);
		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/snapchat/spotlights");
		expect(url).toContain(`url=${encodeURIComponent(SPOTLIGHT_URL)}`);
	});

	it("listSpotlightComments sends url and cursor", async () => {
		const fetchMock = stubFetch({
			data: {
				lookupStatus: "found",
				spotlight: null,
				comments: [],
				page: { hasMore: false, nextCursor: null },
			},
			meta,
		});

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.snapchat.listSpotlightComments({
			url: SPOTLIGHT_URL,
			cursor: "abc",
		});

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).toContain("/v1/snapchat/spotlights/comments");
		expect(url).toContain("cursor=abc");
	});

	it("listSpotlightComments omits the cursor on the first page", async () => {
		const fetchMock = stubFetch({
			data: {
				lookupStatus: "found",
				spotlight: null,
				comments: [],
				page: { hasMore: false, nextCursor: null },
			},
			meta,
		});

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.snapchat.listSpotlightComments({ url: SPOTLIGHT_URL });

		const url = fetchMock.mock.calls[0]?.[0] as string;
		expect(url).not.toContain("cursor=");
	});

	it("returns Result.err on an API failure", async () => {
		stubFetch(
			{
				error: {
					code: "lookup_failed",
					message: "Could not complete this lookup.",
					requestId: "r",
				},
			},
			502,
		);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.snapchat.getProfile({ handle: "jack.scalise" });

		expect(result.ok).toBe(false);
	});
});

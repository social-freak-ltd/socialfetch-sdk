import { describe, expect, it, vi } from "vitest";
import { SocialFetchClient } from "../client.js";
import {
	GET_v1_pinterest_boards_pins,
	GET_v1_pinterest_pins,
	GET_v1_pinterest_profiles_handle_boards,
	GET_v1_pinterest_search,
} from "../generated/operation-registry.generated.js";

describe("SocialFetchPinterestResource", () => {
	it("exposes generated operation registry entries", () => {
		expect(GET_v1_pinterest_search.path).toBe("/v1/pinterest/search");
		expect(GET_v1_pinterest_pins.path).toBe("/v1/pinterest/pins");
		expect(GET_v1_pinterest_profiles_handle_boards.path).toBe(
			"/v1/pinterest/profiles/{handle}/boards",
		);
		expect(GET_v1_pinterest_boards_pins.path).toBe("/v1/pinterest/boards/pins");
	});

	it("mounts pinterest on SocialFetchClient", () => {
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		expect(typeof client.pinterest.searchPins).toBe("function");
		expect(typeof client.pinterest.getPin).toBe("function");
		expect(typeof client.pinterest.listProfileBoards).toBe("function");
		expect(typeof client.pinterest.listBoardPins).toBe("function");
	});

	it("getProfile puts the handle in the path", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", profile: null, metrics: null },
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.pinterest.getProfile({ handle: "target" });
		expect(result.ok && result.value.data.lookupStatus).toBe("not_found");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/pinterest/profiles/target");
		vi.unstubAllGlobals();
	});

	it("listProfilePins puts the handle in the path and sends feed and cursor", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: {
						lookupStatus: "private",
						pins: [],
						page: { nextCursor: null, hasMore: false },
					},
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.pinterest.listProfilePins({
			handle: "etsy",
			feed: "created",
			cursor: "i1.abc",
		});
		expect(result.ok && result.value.data.lookupStatus).toBe("private");
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/pinterest/profiles/etsy/pins");
		expect(url.searchParams.get("feed")).toBe("created");
		expect(url.searchParams.get("cursor")).toBe("i1.abc");
		vi.unstubAllGlobals();
	});

	it("getTopic sends url to /v1/pinterest/topics", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "not_found", topic: null },
					meta: { requestId: "r", creditsCharged: 1, version: "v1" },
				}),
				{ status: 200 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const topicUrl = "https://www.pinterest.com/ideas/home-decor/935249274030/";
		const result = await client.pinterest.getTopic({ url: topicUrl });
		expect(result.ok).toBe(true);
		const url = new URL(fetchMock.mock.calls[0]?.[0] as string);
		expect(url.pathname).toBe("/v1/pinterest/topics");
		expect(url.searchParams.get("url")).toBe(topicUrl);
		vi.unstubAllGlobals();
	});
});

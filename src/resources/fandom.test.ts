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

describe("SocialFetchFandomResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("calls GET /v1/fandom/wikis/{wiki}/page with the title as a query param", async () => {
		const fetchMock = stubFetch({ lookupStatus: "found", page: null });
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		const result = await client.fandom.getPage({
			wiki: "fortnite",
			title: "Peely",
			includeHtml: true,
		});
		expect(result.ok).toBe(true);
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/fandom/wikis/fortnite/page");
		expect(url).toContain("title=Peely");
		expect(url).toContain("includeHtml=true");
		expect(url).not.toContain("wiki=");
	});

	it("puts both path params into GET /v1/fandom/wikis/{wiki}/discussions/{threadId}", async () => {
		const fetchMock = stubFetch({
			lookupStatus: "found",
			thread: null,
			replies: [],
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.fandom.getDiscussionThread({
			wiki: "blox-fruits",
			threadId: "4400000000000634043",
			limit: 50,
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain(
			"/v1/fandom/wikis/blox-fruits/discussions/4400000000000634043",
		);
		expect(url).toContain("limit=50");
	});

	it("passes cursors and filters through GET /v1/fandom/wikis/{wiki}/activity", async () => {
		const fetchMock = stubFetch({
			posts: [],
			page: { hasMore: false, nextCursor: null },
		});
		const client = new SocialFetchClient({ apiKey: "sfk_test" });
		await client.fandom.listActivity({
			wiki: "roblox",
			type: "article_comment",
			since: "2026-10-20T00:00:00Z",
			cursor: "eyJuIjoxfQ",
		});
		const url = String(fetchMock.mock.calls[0]?.[0]);
		expect(url).toContain("/v1/fandom/wikis/roblox/activity");
		expect(url).toContain("type=article_comment");
		expect(url).toContain("cursor=eyJuIjoxfQ");
	});
});

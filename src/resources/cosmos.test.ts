import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

function stubFetch() {
	return vi.fn(
		async () =>
			new Response(JSON.stringify({ data: {}, meta: { requestId: "req_1" } }), {
				status: 200,
				headers: { "content-type": "application/json" },
			}),
	);
}

function clientWith(fetchMock: ReturnType<typeof stubFetch>) {
	return new SocialFetchClient({
		apiKey: "sfk_test",
		baseUrl: "https://api.example.com",
		fetch: fetchMock as unknown as typeof fetch,
	});
}

function requestUrl(fetchMock: ReturnType<typeof stubFetch>): URL {
	return new URL(String(fetchMock.mock.calls[0]?.[0]));
}

describe("SocialFetchCosmosResource", () => {
	it("getProfile calls GET /v1/cosmos/profiles/joris.kahl", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).cosmos.getProfile({
			handle: "joris.kahl",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/cosmos/profiles/joris.kahl");
	});

	it("listProfilePosts calls GET /v1/cosmos/profiles/joris.kahl/posts", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).cosmos.listProfilePosts({
			handle: "joris.kahl",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/cosmos/profiles/joris.kahl/posts");
	});

	it("listProfileCollections calls GET /v1/cosmos/profiles/joris.kahl/collections", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).cosmos.listProfileCollections({
			handle: "joris.kahl",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/cosmos/profiles/joris.kahl/collections");
	});

	it("getPost calls GET /v1/cosmos/posts", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).cosmos.getPost({
			url: "https://www.cosmos.so/e/547956585",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/cosmos/posts");
		expect(url.searchParams.get("url")).toBe(
			"https://www.cosmos.so/e/547956585",
		);
	});

	it("getCollection calls GET /v1/cosmos/collections", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).cosmos.getCollection({
			url: "https://www.cosmos.so/joris.kahl/teh-nerd-stuff",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/cosmos/collections");
		expect(url.searchParams.get("url")).toBe(
			"https://www.cosmos.so/joris.kahl/teh-nerd-stuff",
		);
	});

	it("listCollectionPosts calls GET /v1/cosmos/collections/posts", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).cosmos.listCollectionPosts({
			url: "https://www.cosmos.so/joris.kahl/teh-nerd-stuff",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/cosmos/collections/posts");
		expect(url.searchParams.get("url")).toBe(
			"https://www.cosmos.so/joris.kahl/teh-nerd-stuff",
		);
	});

	it("searchPosts calls GET /v1/cosmos/search/posts", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).cosmos.searchPosts({
			query: "architecture",
		});
		expect(result.ok).toBe(true);
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/cosmos/search/posts");
		expect(url.searchParams.get("query")).toBe("architecture");
	});
});

import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";
import { SocialFetchQueryResource } from "./query.js";

function jsonResponse(data: unknown, status = 200): Response {
	return new Response(
		JSON.stringify({
			data,
			meta: { requestId: "r", creditsCharged: 0, version: "v1" },
		}),
		{ status },
	);
}

const validateBody = {
	query: "from:nasa OR from:esa -filter:replies",
	syntax: "x" as const,
	platforms: ["twitter", "reddit"] as const,
	maxCredits: 20,
};

const suggestBody = {
	brief: "Complaints about Lumora Foods: recalls and lawsuits. Not job ads.",
	platforms: ["twitter", "reddit"] as const,
	maxCredits: 30,
};

const searchBody = {
	query: '("social fetch" OR socialfetch) AND api',
	platforms: ["twitter", "reddit"] as const,
	maxCredits: 40,
};

describe("SocialFetchQueryResource", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("validate POSTs to /v1/query/validate with the body as JSON", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(jsonResponse({ valid: true, error: null }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.query.validate(validateBody);

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/query/validate");
		expect(init.method).toBe("POST");
		expect(JSON.parse(init.body as string)).toEqual(validateBody);
	});

	it("suggest POSTs to /v1/query/suggest with the body as JSON", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(jsonResponse({ status: "suggested" }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.query.suggest(suggestBody);

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/query/suggest");
		expect(init.method).toBe("POST");
		expect(JSON.parse(init.body as string)).toEqual(suggestBody);
	});

	it("search POSTs to /v1/query/search with the body as JSON", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValue(jsonResponse({ status: "complete" }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.query.search(searchBody, {
			idempotencyKey: "search-key-1",
		});

		expect(result.ok).toBe(true);
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain("/v1/query/search");
		expect(init.method).toBe("POST");
		expect(JSON.parse(init.body as string)).toEqual(searchBody);
		expect(init.headers).toMatchObject({
			"Idempotency-Key": "search-key-1",
		});
	});

	it("search sends a fresh UUID on each call when no key is given", async () => {
		const fetchMock = vi
			.fn()
			.mockResolvedValueOnce(jsonResponse({ status: "complete" }))
			.mockResolvedValueOnce(jsonResponse({ status: "complete" }));
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		await client.query.search(searchBody);
		await client.query.search(searchBody);

		const firstHeaders = fetchMock.mock.calls[0]?.[1]?.headers as Record<
			string,
			string
		>;
		const secondHeaders = fetchMock.mock.calls[1]?.[1]?.headers as Record<
			string,
			string
		>;
		expect(firstHeaders["Idempotency-Key"]).toMatch(/^[0-9a-f-]{36}$/);
		expect(secondHeaders["Idempotency-Key"]).toMatch(/^[0-9a-f-]{36}$/);
		expect(firstHeaders["Idempotency-Key"]).not.toBe(
			secondHeaders["Idempotency-Key"],
		);
	});

	it("returns an error response as a failed Result", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					error: {
						code: "bad_request",
						message: "The query can't be read.",
						requestId: "req_bad",
					},
				}),
				{ status: 400 },
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const client = new SocialFetchClient({ apiKey: "k" });
		const result = await client.query.validate({ query: "(" });

		expect(result.ok).toBe(false);
		if (result.ok) return;
		expect(result.error.kind).toBe("api");
		expect(result.error.code).toBe("bad_request");
		expect(result.error.requestId).toBe("req_bad");
	});

	it("exposes query on the client", () => {
		const client = new SocialFetchClient({ apiKey: "sfk_test" });

		expect(client.query).toBeInstanceOf(SocialFetchQueryResource);
		expect(typeof client.query.validate).toBe("function");
		expect(typeof client.query.suggest).toBe("function");
		expect(typeof client.query.search).toBe("function");
	});
});

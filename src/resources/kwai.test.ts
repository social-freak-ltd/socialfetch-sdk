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

const VIDEO =
	"https://www.kwai.com/@KwaiBrasilOficial/video/5210533406984454491";

describe("SocialFetchKwaiResource", () => {
	it("gets a profile at GET /v1/kwai/profiles/{handle}", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).kwai.getProfile({
			handle: "Turma.resenha",
		});
		expect(result.ok).toBe(true);
		expect(requestUrl(fetchMock).pathname).toBe(
			"/v1/kwai/profiles/Turma.resenha",
		);
	});

	it("lists a profile's videos with its cursor", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kwai.listProfileVideos({
			handle: "Turma.resenha",
			cursor: "c1",
		});
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kwai/profiles/Turma.resenha/videos");
		expect(url.searchParams.get("cursor")).toBe("c1");
	});

	it("gets a video by link at GET /v1/kwai/videos", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).kwai.getVideo({ url: VIDEO });
		const url = requestUrl(fetchMock);
		expect(url.pathname).toBe("/v1/kwai/videos");
		expect(url.searchParams.get("url")).toBe(VIDEO);
	});
});

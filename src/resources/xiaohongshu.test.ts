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

const USER = "5c4a8f94000000001003f8c1";
const NOTE = "68ad9c4b000000001b0339a6";

describe("SocialFetchXiaohongshuResource", () => {
	it("gets a profile at GET /v1/xiaohongshu/profiles/{profileId}", async () => {
		const fetchMock = stubFetch();
		const result = await clientWith(fetchMock).xiaohongshu.getProfile({
			profileId: USER,
		});
		expect(result.ok).toBe(true);
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/xiaohongshu/profiles/${USER}`,
		);
	});

	it("lists a profile's notes", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).xiaohongshu.listProfileNotes({
			profileId: USER,
		});
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/xiaohongshu/profiles/${USER}/notes`,
		);
	});

	it("sends a note's xsecToken as a query parameter, and none without it", async () => {
		const token = "ABtestTokenValue0123456789abcdef=";
		const withToken = stubFetch();
		await clientWith(withToken).xiaohongshu.getNote({
			noteId: NOTE,
			xsecToken: token,
		});
		expect(requestUrl(withToken).searchParams.get("xsecToken")).toBe(token);
		const comments = stubFetch();
		await clientWith(comments).xiaohongshu.listNoteComments({
			noteId: NOTE,
			xsecToken: token,
		});
		expect(requestUrl(comments).searchParams.get("xsecToken")).toBe(token);
		const bare = stubFetch();
		await clientWith(bare).xiaohongshu.getNote({ noteId: NOTE });
		expect(requestUrl(bare).search).toBe("");
	});

	it("gets a note, encoding a link passed as the id", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).xiaohongshu.getNote({ noteId: NOTE });
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/xiaohongshu/notes/${NOTE}`,
		);
		const linkMock = stubFetch();
		await clientWith(linkMock).xiaohongshu.getNote({
			noteId: `https://www.xiaohongshu.com/explore/${NOTE}`,
		});
		expect(requestUrl(linkMock).pathname).toBe(
			`/v1/xiaohongshu/notes/${encodeURIComponent(`https://www.xiaohongshu.com/explore/${NOTE}`)}`,
		);
	});

	it("lists a note's comments", async () => {
		const fetchMock = stubFetch();
		await clientWith(fetchMock).xiaohongshu.listNoteComments({ noteId: NOTE });
		expect(requestUrl(fetchMock).pathname).toBe(
			`/v1/xiaohongshu/notes/${NOTE}/comments`,
		);
	});
});

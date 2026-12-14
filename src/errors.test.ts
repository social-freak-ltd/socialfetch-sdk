import { describe, expect, it } from "vitest";

import { apiError, clientError, parseApiErrorJson } from "./errors.js";

describe("parseApiErrorJson", () => {
	it("parses standard API error envelope", () => {
		const body = {
			error: {
				code: "unauthorized",
				message: "Invalid API key.",
				requestId: "req_x",
			},
		};
		const parsed = parseApiErrorJson(body, 401);
		expect(parsed).toEqual(
			apiError({
				code: "unauthorized",
				message: "Invalid API key.",
				requestId: "req_x",
				httpStatus: 401,
			}),
		);
	});

	it("parses optional checkoutUrl on insufficient_credits errors", () => {
		const body = {
			error: {
				checkoutUrl: "https://app.example.com/buy/credits_starter",
				code: "insufficient_credits",
				message: "Not enough credits.",
				requestId: "req_402",
			},
		};
		const parsed = parseApiErrorJson(body, 402);
		expect(parsed).toEqual(
			apiError({
				checkoutUrl: "https://app.example.com/buy/credits_starter",
				code: "insufficient_credits",
				message: "Not enough credits.",
				requestId: "req_402",
				httpStatus: 402,
			}),
		);
	});

	it("surfaces an optional reason on forbidden errors and ignores a non-string one", () => {
		const withReason = parseApiErrorJson(
			{
				error: {
					code: "forbidden",
					message: "This workspace has been suspended.",
					reason: "workspace_suspended",
					requestId: "req_403",
				},
			},
			403,
		);
		expect(withReason).toMatchObject({
			code: "forbidden",
			httpStatus: 403,
			reason: "workspace_suspended",
		});
		const badReason = parseApiErrorJson(
			{
				error: {
					code: "forbidden",
					message: "m",
					reason: 42,
					requestId: "r",
				},
			},
			403,
		);
		expect(badReason).not.toHaveProperty("reason", 42);
	});

	it("returns null for invalid shapes", () => {
		expect(parseApiErrorJson(null, 400)).toBeNull();
		expect(parseApiErrorJson({ foo: 1 }, 400)).toBeNull();
		expect(
			parseApiErrorJson(
				{ error: { code: "not_a_real_code", message: "m", requestId: "r" } },
				400,
			),
		).toBeNull();
	});
});

describe("clientError", () => {
	it("builds network_error", () => {
		const e = clientError({
			code: "network_error",
			message: "boom",
			requestId: "",
			httpStatus: 0,
		});
		expect(e.kind).toBe("client");
		if (e.kind === "client") {
			expect(e.code).toBe("network_error");
		}
	});
});

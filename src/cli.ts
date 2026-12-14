#!/usr/bin/env node
import { parseArgs } from "node:util";

import { runListen } from "./cli-listen.js";
import { SDK_VERSION } from "./generated/sdk-version.generated.js";

const HELP = `socialfetch v${SDK_VERSION}

Usage:
  socialfetch listen --forward-to <url> [options]

Commands:
  listen                    Forward webhook deliveries to a local URL for development.

Options for "listen":
  --forward-to <url>        Local URL to forward events to (required).
  --api-key <key>           API key. Defaults to the SOCIALFETCH_API_KEY env var.
  --api-url <url>           Override the API origin (advanced; defaults to production).
  --poll-interval-ms <ms>   Poll interval in milliseconds (default 2000).
  -h, --help                Show this help.
`;

function fail(message: string): never {
	process.stderr.write(`${message}\n\n${HELP}`);
	process.exit(1);
}

async function runListenCommand(argv: string[]): Promise<void> {
	const { values } = parseArgs({
		args: argv,
		options: {
			"forward-to": { type: "string" },
			"api-key": { type: "string" },
			"api-url": { type: "string" },
			"poll-interval-ms": { type: "string" },
			help: { type: "boolean", short: "h" },
		},
	});

	if (values.help) {
		process.stdout.write(HELP);
		return;
	}

	const forwardTo = values["forward-to"];
	if (!forwardTo) {
		fail("Missing required flag: --forward-to <url>");
	}

	const apiKey = values["api-key"] ?? process.env.SOCIALFETCH_API_KEY;
	if (!apiKey) {
		fail(
			"Missing API key. Pass --api-key <key> or set the SOCIALFETCH_API_KEY env var.",
		);
	}

	const pollIntervalMsRaw = values["poll-interval-ms"];
	const pollIntervalMs =
		pollIntervalMsRaw !== undefined
			? Number.parseInt(pollIntervalMsRaw, 10)
			: undefined;
	if (pollIntervalMs !== undefined && !Number.isFinite(pollIntervalMs)) {
		fail(`Invalid --poll-interval-ms value: "${pollIntervalMsRaw}"`);
	}

	await runListen({
		apiKey,
		forwardTo,
		apiBaseUrl: values["api-url"],
		pollIntervalMs,
	});
}

async function main(): Promise<void> {
	const [command, ...rest] = process.argv.slice(2);

	if (!command) {
		process.stderr.write(HELP);
		process.exit(1);
	}
	if (command === "-h" || command === "--help") {
		process.stdout.write(HELP);
		return;
	}
	if (command !== "listen") {
		fail(`Unknown command "${command}".`);
	}

	await runListenCommand(rest);
}

main().catch((error: unknown) => {
	process.stderr.write(
		`${error instanceof Error ? error.message : String(error)}\n`,
	);
	process.exitCode = 1;
});

import { colorEnabled, paint } from "./cli-ansi.js";
import { resolveConfig, type SocialFetchClientConfig } from "./config.js";
import type { SocialFetchSdkError } from "./errors.js";
import { requestJson } from "./fetch.js";
import type { Result } from "./result.js";

const CLI_LISTEN_ENDPOINT_DESCRIPTION = "cli-listen";
const DEFAULT_POLL_INTERVAL_MS = 2000;

export interface ListenOptions {
	apiKey: string;
	/** Local URL that receives forwarded deliveries, byte-exact. */
	forwardTo: string;
	apiBaseUrl?: string;
	pollIntervalMs?: number;
	fetchImpl?: typeof fetch;
	log?: (line: string) => void;
	now?: () => Date;
	/** Test seam: stop after N poll ticks instead of polling forever. */
	maxTicks?: number;
	/** Test seam / Ctrl+C wiring: stops the loop between ticks. */
	signal?: AbortSignal;
}

type WebhookEndpointSummary = {
	id: string;
	kind: "http" | "sink";
	description: string | null;
};

type WebhookEndpointCreateResult = WebhookEndpointSummary & {
	url: string | null;
	secret: string;
};

type WebhookDeliverySummary = {
	id: string;
	eventId: string;
	endpointId: string;
	attempt: number;
	status: "pending" | "success" | "failed";
	requestHeaders: Record<string, string>;
	payloadText: string;
	createdAt: string;
};

/** Every `/v1/*` success response is `{data, meta}` — `requestJson` returns it as-is. */
type ApiEnvelope<T> = { data: T };

function unwrapOrThrow<T>(
	action: string,
	result: Result<T, SocialFetchSdkError>,
): T {
	if (result.ok) return result.value;
	throw new Error(
		`${action}: ${result.error.message} (request ${result.error.requestId || "unknown"})`,
	);
}

async function findOrCreateCliListenEndpoint(
	config: ReturnType<typeof resolveConfig>,
): Promise<{ id: string; secret: string | null; reused: boolean }> {
	const list = unwrapOrThrow(
		"Could not list webhook endpoints",
		await requestJson<ApiEnvelope<{ endpoints: WebhookEndpointSummary[] }>>(
			config,
			"/v1/webhook-endpoints",
		),
	);

	const existing = list.data.endpoints.find(
		(endpoint) =>
			endpoint.kind === "sink" &&
			endpoint.description === CLI_LISTEN_ENDPOINT_DESCRIPTION,
	);
	if (existing) {
		return { id: existing.id, secret: null, reused: true };
	}

	const created = unwrapOrThrow(
		"Could not create the cli-listen test inbox",
		await requestJson<ApiEnvelope<WebhookEndpointCreateResult>>(
			config,
			"/v1/webhook-endpoints",
			{
				method: "POST",
				body: {
					kind: "sink",
					description: CLI_LISTEN_ENDPOINT_DESCRIPTION,
				},
			},
		),
	);
	return { id: created.data.id, secret: created.data.secret, reused: false };
}

async function forwardDelivery(
	forwardTo: string,
	delivery: WebhookDeliverySummary,
	fetchImpl: typeof fetch,
): Promise<{ status: number | null; durationMs: number; error?: string }> {
	const startedAt = Date.now();
	try {
		const response = await fetchImpl(forwardTo, {
			method: "POST",
			headers: delivery.requestHeaders,
			body: delivery.payloadText,
		});
		return { status: response.status, durationMs: Date.now() - startedAt };
	} catch (error) {
		return {
			status: null,
			durationMs: Date.now() - startedAt,
			error: error instanceof Error ? error.message : String(error),
		};
	}
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
	return new Promise((resolve) => {
		if (signal?.aborted) {
			resolve();
			return;
		}
		const timer = setTimeout(resolve, ms);
		signal?.addEventListener(
			"abort",
			() => {
				clearTimeout(timer);
				resolve();
			},
			{ once: true },
		);
	});
}

function logDeliveryLine(
	log: (line: string) => void,
	colors: boolean,
	delivery: WebhookDeliverySummary,
	forwarded: { status: number | null; durationMs: number; error?: string },
): void {
	const eventType =
		delivery.requestHeaders["socialfetch-event-type"] ?? "unknown";
	const eventId =
		delivery.requestHeaders["socialfetch-event-id"] ?? delivery.eventId;
	const prefix = `${paint("→", "dim", colors)} ${eventType} [${eventId}]`;

	if (forwarded.error) {
		log(`${prefix} ${paint(`✗ ${forwarded.error}`, "red", colors)}`);
		return;
	}

	const ok =
		forwarded.status !== null &&
		forwarded.status >= 200 &&
		forwarded.status < 300;
	const statusLabel = `${ok ? "✓" : "✗"} ${forwarded.status} (${forwarded.durationMs}ms)`;
	log(`${prefix} ${paint(statusLabel, ok ? "green" : "red", colors)}`);
}

/**
 * Stripe-CLI-style local forwarding: finds-or-creates a hosted test
 * inbox, then short-polls its deliveries and forwards each one byte-exact
 * (raw body + original `socialfetch-*` headers, including the signature) to
 * a local URL so a developer's handler verifies a real signed request.
 *
 * `after` is exclusive in SQL (`created_at > after`), but Postgres timestamps
 * often have sub-millisecond precision while JSON `createdAt` is only ms. Using
 * the echoed timestamp as the next cursor can therefore keep returning the same
 * row. We bump the cursor by 1ms and skip already-seen delivery ids.
 */
export async function runListen(options: ListenOptions): Promise<void> {
	const log = options.log ?? ((line: string) => console.log(line));
	const now = options.now ?? (() => new Date());
	const fetchImpl = options.fetchImpl ?? globalThis.fetch;
	const pollIntervalMs = options.pollIntervalMs ?? DEFAULT_POLL_INTERVAL_MS;
	const colors = colorEnabled();

	const clientConfig: SocialFetchClientConfig = {
		apiKey: options.apiKey,
		fetch: fetchImpl,
	};
	if (options.apiBaseUrl) {
		clientConfig.baseUrl = options.apiBaseUrl;
	}
	const config = resolveConfig(clientConfig);

	const endpoint = await findOrCreateCliListenEndpoint(config);

	log(paint("socialfetch listen", "bold", colors));
	log(`Forwarding to ${paint(options.forwardTo, "cyan", colors)}`);
	if (endpoint.reused) {
		log(`Using existing test inbox ${paint(endpoint.id, "dim", colors)}`);
	} else {
		log(`Created test inbox ${paint(endpoint.id, "dim", colors)}`);
		log(
			`Signing secret (shown once — store it now): ${paint(endpoint.secret ?? "", "yellow", colors)}`,
		);
	}
	log(paint("Waiting for events... (Ctrl+C to stop)", "dim", colors));

	let cursor = now().toISOString();
	const seenDeliveryIds = new Set<string>();
	let ticks = 0;

	while (!options.signal?.aborted) {
		if (options.maxTicks !== undefined && ticks >= options.maxTicks) {
			break;
		}
		ticks++;

		const deliveriesResult = await requestJson<
			ApiEnvelope<{ deliveries: WebhookDeliverySummary[] }>
		>(
			config,
			`/v1/webhook-endpoints/${encodeURIComponent(endpoint.id)}/deliveries`,
			{
				query: { after: cursor },
			},
		);

		if (!deliveriesResult.ok) {
			log(
				paint(`Poll failed: ${deliveriesResult.error.message}`, "red", colors),
			);
		} else {
			for (const delivery of deliveriesResult.value.data.deliveries) {
				if (seenDeliveryIds.has(delivery.id)) {
					continue;
				}
				seenDeliveryIds.add(delivery.id);

				const forwarded = await forwardDelivery(
					options.forwardTo,
					delivery,
					fetchImpl,
				);
				logDeliveryLine(log, colors, delivery, forwarded);
				// +1ms so Postgres sub-ms `created_at` values don't match `after`
				// and reappear on the next poll (see comment above).
				cursor = new Date(Date.parse(delivery.createdAt) + 1).toISOString();
			}
		}

		if (options.maxTicks !== undefined && ticks >= options.maxTicks) {
			break;
		}
		await sleep(pollIntervalMs, options.signal);
	}
}

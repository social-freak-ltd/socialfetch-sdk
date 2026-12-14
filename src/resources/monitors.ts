import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	DELETE_v1_monitors_id_Response,
	GET_v1_monitors_id_checks_Response,
	GET_v1_monitors_id_events_Query,
	GET_v1_monitors_id_events_Response,
	GET_v1_monitors_id_Response,
	GET_v1_monitors_Query,
	GET_v1_monitors_Response,
	GET_v1_monitors_sources_Response,
	PATCH_v1_monitors_id_Body,
	PATCH_v1_monitors_id_Response,
	POST_v1_monitors_Body,
	POST_v1_monitors_id_trigger_Response,
	POST_v1_monitors_Query,
	POST_v1_monitors_Response,
} from "../generated/operation-aliases.generated.js";
import {
	DELETE_v1_monitors_id,
	GET_v1_monitors,
	GET_v1_monitors_id,
	GET_v1_monitors_id_checks,
	GET_v1_monitors_id_events,
	GET_v1_monitors_sources,
	PATCH_v1_monitors_id,
	POST_v1_monitors,
	POST_v1_monitors_id_trigger,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

/** Query for `GET /v1/monitors` (optional status filter). */
export type ListMonitorsParams = GET_v1_monitors_Query;

export type ListMonitorsResponse = GET_v1_monitors_Response;

export type ListMonitorSourcesResponse = GET_v1_monitors_sources_Response;

/** Body for `POST /v1/monitors`. */
export type CreateMonitorParams = POST_v1_monitors_Body;

/** Query for `POST /v1/monitors` (`dryRun`). */
export type CreateMonitorOptions = POST_v1_monitors_Query;

export type CreateMonitorResponse = POST_v1_monitors_Response;

export type GetMonitorResponse = GET_v1_monitors_id_Response;

/** Body for `PATCH /v1/monitors/{id}`. */
export type UpdateMonitorParams = PATCH_v1_monitors_id_Body;

export type UpdateMonitorResponse = PATCH_v1_monitors_id_Response;

export type DeleteMonitorResponse = DELETE_v1_monitors_id_Response;

export type TriggerMonitorResponse = POST_v1_monitors_id_trigger_Response;

export type ListMonitorChecksResponse = GET_v1_monitors_id_checks_Response;

/** Query for `GET /v1/monitors/{id}/events` (cursor pagination). */
export type ListMonitorEventsParams = GET_v1_monitors_id_events_Query;

export type ListMonitorEventsResponse = GET_v1_monitors_id_events_Response;

export class SocialFetchMonitorsResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** `GET /v1/monitors/sources` — every public API operation Monitors can watch. */
	listSources(): Promise<
		Result<ListMonitorSourcesResponse, SocialFetchSdkError>
	> {
		return requestJson<ListMonitorSourcesResponse>(
			this.config,
			GET_v1_monitors_sources.path,
			{ method: GET_v1_monitors_sources.method },
		);
	}

	/** `GET /v1/monitors` — monitors owned by this account, optionally filtered by status. */
	list(
		params?: ListMonitorsParams,
	): Promise<Result<ListMonitorsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params ?? {})) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<ListMonitorsResponse>(
			this.config,
			GET_v1_monitors.path,
			{ method: GET_v1_monitors.method, query },
		);
	}

	/**
	 * `POST /v1/monitors` — create a monitor. Runs the baseline check synchronously
	 * and returns a cost preview. Pass `{ dryRun: true }` to validate without creating anything.
	 */
	create(
		params: CreateMonitorParams,
		options?: CreateMonitorOptions,
	): Promise<Result<CreateMonitorResponse, SocialFetchSdkError>> {
		return requestJson<CreateMonitorResponse>(
			this.config,
			POST_v1_monitors.path,
			{
				method: POST_v1_monitors.method,
				query: { dryRun: options?.dryRun },
				body: params,
			},
		);
	}

	/** `GET /v1/monitors/{id}` */
	get(id: string): Promise<Result<GetMonitorResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_monitors_id.path, { id });
		return requestJson<GetMonitorResponse>(this.config, path, {
			method: GET_v1_monitors_id.method,
		});
	}

	/** `PATCH /v1/monitors/{id}` — update schedule, name, endpoint, or spend cap; pause/resume via `status`. */
	update(
		id: string,
		params: UpdateMonitorParams,
	): Promise<Result<UpdateMonitorResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(PATCH_v1_monitors_id.path, { id });
		return requestJson<UpdateMonitorResponse>(this.config, path, {
			method: PATCH_v1_monitors_id.method,
			body: params,
		});
	}

	/** `DELETE /v1/monitors/{id}` — hard delete, cascades to state, events, and check history. */
	delete(
		id: string,
	): Promise<Result<DeleteMonitorResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(DELETE_v1_monitors_id.path, { id });
		return requestJson<DeleteMonitorResponse>(this.config, path, {
			method: DELETE_v1_monitors_id.method,
		});
	}

	/** `POST /v1/monitors/{id}/trigger` — manually trigger a check now (charged; rate-limited to 1/60s). */
	trigger(
		id: string,
	): Promise<Result<TriggerMonitorResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(POST_v1_monitors_id_trigger.path, {
			id,
		});
		return requestJson<TriggerMonitorResponse>(this.config, path, {
			method: POST_v1_monitors_id_trigger.method,
		});
	}

	/** `GET /v1/monitors/{id}/checks` — recent check history (ring of 50). */
	listChecks(
		id: string,
	): Promise<Result<ListMonitorChecksResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_monitors_id_checks.path, {
			id,
		});
		return requestJson<ListMonitorChecksResponse>(this.config, path, {
			method: GET_v1_monitors_id_checks.method,
		});
	}

	/** `GET /v1/monitors/{id}/events` — pull API, cursor-paginated, works whether or not a webhook is attached. */
	listEvents(
		id: string,
		params?: ListMonitorEventsParams,
	): Promise<Result<ListMonitorEventsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_monitors_id_events.path, {
			id,
		});
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params ?? {})) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<ListMonitorEventsResponse>(this.config, path, {
			method: GET_v1_monitors_id_events.method,
			query,
		});
	}
}

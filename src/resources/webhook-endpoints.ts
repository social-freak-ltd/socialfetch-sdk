import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	DELETE_v1_webhook_endpoints_id_Response,
	GET_v1_webhook_endpoints_id_deliveries_Query,
	GET_v1_webhook_endpoints_id_deliveries_Response,
	GET_v1_webhook_endpoints_id_Response,
	GET_v1_webhook_endpoints_Response,
	PATCH_v1_webhook_endpoints_id_Body,
	PATCH_v1_webhook_endpoints_id_Response,
	POST_v1_webhook_endpoints_Body,
	POST_v1_webhook_endpoints_id_rotate_secret_Response,
	POST_v1_webhook_endpoints_id_test_Body,
	POST_v1_webhook_endpoints_id_test_Response,
	POST_v1_webhook_endpoints_Response,
} from "../generated/operation-aliases.generated.js";
import {
	DELETE_v1_webhook_endpoints_id,
	GET_v1_webhook_endpoints,
	GET_v1_webhook_endpoints_id,
	GET_v1_webhook_endpoints_id_deliveries,
	PATCH_v1_webhook_endpoints_id,
	POST_v1_webhook_endpoints,
	POST_v1_webhook_endpoints_id_rotate_secret,
	POST_v1_webhook_endpoints_id_test,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type ListWebhookEndpointsResponse = GET_v1_webhook_endpoints_Response;

/** Body for `POST /v1/webhook-endpoints`. `kind: "http"` requires `url`; `kind: "sink"` is a hosted test inbox. */
export type CreateWebhookEndpointParams = POST_v1_webhook_endpoints_Body;

export type CreateWebhookEndpointResponse = POST_v1_webhook_endpoints_Response;

export type GetWebhookEndpointResponse = GET_v1_webhook_endpoints_id_Response;

/** Body for `PATCH /v1/webhook-endpoints/{id}`. */
export type UpdateWebhookEndpointParams = PATCH_v1_webhook_endpoints_id_Body;

export type UpdateWebhookEndpointResponse =
	PATCH_v1_webhook_endpoints_id_Response;

export type DeleteWebhookEndpointResponse =
	DELETE_v1_webhook_endpoints_id_Response;

/** Query for `GET /v1/webhook-endpoints/{id}/deliveries` (`after` cursor, `status` filter). */
export type ListWebhookEndpointDeliveriesParams =
	GET_v1_webhook_endpoints_id_deliveries_Query;

export type ListWebhookEndpointDeliveriesResponse =
	GET_v1_webhook_endpoints_id_deliveries_Response;

export type RotateWebhookEndpointSecretResponse =
	POST_v1_webhook_endpoints_id_rotate_secret_Response;

/** Body for `POST /v1/webhook-endpoints/{id}/test`. */
export type SendWebhookEndpointTestParams =
	POST_v1_webhook_endpoints_id_test_Body;

export type SendWebhookEndpointTestResponse =
	POST_v1_webhook_endpoints_id_test_Response;

export class SocialFetchWebhookEndpointsResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** `GET /v1/webhook-endpoints` — endpoints owned by this account, without secret material. */
	list(): Promise<Result<ListWebhookEndpointsResponse, SocialFetchSdkError>> {
		return requestJson<ListWebhookEndpointsResponse>(
			this.config,
			GET_v1_webhook_endpoints.path,
			{ method: GET_v1_webhook_endpoints.method },
		);
	}

	/** `POST /v1/webhook-endpoints` — the signing secret is returned only in this response. */
	create(
		params: CreateWebhookEndpointParams,
	): Promise<Result<CreateWebhookEndpointResponse, SocialFetchSdkError>> {
		return requestJson<CreateWebhookEndpointResponse>(
			this.config,
			POST_v1_webhook_endpoints.path,
			{ method: POST_v1_webhook_endpoints.method, body: params },
		);
	}

	/** `GET /v1/webhook-endpoints/{id}` */
	get(
		id: string,
	): Promise<Result<GetWebhookEndpointResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_v1_webhook_endpoints_id.path, {
			id,
		});
		return requestJson<GetWebhookEndpointResponse>(this.config, path, {
			method: GET_v1_webhook_endpoints_id.method,
		});
	}

	/** `PATCH /v1/webhook-endpoints/{id}` — update the description, or re-enable/pause via `status`. */
	update(
		id: string,
		params: UpdateWebhookEndpointParams,
	): Promise<Result<UpdateWebhookEndpointResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(PATCH_v1_webhook_endpoints_id.path, {
			id,
		});
		return requestJson<UpdateWebhookEndpointResponse>(this.config, path, {
			method: PATCH_v1_webhook_endpoints_id.method,
			body: params,
		});
	}

	/** `DELETE /v1/webhook-endpoints/{id}` */
	delete(
		id: string,
	): Promise<Result<DeleteWebhookEndpointResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(DELETE_v1_webhook_endpoints_id.path, {
			id,
		});
		return requestJson<DeleteWebhookEndpointResponse>(this.config, path, {
			method: DELETE_v1_webhook_endpoints_id.method,
		});
	}

	/**
	 * `GET /v1/webhook-endpoints/{id}/deliveries` — delivery log. Pass `cursor`
	 * from `data.page.nextCursor` to continue. Use `after` (ISO timestamp) to
	 * enter oldest-first tail mode for listeners (e.g. `socialfetch listen`).
	 */
	listDeliveries(
		id: string,
		params?: ListWebhookEndpointDeliveriesParams,
	): Promise<
		Result<ListWebhookEndpointDeliveriesResponse, SocialFetchSdkError>
	> {
		const path = buildPathFromTemplate(
			GET_v1_webhook_endpoints_id_deliveries.path,
			{ id },
		);
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params ?? {})) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<ListWebhookEndpointDeliveriesResponse>(
			this.config,
			path,
			{ method: GET_v1_webhook_endpoints_id_deliveries.method, query },
		);
	}

	/** `POST /v1/webhook-endpoints/{id}/rotate-secret` — the previous secret stays valid for 24h. */
	rotateSecret(
		id: string,
	): Promise<Result<RotateWebhookEndpointSecretResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			POST_v1_webhook_endpoints_id_rotate_secret.path,
			{ id },
		);
		return requestJson<RotateWebhookEndpointSecretResponse>(this.config, path, {
			method: POST_v1_webhook_endpoints_id_rotate_secret.method,
		});
	}

	/** `POST /v1/webhook-endpoints/{id}/test` — live test delivery, optionally shaped after a watchable source. */
	sendTest(
		id: string,
		params?: SendWebhookEndpointTestParams,
	): Promise<Result<SendWebhookEndpointTestResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(POST_v1_webhook_endpoints_id_test.path, {
			id,
		});
		return requestJson<SendWebhookEndpointTestResponse>(this.config, path, {
			method: POST_v1_webhook_endpoints_id_test.method,
			body: params,
		});
	}
}

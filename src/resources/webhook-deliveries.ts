import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { POST_v1_webhook_deliveries_id_redeliver_Response } from "../generated/operation-aliases.generated.js";
import { POST_v1_webhook_deliveries_id_redeliver } from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

export type RedeliverWebhookDeliveryResponse =
	POST_v1_webhook_deliveries_id_redeliver_Response;

export class SocialFetchWebhookDeliveriesResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** `POST /v1/webhook-deliveries/{id}/redeliver` — manually re-send the original event to its endpoint. */
	redeliver(
		id: string,
	): Promise<Result<RedeliverWebhookDeliveryResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			POST_v1_webhook_deliveries_id_redeliver.path,
			{ id },
		);
		return requestJson<RedeliverWebhookDeliveryResponse>(this.config, path, {
			method: POST_v1_webhook_deliveries_id_redeliver.method,
		});
	}
}

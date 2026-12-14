import type { SocialFetchClientConfig } from "./config.js";
import { type ResolvedSocialFetchConfig, resolveConfig } from "./config.js";
import type { SocialFetchSdkError } from "./errors.js";
import { requestJson } from "./fetch.js";
import type {
	GET_health_Response,
	POST_v1_ask_Body,
	POST_v1_ask_Response,
} from "./generated/operation-aliases.generated.js";
import {
	GET_health,
	POST_v1_ask,
} from "./generated/operation-registry.generated.js";
import { SocialFetchAmazonResource } from "./resources/amazon.js";
import { SocialFetchAppleMusicResource } from "./resources/apple-music.js";
import { SocialFetchAuthResource } from "./resources/auth.js";
import { SocialFetchBillingResource } from "./resources/billing.js";
import { SocialFetchBlueskyResource } from "./resources/bluesky.js";
import { SocialFetchFacebookResource } from "./resources/facebook.js";
import { SocialFetchFandomResource } from "./resources/fandom.js";
import { SocialFetchGitHubResource } from "./resources/github.js";
import { SocialFetchGoogleResource } from "./resources/google.js";
import { SocialFetchHackernewsResource } from "./resources/hackernews.js";
import { SocialFetchInstagramResource } from "./resources/instagram.js";
import { SocialFetchLinkedInResource } from "./resources/linkedin.js";
import { SocialFetchLinktreeResource } from "./resources/linktree.js";
import { SocialFetchMonitorsResource } from "./resources/monitors.js";
import { SocialFetchPinterestResource } from "./resources/pinterest.js";
import { SocialFetchQueryResource } from "./resources/query.js";
import { SocialFetchRedditResource } from "./resources/reddit.js";
import { SocialFetchRumbleResource } from "./resources/rumble.js";
import { SocialFetchSnapchatResource } from "./resources/snapchat.js";
import { SocialFetchSoundcloudResource } from "./resources/soundcloud.js";
import { SocialFetchSourceResources } from "./resources/sources/index.js";
import { SocialFetchSpotifyResource } from "./resources/spotify.js";
import { SocialFetchTelegramResource } from "./resources/telegram.js";
import { SocialFetchThreadsResource } from "./resources/threads.js";
import { SocialFetchTikTokResource } from "./resources/tiktok.js";
import { SocialFetchTruthSocialResource } from "./resources/truthsocial.js";
import { SocialFetchTwitchResource } from "./resources/twitch.js";
import { SocialFetchTwitterResource } from "./resources/twitter.js";
import { SocialFetchWebResource } from "./resources/web.js";
import { SocialFetchWebhookDeliveriesResource } from "./resources/webhook-deliveries.js";
import { SocialFetchWebhookEndpointsResource } from "./resources/webhook-endpoints.js";
import { SocialFetchYelpResource } from "./resources/yelp.js";
import { SocialFetchYouTubeResource } from "./resources/youtube.js";
import type { Result } from "./result.js";

export type { SocialFetchClientConfig } from "./config.js";

/** Success JSON for `GET /health` (same as generated `GET_health_Response`). */
export type HealthResponse = GET_health_Response;

/** Request body for `POST /v1/ask`. */
export type NlAskParams = POST_v1_ask_Body;

/** Success JSON for `POST /v1/ask`. */
export type NlAskResponse = POST_v1_ask_Response;

/**
 * The Social Fetch API client: one property per platform, such as `client.tiktok`. Some platforms
 * (`client.steam`, `client.stackOverflow`, ...) are declared in `SocialFetchSourceResources`.
 */
export class SocialFetchClient extends SocialFetchSourceResources {
	private readonly resolved: ResolvedSocialFetchConfig;

	readonly amazon: SocialFetchAmazonResource;
	readonly appleMusic: SocialFetchAppleMusicResource;
	readonly auth: SocialFetchAuthResource;
	readonly billing: SocialFetchBillingResource;
	readonly bluesky: SocialFetchBlueskyResource;
	readonly facebook: SocialFetchFacebookResource;
	readonly github: SocialFetchGitHubResource;
	readonly google: SocialFetchGoogleResource;
	readonly instagram: SocialFetchInstagramResource;
	readonly linkedin: SocialFetchLinkedInResource;
	readonly fandom: SocialFetchFandomResource;
	readonly hackernews: SocialFetchHackernewsResource;
	readonly linktree: SocialFetchLinktreeResource;
	readonly monitors: SocialFetchMonitorsResource;
	readonly pinterest: SocialFetchPinterestResource;
	readonly query: SocialFetchQueryResource;
	readonly reddit: SocialFetchRedditResource;
	readonly rumble: SocialFetchRumbleResource;
	readonly snapchat: SocialFetchSnapchatResource;
	readonly soundcloud: SocialFetchSoundcloudResource;
	readonly spotify: SocialFetchSpotifyResource;
	readonly telegram: SocialFetchTelegramResource;
	readonly threads: SocialFetchThreadsResource;
	readonly tiktok: SocialFetchTikTokResource;
	readonly truthsocial: SocialFetchTruthSocialResource;
	readonly twitch: SocialFetchTwitchResource;
	readonly twitter: SocialFetchTwitterResource;
	readonly web: SocialFetchWebResource;
	readonly webhookDeliveries: SocialFetchWebhookDeliveriesResource;
	readonly webhookEndpoints: SocialFetchWebhookEndpointsResource;
	readonly youtube: SocialFetchYouTubeResource;
	readonly yelp: SocialFetchYelpResource;

	constructor(config: SocialFetchClientConfig) {
		const resolved = resolveConfig(config);
		super(resolved);
		this.resolved = resolved;
		this.amazon = new SocialFetchAmazonResource(resolved);
		this.appleMusic = new SocialFetchAppleMusicResource(resolved);
		this.auth = new SocialFetchAuthResource(resolved);
		this.billing = new SocialFetchBillingResource(resolved);
		this.bluesky = new SocialFetchBlueskyResource(resolved);
		this.facebook = new SocialFetchFacebookResource(resolved);
		this.github = new SocialFetchGitHubResource(resolved);
		this.google = new SocialFetchGoogleResource(resolved);
		this.instagram = new SocialFetchInstagramResource(resolved);
		this.linkedin = new SocialFetchLinkedInResource(resolved);
		this.fandom = new SocialFetchFandomResource(resolved);
		this.hackernews = new SocialFetchHackernewsResource(resolved);
		this.linktree = new SocialFetchLinktreeResource(resolved);
		this.monitors = new SocialFetchMonitorsResource(resolved);
		this.pinterest = new SocialFetchPinterestResource(resolved);
		this.query = new SocialFetchQueryResource(resolved);
		this.reddit = new SocialFetchRedditResource(resolved);
		this.rumble = new SocialFetchRumbleResource(resolved);
		this.snapchat = new SocialFetchSnapchatResource(resolved);
		this.soundcloud = new SocialFetchSoundcloudResource(resolved);
		this.spotify = new SocialFetchSpotifyResource(resolved);
		this.telegram = new SocialFetchTelegramResource(resolved);
		this.threads = new SocialFetchThreadsResource(resolved);
		this.tiktok = new SocialFetchTikTokResource(resolved);
		this.truthsocial = new SocialFetchTruthSocialResource(resolved);
		this.twitch = new SocialFetchTwitchResource(resolved);
		this.twitter = new SocialFetchTwitterResource(resolved);
		this.web = new SocialFetchWebResource(resolved);
		this.webhookDeliveries = new SocialFetchWebhookDeliveriesResource(resolved);
		this.webhookEndpoints = new SocialFetchWebhookEndpointsResource(resolved);
		this.youtube = new SocialFetchYouTubeResource(resolved);
		this.yelp = new SocialFetchYelpResource(resolved);
	}

	/**
	 * Liveness probe for the public API process. The route does not require an API key,
	 * but the SDK still sends `x-api-key` like other calls for a single client shape.
	 */
	health(): Promise<Result<HealthResponse, SocialFetchSdkError>> {
		return requestJson<HealthResponse>(this.resolved, GET_health.path, {
			method: GET_health.method,
		});
	}

	/**
	 * Route one natural-language question to a single public API lookup.
	 * One-shot only — not a chat. Credits are charged for the routed lookup.
	 */
	ask(
		params: NlAskParams,
	): Promise<Result<NlAskResponse, SocialFetchSdkError>> {
		return requestJson<NlAskResponse>(this.resolved, POST_v1_ask.path, {
			method: POST_v1_ask.method,
			body: params,
		});
	}
}

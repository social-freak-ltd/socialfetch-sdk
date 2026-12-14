/**
 * Ad Tracker webhook events: delivered to the webhook endpoints a workspace picks in the Ad
 * Tracker's settings, through the same signing and retries as monitor events.
 */
import type { MonitorEvent } from "./generated/monitor-events.generated.js";

/**
 * Fields common to every Ad Tracker event: a monitor event's envelope without `monitor`, `source`
 * and `billing`. `sample` is present (true) only on a test event.
 */
export interface AdTrackerEventEnvelopeBase {
	id: string;
	apiVersion: string;
	createdAt: string;
	sample?: true;
}

export type AdTrackerLibrary = "meta" | "linkedin" | "google" | "tiktok";

/** The tracked competitor an event is about. `url` is its page in the app. */
export interface AdTrackerEventCompetitor {
	id: string;
	name: string;
	website: string | null;
	url: string;
}

/** One ad in an `ad_tracker.ads.*` event. Timestamps are ISO strings. */
export interface AdTrackerEventAd {
	id: string;
	/** The ad's page in the app. */
	url: string;
	library: AdTrackerLibrary;
	/** The ad's id in its library. */
	externalId: string;
	format: "image" | "video" | "carousel" | "text" | "other";
	headline: string | null;
	body: string | null;
	callToAction: string | null;
	destinationUrl: string | null;
	/** The ad's page in the public library. */
	libraryUrl: string | null;
	/** The first image or video as the library serves it (library links can expire). */
	mediaUrl: string | null;
	countries: string[];
	/** When the library says it started running. */
	startedAt: string | null;
	/** When the tracker first saw it. */
	firstSeenAt: string;
	/** When it stopped; null while it runs. */
	stoppedAt: string | null;
}

/** Payload for `ad_tracker.ads.launched` and `ad_tracker.ads.stopped`: one competitor, one library, one check. */
export interface AdTrackerAdsEventData {
	/** One sentence, ready to post: "Gymshark launched 12 new ads on Meta". */
	summary: string;
	/** The competitor's page in the app. */
	url: string;
	competitor: AdTrackerEventCompetitor;
	library: AdTrackerLibrary;
	libraryName: string;
	/** Every ad found launched (or stopped). */
	count: number;
	/** Up to 10, newest first. */
	ads: AdTrackerEventAd[];
	/** True when `count` is more than `ads` lists. */
	truncated: boolean;
}

/** Payload for `ad_tracker.brief.ready`. The brief itself is read in the app. */
export interface AdTrackerBriefReadyEventData {
	summary: string;
	url: string;
	competitor: AdTrackerEventCompetitor;
	brief: {
		periodStart: string;
		periodEnd: string;
		adsConsidered: number;
		pointCount: number;
	};
}

/** Payload for `ad_tracker.digest.weekly`: the workspace's week, busiest competitor first. */
export interface AdTrackerDigestEventData {
	summary: string;
	url: string;
	periodStart: string;
	periodEnd: string;
	totals: { newAdCount: number; stoppedAdCount: number };
	competitors: {
		competitor: AdTrackerEventCompetitor;
		newAdCount: number;
		stoppedAdCount: number;
		/** Countries a new ad runs in that none of its other ads did. */
		countriesStarted: string[];
		/** Its longest-running active ad, once it has run long enough to count as proven. */
		longestRunning: {
			id: string;
			url: string;
			library: AdTrackerLibrary;
			headline: string | null;
			runningDays: number;
		} | null;
	}[];
	/** Competitors left out of `competitors` for length, and their totals. */
	more: { competitorCount: number; newAdCount: number; stoppedAdCount: number };
}

/** Every Ad Tracker event, discriminated on `type`. */
export type AdTrackerEvent =
	| (AdTrackerEventEnvelopeBase & {
			type: "ad_tracker.ads.launched";
			data: AdTrackerAdsEventData;
	  })
	| (AdTrackerEventEnvelopeBase & {
			type: "ad_tracker.ads.stopped";
			data: AdTrackerAdsEventData;
	  })
	| (AdTrackerEventEnvelopeBase & {
			type: "ad_tracker.brief.ready";
			data: AdTrackerBriefReadyEventData;
	  })
	| (AdTrackerEventEnvelopeBase & {
			type: "ad_tracker.digest.weekly";
			data: AdTrackerDigestEventData;
	  });

/** Every `AdTrackerEvent["type"]` literal. */
export const AD_TRACKER_EVENT_TYPES = [
	"ad_tracker.ads.launched",
	"ad_tracker.ads.stopped",
	"ad_tracker.brief.ready",
	"ad_tracker.digest.weekly",
] as const;

/**
 * Any event a SocialFetch webhook endpoint can receive. Pass it to `constructEvent` when one
 * endpoint gets both monitor and Ad Tracker events: `constructEvent<WebhookEvent>(...)`.
 */
export type WebhookEvent = MonitorEvent | AdTrackerEvent;

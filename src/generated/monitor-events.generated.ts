// Generated from the public Social Fetch API contract. Do not edit by hand.

import type {
	GET_v1_instagram_profiles_handle_posts_Response,
	GET_v1_instagram_profiles_handle_reels_Response,
	GET_v1_instagram_profiles_userId_tagged_posts_Response,
	GET_v1_instagram_search_hashtags_Response,
	GET_v1_reddit_search_Response,
	GET_v1_reddit_subreddits_search_Response,
	GET_v1_reddit_subreddits_subreddit_posts_Response,
	GET_v1_tiktok_profiles_handle_videos_Response,
	GET_v1_tiktok_search_Response,
	GET_v1_tiktok_search_top_Response,
	GET_v1_twitter_profiles_handle_tweets_Response,
	GET_v1_twitter_search_Response,
	GET_v1_youtube_channels_videos_Response,
	GET_v2_linkedin_organizations_organizationId_posts_Response,
	GET_v2_linkedin_people_entityId_posts_Response,
} from "./operation-aliases.generated.js";

/**
 * Fields common to every monitor event envelope.
 */
export interface MonitorEventEnvelopeBase {
	id: string;
	apiVersion: string;
	createdAt: string;
	monitor: { id: string; name: string };
	source: { operationId: string; params: Record<string, unknown> };
	billing: { creditsCharged: number };
}

/** Payload for a `<operationId>.new_items` event — fired when a diff finds new items. */
export interface MonitorNewItemsEventData<TItem> {
	items: TItem[];
	count: number;
	truncated: boolean;
}

/** Payload for `monitor.status_changed`. */
export interface MonitorStatusChangedEventData {
	from: "active" | "paused" | "exhausted" | "broken";
	to: "active" | "paused" | "exhausted" | "broken";
	reason: string | null;
}

/** Payload for `webhook_endpoint.test` — shape varies with the sampled source. */
export interface WebhookEndpointTestEventData {
	sample: true;
	[key: string]: unknown;
}

/**
 * Every event type Monitors can deliver,
 * discriminated on `type`. One `<operationId>.new_items` member per watchable public API
 * source, generated from `watch` metadata, plus the two structural event types.
 */
export type MonitorEvent =
	| (MonitorEventEnvelopeBase & {
			/** New posts from a person (`linkedin.live.person.posts.v2`). */
			type: "linkedin.live.person.posts.v2.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v2_linkedin_people_entityId_posts_Response["data"]["activities"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New posts from an organisation (`linkedin.live.organization.posts.v2`). */
			type: "linkedin.live.organization.posts.v2.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v2_linkedin_organizations_organizationId_posts_Response["data"]["activities"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New videos from a profile (`tiktok.profile.videos.list`). */
			type: "tiktok.profile.videos.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_tiktok_profiles_handle_videos_Response["data"]["videos"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New videos matching a search (`tiktok.search.videos.list`). */
			type: "tiktok.search.videos.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<GET_v1_tiktok_search_Response["data"]["videos"]>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New posts matching a Top search (`tiktok.search.top.list`). */
			type: "tiktok.search.top.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_tiktok_search_top_Response["data"]["items"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New tweets from a profile (`twitter.profile.tweets.list`). */
			type: "twitter.profile.tweets.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_twitter_profiles_handle_tweets_Response["data"]["tweets"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New tweets matching a search (`twitter.search.list`). */
			type: "twitter.search.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<GET_v1_twitter_search_Response["data"]["tweets"]>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New posts from a profile (`instagram.profile.posts.list`). */
			type: "instagram.profile.posts.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_instagram_profiles_handle_posts_Response["data"]["posts"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New reels from a profile (`instagram.profile.reels.list`). */
			type: "instagram.profile.reels.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_instagram_profiles_handle_reels_Response["data"]["reels"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New tagged posts from a profile (`instagram.profile.taggedPosts.list`). */
			type: "instagram.profile.taggedPosts.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_instagram_profiles_userId_tagged_posts_Response["data"]["posts"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New posts for a hashtag (`instagram.search.hashtag.list`). */
			type: "instagram.search.hashtag.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_instagram_search_hashtags_Response["data"]["posts"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New posts in a subreddit (`reddit.subreddit.posts.list`). */
			type: "reddit.subreddit.posts.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_reddit_subreddits_subreddit_posts_Response["data"]["posts"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New posts matching a search in a subreddit (`reddit.subreddit.search.list`). */
			type: "reddit.subreddit.search.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_reddit_subreddits_search_Response["data"]["posts"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New posts matching a search (`reddit.search.list`). */
			type: "reddit.search.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<GET_v1_reddit_search_Response["data"]["posts"]>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			/** New videos from a channel (`youtube.channel.videos.list`). */
			type: "youtube.channel.videos.list.new_items";
			data: MonitorNewItemsEventData<
				NonNullable<
					NonNullable<
						GET_v1_youtube_channels_videos_Response["data"]["videos"]
					>[number]
				>
			>;
	  })
	| (MonitorEventEnvelopeBase & {
			type: "monitor.status_changed";
			data: MonitorStatusChangedEventData;
	  })
	| (MonitorEventEnvelopeBase & {
			type: "webhook_endpoint.test";
			data: WebhookEndpointTestEventData;
	  });

/** Every `MonitorEvent["type"]` literal, in the same order as the `MonitorEvent` union. */
export const MONITOR_EVENT_TYPES = [
	"linkedin.live.person.posts.v2.new_items",
	"linkedin.live.organization.posts.v2.new_items",
	"tiktok.profile.videos.list.new_items",
	"tiktok.search.videos.list.new_items",
	"tiktok.search.top.list.new_items",
	"twitter.profile.tweets.list.new_items",
	"twitter.search.list.new_items",
	"instagram.profile.posts.list.new_items",
	"instagram.profile.reels.list.new_items",
	"instagram.profile.taggedPosts.list.new_items",
	"instagram.search.hashtag.list.new_items",
	"reddit.subreddit.posts.list.new_items",
	"reddit.subreddit.search.list.new_items",
	"reddit.search.list.new_items",
	"youtube.channel.videos.list.new_items",
	"monitor.status_changed",
	"webhook_endpoint.test",
] as const;

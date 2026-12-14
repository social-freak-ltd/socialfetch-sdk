import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_youtube_channel_Query,
	GET_v1_youtube_channel_Response,
	GET_v1_youtube_channels_community_posts_Query,
	GET_v1_youtube_channels_community_posts_Response,
	GET_v1_youtube_channels_search_Query,
	GET_v1_youtube_channels_search_Response,
	GET_v1_youtube_channels_shorts_Query,
	GET_v1_youtube_channels_shorts_Response,
	GET_v1_youtube_channels_videos_Query,
	GET_v1_youtube_channels_videos_Response,
	GET_v1_youtube_community_posts_Query,
	GET_v1_youtube_community_posts_Response,
	GET_v1_youtube_playlists_Query,
	GET_v1_youtube_playlists_Response,
	GET_v1_youtube_search_hashtags_Query,
	GET_v1_youtube_search_hashtags_Response,
	GET_v1_youtube_search_Query,
	GET_v1_youtube_search_Response,
	GET_v1_youtube_shorts_trending_Response,
	GET_v1_youtube_videos_comments_Query,
	GET_v1_youtube_videos_comments_Response,
	GET_v1_youtube_videos_comments_replies_Query,
	GET_v1_youtube_videos_comments_replies_Response,
	GET_v1_youtube_videos_Query,
	GET_v1_youtube_videos_Response,
	GET_v1_youtube_videos_transcript_Query,
	GET_v1_youtube_videos_transcript_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_youtube_channel,
	GET_v1_youtube_channels_community_posts,
	GET_v1_youtube_channels_search,
	GET_v1_youtube_channels_shorts,
	GET_v1_youtube_channels_videos,
	GET_v1_youtube_community_posts,
	GET_v1_youtube_playlists,
	GET_v1_youtube_search,
	GET_v1_youtube_search_hashtags,
	GET_v1_youtube_shorts_trending,
	GET_v1_youtube_videos,
	GET_v1_youtube_videos_comments,
	GET_v1_youtube_videos_comments_replies,
	GET_v1_youtube_videos_transcript,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type YouTubeChannelResponse = GET_v1_youtube_channel_Response;
export type GetYouTubeChannelParams = GET_v1_youtube_channel_Query;
export type YouTubeChannelVideosResponse =
	GET_v1_youtube_channels_videos_Response;
export type GetYouTubeChannelVideosParams =
	GET_v1_youtube_channels_videos_Query;
export type YouTubeChannelSearchResponse =
	GET_v1_youtube_channels_search_Response;
export type SearchYouTubeChannelParams = GET_v1_youtube_channels_search_Query;
export type YouTubeChannelCommunityPostsResponse =
	GET_v1_youtube_channels_community_posts_Response;
export type GetYouTubeChannelCommunityPostsParams =
	GET_v1_youtube_channels_community_posts_Query;
export type YouTubeChannelShortsResponse =
	GET_v1_youtube_channels_shorts_Response;
export type GetYouTubeChannelShortsParams =
	GET_v1_youtube_channels_shorts_Query;
export type YouTubePlaylistResponse = GET_v1_youtube_playlists_Response;
export type GetYouTubePlaylistParams = GET_v1_youtube_playlists_Query;
export type YouTubeCommunityPostResponse =
	GET_v1_youtube_community_posts_Response;
export type GetYouTubeCommunityPostParams =
	GET_v1_youtube_community_posts_Query;
export type YouTubeSearchResponse = GET_v1_youtube_search_Response;
export type SearchYouTubeParams = GET_v1_youtube_search_Query;
export type YouTubeHashtagSearchResponse =
	GET_v1_youtube_search_hashtags_Response;
export type SearchYouTubeHashtagParams = GET_v1_youtube_search_hashtags_Query;
export type YouTubeTrendingShortsResponse =
	GET_v1_youtube_shorts_trending_Response;
export type YouTubeVideoResponse = GET_v1_youtube_videos_Response;
export type GetYouTubeVideoParams = GET_v1_youtube_videos_Query;
export type YouTubeVideoCommentsResponse =
	GET_v1_youtube_videos_comments_Response;
export type GetYouTubeVideoCommentsParams =
	GET_v1_youtube_videos_comments_Query;
export type YouTubeVideoCommentRepliesResponse =
	GET_v1_youtube_videos_comments_replies_Response;
export type GetYouTubeVideoCommentRepliesParams =
	GET_v1_youtube_videos_comments_replies_Query;
export type YouTubeVideoTranscriptResponse =
	GET_v1_youtube_videos_transcript_Response;
export type GetYouTubeVideoTranscriptParams =
	GET_v1_youtube_videos_transcript_Query;

const YOUTUBE_EXTRA_OPERATIONS = {
	channelPlaylists: { method: "GET", path: "/v1/youtube/channels/playlists" },
	channelLiveStreams: {
		method: "GET",
		path: "/v1/youtube/channels/live-streams",
	},
	videoSponsors: { method: "GET", path: "/v1/youtube/videos/sponsors" },
	searchSuggestions: { method: "GET", path: "/v1/youtube/search/suggestions" },
} as const;

type YouTubeEnvelope<TData> = {
	data: TData;
	meta: { requestId: string; creditsCharged: number; version: string };
};
type YouTubeCursorPage = { hasMore: boolean; nextCursor: string | null };
type YouTubeChannelRef = {
	platform: "youtube";
	platformUserId: string | null;
	handle: string | null;
	displayName: string | null;
};

export type GetYouTubeChannelPlaylistsParams = {
	channelId?: string;
	handle?: string;
	cursor?: string;
};
export type YouTubeChannelPlaylistsResponse = YouTubeEnvelope<{
	lookupStatus: "found" | "not_found";
	channel: (YouTubeChannelRef & { profileUrl: string | null }) | null;
	playlists: {
		id: string;
		url: string;
		title: string | null;
		thumbnailUrl: string | null;
		videoCount: number | null;
		firstVideoId: string | null;
	}[];
	page: YouTubeCursorPage;
}>;

export type GetYouTubeChannelLiveStreamsParams =
	GetYouTubeChannelPlaylistsParams;
export type YouTubeChannelLiveStreamsResponse = YouTubeEnvelope<{
	lookupStatus: "found" | "not_found";
	streams: {
		id: string;
		url: string;
		title: string | null;
		thumbnailUrl: string | null;
		status: "live" | "upcoming" | "ended" | null;
		viewCount: number | null;
		watchingCount: number | null;
		viewCountText: string | null;
		publishedTimeText: string | null;
		durationSeconds: number | null;
		durationText: string | null;
	}[];
	page: YouTubeCursorPage;
}>;

export type GetYouTubeVideoSponsorsParams = { url: string; language?: string };
export type YouTubeVideoSponsorsResponse = YouTubeEnvelope<{
	lookupStatus: "found" | "not_found";
	video: {
		id: string;
		url: string;
		title: string | null;
		isPaidPromotion: boolean | null;
		channel:
			| (YouTubeChannelRef & {
					profileUrl: string | null;
					avatarUrl: string | null;
			  })
			| null;
	} | null;
	sponsors: {
		name: string;
		website: string | null;
		confidence: "high" | "medium" | "low" | null;
		evidence: { source: string | null; text: string | null }[];
	}[];
	transcriptChecked: boolean | null;
}>;

export type SearchYouTubeSuggestionsParams = { query: string };
export type YouTubeSearchSuggestionsResponse = YouTubeEnvelope<{
	query: string;
	suggestions: {
		text: string;
		type: "query" | "channel";
		channel: (YouTubeChannelRef & { avatarUrl: string | null }) | null;
	}[];
	totalSuggestions: number;
}>;

function definedQuery(
	params: Record<string, string | undefined>,
): Record<string, string> {
	const query: Record<string, string> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value;
	}
	return query;
}

export class SocialFetchYouTubeResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getChannel(
		params: GetYouTubeChannelParams,
	): Promise<Result<YouTubeChannelResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeChannelResponse>(
			this.config,
			GET_v1_youtube_channel.path,
			{
				method: GET_v1_youtube_channel.method,
				query,
			},
		);
	}

	getChannelVideos(
		params: GetYouTubeChannelVideosParams,
	): Promise<Result<YouTubeChannelVideosResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeChannelVideosResponse>(
			this.config,
			GET_v1_youtube_channels_videos.path,
			{
				method: GET_v1_youtube_channels_videos.method,
				query,
			},
		);
	}

	getVideo(
		params: GetYouTubeVideoParams,
	): Promise<Result<YouTubeVideoResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeVideoResponse>(
			this.config,
			GET_v1_youtube_videos.path,
			{
				method: GET_v1_youtube_videos.method,
				query,
			},
		);
	}

	search(
		params: SearchYouTubeParams,
	): Promise<Result<YouTubeSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeSearchResponse>(
			this.config,
			GET_v1_youtube_search.path,
			{
				method: GET_v1_youtube_search.method,
				query,
			},
		);
	}

	searchHashtag(
		params: SearchYouTubeHashtagParams,
	): Promise<Result<YouTubeHashtagSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeHashtagSearchResponse>(
			this.config,
			GET_v1_youtube_search_hashtags.path,
			{
				method: GET_v1_youtube_search_hashtags.method,
				query,
			},
		);
	}

	getPlaylist(
		params: GetYouTubePlaylistParams,
	): Promise<Result<YouTubePlaylistResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubePlaylistResponse>(
			this.config,
			GET_v1_youtube_playlists.path,
			{
				method: GET_v1_youtube_playlists.method,
				query,
			},
		);
	}

	getCommunityPost(
		params: GetYouTubeCommunityPostParams,
	): Promise<Result<YouTubeCommunityPostResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeCommunityPostResponse>(
			this.config,
			GET_v1_youtube_community_posts.path,
			{
				method: GET_v1_youtube_community_posts.method,
				query,
			},
		);
	}

	getTrendingShorts(): Promise<
		Result<YouTubeTrendingShortsResponse, SocialFetchSdkError>
	> {
		return requestJson<YouTubeTrendingShortsResponse>(
			this.config,
			GET_v1_youtube_shorts_trending.path,
			{
				method: GET_v1_youtube_shorts_trending.method,
			},
		);
	}

	getChannelShorts(
		params: GetYouTubeChannelShortsParams,
	): Promise<Result<YouTubeChannelShortsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeChannelShortsResponse>(
			this.config,
			GET_v1_youtube_channels_shorts.path,
			{
				method: GET_v1_youtube_channels_shorts.method,
				query,
			},
		);
	}

	searchChannel(
		params: SearchYouTubeChannelParams,
	): Promise<Result<YouTubeChannelSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeChannelSearchResponse>(
			this.config,
			GET_v1_youtube_channels_search.path,
			{
				method: GET_v1_youtube_channels_search.method,
				query,
			},
		);
	}

	getChannelCommunityPosts(
		params: GetYouTubeChannelCommunityPostsParams,
	): Promise<
		Result<YouTubeChannelCommunityPostsResponse, SocialFetchSdkError>
	> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeChannelCommunityPostsResponse>(
			this.config,
			GET_v1_youtube_channels_community_posts.path,
			{
				method: GET_v1_youtube_channels_community_posts.method,
				query,
			},
		);
	}

	getVideoTranscript(
		params: GetYouTubeVideoTranscriptParams,
	): Promise<Result<YouTubeVideoTranscriptResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeVideoTranscriptResponse>(
			this.config,
			GET_v1_youtube_videos_transcript.path,
			{
				method: GET_v1_youtube_videos_transcript.method,
				query,
			},
		);
	}

	getVideoComments(
		params: GetYouTubeVideoCommentsParams,
	): Promise<Result<YouTubeVideoCommentsResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeVideoCommentsResponse>(
			this.config,
			GET_v1_youtube_videos_comments.path,
			{
				method: GET_v1_youtube_videos_comments.method,
				query,
			},
		);
	}

	getVideoCommentReplies(
		params: GetYouTubeVideoCommentRepliesParams,
	): Promise<Result<YouTubeVideoCommentRepliesResponse, SocialFetchSdkError>> {
		const query: Record<string, string | number | boolean | undefined> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value !== undefined) {
				query[key] = value as string | number | boolean;
			}
		}
		return requestJson<YouTubeVideoCommentRepliesResponse>(
			this.config,
			GET_v1_youtube_videos_comments_replies.path,
			{
				method: GET_v1_youtube_videos_comments_replies.method,
				query,
			},
		);
	}
	getChannelPlaylists(
		params: GetYouTubeChannelPlaylistsParams,
	): Promise<Result<YouTubeChannelPlaylistsResponse, SocialFetchSdkError>> {
		const op = YOUTUBE_EXTRA_OPERATIONS.channelPlaylists;
		return requestJson<YouTubeChannelPlaylistsResponse>(this.config, op.path, {
			method: op.method,
			query: definedQuery(params),
		});
	}

	getChannelLiveStreams(
		params: GetYouTubeChannelLiveStreamsParams,
	): Promise<Result<YouTubeChannelLiveStreamsResponse, SocialFetchSdkError>> {
		const op = YOUTUBE_EXTRA_OPERATIONS.channelLiveStreams;
		return requestJson<YouTubeChannelLiveStreamsResponse>(
			this.config,
			op.path,
			{ method: op.method, query: definedQuery(params) },
		);
	}

	getVideoSponsors(
		params: GetYouTubeVideoSponsorsParams,
	): Promise<Result<YouTubeVideoSponsorsResponse, SocialFetchSdkError>> {
		const op = YOUTUBE_EXTRA_OPERATIONS.videoSponsors;
		return requestJson<YouTubeVideoSponsorsResponse>(this.config, op.path, {
			method: op.method,
			query: definedQuery(params),
		});
	}

	searchSuggestions(
		params: SearchYouTubeSuggestionsParams,
	): Promise<Result<YouTubeSearchSuggestionsResponse, SocialFetchSdkError>> {
		const op = YOUTUBE_EXTRA_OPERATIONS.searchSuggestions;
		return requestJson<YouTubeSearchSuggestionsResponse>(this.config, op.path, {
			method: op.method,
			query: definedQuery(params),
		});
	}
}

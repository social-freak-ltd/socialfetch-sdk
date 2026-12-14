import { describe, expect, expectTypeOf, it } from "vitest";
import type { SocialFetchSdkError } from "./errors.js";
import type {
	BalanceResponse,
	ExtractResultError,
	ExtractResultValue,
	FacebookPostTranscriptResponse,
	GetFacebookProfilePhotosParams,
	GetInstagramProfileParams,
	GetProfileLiveParams,
	GetRedditSubredditParams,
	GetThreadsProfileParams,
	GetTikTokVideoCommentsParams,
	GetTwitterCommunityParams,
	GetTwitterCommunityTweetsParams,
	GetTwitterProfileTweetsParams,
	GetYouTubeVideoParams,
	RedditSubredditResponse,
	SearchTwitterResponse,
	ThreadsProfileResponse,
	TikTokVideoCommentsResponse,
	TikTokVideoResponse,
	WhoamiResponse,
	YouTubeVideoResponse,
} from "./index.js";
import {
	DEFAULT_API_BASE_URL,
	err,
	isSocialFetchSdkError,
	ok,
	PUBLIC_API_ERROR_CODES,
	SocialFetchClient,
	unwrap,
} from "./index.js";
import type { WhoamiResponse as AuthWhoamiResponse } from "./resources/auth.js";
import type { BalanceResponse as BillingBalanceResponse } from "./resources/billing.js";
import type {
	FacebookPostTranscriptResponse as ResourceFacebookPostTranscriptResponse,
	GetFacebookProfilePhotosParams as ResourceGetFacebookProfilePhotosParams,
} from "./resources/facebook.js";
import type { GetInstagramProfileParams as ResourceGetInstagramProfileParams } from "./resources/instagram.js";
import type {
	GetRedditSubredditParams as ResourceGetRedditSubredditParams,
	RedditSubredditResponse as ResourceRedditSubredditResponse,
} from "./resources/reddit.js";
import type {
	GetThreadsProfileParams as ResourceGetThreadsProfileParams,
	ThreadsProfileResponse as ResourceThreadsProfileResponse,
} from "./resources/threads.js";
import type {
	GetProfileLiveParams as ResourceGetProfileLiveParams,
	GetTikTokVideoCommentsParams as ResourceGetTikTokVideoCommentsParams,
	TikTokVideoCommentsResponse as ResourceTikTokVideoCommentsResponse,
} from "./resources/tiktok.js";
import type {
	GetTwitterCommunityParams as ResourceGetTwitterCommunityParams,
	GetTwitterCommunityTweetsParams as ResourceGetTwitterCommunityTweetsParams,
	GetTwitterProfileTweetsParams as ResourceGetTwitterProfileTweetsParams,
	SearchTwitterResponse as ResourceSearchTwitterResponse,
} from "./resources/twitter.js";
import type {
	GetYouTubeVideoParams as ResourceGetYouTubeVideoParams,
	YouTubeVideoResponse as ResourceYouTubeVideoResponse,
} from "./resources/youtube.js";

describe("public SDK exports", () => {
	it("exports core runtime helpers", () => {
		expect(typeof DEFAULT_API_BASE_URL).toBe("string");
		expect(typeof SocialFetchClient).toBe("function");
		expect(typeof isSocialFetchSdkError).toBe("function");
		expect(typeof unwrap).toBe("function");
		expect(typeof ok).toBe("function");
		expect(typeof err).toBe("function");
		expect(Array.isArray(PUBLIC_API_ERROR_CODES)).toBe(true);
	});

	it("re-exports common request and response aliases", () => {
		expectTypeOf<WhoamiResponse>().toEqualTypeOf<AuthWhoamiResponse>();
		expectTypeOf<BalanceResponse>().toEqualTypeOf<BillingBalanceResponse>();
		expectTypeOf<GetProfileLiveParams>().toEqualTypeOf<ResourceGetProfileLiveParams>();
		expectTypeOf<GetTikTokVideoCommentsParams>().toEqualTypeOf<ResourceGetTikTokVideoCommentsParams>();
		expectTypeOf<TikTokVideoCommentsResponse>().toEqualTypeOf<ResourceTikTokVideoCommentsResponse>();
		expectTypeOf<GetTwitterCommunityParams>().toEqualTypeOf<ResourceGetTwitterCommunityParams>();
		expectTypeOf<GetTwitterCommunityTweetsParams>().toEqualTypeOf<ResourceGetTwitterCommunityTweetsParams>();
		expectTypeOf<GetTwitterProfileTweetsParams>().toEqualTypeOf<ResourceGetTwitterProfileTweetsParams>();
		expectTypeOf<SearchTwitterResponse>().toEqualTypeOf<ResourceSearchTwitterResponse>();
		expectTypeOf<GetFacebookProfilePhotosParams>().toEqualTypeOf<ResourceGetFacebookProfilePhotosParams>();
		expectTypeOf<FacebookPostTranscriptResponse>().toEqualTypeOf<ResourceFacebookPostTranscriptResponse>();
		expectTypeOf<GetInstagramProfileParams>().toEqualTypeOf<ResourceGetInstagramProfileParams>();
		expectTypeOf<GetRedditSubredditParams>().toEqualTypeOf<ResourceGetRedditSubredditParams>();
		expectTypeOf<RedditSubredditResponse>().toEqualTypeOf<ResourceRedditSubredditResponse>();
		expectTypeOf<GetThreadsProfileParams>().toEqualTypeOf<ResourceGetThreadsProfileParams>();
		expectTypeOf<ThreadsProfileResponse>().toEqualTypeOf<ResourceThreadsProfileResponse>();
		expectTypeOf<GetYouTubeVideoParams>().toEqualTypeOf<ResourceGetYouTubeVideoParams>();
		expectTypeOf<YouTubeVideoResponse>().toEqualTypeOf<ResourceYouTubeVideoResponse>();
	});

	it("extracts success and error types from result-returning methods", () => {
		expectTypeOf<
			ExtractResultValue<ReturnType<SocialFetchClient["tiktok"]["getVideo"]>>
		>().toEqualTypeOf<TikTokVideoResponse>();
		expectTypeOf<
			ExtractResultValue<ReturnType<SocialFetchClient["auth"]["whoami"]>>
		>().toEqualTypeOf<AuthWhoamiResponse>();
		expectTypeOf<
			ExtractResultError<ReturnType<SocialFetchClient["auth"]["whoami"]>>
		>().toEqualTypeOf<SocialFetchSdkError>();
	});
});

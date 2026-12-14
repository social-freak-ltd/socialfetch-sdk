// Generated from the public Social Fetch API contract. Do not edit by hand.

export const GET_health = {
	method: "GET" as const,
	path: "/health" as const,
	operationKey: "GET /health" as const,
	tags: ["System"] as const,
	requiresApiKey: false as const,
} as const;

export const GET_v1_airbnb_listings_listingId = {
	method: "GET" as const,
	path: "/v1/airbnb/listings/{listingId}" as const,
	operationKey: "GET /v1/airbnb/listings/{listingId}" as const,
	tags: ["Airbnb"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_airbnb_listings_listingId_availability = {
	method: "GET" as const,
	path: "/v1/airbnb/listings/{listingId}/availability" as const,
	operationKey: "GET /v1/airbnb/listings/{listingId}/availability" as const,
	tags: ["Airbnb"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_airbnb_listings_listingId_reviews = {
	method: "GET" as const,
	path: "/v1/airbnb/listings/{listingId}/reviews" as const,
	operationKey: "GET /v1/airbnb/listings/{listingId}/reviews" as const,
	tags: ["Airbnb"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_airbnb_search = {
	method: "GET" as const,
	path: "/v1/airbnb/search" as const,
	operationKey: "GET /v1/airbnb/search" as const,
	tags: ["Airbnb"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_amazon_shop = {
	method: "GET" as const,
	path: "/v1/amazon/shop" as const,
	operationKey: "GET /v1/amazon/shop" as const,
	tags: ["Amazon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_app_store_apps = {
	method: "GET" as const,
	path: "/v1/apple-app-store/apps" as const,
	operationKey: "GET /v1/apple-app-store/apps" as const,
	tags: ["Apple App Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_app_store_apps_search = {
	method: "GET" as const,
	path: "/v1/apple-app-store/apps/search" as const,
	operationKey: "GET /v1/apple-app-store/apps/search" as const,
	tags: ["Apple App Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_app_store_apps_appId = {
	method: "GET" as const,
	path: "/v1/apple-app-store/apps/{appId}" as const,
	operationKey: "GET /v1/apple-app-store/apps/{appId}" as const,
	tags: ["Apple App Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_app_store_apps_appId_details = {
	method: "GET" as const,
	path: "/v1/apple-app-store/apps/{appId}/details" as const,
	operationKey: "GET /v1/apple-app-store/apps/{appId}/details" as const,
	tags: ["Apple App Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_app_store_apps_appId_in_app_purchases = {
	method: "GET" as const,
	path: "/v1/apple-app-store/apps/{appId}/in-app-purchases" as const,
	operationKey:
		"GET /v1/apple-app-store/apps/{appId}/in-app-purchases" as const,
	tags: ["Apple App Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_app_store_apps_appId_reviews = {
	method: "GET" as const,
	path: "/v1/apple-app-store/apps/{appId}/reviews" as const,
	operationKey: "GET /v1/apple-app-store/apps/{appId}/reviews" as const,
	tags: ["Apple App Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_app_store_charts = {
	method: "GET" as const,
	path: "/v1/apple-app-store/charts" as const,
	operationKey: "GET /v1/apple-app-store/charts" as const,
	tags: ["Apple App Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_app_store_developers_developerId = {
	method: "GET" as const,
	path: "/v1/apple-app-store/developers/{developerId}" as const,
	operationKey: "GET /v1/apple-app-store/developers/{developerId}" as const,
	tags: ["Apple App Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_music_album = {
	method: "GET" as const,
	path: "/v1/apple-music/album" as const,
	operationKey: "GET /v1/apple-music/album" as const,
	tags: ["Apple Music"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_music_artist = {
	method: "GET" as const,
	path: "/v1/apple-music/artist" as const,
	operationKey: "GET /v1/apple-music/artist" as const,
	tags: ["Apple Music"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_music_search = {
	method: "GET" as const,
	path: "/v1/apple-music/search" as const,
	operationKey: "GET /v1/apple-music/search" as const,
	tags: ["Apple Music"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_apple_music_track = {
	method: "GET" as const,
	path: "/v1/apple-music/track" as const,
	operationKey: "GET /v1/apple-music/track" as const,
	tags: ["Apple Music"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_ask = {
	method: "POST" as const,
	path: "/v1/ask" as const,
	operationKey: "POST /v1/ask" as const,
	tags: ["System"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_balance = {
	method: "GET" as const,
	path: "/v1/balance" as const,
	operationKey: "GET /v1/balance" as const,
	tags: ["Auth"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_behance_freelance_briefs = {
	method: "GET" as const,
	path: "/v1/behance/freelance-briefs" as const,
	operationKey: "GET /v1/behance/freelance-briefs" as const,
	tags: ["Behance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_behance_freelance_briefs_briefId = {
	method: "GET" as const,
	path: "/v1/behance/freelance-briefs/{briefId}" as const,
	operationKey: "GET /v1/behance/freelance-briefs/{briefId}" as const,
	tags: ["Behance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_behance_profiles_username = {
	method: "GET" as const,
	path: "/v1/behance/profiles/{username}" as const,
	operationKey: "GET /v1/behance/profiles/{username}" as const,
	tags: ["Behance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_behance_profiles_username_projects = {
	method: "GET" as const,
	path: "/v1/behance/profiles/{username}/projects" as const,
	operationKey: "GET /v1/behance/profiles/{username}/projects" as const,
	tags: ["Behance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_behance_projects_featured = {
	method: "GET" as const,
	path: "/v1/behance/projects/featured" as const,
	operationKey: "GET /v1/behance/projects/featured" as const,
	tags: ["Behance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_behance_projects_recent = {
	method: "GET" as const,
	path: "/v1/behance/projects/recent" as const,
	operationKey: "GET /v1/behance/projects/recent" as const,
	tags: ["Behance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_behance_projects_projectId = {
	method: "GET" as const,
	path: "/v1/behance/projects/{projectId}" as const,
	operationKey: "GET /v1/behance/projects/{projectId}" as const,
	tags: ["Behance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_behance_tags = {
	method: "GET" as const,
	path: "/v1/behance/tags" as const,
	operationKey: "GET /v1/behance/tags" as const,
	tags: ["Behance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_behance_tags_tag = {
	method: "GET" as const,
	path: "/v1/behance/tags/{tag}" as const,
	operationKey: "GET /v1/behance/tags/{tag}" as const,
	tags: ["Behance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_bing_rank = {
	method: "GET" as const,
	path: "/v1/bing/rank" as const,
	operationKey: "GET /v1/bing/rank" as const,
	tags: ["Bing"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_bing_search = {
	method: "GET" as const,
	path: "/v1/bing/search" as const,
	operationKey: "GET /v1/bing/search" as const,
	tags: ["Bing"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_bing_search_suggest = {
	method: "GET" as const,
	path: "/v1/bing/search/suggest" as const,
	operationKey: "GET /v1/bing/search/suggest" as const,
	tags: ["Bing"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_bing_videos = {
	method: "GET" as const,
	path: "/v1/bing/videos" as const,
	operationKey: "GET /v1/bing/videos" as const,
	tags: ["Bing"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_bluesky_posts = {
	method: "GET" as const,
	path: "/v1/bluesky/posts" as const,
	operationKey: "GET /v1/bluesky/posts" as const,
	tags: ["Bluesky"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_bluesky_profiles_handle = {
	method: "GET" as const,
	path: "/v1/bluesky/profiles/{handle}" as const,
	operationKey: "GET /v1/bluesky/profiles/{handle}" as const,
	tags: ["Bluesky"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_bluesky_profiles_handle_posts = {
	method: "GET" as const,
	path: "/v1/bluesky/profiles/{handle}/posts" as const,
	operationKey: "GET /v1/bluesky/profiles/{handle}/posts" as const,
	tags: ["Bluesky"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_booking_properties_propertyId_reviews = {
	method: "GET" as const,
	path: "/v1/booking/properties/{propertyId}/reviews" as const,
	operationKey: "GET /v1/booking/properties/{propertyId}/reviews" as const,
	tags: ["Booking.com"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_booking_property = {
	method: "GET" as const,
	path: "/v1/booking/property" as const,
	operationKey: "GET /v1/booking/property" as const,
	tags: ["Booking.com"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_booking_search = {
	method: "GET" as const,
	path: "/v1/booking/search" as const,
	operationKey: "GET /v1/booking/search" as const,
	tags: ["Booking.com"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_composites_brand_mentions = {
	method: "GET" as const,
	path: "/v1/composites/brand-mentions" as const,
	operationKey: "GET /v1/composites/brand-mentions" as const,
	tags: ["Composites"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_composites_comments = {
	method: "GET" as const,
	path: "/v1/composites/comments" as const,
	operationKey: "GET /v1/composites/comments" as const,
	tags: ["Composites"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_composites_creator_card = {
	method: "GET" as const,
	path: "/v1/composites/creator-card" as const,
	operationKey: "GET /v1/composites/creator-card" as const,
	tags: ["Composites"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_composites_creator_search = {
	method: "GET" as const,
	path: "/v1/composites/creator-search" as const,
	operationKey: "GET /v1/composites/creator-search" as const,
	tags: ["Composites"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_composites_creator_vet = {
	method: "GET" as const,
	path: "/v1/composites/creator-vet" as const,
	operationKey: "GET /v1/composites/creator-vet" as const,
	tags: ["Composites"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_composites_profile_everywhere = {
	method: "GET" as const,
	path: "/v1/composites/profile-everywhere" as const,
	operationKey: "GET /v1/composites/profile-everywhere" as const,
	tags: ["Composites"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_cosmos_collections = {
	method: "GET" as const,
	path: "/v1/cosmos/collections" as const,
	operationKey: "GET /v1/cosmos/collections" as const,
	tags: ["Cosmos"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_cosmos_collections_posts = {
	method: "GET" as const,
	path: "/v1/cosmos/collections/posts" as const,
	operationKey: "GET /v1/cosmos/collections/posts" as const,
	tags: ["Cosmos"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_cosmos_posts = {
	method: "GET" as const,
	path: "/v1/cosmos/posts" as const,
	operationKey: "GET /v1/cosmos/posts" as const,
	tags: ["Cosmos"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_cosmos_profiles_handle = {
	method: "GET" as const,
	path: "/v1/cosmos/profiles/{handle}" as const,
	operationKey: "GET /v1/cosmos/profiles/{handle}" as const,
	tags: ["Cosmos"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_cosmos_profiles_handle_collections = {
	method: "GET" as const,
	path: "/v1/cosmos/profiles/{handle}/collections" as const,
	operationKey: "GET /v1/cosmos/profiles/{handle}/collections" as const,
	tags: ["Cosmos"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_cosmos_profiles_handle_posts = {
	method: "GET" as const,
	path: "/v1/cosmos/profiles/{handle}/posts" as const,
	operationKey: "GET /v1/cosmos/profiles/{handle}/posts" as const,
	tags: ["Cosmos"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_cosmos_search_posts = {
	method: "GET" as const,
	path: "/v1/cosmos/search/posts" as const,
	operationKey: "GET /v1/cosmos/search/posts" as const,
	tags: ["Cosmos"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_categories_categoryId_videos = {
	method: "GET" as const,
	path: "/v1/dailymotion/categories/{categoryId}/videos" as const,
	operationKey: "GET /v1/dailymotion/categories/{categoryId}/videos" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_channels = {
	method: "GET" as const,
	path: "/v1/dailymotion/channels" as const,
	operationKey: "GET /v1/dailymotion/channels" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_feed_shorts = {
	method: "GET" as const,
	path: "/v1/dailymotion/feed/shorts" as const,
	operationKey: "GET /v1/dailymotion/feed/shorts" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_hashtags_hashtag_videos = {
	method: "GET" as const,
	path: "/v1/dailymotion/hashtags/{hashtag}/videos" as const,
	operationKey: "GET /v1/dailymotion/hashtags/{hashtag}/videos" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_playlists_playlistId = {
	method: "GET" as const,
	path: "/v1/dailymotion/playlists/{playlistId}" as const,
	operationKey: "GET /v1/dailymotion/playlists/{playlistId}" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_users_search = {
	method: "GET" as const,
	path: "/v1/dailymotion/users/search" as const,
	operationKey: "GET /v1/dailymotion/users/search" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_users_user = {
	method: "GET" as const,
	path: "/v1/dailymotion/users/{user}" as const,
	operationKey: "GET /v1/dailymotion/users/{user}" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_users_user_followers = {
	method: "GET" as const,
	path: "/v1/dailymotion/users/{user}/followers" as const,
	operationKey: "GET /v1/dailymotion/users/{user}/followers" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_users_user_following = {
	method: "GET" as const,
	path: "/v1/dailymotion/users/{user}/following" as const,
	operationKey: "GET /v1/dailymotion/users/{user}/following" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_users_user_playlists = {
	method: "GET" as const,
	path: "/v1/dailymotion/users/{user}/playlists" as const,
	operationKey: "GET /v1/dailymotion/users/{user}/playlists" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_users_user_videos = {
	method: "GET" as const,
	path: "/v1/dailymotion/users/{user}/videos" as const,
	operationKey: "GET /v1/dailymotion/users/{user}/videos" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_videos_search = {
	method: "GET" as const,
	path: "/v1/dailymotion/videos/search" as const,
	operationKey: "GET /v1/dailymotion/videos/search" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_videos_videoId = {
	method: "GET" as const,
	path: "/v1/dailymotion/videos/{videoId}" as const,
	operationKey: "GET /v1/dailymotion/videos/{videoId}" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_videos_videoId_comments = {
	method: "GET" as const,
	path: "/v1/dailymotion/videos/{videoId}/comments" as const,
	operationKey: "GET /v1/dailymotion/videos/{videoId}/comments" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_videos_videoId_comments_commentId_replies = {
	method: "GET" as const,
	path: "/v1/dailymotion/videos/{videoId}/comments/{commentId}/replies" as const,
	operationKey:
		"GET /v1/dailymotion/videos/{videoId}/comments/{commentId}/replies" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_videos_videoId_related = {
	method: "GET" as const,
	path: "/v1/dailymotion/videos/{videoId}/related" as const,
	operationKey: "GET /v1/dailymotion/videos/{videoId}/related" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_videos_videoId_subtitles = {
	method: "GET" as const,
	path: "/v1/dailymotion/videos/{videoId}/subtitles" as const,
	operationKey: "GET /v1/dailymotion/videos/{videoId}/subtitles" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dailymotion_videos_videoId_transcript = {
	method: "GET" as const,
	path: "/v1/dailymotion/videos/{videoId}/transcript" as const,
	operationKey: "GET /v1/dailymotion/videos/{videoId}/transcript" as const,
	tags: ["Dailymotion"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_albums = {
	method: "GET" as const,
	path: "/v1/deezer/albums" as const,
	operationKey: "GET /v1/deezer/albums" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_albums_upc_upc = {
	method: "GET" as const,
	path: "/v1/deezer/albums/upc/{upc}" as const,
	operationKey: "GET /v1/deezer/albums/upc/{upc}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_albums_albumId = {
	method: "GET" as const,
	path: "/v1/deezer/albums/{albumId}" as const,
	operationKey: "GET /v1/deezer/albums/{albumId}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_artists = {
	method: "GET" as const,
	path: "/v1/deezer/artists" as const,
	operationKey: "GET /v1/deezer/artists" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_artists_artistId = {
	method: "GET" as const,
	path: "/v1/deezer/artists/{artistId}" as const,
	operationKey: "GET /v1/deezer/artists/{artistId}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_artists_artistId_albums = {
	method: "GET" as const,
	path: "/v1/deezer/artists/{artistId}/albums" as const,
	operationKey: "GET /v1/deezer/artists/{artistId}/albums" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_artists_artistId_events = {
	method: "GET" as const,
	path: "/v1/deezer/artists/{artistId}/events" as const,
	operationKey: "GET /v1/deezer/artists/{artistId}/events" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_artists_artistId_mix = {
	method: "GET" as const,
	path: "/v1/deezer/artists/{artistId}/mix" as const,
	operationKey: "GET /v1/deezer/artists/{artistId}/mix" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_artists_artistId_playlists = {
	method: "GET" as const,
	path: "/v1/deezer/artists/{artistId}/playlists" as const,
	operationKey: "GET /v1/deezer/artists/{artistId}/playlists" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_artists_artistId_related = {
	method: "GET" as const,
	path: "/v1/deezer/artists/{artistId}/related" as const,
	operationKey: "GET /v1/deezer/artists/{artistId}/related" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_artists_artistId_top_tracks = {
	method: "GET" as const,
	path: "/v1/deezer/artists/{artistId}/top-tracks" as const,
	operationKey: "GET /v1/deezer/artists/{artistId}/top-tracks" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_charts = {
	method: "GET" as const,
	path: "/v1/deezer/charts" as const,
	operationKey: "GET /v1/deezer/charts" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_episodes_episodeId = {
	method: "GET" as const,
	path: "/v1/deezer/episodes/{episodeId}" as const,
	operationKey: "GET /v1/deezer/episodes/{episodeId}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_events = {
	method: "GET" as const,
	path: "/v1/deezer/events" as const,
	operationKey: "GET /v1/deezer/events" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_events_eventId = {
	method: "GET" as const,
	path: "/v1/deezer/events/{eventId}" as const,
	operationKey: "GET /v1/deezer/events/{eventId}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_genres = {
	method: "GET" as const,
	path: "/v1/deezer/genres" as const,
	operationKey: "GET /v1/deezer/genres" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_genres_genreId_artists = {
	method: "GET" as const,
	path: "/v1/deezer/genres/{genreId}/artists" as const,
	operationKey: "GET /v1/deezer/genres/{genreId}/artists" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_oembed = {
	method: "GET" as const,
	path: "/v1/deezer/oembed" as const,
	operationKey: "GET /v1/deezer/oembed" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_pages = {
	method: "GET" as const,
	path: "/v1/deezer/pages" as const,
	operationKey: "GET /v1/deezer/pages" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_playlists = {
	method: "GET" as const,
	path: "/v1/deezer/playlists" as const,
	operationKey: "GET /v1/deezer/playlists" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_playlists_playlistId = {
	method: "GET" as const,
	path: "/v1/deezer/playlists/{playlistId}" as const,
	operationKey: "GET /v1/deezer/playlists/{playlistId}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_playlists_playlistId_tracks = {
	method: "GET" as const,
	path: "/v1/deezer/playlists/{playlistId}/tracks" as const,
	operationKey: "GET /v1/deezer/playlists/{playlistId}/tracks" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_radios = {
	method: "GET" as const,
	path: "/v1/deezer/radios" as const,
	operationKey: "GET /v1/deezer/radios" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_radios_radioId_tracks = {
	method: "GET" as const,
	path: "/v1/deezer/radios/{radioId}/tracks" as const,
	operationKey: "GET /v1/deezer/radios/{radioId}/tracks" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_search = {
	method: "GET" as const,
	path: "/v1/deezer/search" as const,
	operationKey: "GET /v1/deezer/search" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_shows_showId = {
	method: "GET" as const,
	path: "/v1/deezer/shows/{showId}" as const,
	operationKey: "GET /v1/deezer/shows/{showId}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_shows_showId_episodes = {
	method: "GET" as const,
	path: "/v1/deezer/shows/{showId}/episodes" as const,
	operationKey: "GET /v1/deezer/shows/{showId}/episodes" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_stations_stationId = {
	method: "GET" as const,
	path: "/v1/deezer/stations/{stationId}" as const,
	operationKey: "GET /v1/deezer/stations/{stationId}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_tracks = {
	method: "GET" as const,
	path: "/v1/deezer/tracks" as const,
	operationKey: "GET /v1/deezer/tracks" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_tracks_isrc_isrc = {
	method: "GET" as const,
	path: "/v1/deezer/tracks/isrc/{isrc}" as const,
	operationKey: "GET /v1/deezer/tracks/isrc/{isrc}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_tracks_trackId = {
	method: "GET" as const,
	path: "/v1/deezer/tracks/{trackId}" as const,
	operationKey: "GET /v1/deezer/tracks/{trackId}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_tracks_trackId_lyrics = {
	method: "GET" as const,
	path: "/v1/deezer/tracks/{trackId}/lyrics" as const,
	operationKey: "GET /v1/deezer/tracks/{trackId}/lyrics" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_users_userId = {
	method: "GET" as const,
	path: "/v1/deezer/users/{userId}" as const,
	operationKey: "GET /v1/deezer/users/{userId}" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_users_userId_connections = {
	method: "GET" as const,
	path: "/v1/deezer/users/{userId}/connections" as const,
	operationKey: "GET /v1/deezer/users/{userId}/connections" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_users_userId_library = {
	method: "GET" as const,
	path: "/v1/deezer/users/{userId}/library" as const,
	operationKey: "GET /v1/deezer/users/{userId}/library" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_deezer_users_userId_playlists = {
	method: "GET" as const,
	path: "/v1/deezer/users/{userId}/playlists" as const,
	operationKey: "GET /v1/deezer/users/{userId}/playlists" as const,
	tags: ["Deezer"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_article = {
	method: "GET" as const,
	path: "/v1/dev-to/article" as const,
	operationKey: "GET /v1/dev-to/article" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_article_comments = {
	method: "GET" as const,
	path: "/v1/dev-to/article/comments" as const,
	operationKey: "GET /v1/dev-to/article/comments" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_article_details = {
	method: "GET" as const,
	path: "/v1/dev-to/article/details" as const,
	operationKey: "GET /v1/dev-to/article/details" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_articles = {
	method: "GET" as const,
	path: "/v1/dev-to/articles" as const,
	operationKey: "GET /v1/dev-to/articles" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_articles_search = {
	method: "GET" as const,
	path: "/v1/dev-to/articles/search" as const,
	operationKey: "GET /v1/dev-to/articles/search" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_comment = {
	method: "GET" as const,
	path: "/v1/dev-to/comment" as const,
	operationKey: "GET /v1/dev-to/comment" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_communities = {
	method: "GET" as const,
	path: "/v1/dev-to/communities" as const,
	operationKey: "GET /v1/dev-to/communities" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_events = {
	method: "GET" as const,
	path: "/v1/dev-to/events" as const,
	operationKey: "GET /v1/dev-to/events" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_feed = {
	method: "GET" as const,
	path: "/v1/dev-to/feed" as const,
	operationKey: "GET /v1/dev-to/feed" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_organization = {
	method: "GET" as const,
	path: "/v1/dev-to/organization" as const,
	operationKey: "GET /v1/dev-to/organization" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_organization_members = {
	method: "GET" as const,
	path: "/v1/dev-to/organization/members" as const,
	operationKey: "GET /v1/dev-to/organization/members" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_organizations = {
	method: "GET" as const,
	path: "/v1/dev-to/organizations" as const,
	operationKey: "GET /v1/dev-to/organizations" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_podcast_episode = {
	method: "GET" as const,
	path: "/v1/dev-to/podcast/episode" as const,
	operationKey: "GET /v1/dev-to/podcast/episode" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_podcast_episodes = {
	method: "GET" as const,
	path: "/v1/dev-to/podcast/episodes" as const,
	operationKey: "GET /v1/dev-to/podcast/episodes" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_tag = {
	method: "GET" as const,
	path: "/v1/dev-to/tag" as const,
	operationKey: "GET /v1/dev-to/tag" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_tags = {
	method: "GET" as const,
	path: "/v1/dev-to/tags" as const,
	operationKey: "GET /v1/dev-to/tags" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_trend = {
	method: "GET" as const,
	path: "/v1/dev-to/trend" as const,
	operationKey: "GET /v1/dev-to/trend" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_trends = {
	method: "GET" as const,
	path: "/v1/dev-to/trends" as const,
	operationKey: "GET /v1/dev-to/trends" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_user = {
	method: "GET" as const,
	path: "/v1/dev-to/user" as const,
	operationKey: "GET /v1/dev-to/user" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_user_profile = {
	method: "GET" as const,
	path: "/v1/dev-to/user/profile" as const,
	operationKey: "GET /v1/dev-to/user/profile" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dev_to_videos = {
	method: "GET" as const,
	path: "/v1/dev-to/videos" as const,
	operationKey: "GET /v1/dev-to/videos" as const,
	tags: ["Dev.to"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_announcement_channels_channelId = {
	method: "GET" as const,
	path: "/v1/discord/announcement-channels/{channelId}" as const,
	operationKey: "GET /v1/discord/announcement-channels/{channelId}" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_announcement_channels_channelId_posts_messageId = {
	method: "GET" as const,
	path: "/v1/discord/announcement-channels/{channelId}/posts/{messageId}" as const,
	operationKey:
		"GET /v1/discord/announcement-channels/{channelId}/posts/{messageId}" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_announcements_index = {
	method: "GET" as const,
	path: "/v1/discord/announcements/index" as const,
	operationKey: "GET /v1/discord/announcements/index" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_applications_collections = {
	method: "GET" as const,
	path: "/v1/discord/applications/collections" as const,
	operationKey: "GET /v1/discord/applications/collections" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_applications_index = {
	method: "GET" as const,
	path: "/v1/discord/applications/index" as const,
	operationKey: "GET /v1/discord/applications/index" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_applications_applicationId = {
	method: "GET" as const,
	path: "/v1/discord/applications/{applicationId}" as const,
	operationKey: "GET /v1/discord/applications/{applicationId}" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_applications_applicationId_similar = {
	method: "GET" as const,
	path: "/v1/discord/applications/{applicationId}/similar" as const,
	operationKey: "GET /v1/discord/applications/{applicationId}/similar" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_games_index = {
	method: "GET" as const,
	path: "/v1/discord/games/index" as const,
	operationKey: "GET /v1/discord/games/index" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_games_trending = {
	method: "GET" as const,
	path: "/v1/discord/games/trending" as const,
	operationKey: "GET /v1/discord/games/trending" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_games_applicationId = {
	method: "GET" as const,
	path: "/v1/discord/games/{applicationId}" as const,
	operationKey: "GET /v1/discord/games/{applicationId}" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_invites_code = {
	method: "GET" as const,
	path: "/v1/discord/invites/{code}" as const,
	operationKey: "GET /v1/discord/invites/{code}" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_servers = {
	method: "GET" as const,
	path: "/v1/discord/servers" as const,
	operationKey: "GET /v1/discord/servers" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_servers_index = {
	method: "GET" as const,
	path: "/v1/discord/servers/index" as const,
	operationKey: "GET /v1/discord/servers/index" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_servers_search = {
	method: "GET" as const,
	path: "/v1/discord/servers/search" as const,
	operationKey: "GET /v1/discord/servers/search" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_servers_serverId = {
	method: "GET" as const,
	path: "/v1/discord/servers/{serverId}" as const,
	operationKey: "GET /v1/discord/servers/{serverId}" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_servers_serverId_widget = {
	method: "GET" as const,
	path: "/v1/discord/servers/{serverId}/widget" as const,
	operationKey: "GET /v1/discord/servers/{serverId}/widget" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_discord_templates_code = {
	method: "GET" as const,
	path: "/v1/discord/templates/{code}" as const,
	operationKey: "GET /v1/discord/templates/{code}" as const,
	tags: ["Discord"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_douyin_profiles_secUid = {
	method: "GET" as const,
	path: "/v1/douyin/profiles/{secUid}" as const,
	operationKey: "GET /v1/douyin/profiles/{secUid}" as const,
	tags: ["Douyin"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_douyin_profiles_secUid_videos = {
	method: "GET" as const,
	path: "/v1/douyin/profiles/{secUid}/videos" as const,
	operationKey: "GET /v1/douyin/profiles/{secUid}/videos" as const,
	tags: ["Douyin"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_douyin_trending = {
	method: "GET" as const,
	path: "/v1/douyin/trending" as const,
	operationKey: "GET /v1/douyin/trending" as const,
	tags: ["Douyin"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_douyin_videos = {
	method: "GET" as const,
	path: "/v1/douyin/videos" as const,
	operationKey: "GET /v1/douyin/videos" as const,
	tags: ["Douyin"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_douyin_videos_comments = {
	method: "GET" as const,
	path: "/v1/douyin/videos/comments" as const,
	operationKey: "GET /v1/douyin/videos/comments" as const,
	tags: ["Douyin"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_briefs = {
	method: "GET" as const,
	path: "/v1/dribbble/briefs" as const,
	operationKey: "GET /v1/dribbble/briefs" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_briefs_briefId = {
	method: "GET" as const,
	path: "/v1/dribbble/briefs/{briefId}" as const,
	operationKey: "GET /v1/dribbble/briefs/{briefId}" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_designers_search = {
	method: "GET" as const,
	path: "/v1/dribbble/designers/search" as const,
	operationKey: "GET /v1/dribbble/designers/search" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_jobs_search = {
	method: "GET" as const,
	path: "/v1/dribbble/jobs/search" as const,
	operationKey: "GET /v1/dribbble/jobs/search" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_jobs_jobId = {
	method: "GET" as const,
	path: "/v1/dribbble/jobs/{jobId}" as const,
	operationKey: "GET /v1/dribbble/jobs/{jobId}" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_profiles_handle = {
	method: "GET" as const,
	path: "/v1/dribbble/profiles/{handle}" as const,
	operationKey: "GET /v1/dribbble/profiles/{handle}" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_profiles_handle_articles = {
	method: "GET" as const,
	path: "/v1/dribbble/profiles/{handle}/articles" as const,
	operationKey: "GET /v1/dribbble/profiles/{handle}/articles" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_profiles_handle_collections = {
	method: "GET" as const,
	path: "/v1/dribbble/profiles/{handle}/collections" as const,
	operationKey: "GET /v1/dribbble/profiles/{handle}/collections" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_profiles_handle_collections_collectionId = {
	method: "GET" as const,
	path: "/v1/dribbble/profiles/{handle}/collections/{collectionId}" as const,
	operationKey:
		"GET /v1/dribbble/profiles/{handle}/collections/{collectionId}" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_profiles_handle_members = {
	method: "GET" as const,
	path: "/v1/dribbble/profiles/{handle}/members" as const,
	operationKey: "GET /v1/dribbble/profiles/{handle}/members" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_profiles_handle_reviews = {
	method: "GET" as const,
	path: "/v1/dribbble/profiles/{handle}/reviews" as const,
	operationKey: "GET /v1/dribbble/profiles/{handle}/reviews" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_profiles_handle_services = {
	method: "GET" as const,
	path: "/v1/dribbble/profiles/{handle}/services" as const,
	operationKey: "GET /v1/dribbble/profiles/{handle}/services" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_profiles_handle_shots = {
	method: "GET" as const,
	path: "/v1/dribbble/profiles/{handle}/shots" as const,
	operationKey: "GET /v1/dribbble/profiles/{handle}/shots" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_services_search = {
	method: "GET" as const,
	path: "/v1/dribbble/services/search" as const,
	operationKey: "GET /v1/dribbble/services/search" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_services_serviceId = {
	method: "GET" as const,
	path: "/v1/dribbble/services/{serviceId}" as const,
	operationKey: "GET /v1/dribbble/services/{serviceId}" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_stories = {
	method: "GET" as const,
	path: "/v1/dribbble/stories" as const,
	operationKey: "GET /v1/dribbble/stories" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_dribbble_stories_slug = {
	method: "GET" as const,
	path: "/v1/dribbble/stories/{slug}" as const,
	operationKey: "GET /v1/dribbble/stories/{slug}" as const,
	tags: ["Dribbble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_duckduckgo_images = {
	method: "GET" as const,
	path: "/v1/duckduckgo/images" as const,
	operationKey: "GET /v1/duckduckgo/images" as const,
	tags: ["DuckDuckGo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_duckduckgo_instant_answer = {
	method: "GET" as const,
	path: "/v1/duckduckgo/instant-answer" as const,
	operationKey: "GET /v1/duckduckgo/instant-answer" as const,
	tags: ["DuckDuckGo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_duckduckgo_news = {
	method: "GET" as const,
	path: "/v1/duckduckgo/news" as const,
	operationKey: "GET /v1/duckduckgo/news" as const,
	tags: ["DuckDuckGo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_duckduckgo_rank = {
	method: "GET" as const,
	path: "/v1/duckduckgo/rank" as const,
	operationKey: "GET /v1/duckduckgo/rank" as const,
	tags: ["DuckDuckGo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_duckduckgo_search = {
	method: "GET" as const,
	path: "/v1/duckduckgo/search" as const,
	operationKey: "GET /v1/duckduckgo/search" as const,
	tags: ["DuckDuckGo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_duckduckgo_search_suggest = {
	method: "GET" as const,
	path: "/v1/duckduckgo/search/suggest" as const,
	operationKey: "GET /v1/duckduckgo/search/suggest" as const,
	tags: ["DuckDuckGo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_duckduckgo_videos = {
	method: "GET" as const,
	path: "/v1/duckduckgo/videos" as const,
	operationKey: "GET /v1/duckduckgo/videos" as const,
	tags: ["DuckDuckGo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_economy_consumer_spend = {
	method: "GET" as const,
	path: "/v1/economy/consumer-spend" as const,
	operationKey: "GET /v1/economy/consumer-spend" as const,
	tags: ["Economy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_economy_government_contracts = {
	method: "GET" as const,
	path: "/v1/economy/government-contracts" as const,
	operationKey: "GET /v1/economy/government-contracts" as const,
	tags: ["Economy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_economy_government_spend = {
	method: "GET" as const,
	path: "/v1/economy/government-spend" as const,
	operationKey: "GET /v1/economy/government-spend" as const,
	tags: ["Economy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_economy_imports = {
	method: "GET" as const,
	path: "/v1/economy/imports" as const,
	operationKey: "GET /v1/economy/imports" as const,
	tags: ["Economy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_economy_tourism_spend = {
	method: "GET" as const,
	path: "/v1/economy/tourism-spend" as const,
	operationKey: "GET /v1/economy/tourism-spend" as const,
	tags: ["Economy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_etsy_listing = {
	method: "GET" as const,
	path: "/v1/etsy/listing" as const,
	operationKey: "GET /v1/etsy/listing" as const,
	tags: ["Etsy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_etsy_listing_similar = {
	method: "GET" as const,
	path: "/v1/etsy/listing/similar" as const,
	operationKey: "GET /v1/etsy/listing/similar" as const,
	tags: ["Etsy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_etsy_search_suggestions = {
	method: "GET" as const,
	path: "/v1/etsy/search/suggestions" as const,
	operationKey: "GET /v1/etsy/search/suggestions" as const,
	tags: ["Etsy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_etsy_shop_listings = {
	method: "GET" as const,
	path: "/v1/etsy/shop/listings" as const,
	operationKey: "GET /v1/etsy/shop/listings" as const,
	tags: ["Etsy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_ad_library_ads = {
	method: "GET" as const,
	path: "/v1/facebook/ad-library/ads" as const,
	operationKey: "GET /v1/facebook/ad-library/ads" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_ad_library_ads_search = {
	method: "GET" as const,
	path: "/v1/facebook/ad-library/ads/search" as const,
	operationKey: "GET /v1/facebook/ad-library/ads/search" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_ad_library_companies_ads = {
	method: "GET" as const,
	path: "/v1/facebook/ad-library/companies/ads" as const,
	operationKey: "GET /v1/facebook/ad-library/companies/ads" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_ad_library_companies_search = {
	method: "GET" as const,
	path: "/v1/facebook/ad-library/companies/search" as const,
	operationKey: "GET /v1/facebook/ad-library/companies/search" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_events = {
	method: "GET" as const,
	path: "/v1/facebook/events" as const,
	operationKey: "GET /v1/facebook/events" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_events_details = {
	method: "GET" as const,
	path: "/v1/facebook/events/details" as const,
	operationKey: "GET /v1/facebook/events/details" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_events_search = {
	method: "GET" as const,
	path: "/v1/facebook/events/search" as const,
	operationKey: "GET /v1/facebook/events/search" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_groups = {
	method: "GET" as const,
	path: "/v1/facebook/groups" as const,
	operationKey: "GET /v1/facebook/groups" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_groups_posts = {
	method: "GET" as const,
	path: "/v1/facebook/groups/posts" as const,
	operationKey: "GET /v1/facebook/groups/posts" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_marketplace_items = {
	method: "GET" as const,
	path: "/v1/facebook/marketplace/items" as const,
	operationKey: "GET /v1/facebook/marketplace/items" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_marketplace_locations_search = {
	method: "GET" as const,
	path: "/v1/facebook/marketplace/locations/search" as const,
	operationKey: "GET /v1/facebook/marketplace/locations/search" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_marketplace_search = {
	method: "GET" as const,
	path: "/v1/facebook/marketplace/search" as const,
	operationKey: "GET /v1/facebook/marketplace/search" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_posts = {
	method: "GET" as const,
	path: "/v1/facebook/posts" as const,
	operationKey: "GET /v1/facebook/posts" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_posts_comments = {
	method: "GET" as const,
	path: "/v1/facebook/posts/comments" as const,
	operationKey: "GET /v1/facebook/posts/comments" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_posts_comments_replies = {
	method: "GET" as const,
	path: "/v1/facebook/posts/comments/replies" as const,
	operationKey: "GET /v1/facebook/posts/comments/replies" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_posts_transcript = {
	method: "GET" as const,
	path: "/v1/facebook/posts/transcript" as const,
	operationKey: "GET /v1/facebook/posts/transcript" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_profiles = {
	method: "GET" as const,
	path: "/v1/facebook/profiles" as const,
	operationKey: "GET /v1/facebook/profiles" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_profiles_events = {
	method: "GET" as const,
	path: "/v1/facebook/profiles/events" as const,
	operationKey: "GET /v1/facebook/profiles/events" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_profiles_photos = {
	method: "GET" as const,
	path: "/v1/facebook/profiles/photos" as const,
	operationKey: "GET /v1/facebook/profiles/photos" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_profiles_posts = {
	method: "GET" as const,
	path: "/v1/facebook/profiles/posts" as const,
	operationKey: "GET /v1/facebook/profiles/posts" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_profiles_reels = {
	method: "GET" as const,
	path: "/v1/facebook/profiles/reels" as const,
	operationKey: "GET /v1/facebook/profiles/reels" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_facebook_videos_search = {
	method: "GET" as const,
	path: "/v1/facebook/videos/search" as const,
	operationKey: "GET /v1/facebook/videos/search" as const,
	tags: ["Facebook"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki_activity = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}/activity" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}/activity" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki_article_comments = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}/article-comments" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}/article-comments" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki_category_members = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}/category-members" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}/category-members" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki_discussions = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}/discussions" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}/discussions" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki_discussions_threadId = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}/discussions/{threadId}" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}/discussions/{threadId}" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki_page = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}/page" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}/page" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki_pages = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}/pages" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}/pages" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki_recent_changes = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}/recent-changes" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}/recent-changes" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_fandom_wikis_wiki_search = {
	method: "GET" as const,
	path: "/v1/fandom/wikis/{wiki}/search" as const,
	operationKey: "GET /v1/fandom/wikis/{wiki}/search" as const,
	tags: ["Fandom"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_albums_albumId = {
	method: "GET" as const,
	path: "/v1/flickr/albums/{albumId}" as const,
	operationKey: "GET /v1/flickr/albums/{albumId}" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_commons_institutions = {
	method: "GET" as const,
	path: "/v1/flickr/commons/institutions" as const,
	operationKey: "GET /v1/flickr/commons/institutions" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_explore = {
	method: "GET" as const,
	path: "/v1/flickr/explore" as const,
	operationKey: "GET /v1/flickr/explore" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_galleries_galleryId = {
	method: "GET" as const,
	path: "/v1/flickr/galleries/{galleryId}" as const,
	operationKey: "GET /v1/flickr/galleries/{galleryId}" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_galleries_galleryId_comments = {
	method: "GET" as const,
	path: "/v1/flickr/galleries/{galleryId}/comments" as const,
	operationKey: "GET /v1/flickr/galleries/{galleryId}/comments" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_groups_search = {
	method: "GET" as const,
	path: "/v1/flickr/groups/search" as const,
	operationKey: "GET /v1/flickr/groups/search" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_groups_groupId = {
	method: "GET" as const,
	path: "/v1/flickr/groups/{groupId}" as const,
	operationKey: "GET /v1/flickr/groups/{groupId}" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_groups_groupId_discussions = {
	method: "GET" as const,
	path: "/v1/flickr/groups/{groupId}/discussions" as const,
	operationKey: "GET /v1/flickr/groups/{groupId}/discussions" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_groups_groupId_discussions_topicId_replies = {
	method: "GET" as const,
	path: "/v1/flickr/groups/{groupId}/discussions/{topicId}/replies" as const,
	operationKey:
		"GET /v1/flickr/groups/{groupId}/discussions/{topicId}/replies" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_groups_groupId_photos = {
	method: "GET" as const,
	path: "/v1/flickr/groups/{groupId}/photos" as const,
	operationKey: "GET /v1/flickr/groups/{groupId}/photos" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_photos_latest = {
	method: "GET" as const,
	path: "/v1/flickr/photos/latest" as const,
	operationKey: "GET /v1/flickr/photos/latest" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_photos_search = {
	method: "GET" as const,
	path: "/v1/flickr/photos/search" as const,
	operationKey: "GET /v1/flickr/photos/search" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_photos_photoId = {
	method: "GET" as const,
	path: "/v1/flickr/photos/{photoId}" as const,
	operationKey: "GET /v1/flickr/photos/{photoId}" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_photos_photoId_comments = {
	method: "GET" as const,
	path: "/v1/flickr/photos/{photoId}/comments" as const,
	operationKey: "GET /v1/flickr/photos/{photoId}/comments" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_photos_photoId_contexts = {
	method: "GET" as const,
	path: "/v1/flickr/photos/{photoId}/contexts" as const,
	operationKey: "GET /v1/flickr/photos/{photoId}/contexts" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_photos_photoId_exif = {
	method: "GET" as const,
	path: "/v1/flickr/photos/{photoId}/exif" as const,
	operationKey: "GET /v1/flickr/photos/{photoId}/exif" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_photos_photoId_favorites = {
	method: "GET" as const,
	path: "/v1/flickr/photos/{photoId}/favorites" as const,
	operationKey: "GET /v1/flickr/photos/{photoId}/favorites" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_tags_trending = {
	method: "GET" as const,
	path: "/v1/flickr/tags/trending" as const,
	operationKey: "GET /v1/flickr/tags/trending" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_tags_tag_photos = {
	method: "GET" as const,
	path: "/v1/flickr/tags/{tag}/photos" as const,
	operationKey: "GET /v1/flickr/tags/{tag}/photos" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_tags_tag_related = {
	method: "GET" as const,
	path: "/v1/flickr/tags/{tag}/related" as const,
	operationKey: "GET /v1/flickr/tags/{tag}/related" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_search = {
	method: "GET" as const,
	path: "/v1/flickr/users/search" as const,
	operationKey: "GET /v1/flickr/users/search" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}" as const,
	operationKey: "GET /v1/flickr/users/{userId}" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId_albums = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}/albums" as const,
	operationKey: "GET /v1/flickr/users/{userId}/albums" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId_favorites = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}/favorites" as const,
	operationKey: "GET /v1/flickr/users/{userId}/favorites" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId_following = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}/following" as const,
	operationKey: "GET /v1/flickr/users/{userId}/following" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId_galleries = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}/galleries" as const,
	operationKey: "GET /v1/flickr/users/{userId}/galleries" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId_groups = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}/groups" as const,
	operationKey: "GET /v1/flickr/users/{userId}/groups" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId_photos = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}/photos" as const,
	operationKey: "GET /v1/flickr/users/{userId}/photos" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId_photos_of = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}/photos-of" as const,
	operationKey: "GET /v1/flickr/users/{userId}/photos-of" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId_photos_search = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}/photos/search" as const,
	operationKey: "GET /v1/flickr/users/{userId}/photos/search" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_flickr_users_userId_tags = {
	method: "GET" as const,
	path: "/v1/flickr/users/{userId}/tags" as const,
	operationKey: "GET /v1/flickr/users/{userId}/tags" as const,
	tags: ["Flickr"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_g2_categories = {
	method: "GET" as const,
	path: "/v1/g2/categories" as const,
	operationKey: "GET /v1/g2/categories" as const,
	tags: ["G2"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_g2_categories_slug = {
	method: "GET" as const,
	path: "/v1/g2/categories/{slug}" as const,
	operationKey: "GET /v1/g2/categories/{slug}" as const,
	tags: ["G2"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_g2_products = {
	method: "GET" as const,
	path: "/v1/g2/products" as const,
	operationKey: "GET /v1/g2/products" as const,
	tags: ["G2"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_g2_products_slug = {
	method: "GET" as const,
	path: "/v1/g2/products/{slug}" as const,
	operationKey: "GET /v1/g2/products/{slug}" as const,
	tags: ["G2"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_g2_products_slug_reviews = {
	method: "GET" as const,
	path: "/v1/g2/products/{slug}/reviews" as const,
	operationKey: "GET /v1/g2/products/{slug}/reviews" as const,
	tags: ["G2"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_g2_sellers_slug = {
	method: "GET" as const,
	path: "/v1/g2/sellers/{slug}" as const,
	operationKey: "GET /v1/g2/sellers/{slug}" as const,
	tags: ["G2"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_g2_sellers_slug_products = {
	method: "GET" as const,
	path: "/v1/g2/sellers/{slug}/products" as const,
	operationKey: "GET /v1/g2/sellers/{slug}/products" as const,
	tags: ["G2"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gab_posts = {
	method: "GET" as const,
	path: "/v1/gab/posts" as const,
	operationKey: "GET /v1/gab/posts" as const,
	tags: ["Gab"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gab_posts_comments = {
	method: "GET" as const,
	path: "/v1/gab/posts/comments" as const,
	operationKey: "GET /v1/gab/posts/comments" as const,
	tags: ["Gab"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gab_profiles_handle = {
	method: "GET" as const,
	path: "/v1/gab/profiles/{handle}" as const,
	operationKey: "GET /v1/gab/profiles/{handle}" as const,
	tags: ["Gab"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gab_profiles_handle_posts = {
	method: "GET" as const,
	path: "/v1/gab/profiles/{handle}/posts" as const,
	operationKey: "GET /v1/gab/profiles/{handle}/posts" as const,
	tags: ["Gab"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gab_search_groups = {
	method: "GET" as const,
	path: "/v1/gab/search/groups" as const,
	operationKey: "GET /v1/gab/search/groups" as const,
	tags: ["Gab"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gab_search_posts = {
	method: "GET" as const,
	path: "/v1/gab/search/posts" as const,
	operationKey: "GET /v1/gab/search/posts" as const,
	tags: ["Gab"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gab_search_profiles = {
	method: "GET" as const,
	path: "/v1/gab/search/profiles" as const,
	operationKey: "GET /v1/gab/search/profiles" as const,
	tags: ["Gab"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_profiles_handle = {
	method: "GET" as const,
	path: "/v1/github/profiles/{handle}" as const,
	operationKey: "GET /v1/github/profiles/{handle}" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_profiles_handle_activity = {
	method: "GET" as const,
	path: "/v1/github/profiles/{handle}/activity" as const,
	operationKey: "GET /v1/github/profiles/{handle}/activity" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_profiles_handle_contributions = {
	method: "GET" as const,
	path: "/v1/github/profiles/{handle}/contributions" as const,
	operationKey: "GET /v1/github/profiles/{handle}/contributions" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_profiles_handle_followers = {
	method: "GET" as const,
	path: "/v1/github/profiles/{handle}/followers" as const,
	operationKey: "GET /v1/github/profiles/{handle}/followers" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_profiles_handle_following = {
	method: "GET" as const,
	path: "/v1/github/profiles/{handle}/following" as const,
	operationKey: "GET /v1/github/profiles/{handle}/following" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_profiles_handle_pull_requests = {
	method: "GET" as const,
	path: "/v1/github/profiles/{handle}/pull-requests" as const,
	operationKey: "GET /v1/github/profiles/{handle}/pull-requests" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_profiles_handle_repositories = {
	method: "GET" as const,
	path: "/v1/github/profiles/{handle}/repositories" as const,
	operationKey: "GET /v1/github/profiles/{handle}/repositories" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_repositories = {
	method: "GET" as const,
	path: "/v1/github/repositories" as const,
	operationKey: "GET /v1/github/repositories" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_trending_developers = {
	method: "GET" as const,
	path: "/v1/github/trending/developers" as const,
	operationKey: "GET /v1/github/trending/developers" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_github_trending_repositories = {
	method: "GET" as const,
	path: "/v1/github/trending/repositories" as const,
	operationKey: "GET /v1/github/trending/repositories" as const,
	tags: ["GitHub"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_authors_authorId = {
	method: "GET" as const,
	path: "/v1/goodreads/authors/{authorId}" as const,
	operationKey: "GET /v1/goodreads/authors/{authorId}" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_authors_authorId_books = {
	method: "GET" as const,
	path: "/v1/goodreads/authors/{authorId}/books" as const,
	operationKey: "GET /v1/goodreads/authors/{authorId}/books" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_books_bookId = {
	method: "GET" as const,
	path: "/v1/goodreads/books/{bookId}" as const,
	operationKey: "GET /v1/goodreads/books/{bookId}" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_books_bookId_editions = {
	method: "GET" as const,
	path: "/v1/goodreads/books/{bookId}/editions" as const,
	operationKey: "GET /v1/goodreads/books/{bookId}/editions" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_books_bookId_reviews = {
	method: "GET" as const,
	path: "/v1/goodreads/books/{bookId}/reviews" as const,
	operationKey: "GET /v1/goodreads/books/{bookId}/reviews" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_lists = {
	method: "GET" as const,
	path: "/v1/goodreads/lists" as const,
	operationKey: "GET /v1/goodreads/lists" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_lists_listId = {
	method: "GET" as const,
	path: "/v1/goodreads/lists/{listId}" as const,
	operationKey: "GET /v1/goodreads/lists/{listId}" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_quotes = {
	method: "GET" as const,
	path: "/v1/goodreads/quotes" as const,
	operationKey: "GET /v1/goodreads/quotes" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_reviews_comments = {
	method: "GET" as const,
	path: "/v1/goodreads/reviews/comments" as const,
	operationKey: "GET /v1/goodreads/reviews/comments" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_search = {
	method: "GET" as const,
	path: "/v1/goodreads/search" as const,
	operationKey: "GET /v1/goodreads/search" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_goodreads_series_seriesId = {
	method: "GET" as const,
	path: "/v1/goodreads/series/{seriesId}" as const,
	operationKey: "GET /v1/goodreads/series/{seriesId}" as const,
	tags: ["Goodreads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_articles_resolve = {
	method: "GET" as const,
	path: "/v1/google-news/articles/resolve" as const,
	operationKey: "GET /v1/google-news/articles/resolve" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_headlines = {
	method: "GET" as const,
	path: "/v1/google-news/headlines" as const,
	operationKey: "GET /v1/google-news/headlines" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_home = {
	method: "GET" as const,
	path: "/v1/google-news/home" as const,
	operationKey: "GET /v1/google-news/home" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_publishers_publicationId = {
	method: "GET" as const,
	path: "/v1/google-news/publishers/{publicationId}" as const,
	operationKey: "GET /v1/google-news/publishers/{publicationId}" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_search = {
	method: "GET" as const,
	path: "/v1/google-news/search" as const,
	operationKey: "GET /v1/google-news/search" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_sections = {
	method: "GET" as const,
	path: "/v1/google-news/sections" as const,
	operationKey: "GET /v1/google-news/sections" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_stories_storyId = {
	method: "GET" as const,
	path: "/v1/google-news/stories/{storyId}" as const,
	operationKey: "GET /v1/google-news/stories/{storyId}" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_suggest = {
	method: "GET" as const,
	path: "/v1/google-news/suggest" as const,
	operationKey: "GET /v1/google-news/suggest" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_top_stories = {
	method: "GET" as const,
	path: "/v1/google-news/top-stories" as const,
	operationKey: "GET /v1/google-news/top-stories" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_topics_resolve = {
	method: "GET" as const,
	path: "/v1/google-news/topics/resolve" as const,
	operationKey: "GET /v1/google-news/topics/resolve" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_news_topics_topicId = {
	method: "GET" as const,
	path: "/v1/google-news/topics/{topicId}" as const,
	operationKey: "GET /v1/google-news/topics/{topicId}" as const,
	tags: ["Google News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_play_apps_search = {
	method: "GET" as const,
	path: "/v1/google-play/apps/search" as const,
	operationKey: "GET /v1/google-play/apps/search" as const,
	tags: ["Google Play"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_play_apps_appId = {
	method: "GET" as const,
	path: "/v1/google-play/apps/{appId}" as const,
	operationKey: "GET /v1/google-play/apps/{appId}" as const,
	tags: ["Google Play"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_play_apps_appId_reviews = {
	method: "GET" as const,
	path: "/v1/google-play/apps/{appId}/reviews" as const,
	operationKey: "GET /v1/google-play/apps/{appId}/reviews" as const,
	tags: ["Google Play"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_play_categories = {
	method: "GET" as const,
	path: "/v1/google-play/categories" as const,
	operationKey: "GET /v1/google-play/categories" as const,
	tags: ["Google Play"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_play_charts = {
	method: "GET" as const,
	path: "/v1/google-play/charts" as const,
	operationKey: "GET /v1/google-play/charts" as const,
	tags: ["Google Play"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_play_developers_developerId = {
	method: "GET" as const,
	path: "/v1/google-play/developers/{developerId}" as const,
	operationKey: "GET /v1/google-play/developers/{developerId}" as const,
	tags: ["Google Play"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_play_languages = {
	method: "GET" as const,
	path: "/v1/google-play/languages" as const,
	operationKey: "GET /v1/google-play/languages" as const,
	tags: ["Google Play"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_play_storefronts = {
	method: "GET" as const,
	path: "/v1/google-play/storefronts" as const,
	operationKey: "GET /v1/google-play/storefronts" as const,
	tags: ["Google Play"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_play_suggestions = {
	method: "GET" as const,
	path: "/v1/google-play/suggestions" as const,
	operationKey: "GET /v1/google-play/suggestions" as const,
	tags: ["Google Play"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_shopping_product = {
	method: "GET" as const,
	path: "/v1/google-shopping/product" as const,
	operationKey: "GET /v1/google-shopping/product" as const,
	tags: ["Google Shopping"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_shopping_product_price_history = {
	method: "GET" as const,
	path: "/v1/google-shopping/product/price-history" as const,
	operationKey: "GET /v1/google-shopping/product/price-history" as const,
	tags: ["Google Shopping"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_shopping_product_reviews = {
	method: "GET" as const,
	path: "/v1/google-shopping/product/reviews" as const,
	operationKey: "GET /v1/google-shopping/product/reviews" as const,
	tags: ["Google Shopping"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_shopping_product_sellers = {
	method: "GET" as const,
	path: "/v1/google-shopping/product/sellers" as const,
	operationKey: "GET /v1/google-shopping/product/sellers" as const,
	tags: ["Google Shopping"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_shopping_search = {
	method: "GET" as const,
	path: "/v1/google-shopping/search" as const,
	operationKey: "GET /v1/google-shopping/search" as const,
	tags: ["Google Shopping"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_trends_categories = {
	method: "GET" as const,
	path: "/v1/google-trends/categories" as const,
	operationKey: "GET /v1/google-trends/categories" as const,
	tags: ["Google Trends"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_trends_geos = {
	method: "GET" as const,
	path: "/v1/google-trends/geos" as const,
	operationKey: "GET /v1/google-trends/geos" as const,
	tags: ["Google Trends"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_trends_interest_by_region = {
	method: "GET" as const,
	path: "/v1/google-trends/interest-by-region" as const,
	operationKey: "GET /v1/google-trends/interest-by-region" as const,
	tags: ["Google Trends"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_trends_interest_over_time = {
	method: "GET" as const,
	path: "/v1/google-trends/interest-over-time" as const,
	operationKey: "GET /v1/google-trends/interest-over-time" as const,
	tags: ["Google Trends"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_trends_related_queries = {
	method: "GET" as const,
	path: "/v1/google-trends/related-queries" as const,
	operationKey: "GET /v1/google-trends/related-queries" as const,
	tags: ["Google Trends"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_trends_report = {
	method: "GET" as const,
	path: "/v1/google-trends/report" as const,
	operationKey: "GET /v1/google-trends/report" as const,
	tags: ["Google Trends"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_trends_suggestions = {
	method: "GET" as const,
	path: "/v1/google-trends/suggestions" as const,
	operationKey: "GET /v1/google-trends/suggestions" as const,
	tags: ["Google Trends"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_trends_trending = {
	method: "GET" as const,
	path: "/v1/google-trends/trending" as const,
	operationKey: "GET /v1/google-trends/trending" as const,
	tags: ["Google Trends"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_trends_trending_headlines = {
	method: "GET" as const,
	path: "/v1/google-trends/trending/headlines" as const,
	operationKey: "GET /v1/google-trends/trending/headlines" as const,
	tags: ["Google Trends"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_ad_library_ads = {
	method: "GET" as const,
	path: "/v1/google/ad-library/ads" as const,
	operationKey: "GET /v1/google/ad-library/ads" as const,
	tags: ["Google"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_ad_library_advertisers_search = {
	method: "GET" as const,
	path: "/v1/google/ad-library/advertisers/search" as const,
	operationKey: "GET /v1/google/ad-library/advertisers/search" as const,
	tags: ["Google"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_google_ad_library_companies_ads = {
	method: "GET" as const,
	path: "/v1/google/ad-library/companies/ads" as const,
	operationKey: "GET /v1/google/ad-library/companies/ads" as const,
	tags: ["Google"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_categories = {
	method: "GET" as const,
	path: "/v1/gumroad/categories" as const,
	operationKey: "GET /v1/gumroad/categories" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_creator = {
	method: "GET" as const,
	path: "/v1/gumroad/creator" as const,
	operationKey: "GET /v1/gumroad/creator" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_creator_posts = {
	method: "GET" as const,
	path: "/v1/gumroad/creator/posts" as const,
	operationKey: "GET /v1/gumroad/creator/posts" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_creator_products = {
	method: "GET" as const,
	path: "/v1/gumroad/creator/products" as const,
	operationKey: "GET /v1/gumroad/creator/products" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_post = {
	method: "GET" as const,
	path: "/v1/gumroad/post" as const,
	operationKey: "GET /v1/gumroad/post" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_post_comments = {
	method: "GET" as const,
	path: "/v1/gumroad/post/comments" as const,
	operationKey: "GET /v1/gumroad/post/comments" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_product = {
	method: "GET" as const,
	path: "/v1/gumroad/product" as const,
	operationKey: "GET /v1/gumroad/product" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_product_call_slots = {
	method: "GET" as const,
	path: "/v1/gumroad/product/call-slots" as const,
	operationKey: "GET /v1/gumroad/product/call-slots" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_product_details = {
	method: "GET" as const,
	path: "/v1/gumroad/product/details" as const,
	operationKey: "GET /v1/gumroad/product/details" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_product_related = {
	method: "GET" as const,
	path: "/v1/gumroad/product/related" as const,
	operationKey: "GET /v1/gumroad/product/related" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_product_reviews = {
	method: "GET" as const,
	path: "/v1/gumroad/product/reviews" as const,
	operationKey: "GET /v1/gumroad/product/reviews" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_search = {
	method: "GET" as const,
	path: "/v1/gumroad/search" as const,
	operationKey: "GET /v1/gumroad/search" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_search_suggestions = {
	method: "GET" as const,
	path: "/v1/gumroad/search/suggestions" as const,
	operationKey: "GET /v1/gumroad/search/suggestions" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_tags = {
	method: "GET" as const,
	path: "/v1/gumroad/tags" as const,
	operationKey: "GET /v1/gumroad/tags" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_wishlist = {
	method: "GET" as const,
	path: "/v1/gumroad/wishlist" as const,
	operationKey: "GET /v1/gumroad/wishlist" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumroad_wishlist_items = {
	method: "GET" as const,
	path: "/v1/gumroad/wishlist/items" as const,
	operationKey: "GET /v1/gumroad/wishlist/items" as const,
	tags: ["Gumroad"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_categories = {
	method: "GET" as const,
	path: "/v1/gumtree/categories" as const,
	operationKey: "GET /v1/gumtree/categories" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_filters = {
	method: "GET" as const,
	path: "/v1/gumtree/filters" as const,
	operationKey: "GET /v1/gumtree/filters" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_listings_listingId = {
	method: "GET" as const,
	path: "/v1/gumtree/listings/{listingId}" as const,
	operationKey: "GET /v1/gumtree/listings/{listingId}" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_listings_listingId_similar = {
	method: "GET" as const,
	path: "/v1/gumtree/listings/{listingId}/similar" as const,
	operationKey: "GET /v1/gumtree/listings/{listingId}/similar" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_locations = {
	method: "GET" as const,
	path: "/v1/gumtree/locations" as const,
	operationKey: "GET /v1/gumtree/locations" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_locations_children = {
	method: "GET" as const,
	path: "/v1/gumtree/locations/children" as const,
	operationKey: "GET /v1/gumtree/locations/children" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_search = {
	method: "GET" as const,
	path: "/v1/gumtree/search" as const,
	operationKey: "GET /v1/gumtree/search" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_search_suggestions = {
	method: "GET" as const,
	path: "/v1/gumtree/search/suggestions" as const,
	operationKey: "GET /v1/gumtree/search/suggestions" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_sellers_sellerId = {
	method: "GET" as const,
	path: "/v1/gumtree/sellers/{sellerId}" as const,
	operationKey: "GET /v1/gumtree/sellers/{sellerId}" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_sellers_sellerId_listings = {
	method: "GET" as const,
	path: "/v1/gumtree/sellers/{sellerId}/listings" as const,
	operationKey: "GET /v1/gumtree/sellers/{sellerId}/listings" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_gumtree_trending = {
	method: "GET" as const,
	path: "/v1/gumtree/trending" as const,
	operationKey: "GET /v1/gumtree/trending" as const,
	tags: ["Gumtree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_comments_id_context = {
	method: "GET" as const,
	path: "/v1/hackernews/comments/{id}/context" as const,
	operationKey: "GET /v1/hackernews/comments/{id}/context" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_feeds_feed = {
	method: "GET" as const,
	path: "/v1/hackernews/feeds/{feed}" as const,
	operationKey: "GET /v1/hackernews/feeds/{feed}" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_items_id = {
	method: "GET" as const,
	path: "/v1/hackernews/items/{id}" as const,
	operationKey: "GET /v1/hackernews/items/{id}" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_jobs_who_is_hiring = {
	method: "GET" as const,
	path: "/v1/hackernews/jobs/who-is-hiring" as const,
	operationKey: "GET /v1/hackernews/jobs/who-is-hiring" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_maxitem = {
	method: "GET" as const,
	path: "/v1/hackernews/maxitem" as const,
	operationKey: "GET /v1/hackernews/maxitem" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_search = {
	method: "GET" as const,
	path: "/v1/hackernews/search" as const,
	operationKey: "GET /v1/hackernews/search" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_stories_id = {
	method: "GET" as const,
	path: "/v1/hackernews/stories/{id}" as const,
	operationKey: "GET /v1/hackernews/stories/{id}" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_stories_id_comments = {
	method: "GET" as const,
	path: "/v1/hackernews/stories/{id}/comments" as const,
	operationKey: "GET /v1/hackernews/stories/{id}/comments" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_updates = {
	method: "GET" as const,
	path: "/v1/hackernews/updates" as const,
	operationKey: "GET /v1/hackernews/updates" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_users_username = {
	method: "GET" as const,
	path: "/v1/hackernews/users/{username}" as const,
	operationKey: "GET /v1/hackernews/users/{username}" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_users_username_comments = {
	method: "GET" as const,
	path: "/v1/hackernews/users/{username}/comments" as const,
	operationKey: "GET /v1/hackernews/users/{username}/comments" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_users_username_favorites = {
	method: "GET" as const,
	path: "/v1/hackernews/users/{username}/favorites" as const,
	operationKey: "GET /v1/hackernews/users/{username}/favorites" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hackernews_users_username_submissions = {
	method: "GET" as const,
	path: "/v1/hackernews/users/{username}/submissions" as const,
	operationKey: "GET /v1/hackernews/users/{username}/submissions" as const,
	tags: ["Hacker News"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hm_categories = {
	method: "GET" as const,
	path: "/v1/hm/categories" as const,
	operationKey: "GET /v1/hm/categories" as const,
	tags: ["H&M"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hm_countries = {
	method: "GET" as const,
	path: "/v1/hm/countries" as const,
	operationKey: "GET /v1/hm/countries" as const,
	tags: ["H&M"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hm_products_id = {
	method: "GET" as const,
	path: "/v1/hm/products/{id}" as const,
	operationKey: "GET /v1/hm/products/{id}" as const,
	tags: ["H&M"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hm_products_id_reviews = {
	method: "GET" as const,
	path: "/v1/hm/products/{id}/reviews" as const,
	operationKey: "GET /v1/hm/products/{id}/reviews" as const,
	tags: ["H&M"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hm_products_id_suppliers = {
	method: "GET" as const,
	path: "/v1/hm/products/{id}/suppliers" as const,
	operationKey: "GET /v1/hm/products/{id}/suppliers" as const,
	tags: ["H&M"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hm_search = {
	method: "GET" as const,
	path: "/v1/hm/search" as const,
	operationKey: "GET /v1/hm/search" as const,
	tags: ["H&M"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hm_search_suggest = {
	method: "GET" as const,
	path: "/v1/hm/search/suggest" as const,
	operationKey: "GET /v1/hm/search/suggest" as const,
	tags: ["H&M"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hm_stores = {
	method: "GET" as const,
	path: "/v1/hm/stores" as const,
	operationKey: "GET /v1/hm/stores" as const,
	tags: ["H&M"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_home_depot_product = {
	method: "GET" as const,
	path: "/v1/home-depot/product" as const,
	operationKey: "GET /v1/home-depot/product" as const,
	tags: ["Home Depot"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_home_depot_product_questions = {
	method: "GET" as const,
	path: "/v1/home-depot/product/questions" as const,
	operationKey: "GET /v1/home-depot/product/questions" as const,
	tags: ["Home Depot"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_home_depot_product_reviews = {
	method: "GET" as const,
	path: "/v1/home-depot/product/reviews" as const,
	operationKey: "GET /v1/home-depot/product/reviews" as const,
	tags: ["Home Depot"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_home_depot_search = {
	method: "GET" as const,
	path: "/v1/home-depot/search" as const,
	operationKey: "GET /v1/home-depot/search" as const,
	tags: ["Home Depot"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_home_depot_stores = {
	method: "GET" as const,
	path: "/v1/home-depot/stores" as const,
	operationKey: "GET /v1/home-depot/stores" as const,
	tags: ["Home Depot"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_accounts_name = {
	method: "GET" as const,
	path: "/v1/hugging-face/accounts/{name}" as const,
	operationKey: "GET /v1/hugging-face/accounts/{name}" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_accounts_name_activity = {
	method: "GET" as const,
	path: "/v1/hugging-face/accounts/{name}/activity" as const,
	operationKey: "GET /v1/hugging-face/accounts/{name}/activity" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_accounts_name_buckets = {
	method: "GET" as const,
	path: "/v1/hugging-face/accounts/{name}/buckets" as const,
	operationKey: "GET /v1/hugging-face/accounts/{name}/buckets" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_accounts_name_followers = {
	method: "GET" as const,
	path: "/v1/hugging-face/accounts/{name}/followers" as const,
	operationKey: "GET /v1/hugging-face/accounts/{name}/followers" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_accounts_name_profile = {
	method: "GET" as const,
	path: "/v1/hugging-face/accounts/{name}/profile" as const,
	operationKey: "GET /v1/hugging-face/accounts/{name}/profile" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_accounts_name_repos = {
	method: "GET" as const,
	path: "/v1/hugging-face/accounts/{name}/repos" as const,
	operationKey: "GET /v1/hugging-face/accounts/{name}/repos" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_blog_posts = {
	method: "GET" as const,
	path: "/v1/hugging-face/blog/posts" as const,
	operationKey: "GET /v1/hugging-face/blog/posts" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_changes = {
	method: "GET" as const,
	path: "/v1/hugging-face/changes" as const,
	operationKey: "GET /v1/hugging-face/changes" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_collections = {
	method: "GET" as const,
	path: "/v1/hugging-face/collections" as const,
	operationKey: "GET /v1/hugging-face/collections" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_collections_owner_slug = {
	method: "GET" as const,
	path: "/v1/hugging-face/collections/{owner}/{slug}" as const,
	operationKey: "GET /v1/hugging-face/collections/{owner}/{slug}" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_datasets = {
	method: "GET" as const,
	path: "/v1/hugging-face/datasets" as const,
	operationKey: "GET /v1/hugging-face/datasets" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_datasets_owner_name = {
	method: "GET" as const,
	path: "/v1/hugging-face/datasets/{owner}/{name}" as const,
	operationKey: "GET /v1/hugging-face/datasets/{owner}/{name}" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_datasets_owner_name_rows = {
	method: "GET" as const,
	path: "/v1/hugging-face/datasets/{owner}/{name}/rows" as const,
	operationKey: "GET /v1/hugging-face/datasets/{owner}/{name}/rows" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_datasets_owner_name_statistics = {
	method: "GET" as const,
	path: "/v1/hugging-face/datasets/{owner}/{name}/statistics" as const,
	operationKey:
		"GET /v1/hugging-face/datasets/{owner}/{name}/statistics" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_datasets_owner_name_viewer = {
	method: "GET" as const,
	path: "/v1/hugging-face/datasets/{owner}/{name}/viewer" as const,
	operationKey: "GET /v1/hugging-face/datasets/{owner}/{name}/viewer" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_inference_providers_models = {
	method: "GET" as const,
	path: "/v1/hugging-face/inference-providers/models" as const,
	operationKey: "GET /v1/hugging-face/inference-providers/models" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_kernels = {
	method: "GET" as const,
	path: "/v1/hugging-face/kernels" as const,
	operationKey: "GET /v1/hugging-face/kernels" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_kernels_owner_name = {
	method: "GET" as const,
	path: "/v1/hugging-face/kernels/{owner}/{name}" as const,
	operationKey: "GET /v1/hugging-face/kernels/{owner}/{name}" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_models = {
	method: "GET" as const,
	path: "/v1/hugging-face/models" as const,
	operationKey: "GET /v1/hugging-face/models" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_models_owner_name = {
	method: "GET" as const,
	path: "/v1/hugging-face/models/{owner}/{name}" as const,
	operationKey: "GET /v1/hugging-face/models/{owner}/{name}" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_organizations_name_members = {
	method: "GET" as const,
	path: "/v1/hugging-face/organizations/{name}/members" as const,
	operationKey: "GET /v1/hugging-face/organizations/{name}/members" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_papers = {
	method: "GET" as const,
	path: "/v1/hugging-face/papers" as const,
	operationKey: "GET /v1/hugging-face/papers" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_papers_daily = {
	method: "GET" as const,
	path: "/v1/hugging-face/papers/daily" as const,
	operationKey: "GET /v1/hugging-face/papers/daily" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_papers_arxivId = {
	method: "GET" as const,
	path: "/v1/hugging-face/papers/{arxivId}" as const,
	operationKey: "GET /v1/hugging-face/papers/{arxivId}" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_papers_arxivId_content = {
	method: "GET" as const,
	path: "/v1/hugging-face/papers/{arxivId}/content" as const,
	operationKey: "GET /v1/hugging-face/papers/{arxivId}/content" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_papers_arxivId_repos = {
	method: "GET" as const,
	path: "/v1/hugging-face/papers/{arxivId}/repos" as const,
	operationKey: "GET /v1/hugging-face/papers/{arxivId}/repos" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_posts = {
	method: "GET" as const,
	path: "/v1/hugging-face/posts" as const,
	operationKey: "GET /v1/hugging-face/posts" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_repos_repoType_owner_name_commits = {
	method: "GET" as const,
	path: "/v1/hugging-face/repos/{repoType}/{owner}/{name}/commits" as const,
	operationKey:
		"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/commits" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_repos_repoType_owner_name_discussions = {
	method: "GET" as const,
	path: "/v1/hugging-face/repos/{repoType}/{owner}/{name}/discussions" as const,
	operationKey:
		"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/discussions" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_repos_repoType_owner_name_discussions_number =
	{
		method: "GET" as const,
		path: "/v1/hugging-face/repos/{repoType}/{owner}/{name}/discussions/{number}" as const,
		operationKey:
			"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/discussions/{number}" as const,
		tags: ["Hugging Face"] as const,
		requiresApiKey: true as const,
	} as const;

export const GET_v1_hugging_face_repos_repoType_owner_name_files = {
	method: "GET" as const,
	path: "/v1/hugging-face/repos/{repoType}/{owner}/{name}/files" as const,
	operationKey:
		"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/files" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_repos_repoType_owner_name_likers = {
	method: "GET" as const,
	path: "/v1/hugging-face/repos/{repoType}/{owner}/{name}/likers" as const,
	operationKey:
		"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/likers" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_repos_repoType_owner_name_readme = {
	method: "GET" as const,
	path: "/v1/hugging-face/repos/{repoType}/{owner}/{name}/readme" as const,
	operationKey:
		"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/readme" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_search = {
	method: "GET" as const,
	path: "/v1/hugging-face/search" as const,
	operationKey: "GET /v1/hugging-face/search" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_search_readmes = {
	method: "GET" as const,
	path: "/v1/hugging-face/search/readmes" as const,
	operationKey: "GET /v1/hugging-face/search/readmes" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_spaces = {
	method: "GET" as const,
	path: "/v1/hugging-face/spaces" as const,
	operationKey: "GET /v1/hugging-face/spaces" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_spaces_semantic_search = {
	method: "GET" as const,
	path: "/v1/hugging-face/spaces/semantic-search" as const,
	operationKey: "GET /v1/hugging-face/spaces/semantic-search" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_spaces_owner_name = {
	method: "GET" as const,
	path: "/v1/hugging-face/spaces/{owner}/{name}" as const,
	operationKey: "GET /v1/hugging-face/spaces/{owner}/{name}" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_tags = {
	method: "GET" as const,
	path: "/v1/hugging-face/tags" as const,
	operationKey: "GET /v1/hugging-face/tags" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_trending = {
	method: "GET" as const,
	path: "/v1/hugging-face/trending" as const,
	operationKey: "GET /v1/hugging-face/trending" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_users_name_following = {
	method: "GET" as const,
	path: "/v1/hugging-face/users/{name}/following" as const,
	operationKey: "GET /v1/hugging-face/users/{name}/following" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_hugging_face_users_name_likes = {
	method: "GET" as const,
	path: "/v1/hugging-face/users/{name}/likes" as const,
	operationKey: "GET /v1/hugging-face/users/{name}/likes" as const,
	tags: ["Hugging Face"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_audio_audioId_reels = {
	method: "GET" as const,
	path: "/v1/instagram/audio/{audioId}/reels" as const,
	operationKey: "GET /v1/instagram/audio/{audioId}/reels" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_highlights_highlightId = {
	method: "GET" as const,
	path: "/v1/instagram/highlights/{highlightId}" as const,
	operationKey: "GET /v1/instagram/highlights/{highlightId}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_posts = {
	method: "GET" as const,
	path: "/v1/instagram/posts" as const,
	operationKey: "GET /v1/instagram/posts" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_posts_comments = {
	method: "GET" as const,
	path: "/v1/instagram/posts/comments" as const,
	operationKey: "GET /v1/instagram/posts/comments" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_posts_comments_replies = {
	method: "GET" as const,
	path: "/v1/instagram/posts/comments/replies" as const,
	operationKey: "GET /v1/instagram/posts/comments/replies" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_posts_download = {
	method: "GET" as const,
	path: "/v1/instagram/posts/download" as const,
	operationKey: "GET /v1/instagram/posts/download" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_posts_transcript = {
	method: "GET" as const,
	path: "/v1/instagram/posts/transcript" as const,
	operationKey: "GET /v1/instagram/posts/transcript" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_profiles_handle = {
	method: "GET" as const,
	path: "/v1/instagram/profiles/{handle}" as const,
	operationKey: "GET /v1/instagram/profiles/{handle}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_profiles_handle_engagement = {
	method: "GET" as const,
	path: "/v1/instagram/profiles/{handle}/engagement" as const,
	operationKey: "GET /v1/instagram/profiles/{handle}/engagement" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_profiles_handle_highlights = {
	method: "GET" as const,
	path: "/v1/instagram/profiles/{handle}/highlights" as const,
	operationKey: "GET /v1/instagram/profiles/{handle}/highlights" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_profiles_handle_posts = {
	method: "GET" as const,
	path: "/v1/instagram/profiles/{handle}/posts" as const,
	operationKey: "GET /v1/instagram/profiles/{handle}/posts" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_profiles_handle_reels = {
	method: "GET" as const,
	path: "/v1/instagram/profiles/{handle}/reels" as const,
	operationKey: "GET /v1/instagram/profiles/{handle}/reels" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_profiles_userId_basic = {
	method: "GET" as const,
	path: "/v1/instagram/profiles/{userId}/basic" as const,
	operationKey: "GET /v1/instagram/profiles/{userId}/basic" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_profiles_userId_tagged_posts = {
	method: "GET" as const,
	path: "/v1/instagram/profiles/{userId}/tagged-posts" as const,
	operationKey: "GET /v1/instagram/profiles/{userId}/tagged-posts" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_reels_trending = {
	method: "GET" as const,
	path: "/v1/instagram/reels/trending" as const,
	operationKey: "GET /v1/instagram/reels/trending" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_search = {
	method: "GET" as const,
	path: "/v1/instagram/search" as const,
	operationKey: "GET /v1/instagram/search" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_search_hashtags = {
	method: "GET" as const,
	path: "/v1/instagram/search/hashtags" as const,
	operationKey: "GET /v1/instagram/search/hashtags" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_search_popular = {
	method: "GET" as const,
	path: "/v1/instagram/search/popular" as const,
	operationKey: "GET /v1/instagram/search/popular" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_search_profiles = {
	method: "GET" as const,
	path: "/v1/instagram/search/profiles" as const,
	operationKey: "GET /v1/instagram/search/profiles" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_instagram_search_reels = {
	method: "GET" as const,
	path: "/v1/instagram/search/reels" as const,
	operationKey: "GET /v1/instagram/search/reels" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_jobs = {
	method: "POST" as const,
	path: "/v1/jobs" as const,
	operationKey: "POST /v1/jobs" as const,
	tags: ["Jobs"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_jobs_id = {
	method: "GET" as const,
	path: "/v1/jobs/{id}" as const,
	operationKey: "GET /v1/jobs/{id}" as const,
	tags: ["Jobs"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_categories = {
	method: "GET" as const,
	path: "/v1/kick/categories" as const,
	operationKey: "GET /v1/kick/categories" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_categories_slug = {
	method: "GET" as const,
	path: "/v1/kick/categories/{slug}" as const,
	operationKey: "GET /v1/kick/categories/{slug}" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_category_groups = {
	method: "GET" as const,
	path: "/v1/kick/category-groups" as const,
	operationKey: "GET /v1/kick/category-groups" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_channels_slug = {
	method: "GET" as const,
	path: "/v1/kick/channels/{slug}" as const,
	operationKey: "GET /v1/kick/channels/{slug}" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_channels_slug_chatters = {
	method: "GET" as const,
	path: "/v1/kick/channels/{slug}/chatters" as const,
	operationKey: "GET /v1/kick/channels/{slug}/chatters" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_channels_slug_clips = {
	method: "GET" as const,
	path: "/v1/kick/channels/{slug}/clips" as const,
	operationKey: "GET /v1/kick/channels/{slug}/clips" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_channels_slug_emotes = {
	method: "GET" as const,
	path: "/v1/kick/channels/{slug}/emotes" as const,
	operationKey: "GET /v1/kick/channels/{slug}/emotes" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_channels_slug_goals = {
	method: "GET" as const,
	path: "/v1/kick/channels/{slug}/goals" as const,
	operationKey: "GET /v1/kick/channels/{slug}/goals" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_channels_slug_leaderboard = {
	method: "GET" as const,
	path: "/v1/kick/channels/{slug}/leaderboard" as const,
	operationKey: "GET /v1/kick/channels/{slug}/leaderboard" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_channels_slug_livestream = {
	method: "GET" as const,
	path: "/v1/kick/channels/{slug}/livestream" as const,
	operationKey: "GET /v1/kick/channels/{slug}/livestream" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_channels_slug_rewards = {
	method: "GET" as const,
	path: "/v1/kick/channels/{slug}/rewards" as const,
	operationKey: "GET /v1/kick/channels/{slug}/rewards" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_channels_slug_videos = {
	method: "GET" as const,
	path: "/v1/kick/channels/{slug}/videos" as const,
	operationKey: "GET /v1/kick/channels/{slug}/videos" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_clips = {
	method: "GET" as const,
	path: "/v1/kick/clips" as const,
	operationKey: "GET /v1/kick/clips" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_clips_clipId = {
	method: "GET" as const,
	path: "/v1/kick/clips/{clipId}" as const,
	operationKey: "GET /v1/kick/clips/{clipId}" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_clips_clipId_transcript = {
	method: "GET" as const,
	path: "/v1/kick/clips/{clipId}/transcript" as const,
	operationKey: "GET /v1/kick/clips/{clipId}/transcript" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_drops = {
	method: "GET" as const,
	path: "/v1/kick/drops" as const,
	operationKey: "GET /v1/kick/drops" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_events = {
	method: "GET" as const,
	path: "/v1/kick/events" as const,
	operationKey: "GET /v1/kick/events" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_livestreams = {
	method: "GET" as const,
	path: "/v1/kick/livestreams" as const,
	operationKey: "GET /v1/kick/livestreams" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_livestreams_languages = {
	method: "GET" as const,
	path: "/v1/kick/livestreams/languages" as const,
	operationKey: "GET /v1/kick/livestreams/languages" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_livestreams_top_gifted = {
	method: "GET" as const,
	path: "/v1/kick/livestreams/top-gifted" as const,
	operationKey: "GET /v1/kick/livestreams/top-gifted" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_search = {
	method: "GET" as const,
	path: "/v1/kick/search" as const,
	operationKey: "GET /v1/kick/search" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_top_categories = {
	method: "GET" as const,
	path: "/v1/kick/top-categories" as const,
	operationKey: "GET /v1/kick/top-categories" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_top_channels = {
	method: "GET" as const,
	path: "/v1/kick/top-channels" as const,
	operationKey: "GET /v1/kick/top-channels" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_users_username = {
	method: "GET" as const,
	path: "/v1/kick/users/{username}" as const,
	operationKey: "GET /v1/kick/users/{username}" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kick_videos_videoId = {
	method: "GET" as const,
	path: "/v1/kick/videos/{videoId}" as const,
	operationKey: "GET /v1/kick/videos/{videoId}" as const,
	tags: ["Kick"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_categories_children = {
	method: "GET" as const,
	path: "/v1/klarna/categories/children" as const,
	operationKey: "GET /v1/klarna/categories/children" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_category = {
	method: "GET" as const,
	path: "/v1/klarna/category" as const,
	operationKey: "GET /v1/klarna/category" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_category_filters = {
	method: "GET" as const,
	path: "/v1/klarna/category/filters" as const,
	operationKey: "GET /v1/klarna/category/filters" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_category_guide = {
	method: "GET" as const,
	path: "/v1/klarna/category/guide" as const,
	operationKey: "GET /v1/klarna/category/guide" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_category_keywords = {
	method: "GET" as const,
	path: "/v1/klarna/category/keywords" as const,
	operationKey: "GET /v1/klarna/category/keywords" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_deals = {
	method: "GET" as const,
	path: "/v1/klarna/deals" as const,
	operationKey: "GET /v1/klarna/deals" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_deals_filters = {
	method: "GET" as const,
	path: "/v1/klarna/deals/filters" as const,
	operationKey: "GET /v1/klarna/deals/filters" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_product = {
	method: "GET" as const,
	path: "/v1/klarna/product" as const,
	operationKey: "GET /v1/klarna/product" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_product_offers = {
	method: "GET" as const,
	path: "/v1/klarna/product/offers" as const,
	operationKey: "GET /v1/klarna/product/offers" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_product_price_history = {
	method: "GET" as const,
	path: "/v1/klarna/product/price-history" as const,
	operationKey: "GET /v1/klarna/product/price-history" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_product_reviews = {
	method: "GET" as const,
	path: "/v1/klarna/product/reviews" as const,
	operationKey: "GET /v1/klarna/product/reviews" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_product_reviews_summary = {
	method: "GET" as const,
	path: "/v1/klarna/product/reviews/summary" as const,
	operationKey: "GET /v1/klarna/product/reviews/summary" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_product_similar = {
	method: "GET" as const,
	path: "/v1/klarna/product/similar" as const,
	operationKey: "GET /v1/klarna/product/similar" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_search = {
	method: "GET" as const,
	path: "/v1/klarna/search" as const,
	operationKey: "GET /v1/klarna/search" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_search_suggestions = {
	method: "GET" as const,
	path: "/v1/klarna/search/suggestions" as const,
	operationKey: "GET /v1/klarna/search/suggestions" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_store_products = {
	method: "GET" as const,
	path: "/v1/klarna/store/products" as const,
	operationKey: "GET /v1/klarna/store/products" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_klarna_stores = {
	method: "GET" as const,
	path: "/v1/klarna/stores" as const,
	operationKey: "GET /v1/klarna/stores" as const,
	tags: ["Klarna"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_albums_slug = {
	method: "GET" as const,
	path: "/v1/ko-fi/albums/{slug}" as const,
	operationKey: "GET /v1/ko-fi/albums/{slug}" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_gallery_items_id = {
	method: "GET" as const,
	path: "/v1/ko-fi/gallery-items/{id}" as const,
	operationKey: "GET /v1/ko-fi/gallery-items/{id}" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_posts_slug = {
	method: "GET" as const,
	path: "/v1/ko-fi/posts/{slug}" as const,
	operationKey: "GET /v1/ko-fi/posts/{slug}" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_posts_slug_comments = {
	method: "GET" as const,
	path: "/v1/ko-fi/posts/{slug}/comments" as const,
	operationKey: "GET /v1/ko-fi/posts/{slug}/comments" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_profiles_handle = {
	method: "GET" as const,
	path: "/v1/ko-fi/profiles/{handle}" as const,
	operationKey: "GET /v1/ko-fi/profiles/{handle}" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_profiles_handle_albums = {
	method: "GET" as const,
	path: "/v1/ko-fi/profiles/{handle}/albums" as const,
	operationKey: "GET /v1/ko-fi/profiles/{handle}/albums" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_profiles_handle_commissions = {
	method: "GET" as const,
	path: "/v1/ko-fi/profiles/{handle}/commissions" as const,
	operationKey: "GET /v1/ko-fi/profiles/{handle}/commissions" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_profiles_handle_gallery = {
	method: "GET" as const,
	path: "/v1/ko-fi/profiles/{handle}/gallery" as const,
	operationKey: "GET /v1/ko-fi/profiles/{handle}/gallery" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_profiles_handle_posts = {
	method: "GET" as const,
	path: "/v1/ko-fi/profiles/{handle}/posts" as const,
	operationKey: "GET /v1/ko-fi/profiles/{handle}/posts" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_profiles_handle_shop = {
	method: "GET" as const,
	path: "/v1/ko-fi/profiles/{handle}/shop" as const,
	operationKey: "GET /v1/ko-fi/profiles/{handle}/shop" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_profiles_handle_supporters = {
	method: "GET" as const,
	path: "/v1/ko-fi/profiles/{handle}/supporters" as const,
	operationKey: "GET /v1/ko-fi/profiles/{handle}/supporters" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_profiles_handle_tiers = {
	method: "GET" as const,
	path: "/v1/ko-fi/profiles/{handle}/tiers" as const,
	operationKey: "GET /v1/ko-fi/profiles/{handle}/tiers" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_ko_fi_shop_items_alias = {
	method: "GET" as const,
	path: "/v1/ko-fi/shop-items/{alias}" as const,
	operationKey: "GET /v1/ko-fi/shop-items/{alias}" as const,
	tags: ["Ko-fi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kohls_product_questions = {
	method: "GET" as const,
	path: "/v1/kohls/product/questions" as const,
	operationKey: "GET /v1/kohls/product/questions" as const,
	tags: ["Kohl's"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kohls_product_reviews = {
	method: "GET" as const,
	path: "/v1/kohls/product/reviews" as const,
	operationKey: "GET /v1/kohls/product/reviews" as const,
	tags: ["Kohl's"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kohls_search = {
	method: "GET" as const,
	path: "/v1/kohls/search" as const,
	operationKey: "GET /v1/kohls/search" as const,
	tags: ["Kohl's"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_komi_profiles_handle = {
	method: "GET" as const,
	path: "/v1/komi/profiles/{handle}" as const,
	operationKey: "GET /v1/komi/profiles/{handle}" as const,
	tags: ["Komi"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kwai_profiles_handle = {
	method: "GET" as const,
	path: "/v1/kwai/profiles/{handle}" as const,
	operationKey: "GET /v1/kwai/profiles/{handle}" as const,
	tags: ["Kwai"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kwai_profiles_handle_videos = {
	method: "GET" as const,
	path: "/v1/kwai/profiles/{handle}/videos" as const,
	operationKey: "GET /v1/kwai/profiles/{handle}/videos" as const,
	tags: ["Kwai"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_kwai_videos = {
	method: "GET" as const,
	path: "/v1/kwai/videos" as const,
	operationKey: "GET /v1/kwai/videos" as const,
	tags: ["Kwai"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_comment = {
	method: "GET" as const,
	path: "/v1/lemmy/comment" as const,
	operationKey: "GET /v1/lemmy/comment" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_comments = {
	method: "GET" as const,
	path: "/v1/lemmy/comments" as const,
	operationKey: "GET /v1/lemmy/comments" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_communities = {
	method: "GET" as const,
	path: "/v1/lemmy/communities" as const,
	operationKey: "GET /v1/lemmy/communities" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_community = {
	method: "GET" as const,
	path: "/v1/lemmy/community" as const,
	operationKey: "GET /v1/lemmy/community" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_instance = {
	method: "GET" as const,
	path: "/v1/lemmy/instance" as const,
	operationKey: "GET /v1/lemmy/instance" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_instances = {
	method: "GET" as const,
	path: "/v1/lemmy/instances" as const,
	operationKey: "GET /v1/lemmy/instances" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_modlog = {
	method: "GET" as const,
	path: "/v1/lemmy/modlog" as const,
	operationKey: "GET /v1/lemmy/modlog" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_post = {
	method: "GET" as const,
	path: "/v1/lemmy/post" as const,
	operationKey: "GET /v1/lemmy/post" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_post_comments = {
	method: "GET" as const,
	path: "/v1/lemmy/post/comments" as const,
	operationKey: "GET /v1/lemmy/post/comments" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_posts = {
	method: "GET" as const,
	path: "/v1/lemmy/posts" as const,
	operationKey: "GET /v1/lemmy/posts" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_search = {
	method: "GET" as const,
	path: "/v1/lemmy/search" as const,
	operationKey: "GET /v1/lemmy/search" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_user = {
	method: "GET" as const,
	path: "/v1/lemmy/user" as const,
	operationKey: "GET /v1/lemmy/user" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_user_comments = {
	method: "GET" as const,
	path: "/v1/lemmy/user/comments" as const,
	operationKey: "GET /v1/lemmy/user/comments" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lemmy_user_posts = {
	method: "GET" as const,
	path: "/v1/lemmy/user/posts" as const,
	operationKey: "GET /v1/lemmy/user/posts" as const,
	tags: ["Lemmy"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_films_slug = {
	method: "GET" as const,
	path: "/v1/letterboxd/films/{slug}" as const,
	operationKey: "GET /v1/letterboxd/films/{slug}" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_members_popular = {
	method: "GET" as const,
	path: "/v1/letterboxd/members/popular" as const,
	operationKey: "GET /v1/letterboxd/members/popular" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_people_role_slug_films = {
	method: "GET" as const,
	path: "/v1/letterboxd/people/{role}/{slug}/films" as const,
	operationKey: "GET /v1/letterboxd/people/{role}/{slug}/films" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}" as const,
	operationKey: "GET /v1/letterboxd/users/{username}" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_activity = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/activity" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/activity" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_diary = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/diary" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/diary" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_films = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/films" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/films" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_films_slug_review = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/films/{slug}/review" as const,
	operationKey:
		"GET /v1/letterboxd/users/{username}/films/{slug}/review" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_followers = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/followers" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/followers" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_following = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/following" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/following" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_lists = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/lists" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/lists" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_lists_slug = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/lists/{slug}" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/lists/{slug}" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_reviews = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/reviews" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/reviews" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_stats = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/stats" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/stats" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_tags = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/tags" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/tags" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_letterboxd_users_username_watchlist = {
	method: "GET" as const,
	path: "/v1/letterboxd/users/{username}/watchlist" as const,
	operationKey: "GET /v1/letterboxd/users/{username}/watchlist" as const,
	tags: ["Letterboxd"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_ad_library_ads = {
	method: "GET" as const,
	path: "/v1/linkedin/ad-library/ads" as const,
	operationKey: "GET /v1/linkedin/ad-library/ads" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_ad_library_ads_search = {
	method: "GET" as const,
	path: "/v1/linkedin/ad-library/ads/search" as const,
	operationKey: "GET /v1/linkedin/ad-library/ads/search" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_companies = {
	method: "GET" as const,
	path: "/v1/linkedin/companies" as const,
	operationKey: "GET /v1/linkedin/companies" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_companies_posts = {
	method: "GET" as const,
	path: "/v1/linkedin/companies/posts" as const,
	operationKey: "GET /v1/linkedin/companies/posts" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_jobs = {
	method: "GET" as const,
	path: "/v1/linkedin/jobs" as const,
	operationKey: "GET /v1/linkedin/jobs" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_jobs_search = {
	method: "GET" as const,
	path: "/v1/linkedin/jobs/search" as const,
	operationKey: "GET /v1/linkedin/jobs/search" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_organizations = {
	method: "GET" as const,
	path: "/v1/linkedin/organizations" as const,
	operationKey: "GET /v1/linkedin/organizations" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_people_search = {
	method: "GET" as const,
	path: "/v1/linkedin/people/search" as const,
	operationKey: "GET /v1/linkedin/people/search" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_posts = {
	method: "GET" as const,
	path: "/v1/linkedin/posts" as const,
	operationKey: "GET /v1/linkedin/posts" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_posts_search = {
	method: "GET" as const,
	path: "/v1/linkedin/posts/search" as const,
	operationKey: "GET /v1/linkedin/posts/search" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_posts_transcript = {
	method: "GET" as const,
	path: "/v1/linkedin/posts/transcript" as const,
	operationKey: "GET /v1/linkedin/posts/transcript" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_profiles = {
	method: "GET" as const,
	path: "/v1/linkedin/profiles" as const,
	operationKey: "GET /v1/linkedin/profiles" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkedin_profiles_posts = {
	method: "GET" as const,
	path: "/v1/linkedin/profiles/posts" as const,
	operationKey: "GET /v1/linkedin/profiles/posts" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linkme_profiles_handle = {
	method: "GET" as const,
	path: "/v1/linkme/profiles/{handle}" as const,
	operationKey: "GET /v1/linkme/profiles/{handle}" as const,
	tags: ["Linkme"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_linktree_profiles_handle = {
	method: "GET" as const,
	path: "/v1/linktree/profiles/{handle}" as const,
	operationKey: "GET /v1/linktree/profiles/{handle}" as const,
	tags: ["Linktree"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lnk_bio_profiles = {
	method: "GET" as const,
	path: "/v1/lnk-bio/profiles" as const,
	operationKey: "GET /v1/lnk-bio/profiles" as const,
	tags: ["Lnk.Bio"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lnk_bio_profiles_handle = {
	method: "GET" as const,
	path: "/v1/lnk-bio/profiles/{handle}" as const,
	operationKey: "GET /v1/lnk-bio/profiles/{handle}" as const,
	tags: ["Lnk.Bio"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lnk_bio_profiles_handle_links = {
	method: "GET" as const,
	path: "/v1/lnk-bio/profiles/{handle}/links" as const,
	operationKey: "GET /v1/lnk-bio/profiles/{handle}/links" as const,
	tags: ["Lnk.Bio"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_lnk_bio_profiles_handle_links_search = {
	method: "GET" as const,
	path: "/v1/lnk-bio/profiles/{handle}/links/search" as const,
	operationKey: "GET /v1/lnk-bio/profiles/{handle}/links/search" as const,
	tags: ["Lnk.Bio"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_directory = {
	method: "GET" as const,
	path: "/v1/mastodon/directory" as const,
	operationKey: "GET /v1/mastodon/directory" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_hashtags_tag = {
	method: "GET" as const,
	path: "/v1/mastodon/hashtags/{tag}" as const,
	operationKey: "GET /v1/mastodon/hashtags/{tag}" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_posts = {
	method: "GET" as const,
	path: "/v1/mastodon/posts" as const,
	operationKey: "GET /v1/mastodon/posts" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_posts_batch = {
	method: "GET" as const,
	path: "/v1/mastodon/posts/batch" as const,
	operationKey: "GET /v1/mastodon/posts/batch" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_posts_context = {
	method: "GET" as const,
	path: "/v1/mastodon/posts/context" as const,
	operationKey: "GET /v1/mastodon/posts/context" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_posts_edits = {
	method: "GET" as const,
	path: "/v1/mastodon/posts/edits" as const,
	operationKey: "GET /v1/mastodon/posts/edits" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_posts_reactions = {
	method: "GET" as const,
	path: "/v1/mastodon/posts/reactions" as const,
	operationKey: "GET /v1/mastodon/posts/reactions" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_profiles_batch = {
	method: "GET" as const,
	path: "/v1/mastodon/profiles/batch" as const,
	operationKey: "GET /v1/mastodon/profiles/batch" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_profiles_handle = {
	method: "GET" as const,
	path: "/v1/mastodon/profiles/{handle}" as const,
	operationKey: "GET /v1/mastodon/profiles/{handle}" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_profiles_handle_collections = {
	method: "GET" as const,
	path: "/v1/mastodon/profiles/{handle}/collections" as const,
	operationKey: "GET /v1/mastodon/profiles/{handle}/collections" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_profiles_handle_followers = {
	method: "GET" as const,
	path: "/v1/mastodon/profiles/{handle}/followers" as const,
	operationKey: "GET /v1/mastodon/profiles/{handle}/followers" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_profiles_handle_following = {
	method: "GET" as const,
	path: "/v1/mastodon/profiles/{handle}/following" as const,
	operationKey: "GET /v1/mastodon/profiles/{handle}/following" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_profiles_handle_posts = {
	method: "GET" as const,
	path: "/v1/mastodon/profiles/{handle}/posts" as const,
	operationKey: "GET /v1/mastodon/profiles/{handle}/posts" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_search = {
	method: "GET" as const,
	path: "/v1/mastodon/search" as const,
	operationKey: "GET /v1/mastodon/search" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_servers_host = {
	method: "GET" as const,
	path: "/v1/mastodon/servers/{host}" as const,
	operationKey: "GET /v1/mastodon/servers/{host}" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_servers_host_activity = {
	method: "GET" as const,
	path: "/v1/mastodon/servers/{host}/activity" as const,
	operationKey: "GET /v1/mastodon/servers/{host}/activity" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_servers_host_blocks = {
	method: "GET" as const,
	path: "/v1/mastodon/servers/{host}/blocks" as const,
	operationKey: "GET /v1/mastodon/servers/{host}/blocks" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_servers_host_emojis = {
	method: "GET" as const,
	path: "/v1/mastodon/servers/{host}/emojis" as const,
	operationKey: "GET /v1/mastodon/servers/{host}/emojis" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_servers_host_peers = {
	method: "GET" as const,
	path: "/v1/mastodon/servers/{host}/peers" as const,
	operationKey: "GET /v1/mastodon/servers/{host}/peers" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_timelines_hashtags_tag = {
	method: "GET" as const,
	path: "/v1/mastodon/timelines/hashtags/{tag}" as const,
	operationKey: "GET /v1/mastodon/timelines/hashtags/{tag}" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_timelines_public = {
	method: "GET" as const,
	path: "/v1/mastodon/timelines/public" as const,
	operationKey: "GET /v1/mastodon/timelines/public" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_trends_hashtags = {
	method: "GET" as const,
	path: "/v1/mastodon/trends/hashtags" as const,
	operationKey: "GET /v1/mastodon/trends/hashtags" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_trends_links = {
	method: "GET" as const,
	path: "/v1/mastodon/trends/links" as const,
	operationKey: "GET /v1/mastodon/trends/links" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_mastodon_trends_posts = {
	method: "GET" as const,
	path: "/v1/mastodon/trends/posts" as const,
	operationKey: "GET /v1/mastodon/trends/posts" as const,
	tags: ["Mastodon"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_medium_authors_username_posts = {
	method: "GET" as const,
	path: "/v1/medium/authors/{username}/posts" as const,
	operationKey: "GET /v1/medium/authors/{username}/posts" as const,
	tags: ["Medium"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_medium_discover_kind = {
	method: "GET" as const,
	path: "/v1/medium/discover/{kind}" as const,
	operationKey: "GET /v1/medium/discover/{kind}" as const,
	tags: ["Medium"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_medium_posts = {
	method: "GET" as const,
	path: "/v1/medium/posts" as const,
	operationKey: "GET /v1/medium/posts" as const,
	tags: ["Medium"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_medium_publications_slug_posts = {
	method: "GET" as const,
	path: "/v1/medium/publications/{slug}/posts" as const,
	operationKey: "GET /v1/medium/publications/{slug}/posts" as const,
	tags: ["Medium"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_medium_sitemap = {
	method: "GET" as const,
	path: "/v1/medium/sitemap" as const,
	operationKey: "GET /v1/medium/sitemap" as const,
	tags: ["Medium"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_medium_tags_tag_posts = {
	method: "GET" as const,
	path: "/v1/medium/tags/{tag}/posts" as const,
	operationKey: "GET /v1/medium/tags/{tag}/posts" as const,
	tags: ["Medium"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_monitors = {
	method: "GET" as const,
	path: "/v1/monitors" as const,
	operationKey: "GET /v1/monitors" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_monitors = {
	method: "POST" as const,
	path: "/v1/monitors" as const,
	operationKey: "POST /v1/monitors" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_monitors_sources = {
	method: "GET" as const,
	path: "/v1/monitors/sources" as const,
	operationKey: "GET /v1/monitors/sources" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_monitors_id = {
	method: "GET" as const,
	path: "/v1/monitors/{id}" as const,
	operationKey: "GET /v1/monitors/{id}" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const DELETE_v1_monitors_id = {
	method: "DELETE" as const,
	path: "/v1/monitors/{id}" as const,
	operationKey: "DELETE /v1/monitors/{id}" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const PATCH_v1_monitors_id = {
	method: "PATCH" as const,
	path: "/v1/monitors/{id}" as const,
	operationKey: "PATCH /v1/monitors/{id}" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_monitors_id_checks = {
	method: "GET" as const,
	path: "/v1/monitors/{id}/checks" as const,
	operationKey: "GET /v1/monitors/{id}/checks" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_monitors_id_events = {
	method: "GET" as const,
	path: "/v1/monitors/{id}/events" as const,
	operationKey: "GET /v1/monitors/{id}/events" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_monitors_id_trigger = {
	method: "POST" as const,
	path: "/v1/monitors/{id}/trigger" as const,
	operationKey: "POST /v1/monitors/{id}/trigger" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_anime_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/anime/{id}" as const,
	operationKey: "GET /v1/myanimelist/anime/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_anime_id_characters = {
	method: "GET" as const,
	path: "/v1/myanimelist/anime/{id}/characters" as const,
	operationKey: "GET /v1/myanimelist/anime/{id}/characters" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_anime_id_episodes = {
	method: "GET" as const,
	path: "/v1/myanimelist/anime/{id}/episodes" as const,
	operationKey: "GET /v1/myanimelist/anime/{id}/episodes" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_anime_id_episodes_number = {
	method: "GET" as const,
	path: "/v1/myanimelist/anime/{id}/episodes/{number}" as const,
	operationKey: "GET /v1/myanimelist/anime/{id}/episodes/{number}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_anime_id_pictures = {
	method: "GET" as const,
	path: "/v1/myanimelist/anime/{id}/pictures" as const,
	operationKey: "GET /v1/myanimelist/anime/{id}/pictures" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_anime_id_recommendations = {
	method: "GET" as const,
	path: "/v1/myanimelist/anime/{id}/recommendations" as const,
	operationKey: "GET /v1/myanimelist/anime/{id}/recommendations" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_anime_id_reviews = {
	method: "GET" as const,
	path: "/v1/myanimelist/anime/{id}/reviews" as const,
	operationKey: "GET /v1/myanimelist/anime/{id}/reviews" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_anime_id_statistics = {
	method: "GET" as const,
	path: "/v1/myanimelist/anime/{id}/statistics" as const,
	operationKey: "GET /v1/myanimelist/anime/{id}/statistics" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_anime_id_videos = {
	method: "GET" as const,
	path: "/v1/myanimelist/anime/{id}/videos" as const,
	operationKey: "GET /v1/myanimelist/anime/{id}/videos" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_characters_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/characters/{id}" as const,
	operationKey: "GET /v1/myanimelist/characters/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_clubs_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/clubs/{id}" as const,
	operationKey: "GET /v1/myanimelist/clubs/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_companies_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/companies/{id}" as const,
	operationKey: "GET /v1/myanimelist/companies/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_featured = {
	method: "GET" as const,
	path: "/v1/myanimelist/featured" as const,
	operationKey: "GET /v1/myanimelist/featured" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_featured_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/featured/{id}" as const,
	operationKey: "GET /v1/myanimelist/featured/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_forum_topics_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/forum/topics/{id}" as const,
	operationKey: "GET /v1/myanimelist/forum/topics/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_genres_id_titles = {
	method: "GET" as const,
	path: "/v1/myanimelist/genres/{id}/titles" as const,
	operationKey: "GET /v1/myanimelist/genres/{id}/titles" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_manga_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/manga/{id}" as const,
	operationKey: "GET /v1/myanimelist/manga/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_manga_id_characters = {
	method: "GET" as const,
	path: "/v1/myanimelist/manga/{id}/characters" as const,
	operationKey: "GET /v1/myanimelist/manga/{id}/characters" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_manga_id_pictures = {
	method: "GET" as const,
	path: "/v1/myanimelist/manga/{id}/pictures" as const,
	operationKey: "GET /v1/myanimelist/manga/{id}/pictures" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_manga_id_recommendations = {
	method: "GET" as const,
	path: "/v1/myanimelist/manga/{id}/recommendations" as const,
	operationKey: "GET /v1/myanimelist/manga/{id}/recommendations" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_manga_id_reviews = {
	method: "GET" as const,
	path: "/v1/myanimelist/manga/{id}/reviews" as const,
	operationKey: "GET /v1/myanimelist/manga/{id}/reviews" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_manga_id_statistics = {
	method: "GET" as const,
	path: "/v1/myanimelist/manga/{id}/statistics" as const,
	operationKey: "GET /v1/myanimelist/manga/{id}/statistics" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_news = {
	method: "GET" as const,
	path: "/v1/myanimelist/news" as const,
	operationKey: "GET /v1/myanimelist/news" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_news_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/news/{id}" as const,
	operationKey: "GET /v1/myanimelist/news/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_people_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/people/{id}" as const,
	operationKey: "GET /v1/myanimelist/people/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_search = {
	method: "GET" as const,
	path: "/v1/myanimelist/search" as const,
	operationKey: "GET /v1/myanimelist/search" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_seasons = {
	method: "GET" as const,
	path: "/v1/myanimelist/seasons" as const,
	operationKey: "GET /v1/myanimelist/seasons" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_seasons_year_season = {
	method: "GET" as const,
	path: "/v1/myanimelist/seasons/{year}/{season}" as const,
	operationKey: "GET /v1/myanimelist/seasons/{year}/{season}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_stacks_id = {
	method: "GET" as const,
	path: "/v1/myanimelist/stacks/{id}" as const,
	operationKey: "GET /v1/myanimelist/stacks/{id}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_suggest = {
	method: "GET" as const,
	path: "/v1/myanimelist/suggest" as const,
	operationKey: "GET /v1/myanimelist/suggest" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_top = {
	method: "GET" as const,
	path: "/v1/myanimelist/top" as const,
	operationKey: "GET /v1/myanimelist/top" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_users_username = {
	method: "GET" as const,
	path: "/v1/myanimelist/users/{username}" as const,
	operationKey: "GET /v1/myanimelist/users/{username}" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_users_username_activity = {
	method: "GET" as const,
	path: "/v1/myanimelist/users/{username}/activity" as const,
	operationKey: "GET /v1/myanimelist/users/{username}/activity" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_users_username_anime_list = {
	method: "GET" as const,
	path: "/v1/myanimelist/users/{username}/anime-list" as const,
	operationKey: "GET /v1/myanimelist/users/{username}/anime-list" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_users_username_manga_list = {
	method: "GET" as const,
	path: "/v1/myanimelist/users/{username}/manga-list" as const,
	operationKey: "GET /v1/myanimelist/users/{username}/manga-list" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_myanimelist_users_username_reviews = {
	method: "GET" as const,
	path: "/v1/myanimelist/users/{username}/reviews" as const,
	operationKey: "GET /v1/myanimelist/users/{username}/reviews" as const,
	tags: ["MyAnimeList"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_blogs_blogId = {
	method: "GET" as const,
	path: "/v1/naver/blogs/{blogId}" as const,
	operationKey: "GET /v1/naver/blogs/{blogId}" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_blogs_blogId_posts = {
	method: "GET" as const,
	path: "/v1/naver/blogs/{blogId}/posts" as const,
	operationKey: "GET /v1/naver/blogs/{blogId}/posts" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_places_placeId = {
	method: "GET" as const,
	path: "/v1/naver/places/{placeId}" as const,
	operationKey: "GET /v1/naver/places/{placeId}" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_places_placeId_rank = {
	method: "GET" as const,
	path: "/v1/naver/places/{placeId}/rank" as const,
	operationKey: "GET /v1/naver/places/{placeId}/rank" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_places_placeId_reviews = {
	method: "GET" as const,
	path: "/v1/naver/places/{placeId}/reviews" as const,
	operationKey: "GET /v1/naver/places/{placeId}/reviews" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_adult = {
	method: "GET" as const,
	path: "/v1/naver/search/adult" as const,
	operationKey: "GET /v1/naver/search/adult" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_blogs = {
	method: "GET" as const,
	path: "/v1/naver/search/blogs" as const,
	operationKey: "GET /v1/naver/search/blogs" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_brief = {
	method: "GET" as const,
	path: "/v1/naver/search/brief" as const,
	operationKey: "GET /v1/naver/search/brief" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_cafes = {
	method: "GET" as const,
	path: "/v1/naver/search/cafes" as const,
	operationKey: "GET /v1/naver/search/cafes" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_encyclopedia = {
	method: "GET" as const,
	path: "/v1/naver/search/encyclopedia" as const,
	operationKey: "GET /v1/naver/search/encyclopedia" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_images = {
	method: "GET" as const,
	path: "/v1/naver/search/images" as const,
	operationKey: "GET /v1/naver/search/images" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_kin = {
	method: "GET" as const,
	path: "/v1/naver/search/kin" as const,
	operationKey: "GET /v1/naver/search/kin" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_news = {
	method: "GET" as const,
	path: "/v1/naver/search/news" as const,
	operationKey: "GET /v1/naver/search/news" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_places = {
	method: "GET" as const,
	path: "/v1/naver/search/places" as const,
	operationKey: "GET /v1/naver/search/places" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_typo = {
	method: "GET" as const,
	path: "/v1/naver/search/typo" as const,
	operationKey: "GET /v1/naver/search/typo" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_search_web = {
	method: "GET" as const,
	path: "/v1/naver/search/web" as const,
	operationKey: "GET /v1/naver/search/web" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_trends_search = {
	method: "GET" as const,
	path: "/v1/naver/trends/search" as const,
	operationKey: "GET /v1/naver/trends/search" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_trends_shopping_categories = {
	method: "GET" as const,
	path: "/v1/naver/trends/shopping-categories" as const,
	operationKey: "GET /v1/naver/trends/shopping-categories" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_trends_shopping_category = {
	method: "GET" as const,
	path: "/v1/naver/trends/shopping-category" as const,
	operationKey: "GET /v1/naver/trends/shopping-category" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_naver_trends_shopping_keywords = {
	method: "GET" as const,
	path: "/v1/naver/trends/shopping-keywords" as const,
	operationKey: "GET /v1/naver/trends/shopping-keywords" as const,
	tags: ["Naver"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_org = {
	method: "GET" as const,
	path: "/v1/npm/org" as const,
	operationKey: "GET /v1/npm/org" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_org_packages = {
	method: "GET" as const,
	path: "/v1/npm/org/packages" as const,
	operationKey: "GET /v1/npm/org/packages" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_package = {
	method: "GET" as const,
	path: "/v1/npm/package" as const,
	operationKey: "GET /v1/npm/package" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_package_advisories = {
	method: "GET" as const,
	path: "/v1/npm/package/advisories" as const,
	operationKey: "GET /v1/npm/package/advisories" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_package_dependents = {
	method: "GET" as const,
	path: "/v1/npm/package/dependents" as const,
	operationKey: "GET /v1/npm/package/dependents" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_package_details = {
	method: "GET" as const,
	path: "/v1/npm/package/details" as const,
	operationKey: "GET /v1/npm/package/details" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_package_downloads = {
	method: "GET" as const,
	path: "/v1/npm/package/downloads" as const,
	operationKey: "GET /v1/npm/package/downloads" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_package_downloads_versions = {
	method: "GET" as const,
	path: "/v1/npm/package/downloads/versions" as const,
	operationKey: "GET /v1/npm/package/downloads/versions" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_package_provenance = {
	method: "GET" as const,
	path: "/v1/npm/package/provenance" as const,
	operationKey: "GET /v1/npm/package/provenance" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_package_version = {
	method: "GET" as const,
	path: "/v1/npm/package/version" as const,
	operationKey: "GET /v1/npm/package/version" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_package_versions = {
	method: "GET" as const,
	path: "/v1/npm/package/versions" as const,
	operationKey: "GET /v1/npm/package/versions" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_packages_downloads = {
	method: "GET" as const,
	path: "/v1/npm/packages/downloads" as const,
	operationKey: "GET /v1/npm/packages/downloads" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_packages_search = {
	method: "GET" as const,
	path: "/v1/npm/packages/search" as const,
	operationKey: "GET /v1/npm/packages/search" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_registry_changes = {
	method: "GET" as const,
	path: "/v1/npm/registry/changes" as const,
	operationKey: "GET /v1/npm/registry/changes" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_registry_packages = {
	method: "GET" as const,
	path: "/v1/npm/registry/packages" as const,
	operationKey: "GET /v1/npm/registry/packages" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_registry_recent = {
	method: "GET" as const,
	path: "/v1/npm/registry/recent" as const,
	operationKey: "GET /v1/npm/registry/recent" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_user = {
	method: "GET" as const,
	path: "/v1/npm/user" as const,
	operationKey: "GET /v1/npm/user" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_npm_user_packages = {
	method: "GET" as const,
	path: "/v1/npm/user/packages" as const,
	operationKey: "GET /v1/npm/user/packages" as const,
	tags: ["npm"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_pillar_profiles_handle = {
	method: "GET" as const,
	path: "/v1/pillar/profiles/{handle}" as const,
	operationKey: "GET /v1/pillar/profiles/{handle}" as const,
	tags: ["Pillar"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_pinterest_boards_pins = {
	method: "GET" as const,
	path: "/v1/pinterest/boards/pins" as const,
	operationKey: "GET /v1/pinterest/boards/pins" as const,
	tags: ["Pinterest"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_pinterest_pins = {
	method: "GET" as const,
	path: "/v1/pinterest/pins" as const,
	operationKey: "GET /v1/pinterest/pins" as const,
	tags: ["Pinterest"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_pinterest_profiles_handle = {
	method: "GET" as const,
	path: "/v1/pinterest/profiles/{handle}" as const,
	operationKey: "GET /v1/pinterest/profiles/{handle}" as const,
	tags: ["Pinterest"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_pinterest_profiles_handle_boards = {
	method: "GET" as const,
	path: "/v1/pinterest/profiles/{handle}/boards" as const,
	operationKey: "GET /v1/pinterest/profiles/{handle}/boards" as const,
	tags: ["Pinterest"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_pinterest_profiles_handle_pins = {
	method: "GET" as const,
	path: "/v1/pinterest/profiles/{handle}/pins" as const,
	operationKey: "GET /v1/pinterest/profiles/{handle}/pins" as const,
	tags: ["Pinterest"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_pinterest_search = {
	method: "GET" as const,
	path: "/v1/pinterest/search" as const,
	operationKey: "GET /v1/pinterest/search" as const,
	tags: ["Pinterest"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_pinterest_topics = {
	method: "GET" as const,
	path: "/v1/pinterest/topics" as const,
	operationKey: "GET /v1/pinterest/topics" as const,
	tags: ["Pinterest"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_biggest_wins = {
	method: "GET" as const,
	path: "/v1/polymarket/biggest-wins" as const,
	operationKey: "GET /v1/polymarket/biggest-wins" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_books = {
	method: "GET" as const,
	path: "/v1/polymarket/books" as const,
	operationKey: "GET /v1/polymarket/books" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_events = {
	method: "GET" as const,
	path: "/v1/polymarket/events" as const,
	operationKey: "GET /v1/polymarket/events" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_events_eventIdOrSlug = {
	method: "GET" as const,
	path: "/v1/polymarket/events/{eventIdOrSlug}" as const,
	operationKey: "GET /v1/polymarket/events/{eventIdOrSlug}" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_events_eventIdOrSlug_annotations = {
	method: "GET" as const,
	path: "/v1/polymarket/events/{eventIdOrSlug}/annotations" as const,
	operationKey:
		"GET /v1/polymarket/events/{eventIdOrSlug}/annotations" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_events_eventIdOrSlug_insights = {
	method: "GET" as const,
	path: "/v1/polymarket/events/{eventIdOrSlug}/insights" as const,
	operationKey: "GET /v1/polymarket/events/{eventIdOrSlug}/insights" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_events_eventId_comments = {
	method: "GET" as const,
	path: "/v1/polymarket/events/{eventId}/comments" as const,
	operationKey: "GET /v1/polymarket/events/{eventId}/comments" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_leaderboard = {
	method: "GET" as const,
	path: "/v1/polymarket/leaderboard" as const,
	operationKey: "GET /v1/polymarket/leaderboard" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_markets = {
	method: "GET" as const,
	path: "/v1/polymarket/markets" as const,
	operationKey: "GET /v1/polymarket/markets" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_markets_batch = {
	method: "GET" as const,
	path: "/v1/polymarket/markets/batch" as const,
	operationKey: "GET /v1/polymarket/markets/batch" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_markets_conditionId_holders = {
	method: "GET" as const,
	path: "/v1/polymarket/markets/{conditionId}/holders" as const,
	operationKey: "GET /v1/polymarket/markets/{conditionId}/holders" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_markets_conditionId_resolution = {
	method: "GET" as const,
	path: "/v1/polymarket/markets/{conditionId}/resolution" as const,
	operationKey: "GET /v1/polymarket/markets/{conditionId}/resolution" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_markets_conditionId_stats = {
	method: "GET" as const,
	path: "/v1/polymarket/markets/{conditionId}/stats" as const,
	operationKey: "GET /v1/polymarket/markets/{conditionId}/stats" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_markets_conditionId_trades = {
	method: "GET" as const,
	path: "/v1/polymarket/markets/{conditionId}/trades" as const,
	operationKey: "GET /v1/polymarket/markets/{conditionId}/trades" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_markets_marketIdSlugOrConditionId = {
	method: "GET" as const,
	path: "/v1/polymarket/markets/{marketIdSlugOrConditionId}" as const,
	operationKey:
		"GET /v1/polymarket/markets/{marketIdSlugOrConditionId}" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_movers = {
	method: "GET" as const,
	path: "/v1/polymarket/movers" as const,
	operationKey: "GET /v1/polymarket/movers" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_perps_instruments = {
	method: "GET" as const,
	path: "/v1/polymarket/perps/instruments" as const,
	operationKey: "GET /v1/polymarket/perps/instruments" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_perps_instruments_instrumentId_book = {
	method: "GET" as const,
	path: "/v1/polymarket/perps/instruments/{instrumentId}/book" as const,
	operationKey:
		"GET /v1/polymarket/perps/instruments/{instrumentId}/book" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_perps_instruments_instrumentId_klines = {
	method: "GET" as const,
	path: "/v1/polymarket/perps/instruments/{instrumentId}/klines" as const,
	operationKey:
		"GET /v1/polymarket/perps/instruments/{instrumentId}/klines" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_perps_instruments_instrumentId_trades = {
	method: "GET" as const,
	path: "/v1/polymarket/perps/instruments/{instrumentId}/trades" as const,
	operationKey:
		"GET /v1/polymarket/perps/instruments/{instrumentId}/trades" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_perps_leaderboard = {
	method: "GET" as const,
	path: "/v1/polymarket/perps/leaderboard" as const,
	operationKey: "GET /v1/polymarket/perps/leaderboard" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_perps_tickers = {
	method: "GET" as const,
	path: "/v1/polymarket/perps/tickers" as const,
	operationKey: "GET /v1/polymarket/perps/tickers" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_prices = {
	method: "GET" as const,
	path: "/v1/polymarket/prices" as const,
	operationKey: "GET /v1/polymarket/prices" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_search = {
	method: "GET" as const,
	path: "/v1/polymarket/search" as const,
	operationKey: "GET /v1/polymarket/search" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_series = {
	method: "GET" as const,
	path: "/v1/polymarket/series" as const,
	operationKey: "GET /v1/polymarket/series" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_series_idOrSlug = {
	method: "GET" as const,
	path: "/v1/polymarket/series/{idOrSlug}" as const,
	operationKey: "GET /v1/polymarket/series/{idOrSlug}" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_sports = {
	method: "GET" as const,
	path: "/v1/polymarket/sports" as const,
	operationKey: "GET /v1/polymarket/sports" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_tags = {
	method: "GET" as const,
	path: "/v1/polymarket/tags" as const,
	operationKey: "GET /v1/polymarket/tags" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_tags_idOrSlug = {
	method: "GET" as const,
	path: "/v1/polymarket/tags/{idOrSlug}" as const,
	operationKey: "GET /v1/polymarket/tags/{idOrSlug}" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_teams = {
	method: "GET" as const,
	path: "/v1/polymarket/teams" as const,
	operationKey: "GET /v1/polymarket/teams" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_tokens_tokenId_price_history = {
	method: "GET" as const,
	path: "/v1/polymarket/tokens/{tokenId}/price-history" as const,
	operationKey: "GET /v1/polymarket/tokens/{tokenId}/price-history" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_trades = {
	method: "GET" as const,
	path: "/v1/polymarket/trades" as const,
	operationKey: "GET /v1/polymarket/trades" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_us_events = {
	method: "GET" as const,
	path: "/v1/polymarket/us/events" as const,
	operationKey: "GET /v1/polymarket/us/events" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_us_events_idOrSlug = {
	method: "GET" as const,
	path: "/v1/polymarket/us/events/{idOrSlug}" as const,
	operationKey: "GET /v1/polymarket/us/events/{idOrSlug}" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_us_markets_idOrSlug = {
	method: "GET" as const,
	path: "/v1/polymarket/us/markets/{idOrSlug}" as const,
	operationKey: "GET /v1/polymarket/us/markets/{idOrSlug}" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_us_series = {
	method: "GET" as const,
	path: "/v1/polymarket/us/series" as const,
	operationKey: "GET /v1/polymarket/us/series" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_users = {
	method: "GET" as const,
	path: "/v1/polymarket/users" as const,
	operationKey: "GET /v1/polymarket/users" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_users_walletOrUsername = {
	method: "GET" as const,
	path: "/v1/polymarket/users/{walletOrUsername}" as const,
	operationKey: "GET /v1/polymarket/users/{walletOrUsername}" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_users_wallet_activity = {
	method: "GET" as const,
	path: "/v1/polymarket/users/{wallet}/activity" as const,
	operationKey: "GET /v1/polymarket/users/{wallet}/activity" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_users_wallet_pnl = {
	method: "GET" as const,
	path: "/v1/polymarket/users/{wallet}/pnl" as const,
	operationKey: "GET /v1/polymarket/users/{wallet}/pnl" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_users_wallet_positions = {
	method: "GET" as const,
	path: "/v1/polymarket/users/{wallet}/positions" as const,
	operationKey: "GET /v1/polymarket/users/{wallet}/positions" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_polymarket_users_wallet_stats = {
	method: "GET" as const,
	path: "/v1/polymarket/users/{wallet}/stats" as const,
	operationKey: "GET /v1/polymarket/users/{wallet}/stats" as const,
	tags: ["Polymarket"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_categories_slug = {
	method: "GET" as const,
	path: "/v1/product-hunt/categories/{slug}" as const,
	operationKey: "GET /v1/product-hunt/categories/{slug}" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_launches = {
	method: "GET" as const,
	path: "/v1/product-hunt/launches" as const,
	operationKey: "GET /v1/product-hunt/launches" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_leaderboard = {
	method: "GET" as const,
	path: "/v1/product-hunt/leaderboard" as const,
	operationKey: "GET /v1/product-hunt/leaderboard" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_posts = {
	method: "GET" as const,
	path: "/v1/product-hunt/posts" as const,
	operationKey: "GET /v1/product-hunt/posts" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_posts_slug = {
	method: "GET" as const,
	path: "/v1/product-hunt/posts/{slug}" as const,
	operationKey: "GET /v1/product-hunt/posts/{slug}" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_posts_slug_comments = {
	method: "GET" as const,
	path: "/v1/product-hunt/posts/{slug}/comments" as const,
	operationKey: "GET /v1/product-hunt/posts/{slug}/comments" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_products_slug = {
	method: "GET" as const,
	path: "/v1/product-hunt/products/{slug}" as const,
	operationKey: "GET /v1/product-hunt/products/{slug}" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_products_slug_reviews = {
	method: "GET" as const,
	path: "/v1/product-hunt/products/{slug}/reviews" as const,
	operationKey: "GET /v1/product-hunt/products/{slug}/reviews" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_search = {
	method: "GET" as const,
	path: "/v1/product-hunt/search" as const,
	operationKey: "GET /v1/product-hunt/search" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_topics = {
	method: "GET" as const,
	path: "/v1/product-hunt/topics" as const,
	operationKey: "GET /v1/product-hunt/topics" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_topics_slug = {
	method: "GET" as const,
	path: "/v1/product-hunt/topics/{slug}" as const,
	operationKey: "GET /v1/product-hunt/topics/{slug}" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_topics_slug_posts = {
	method: "GET" as const,
	path: "/v1/product-hunt/topics/{slug}/posts" as const,
	operationKey: "GET /v1/product-hunt/topics/{slug}/posts" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_users_username = {
	method: "GET" as const,
	path: "/v1/product-hunt/users/{username}" as const,
	operationKey: "GET /v1/product-hunt/users/{username}" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_product_hunt_users_username_posts = {
	method: "GET" as const,
	path: "/v1/product-hunt/users/{username}/posts" as const,
	operationKey: "GET /v1/product-hunt/users/{username}/posts" as const,
	tags: ["Product Hunt"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_query_search = {
	method: "POST" as const,
	path: "/v1/query/search" as const,
	operationKey: "POST /v1/query/search" as const,
	tags: ["Query"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_query_suggest = {
	method: "POST" as const,
	path: "/v1/query/suggest" as const,
	operationKey: "POST /v1/query/suggest" as const,
	tags: ["Query"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_query_validate = {
	method: "POST" as const,
	path: "/v1/query/validate" as const,
	operationKey: "POST /v1/query/validate" as const,
	tags: ["Query"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_reddit_posts = {
	method: "GET" as const,
	path: "/v1/reddit/posts" as const,
	operationKey: "GET /v1/reddit/posts" as const,
	tags: ["Reddit"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_reddit_posts_comments = {
	method: "GET" as const,
	path: "/v1/reddit/posts/comments" as const,
	operationKey: "GET /v1/reddit/posts/comments" as const,
	tags: ["Reddit"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_reddit_posts_transcript = {
	method: "GET" as const,
	path: "/v1/reddit/posts/transcript" as const,
	operationKey: "GET /v1/reddit/posts/transcript" as const,
	tags: ["Reddit"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_reddit_search = {
	method: "GET" as const,
	path: "/v1/reddit/search" as const,
	operationKey: "GET /v1/reddit/search" as const,
	tags: ["Reddit"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_reddit_subreddits = {
	method: "GET" as const,
	path: "/v1/reddit/subreddits" as const,
	operationKey: "GET /v1/reddit/subreddits" as const,
	tags: ["Reddit"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_reddit_subreddits_search = {
	method: "GET" as const,
	path: "/v1/reddit/subreddits/search" as const,
	operationKey: "GET /v1/reddit/subreddits/search" as const,
	tags: ["Reddit"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_reddit_subreddits_subreddit_posts = {
	method: "GET" as const,
	path: "/v1/reddit/subreddits/{subreddit}/posts" as const,
	operationKey: "GET /v1/reddit/subreddits/{subreddit}/posts" as const,
	tags: ["Reddit"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_rumble_channels_videos = {
	method: "GET" as const,
	path: "/v1/rumble/channels/videos" as const,
	operationKey: "GET /v1/rumble/channels/videos" as const,
	tags: ["Rumble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_rumble_search = {
	method: "GET" as const,
	path: "/v1/rumble/search" as const,
	operationKey: "GET /v1/rumble/search" as const,
	tags: ["Rumble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_rumble_videos = {
	method: "GET" as const,
	path: "/v1/rumble/videos" as const,
	operationKey: "GET /v1/rumble/videos" as const,
	tags: ["Rumble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_rumble_videos_comments = {
	method: "GET" as const,
	path: "/v1/rumble/videos/comments" as const,
	operationKey: "GET /v1/rumble/videos/comments" as const,
	tags: ["Rumble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_rumble_videos_transcript = {
	method: "GET" as const,
	path: "/v1/rumble/videos/transcript" as const,
	operationKey: "GET /v1/rumble/videos/transcript" as const,
	tags: ["Rumble"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_saved_queries = {
	method: "GET" as const,
	path: "/v1/saved-queries" as const,
	operationKey: "GET /v1/saved-queries" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_saved_queries = {
	method: "POST" as const,
	path: "/v1/saved-queries" as const,
	operationKey: "POST /v1/saved-queries" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_saved_queries_stats_compare = {
	method: "GET" as const,
	path: "/v1/saved-queries/stats/compare" as const,
	operationKey: "GET /v1/saved-queries/stats/compare" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_saved_queries_id = {
	method: "GET" as const,
	path: "/v1/saved-queries/{id}" as const,
	operationKey: "GET /v1/saved-queries/{id}" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const DELETE_v1_saved_queries_id = {
	method: "DELETE" as const,
	path: "/v1/saved-queries/{id}" as const,
	operationKey: "DELETE /v1/saved-queries/{id}" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const PATCH_v1_saved_queries_id = {
	method: "PATCH" as const,
	path: "/v1/saved-queries/{id}" as const,
	operationKey: "PATCH /v1/saved-queries/{id}" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_saved_queries_id_exclusions = {
	method: "GET" as const,
	path: "/v1/saved-queries/{id}/exclusions" as const,
	operationKey: "GET /v1/saved-queries/{id}/exclusions" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_saved_queries_id_exclusions = {
	method: "POST" as const,
	path: "/v1/saved-queries/{id}/exclusions" as const,
	operationKey: "POST /v1/saved-queries/{id}/exclusions" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_saved_queries_id_matches = {
	method: "GET" as const,
	path: "/v1/saved-queries/{id}/matches" as const,
	operationKey: "GET /v1/saved-queries/{id}/matches" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_saved_queries_id_run = {
	method: "POST" as const,
	path: "/v1/saved-queries/{id}/run" as const,
	operationKey: "POST /v1/saved-queries/{id}/run" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_saved_queries_id_runs = {
	method: "GET" as const,
	path: "/v1/saved-queries/{id}/runs" as const,
	operationKey: "GET /v1/saved-queries/{id}/runs" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_saved_queries_id_sources = {
	method: "GET" as const,
	path: "/v1/saved-queries/{id}/sources" as const,
	operationKey: "GET /v1/saved-queries/{id}/sources" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_saved_queries_id_stats = {
	method: "GET" as const,
	path: "/v1/saved-queries/{id}/stats" as const,
	operationKey: "GET /v1/saved-queries/{id}/stats" as const,
	tags: ["Saved queries"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_brand_products = {
	method: "GET" as const,
	path: "/v1/sephora/brand/products" as const,
	operationKey: "GET /v1/sephora/brand/products" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_brands = {
	method: "GET" as const,
	path: "/v1/sephora/brands" as const,
	operationKey: "GET /v1/sephora/brands" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_categories = {
	method: "GET" as const,
	path: "/v1/sephora/categories" as const,
	operationKey: "GET /v1/sephora/categories" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_category = {
	method: "GET" as const,
	path: "/v1/sephora/category" as const,
	operationKey: "GET /v1/sephora/category" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_category_products = {
	method: "GET" as const,
	path: "/v1/sephora/category/products" as const,
	operationKey: "GET /v1/sephora/category/products" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_product = {
	method: "GET" as const,
	path: "/v1/sephora/product" as const,
	operationKey: "GET /v1/sephora/product" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_product_questions = {
	method: "GET" as const,
	path: "/v1/sephora/product/questions" as const,
	operationKey: "GET /v1/sephora/product/questions" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_product_reviews = {
	method: "GET" as const,
	path: "/v1/sephora/product/reviews" as const,
	operationKey: "GET /v1/sephora/product/reviews" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_search = {
	method: "GET" as const,
	path: "/v1/sephora/search" as const,
	operationKey: "GET /v1/sephora/search" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_search_suggestions = {
	method: "GET" as const,
	path: "/v1/sephora/search/suggestions" as const,
	operationKey: "GET /v1/sephora/search/suggestions" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_store = {
	method: "GET" as const,
	path: "/v1/sephora/store" as const,
	operationKey: "GET /v1/sephora/store" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_sephora_stores = {
	method: "GET" as const,
	path: "/v1/sephora/stores" as const,
	operationKey: "GET /v1/sephora/stores" as const,
	tags: ["Sephora"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_blogs = {
	method: "GET" as const,
	path: "/v1/shopify/blogs" as const,
	operationKey: "GET /v1/shopify/blogs" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_blogs_blogHandle_articles = {
	method: "GET" as const,
	path: "/v1/shopify/blogs/{blogHandle}/articles" as const,
	operationKey: "GET /v1/shopify/blogs/{blogHandle}/articles" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_blogs_blogHandle_articles_handle = {
	method: "GET" as const,
	path: "/v1/shopify/blogs/{blogHandle}/articles/{handle}" as const,
	operationKey: "GET /v1/shopify/blogs/{blogHandle}/articles/{handle}" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_collections = {
	method: "GET" as const,
	path: "/v1/shopify/collections" as const,
	operationKey: "GET /v1/shopify/collections" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_collections_handle = {
	method: "GET" as const,
	path: "/v1/shopify/collections/{handle}" as const,
	operationKey: "GET /v1/shopify/collections/{handle}" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_collections_handle_products = {
	method: "GET" as const,
	path: "/v1/shopify/collections/{handle}/products" as const,
	operationKey: "GET /v1/shopify/collections/{handle}/products" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_pages = {
	method: "GET" as const,
	path: "/v1/shopify/pages" as const,
	operationKey: "GET /v1/shopify/pages" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_pages_handle = {
	method: "GET" as const,
	path: "/v1/shopify/pages/{handle}" as const,
	operationKey: "GET /v1/shopify/pages/{handle}" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_products = {
	method: "GET" as const,
	path: "/v1/shopify/products" as const,
	operationKey: "GET /v1/shopify/products" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_products_batch = {
	method: "GET" as const,
	path: "/v1/shopify/products/batch" as const,
	operationKey: "GET /v1/shopify/products/batch" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_products_handle = {
	method: "GET" as const,
	path: "/v1/shopify/products/{handle}" as const,
	operationKey: "GET /v1/shopify/products/{handle}" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_products_handle_availability = {
	method: "GET" as const,
	path: "/v1/shopify/products/{handle}/availability" as const,
	operationKey: "GET /v1/shopify/products/{handle}/availability" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_products_handle_metafields = {
	method: "GET" as const,
	path: "/v1/shopify/products/{handle}/metafields" as const,
	operationKey: "GET /v1/shopify/products/{handle}/metafields" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_products_handle_recommendations = {
	method: "GET" as const,
	path: "/v1/shopify/products/{handle}/recommendations" as const,
	operationKey: "GET /v1/shopify/products/{handle}/recommendations" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_products_handle_reviews = {
	method: "GET" as const,
	path: "/v1/shopify/products/{handle}/reviews" as const,
	operationKey: "GET /v1/shopify/products/{handle}/reviews" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_products_handle_reviews_summary = {
	method: "GET" as const,
	path: "/v1/shopify/products/{handle}/reviews/summary" as const,
	operationKey: "GET /v1/shopify/products/{handle}/reviews/summary" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_search = {
	method: "GET" as const,
	path: "/v1/shopify/search" as const,
	operationKey: "GET /v1/shopify/search" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_search_suggest = {
	method: "GET" as const,
	path: "/v1/shopify/search/suggest" as const,
	operationKey: "GET /v1/shopify/search/suggest" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_store = {
	method: "GET" as const,
	path: "/v1/shopify/store" as const,
	operationKey: "GET /v1/shopify/store" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_store_locations = {
	method: "GET" as const,
	path: "/v1/shopify/store/locations" as const,
	operationKey: "GET /v1/shopify/store/locations" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_store_menus_handle = {
	method: "GET" as const,
	path: "/v1/shopify/store/menus/{handle}" as const,
	operationKey: "GET /v1/shopify/store/menus/{handle}" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_store_policies = {
	method: "GET" as const,
	path: "/v1/shopify/store/policies" as const,
	operationKey: "GET /v1/shopify/store/policies" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_store_redirects = {
	method: "GET" as const,
	path: "/v1/shopify/store/redirects" as const,
	operationKey: "GET /v1/shopify/store/redirects" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_store_reviews = {
	method: "GET" as const,
	path: "/v1/shopify/store/reviews" as const,
	operationKey: "GET /v1/shopify/store/reviews" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_shopify_store_sitemap = {
	method: "GET" as const,
	path: "/v1/shopify/store/sitemap" as const,
	operationKey: "GET /v1/shopify/store/sitemap" as const,
	tags: ["Shopify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_snapchat_profiles_handle = {
	method: "GET" as const,
	path: "/v1/snapchat/profiles/{handle}" as const,
	operationKey: "GET /v1/snapchat/profiles/{handle}" as const,
	tags: ["Snapchat"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_snapchat_spotlights = {
	method: "GET" as const,
	path: "/v1/snapchat/spotlights" as const,
	operationKey: "GET /v1/snapchat/spotlights" as const,
	tags: ["Snapchat"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_snapchat_spotlights_comments = {
	method: "GET" as const,
	path: "/v1/snapchat/spotlights/comments" as const,
	operationKey: "GET /v1/snapchat/spotlights/comments" as const,
	tags: ["Snapchat"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_soundcloud_profiles_handle = {
	method: "GET" as const,
	path: "/v1/soundcloud/profiles/{handle}" as const,
	operationKey: "GET /v1/soundcloud/profiles/{handle}" as const,
	tags: ["SoundCloud"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_soundcloud_profiles_handle_tracks = {
	method: "GET" as const,
	path: "/v1/soundcloud/profiles/{handle}/tracks" as const,
	operationKey: "GET /v1/soundcloud/profiles/{handle}/tracks" as const,
	tags: ["SoundCloud"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_soundcloud_tracks = {
	method: "GET" as const,
	path: "/v1/soundcloud/tracks" as const,
	operationKey: "GET /v1/soundcloud/tracks" as const,
	tags: ["SoundCloud"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_spotify_album = {
	method: "GET" as const,
	path: "/v1/spotify/album" as const,
	operationKey: "GET /v1/spotify/album" as const,
	tags: ["Spotify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_spotify_artist = {
	method: "GET" as const,
	path: "/v1/spotify/artist" as const,
	operationKey: "GET /v1/spotify/artist" as const,
	tags: ["Spotify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_spotify_playlist = {
	method: "GET" as const,
	path: "/v1/spotify/playlist" as const,
	operationKey: "GET /v1/spotify/playlist" as const,
	tags: ["Spotify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_spotify_podcast = {
	method: "GET" as const,
	path: "/v1/spotify/podcast" as const,
	operationKey: "GET /v1/spotify/podcast" as const,
	tags: ["Spotify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_spotify_podcast_episodes = {
	method: "GET" as const,
	path: "/v1/spotify/podcast/episodes" as const,
	operationKey: "GET /v1/spotify/podcast/episodes" as const,
	tags: ["Spotify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_spotify_search = {
	method: "GET" as const,
	path: "/v1/spotify/search" as const,
	operationKey: "GET /v1/spotify/search" as const,
	tags: ["Spotify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_spotify_track = {
	method: "GET" as const,
	path: "/v1/spotify/track" as const,
	operationKey: "GET /v1/spotify/track" as const,
	tags: ["Spotify"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_posts_comments = {
	method: "GET" as const,
	path: "/v1/stack-overflow/posts/comments" as const,
	operationKey: "GET /v1/stack-overflow/posts/comments" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_posts_postId_citation = {
	method: "GET" as const,
	path: "/v1/stack-overflow/posts/{postId}/citation" as const,
	operationKey: "GET /v1/stack-overflow/posts/{postId}/citation" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_posts_postId_comments = {
	method: "GET" as const,
	path: "/v1/stack-overflow/posts/{postId}/comments" as const,
	operationKey: "GET /v1/stack-overflow/posts/{postId}/comments" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_posts_postId_revisions = {
	method: "GET" as const,
	path: "/v1/stack-overflow/posts/{postId}/revisions" as const,
	operationKey: "GET /v1/stack-overflow/posts/{postId}/revisions" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_posts_postId_timeline = {
	method: "GET" as const,
	path: "/v1/stack-overflow/posts/{postId}/timeline" as const,
	operationKey: "GET /v1/stack-overflow/posts/{postId}/timeline" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_questions = {
	method: "GET" as const,
	path: "/v1/stack-overflow/questions" as const,
	operationKey: "GET /v1/stack-overflow/questions" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_questions_batch = {
	method: "GET" as const,
	path: "/v1/stack-overflow/questions/batch" as const,
	operationKey: "GET /v1/stack-overflow/questions/batch" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_questions_search = {
	method: "GET" as const,
	path: "/v1/stack-overflow/questions/search" as const,
	operationKey: "GET /v1/stack-overflow/questions/search" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_questions_title_search = {
	method: "GET" as const,
	path: "/v1/stack-overflow/questions/title-search" as const,
	operationKey: "GET /v1/stack-overflow/questions/title-search" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_questions_questionId = {
	method: "GET" as const,
	path: "/v1/stack-overflow/questions/{questionId}" as const,
	operationKey: "GET /v1/stack-overflow/questions/{questionId}" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_questions_questionId_answers = {
	method: "GET" as const,
	path: "/v1/stack-overflow/questions/{questionId}/answers" as const,
	operationKey:
		"GET /v1/stack-overflow/questions/{questionId}/answers" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_sites = {
	method: "GET" as const,
	path: "/v1/stack-overflow/sites" as const,
	operationKey: "GET /v1/stack-overflow/sites" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_tags = {
	method: "GET" as const,
	path: "/v1/stack-overflow/tags" as const,
	operationKey: "GET /v1/stack-overflow/tags" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_tags_tag = {
	method: "GET" as const,
	path: "/v1/stack-overflow/tags/{tag}" as const,
	operationKey: "GET /v1/stack-overflow/tags/{tag}" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_users_batch = {
	method: "GET" as const,
	path: "/v1/stack-overflow/users/batch" as const,
	operationKey: "GET /v1/stack-overflow/users/batch" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_users_search = {
	method: "GET" as const,
	path: "/v1/stack-overflow/users/search" as const,
	operationKey: "GET /v1/stack-overflow/users/search" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_users_memberId = {
	method: "GET" as const,
	path: "/v1/stack-overflow/users/{memberId}" as const,
	operationKey: "GET /v1/stack-overflow/users/{memberId}" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_users_memberId_answers = {
	method: "GET" as const,
	path: "/v1/stack-overflow/users/{memberId}/answers" as const,
	operationKey: "GET /v1/stack-overflow/users/{memberId}/answers" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_users_memberId_badges = {
	method: "GET" as const,
	path: "/v1/stack-overflow/users/{memberId}/badges" as const,
	operationKey: "GET /v1/stack-overflow/users/{memberId}/badges" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_users_memberId_comments = {
	method: "GET" as const,
	path: "/v1/stack-overflow/users/{memberId}/comments" as const,
	operationKey: "GET /v1/stack-overflow/users/{memberId}/comments" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_users_memberId_questions = {
	method: "GET" as const,
	path: "/v1/stack-overflow/users/{memberId}/questions" as const,
	operationKey: "GET /v1/stack-overflow/users/{memberId}/questions" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_users_memberId_reputation = {
	method: "GET" as const,
	path: "/v1/stack-overflow/users/{memberId}/reputation" as const,
	operationKey: "GET /v1/stack-overflow/users/{memberId}/reputation" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stack_overflow_users_memberId_tags = {
	method: "GET" as const,
	path: "/v1/stack-overflow/users/{memberId}/tags" as const,
	operationKey: "GET /v1/stack-overflow/users/{memberId}/tags" as const,
	tags: ["Stack Overflow"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stan_store_creators = {
	method: "GET" as const,
	path: "/v1/stan-store/creators" as const,
	operationKey: "GET /v1/stan-store/creators" as const,
	tags: ["Stan Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stan_store_creators_handle = {
	method: "GET" as const,
	path: "/v1/stan-store/creators/{handle}" as const,
	operationKey: "GET /v1/stan-store/creators/{handle}" as const,
	tags: ["Stan Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stan_store_creators_handle_products = {
	method: "GET" as const,
	path: "/v1/stan-store/creators/{handle}/products" as const,
	operationKey: "GET /v1/stan-store/creators/{handle}/products" as const,
	tags: ["Stan Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stan_store_creators_handle_products_slug = {
	method: "GET" as const,
	path: "/v1/stan-store/creators/{handle}/products/{slug}" as const,
	operationKey: "GET /v1/stan-store/creators/{handle}/products/{slug}" as const,
	tags: ["Stan Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_stan_store_creators_handle_products_slug_availability = {
	method: "GET" as const,
	path: "/v1/stan-store/creators/{handle}/products/{slug}/availability" as const,
	operationKey:
		"GET /v1/stan-store/creators/{handle}/products/{slug}/availability" as const,
	tags: ["Stan Store"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps = {
	method: "GET" as const,
	path: "/v1/steam/apps" as const,
	operationKey: "GET /v1/steam/apps" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_browse = {
	method: "GET" as const,
	path: "/v1/steam/apps/browse" as const,
	operationKey: "GET /v1/steam/apps/browse" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_search = {
	method: "GET" as const,
	path: "/v1/steam/apps/search" as const,
	operationKey: "GET /v1/steam/apps/search" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_suggest = {
	method: "GET" as const,
	path: "/v1/steam/apps/suggest" as const,
	operationKey: "GET /v1/steam/apps/suggest" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_appId = {
	method: "GET" as const,
	path: "/v1/steam/apps/{appId}" as const,
	operationKey: "GET /v1/steam/apps/{appId}" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_appId_achievements = {
	method: "GET" as const,
	path: "/v1/steam/apps/{appId}/achievements" as const,
	operationKey: "GET /v1/steam/apps/{appId}/achievements" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_appId_community = {
	method: "GET" as const,
	path: "/v1/steam/apps/{appId}/community" as const,
	operationKey: "GET /v1/steam/apps/{appId}/community" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_appId_news = {
	method: "GET" as const,
	path: "/v1/steam/apps/{appId}/news" as const,
	operationKey: "GET /v1/steam/apps/{appId}/news" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_appId_players = {
	method: "GET" as const,
	path: "/v1/steam/apps/{appId}/players" as const,
	operationKey: "GET /v1/steam/apps/{appId}/players" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_appId_reviews = {
	method: "GET" as const,
	path: "/v1/steam/apps/{appId}/reviews" as const,
	operationKey: "GET /v1/steam/apps/{appId}/reviews" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_appId_reviews_histogram = {
	method: "GET" as const,
	path: "/v1/steam/apps/{appId}/reviews/histogram" as const,
	operationKey: "GET /v1/steam/apps/{appId}/reviews/histogram" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_apps_appId_reviews_summary = {
	method: "GET" as const,
	path: "/v1/steam/apps/{appId}/reviews/summary" as const,
	operationKey: "GET /v1/steam/apps/{appId}/reviews/summary" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_charts = {
	method: "GET" as const,
	path: "/v1/steam/charts" as const,
	operationKey: "GET /v1/steam/charts" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_featured = {
	method: "GET" as const,
	path: "/v1/steam/featured" as const,
	operationKey: "GET /v1/steam/featured" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_groups_name = {
	method: "GET" as const,
	path: "/v1/steam/groups/{name}" as const,
	operationKey: "GET /v1/steam/groups/{name}" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_hardware_survey = {
	method: "GET" as const,
	path: "/v1/steam/hardware-survey" as const,
	operationKey: "GET /v1/steam/hardware-survey" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_market_item = {
	method: "GET" as const,
	path: "/v1/steam/market/item" as const,
	operationKey: "GET /v1/steam/market/item" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_market_items = {
	method: "GET" as const,
	path: "/v1/steam/market/items" as const,
	operationKey: "GET /v1/steam/market/items" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_steam_tags = {
	method: "GET" as const,
	path: "/v1/steam/tags" as const,
	operationKey: "GET /v1/steam/tags" as const,
	tags: ["Steam"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_categories = {
	method: "GET" as const,
	path: "/v1/substack/categories" as const,
	operationKey: "GET /v1/substack/categories" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_categories_categoryId_publications = {
	method: "GET" as const,
	path: "/v1/substack/categories/{categoryId}/publications" as const,
	operationKey:
		"GET /v1/substack/categories/{categoryId}/publications" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_directory = {
	method: "GET" as const,
	path: "/v1/substack/directory" as const,
	operationKey: "GET /v1/substack/directory" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_notes_explore = {
	method: "GET" as const,
	path: "/v1/substack/notes/explore" as const,
	operationKey: "GET /v1/substack/notes/explore" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_notes_noteId = {
	method: "GET" as const,
	path: "/v1/substack/notes/{noteId}" as const,
	operationKey: "GET /v1/substack/notes/{noteId}" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_notes_noteId_replies = {
	method: "GET" as const,
	path: "/v1/substack/notes/{noteId}/replies" as const,
	operationKey: "GET /v1/substack/notes/{noteId}/replies" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_notes_noteId_restacks = {
	method: "GET" as const,
	path: "/v1/substack/notes/{noteId}/restacks" as const,
	operationKey: "GET /v1/substack/notes/{noteId}/restacks" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_posts_post = {
	method: "GET" as const,
	path: "/v1/substack/posts/{post}" as const,
	operationKey: "GET /v1/substack/posts/{post}" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_posts_post_comments = {
	method: "GET" as const,
	path: "/v1/substack/posts/{post}/comments" as const,
	operationKey: "GET /v1/substack/posts/{post}/comments" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_posts_post_reactors = {
	method: "GET" as const,
	path: "/v1/substack/posts/{post}/reactors" as const,
	operationKey: "GET /v1/substack/posts/{post}/reactors" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_posts_post_restackers = {
	method: "GET" as const,
	path: "/v1/substack/posts/{post}/restackers" as const,
	operationKey: "GET /v1/substack/posts/{post}/restackers" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_profiles_handle = {
	method: "GET" as const,
	path: "/v1/substack/profiles/{handle}" as const,
	operationKey: "GET /v1/substack/profiles/{handle}" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_profiles_handle_notes = {
	method: "GET" as const,
	path: "/v1/substack/profiles/{handle}/notes" as const,
	operationKey: "GET /v1/substack/profiles/{handle}/notes" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_profiles_handle_posts = {
	method: "GET" as const,
	path: "/v1/substack/profiles/{handle}/posts" as const,
	operationKey: "GET /v1/substack/profiles/{handle}/posts" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_profiles_handle_subscriptions = {
	method: "GET" as const,
	path: "/v1/substack/profiles/{handle}/subscriptions" as const,
	operationKey: "GET /v1/substack/profiles/{handle}/subscriptions" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_publications_publication = {
	method: "GET" as const,
	path: "/v1/substack/publications/{publication}" as const,
	operationKey: "GET /v1/substack/publications/{publication}" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_publications_publication_feed = {
	method: "GET" as const,
	path: "/v1/substack/publications/{publication}/feed" as const,
	operationKey: "GET /v1/substack/publications/{publication}/feed" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_publications_publication_posts = {
	method: "GET" as const,
	path: "/v1/substack/publications/{publication}/posts" as const,
	operationKey: "GET /v1/substack/publications/{publication}/posts" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_publications_publication_posts_bodies = {
	method: "GET" as const,
	path: "/v1/substack/publications/{publication}/posts/bodies" as const,
	operationKey:
		"GET /v1/substack/publications/{publication}/posts/bodies" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_publications_publication_posts_index = {
	method: "GET" as const,
	path: "/v1/substack/publications/{publication}/posts/index" as const,
	operationKey:
		"GET /v1/substack/publications/{publication}/posts/index" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_publications_publication_posts_search = {
	method: "GET" as const,
	path: "/v1/substack/publications/{publication}/posts/search" as const,
	operationKey:
		"GET /v1/substack/publications/{publication}/posts/search" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_publications_publication_recommendations = {
	method: "GET" as const,
	path: "/v1/substack/publications/{publication}/recommendations" as const,
	operationKey:
		"GET /v1/substack/publications/{publication}/recommendations" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_search = {
	method: "GET" as const,
	path: "/v1/substack/search" as const,
	operationKey: "GET /v1/substack/search" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_search_podcasts = {
	method: "GET" as const,
	path: "/v1/substack/search/podcasts" as const,
	operationKey: "GET /v1/substack/search/podcasts" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_search_profiles = {
	method: "GET" as const,
	path: "/v1/substack/search/profiles" as const,
	operationKey: "GET /v1/substack/search/profiles" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_substack_search_publications = {
	method: "GET" as const,
	path: "/v1/substack/search/publications" as const,
	operationKey: "GET /v1/substack/search/publications" as const,
	tags: ["Substack"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_telegram_channels_handle = {
	method: "GET" as const,
	path: "/v1/telegram/channels/{handle}" as const,
	operationKey: "GET /v1/telegram/channels/{handle}" as const,
	tags: ["Telegram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_telegram_channels_handle_posts = {
	method: "GET" as const,
	path: "/v1/telegram/channels/{handle}/posts" as const,
	operationKey: "GET /v1/telegram/channels/{handle}/posts" as const,
	tags: ["Telegram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_telegram_channels_handle_posts_postId = {
	method: "GET" as const,
	path: "/v1/telegram/channels/{handle}/posts/{postId}" as const,
	operationKey: "GET /v1/telegram/channels/{handle}/posts/{postId}" as const,
	tags: ["Telegram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_threads_posts = {
	method: "GET" as const,
	path: "/v1/threads/posts" as const,
	operationKey: "GET /v1/threads/posts" as const,
	tags: ["Threads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_threads_profiles_handle = {
	method: "GET" as const,
	path: "/v1/threads/profiles/{handle}" as const,
	operationKey: "GET /v1/threads/profiles/{handle}" as const,
	tags: ["Threads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_threads_profiles_handle_posts = {
	method: "GET" as const,
	path: "/v1/threads/profiles/{handle}/posts" as const,
	operationKey: "GET /v1/threads/profiles/{handle}/posts" as const,
	tags: ["Threads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_threads_search = {
	method: "GET" as const,
	path: "/v1/threads/search" as const,
	operationKey: "GET /v1/threads/search" as const,
	tags: ["Threads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_threads_users_search = {
	method: "GET" as const,
	path: "/v1/threads/users/search" as const,
	operationKey: "GET /v1/threads/users/search" as const,
	tags: ["Threads"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_ad_library_ads = {
	method: "GET" as const,
	path: "/v1/tiktok/ad-library/ads" as const,
	operationKey: "GET /v1/tiktok/ad-library/ads" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_ad_library_ads_search = {
	method: "GET" as const,
	path: "/v1/tiktok/ad-library/ads/search" as const,
	operationKey: "GET /v1/tiktok/ad-library/ads/search" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_collections_videos = {
	method: "GET" as const,
	path: "/v1/tiktok/collections/videos" as const,
	operationKey: "GET /v1/tiktok/collections/videos" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_feed_trending = {
	method: "GET" as const,
	path: "/v1/tiktok/feed/trending" as const,
	operationKey: "GET /v1/tiktok/feed/trending" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_live = {
	method: "GET" as const,
	path: "/v1/tiktok/live" as const,
	operationKey: "GET /v1/tiktok/live" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_music_clipId_videos = {
	method: "GET" as const,
	path: "/v1/tiktok/music/{clipId}/videos" as const,
	operationKey: "GET /v1/tiktok/music/{clipId}/videos" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_products = {
	method: "GET" as const,
	path: "/v1/tiktok/products" as const,
	operationKey: "GET /v1/tiktok/products" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_products_reviews = {
	method: "GET" as const,
	path: "/v1/tiktok/products/reviews" as const,
	operationKey: "GET /v1/tiktok/products/reviews" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_profiles_handle = {
	method: "GET" as const,
	path: "/v1/tiktok/profiles/{handle}" as const,
	operationKey: "GET /v1/tiktok/profiles/{handle}" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_profiles_handle_audience = {
	method: "GET" as const,
	path: "/v1/tiktok/profiles/{handle}/audience" as const,
	operationKey: "GET /v1/tiktok/profiles/{handle}/audience" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_profiles_handle_engagement = {
	method: "GET" as const,
	path: "/v1/tiktok/profiles/{handle}/engagement" as const,
	operationKey: "GET /v1/tiktok/profiles/{handle}/engagement" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_profiles_handle_followers = {
	method: "GET" as const,
	path: "/v1/tiktok/profiles/{handle}/followers" as const,
	operationKey: "GET /v1/tiktok/profiles/{handle}/followers" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_profiles_handle_following = {
	method: "GET" as const,
	path: "/v1/tiktok/profiles/{handle}/following" as const,
	operationKey: "GET /v1/tiktok/profiles/{handle}/following" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_profiles_handle_live = {
	method: "GET" as const,
	path: "/v1/tiktok/profiles/{handle}/live" as const,
	operationKey: "GET /v1/tiktok/profiles/{handle}/live" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_profiles_handle_region = {
	method: "GET" as const,
	path: "/v1/tiktok/profiles/{handle}/region" as const,
	operationKey: "GET /v1/tiktok/profiles/{handle}/region" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_profiles_handle_showcase_products = {
	method: "GET" as const,
	path: "/v1/tiktok/profiles/{handle}/showcase-products" as const,
	operationKey: "GET /v1/tiktok/profiles/{handle}/showcase-products" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_profiles_handle_videos = {
	method: "GET" as const,
	path: "/v1/tiktok/profiles/{handle}/videos" as const,
	operationKey: "GET /v1/tiktok/profiles/{handle}/videos" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_search = {
	method: "GET" as const,
	path: "/v1/tiktok/search" as const,
	operationKey: "GET /v1/tiktok/search" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_search_hashtags = {
	method: "GET" as const,
	path: "/v1/tiktok/search/hashtags" as const,
	operationKey: "GET /v1/tiktok/search/hashtags" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_search_suggestions = {
	method: "GET" as const,
	path: "/v1/tiktok/search/suggestions" as const,
	operationKey: "GET /v1/tiktok/search/suggestions" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_search_top = {
	method: "GET" as const,
	path: "/v1/tiktok/search/top" as const,
	operationKey: "GET /v1/tiktok/search/top" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_shop_products = {
	method: "GET" as const,
	path: "/v1/tiktok/shop/products" as const,
	operationKey: "GET /v1/tiktok/shop/products" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_shop_products_search = {
	method: "GET" as const,
	path: "/v1/tiktok/shop/products/search" as const,
	operationKey: "GET /v1/tiktok/shop/products/search" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_songs = {
	method: "GET" as const,
	path: "/v1/tiktok/songs" as const,
	operationKey: "GET /v1/tiktok/songs" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_users_search = {
	method: "GET" as const,
	path: "/v1/tiktok/users/search" as const,
	operationKey: "GET /v1/tiktok/users/search" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_videos = {
	method: "GET" as const,
	path: "/v1/tiktok/videos" as const,
	operationKey: "GET /v1/tiktok/videos" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_videos_comments = {
	method: "GET" as const,
	path: "/v1/tiktok/videos/comments" as const,
	operationKey: "GET /v1/tiktok/videos/comments" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_videos_comments_replies = {
	method: "GET" as const,
	path: "/v1/tiktok/videos/comments/replies" as const,
	operationKey: "GET /v1/tiktok/videos/comments/replies" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_videos_download = {
	method: "GET" as const,
	path: "/v1/tiktok/videos/download" as const,
	operationKey: "GET /v1/tiktok/videos/download" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tiktok_videos_transcript = {
	method: "GET" as const,
	path: "/v1/tiktok/videos/transcript" as const,
	operationKey: "GET /v1/tiktok/videos/transcript" as const,
	tags: ["TikTok"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_attractions = {
	method: "GET" as const,
	path: "/v1/tripadvisor/attractions" as const,
	operationKey: "GET /v1/tripadvisor/attractions" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_attractions_types = {
	method: "GET" as const,
	path: "/v1/tripadvisor/attractions/types" as const,
	operationKey: "GET /v1/tripadvisor/attractions/types" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_attractions_locationId = {
	method: "GET" as const,
	path: "/v1/tripadvisor/attractions/{locationId}" as const,
	operationKey: "GET /v1/tripadvisor/attractions/{locationId}" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_attractions_locationId_reviews = {
	method: "GET" as const,
	path: "/v1/tripadvisor/attractions/{locationId}/reviews" as const,
	operationKey: "GET /v1/tripadvisor/attractions/{locationId}/reviews" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_cruise_ships_locationId = {
	method: "GET" as const,
	path: "/v1/tripadvisor/cruise-ships/{locationId}" as const,
	operationKey: "GET /v1/tripadvisor/cruise-ships/{locationId}" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_cruise_ships_locationId_reviews = {
	method: "GET" as const,
	path: "/v1/tripadvisor/cruise-ships/{locationId}/reviews" as const,
	operationKey:
		"GET /v1/tripadvisor/cruise-ships/{locationId}/reviews" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_cruises = {
	method: "GET" as const,
	path: "/v1/tripadvisor/cruises" as const,
	operationKey: "GET /v1/tripadvisor/cruises" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_hotels = {
	method: "GET" as const,
	path: "/v1/tripadvisor/hotels" as const,
	operationKey: "GET /v1/tripadvisor/hotels" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_hotels_locationId = {
	method: "GET" as const,
	path: "/v1/tripadvisor/hotels/{locationId}" as const,
	operationKey: "GET /v1/tripadvisor/hotels/{locationId}" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_hotels_locationId_reviews = {
	method: "GET" as const,
	path: "/v1/tripadvisor/hotels/{locationId}/reviews" as const,
	operationKey: "GET /v1/tripadvisor/hotels/{locationId}/reviews" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_place = {
	method: "GET" as const,
	path: "/v1/tripadvisor/place" as const,
	operationKey: "GET /v1/tripadvisor/place" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_places_locationId_reviews = {
	method: "GET" as const,
	path: "/v1/tripadvisor/places/{locationId}/reviews" as const,
	operationKey: "GET /v1/tripadvisor/places/{locationId}/reviews" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_restaurants = {
	method: "GET" as const,
	path: "/v1/tripadvisor/restaurants" as const,
	operationKey: "GET /v1/tripadvisor/restaurants" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_restaurants_locationId = {
	method: "GET" as const,
	path: "/v1/tripadvisor/restaurants/{locationId}" as const,
	operationKey: "GET /v1/tripadvisor/restaurants/{locationId}" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_restaurants_locationId_reviews = {
	method: "GET" as const,
	path: "/v1/tripadvisor/restaurants/{locationId}/reviews" as const,
	operationKey: "GET /v1/tripadvisor/restaurants/{locationId}/reviews" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_tripadvisor_search = {
	method: "GET" as const,
	path: "/v1/tripadvisor/search" as const,
	operationKey: "GET /v1/tripadvisor/search" as const,
	tags: ["Tripadvisor"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_trustpilot_business = {
	method: "GET" as const,
	path: "/v1/trustpilot/business" as const,
	operationKey: "GET /v1/trustpilot/business" as const,
	tags: ["Trustpilot"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_trustpilot_business_reviews = {
	method: "GET" as const,
	path: "/v1/trustpilot/business/reviews" as const,
	operationKey: "GET /v1/trustpilot/business/reviews" as const,
	tags: ["Trustpilot"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_trustpilot_search = {
	method: "GET" as const,
	path: "/v1/trustpilot/search" as const,
	operationKey: "GET /v1/trustpilot/search" as const,
	tags: ["Trustpilot"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_truthsocial_posts = {
	method: "GET" as const,
	path: "/v1/truthsocial/posts" as const,
	operationKey: "GET /v1/truthsocial/posts" as const,
	tags: ["Truth Social"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_truthsocial_profiles_handle = {
	method: "GET" as const,
	path: "/v1/truthsocial/profiles/{handle}" as const,
	operationKey: "GET /v1/truthsocial/profiles/{handle}" as const,
	tags: ["Truth Social"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_truthsocial_profiles_handle_posts = {
	method: "GET" as const,
	path: "/v1/truthsocial/profiles/{handle}/posts" as const,
	operationKey: "GET /v1/truthsocial/profiles/{handle}/posts" as const,
	tags: ["Truth Social"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitch_clips = {
	method: "GET" as const,
	path: "/v1/twitch/clips" as const,
	operationKey: "GET /v1/twitch/clips" as const,
	tags: ["Twitch"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitch_clips_transcript = {
	method: "GET" as const,
	path: "/v1/twitch/clips/transcript" as const,
	operationKey: "GET /v1/twitch/clips/transcript" as const,
	tags: ["Twitch"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitch_profiles_handle = {
	method: "GET" as const,
	path: "/v1/twitch/profiles/{handle}" as const,
	operationKey: "GET /v1/twitch/profiles/{handle}" as const,
	tags: ["Twitch"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitch_profiles_handle_schedule = {
	method: "GET" as const,
	path: "/v1/twitch/profiles/{handle}/schedule" as const,
	operationKey: "GET /v1/twitch/profiles/{handle}/schedule" as const,
	tags: ["Twitch"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitch_profiles_handle_videos = {
	method: "GET" as const,
	path: "/v1/twitch/profiles/{handle}/videos" as const,
	operationKey: "GET /v1/twitch/profiles/{handle}/videos" as const,
	tags: ["Twitch"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_communities = {
	method: "GET" as const,
	path: "/v1/twitter/communities" as const,
	operationKey: "GET /v1/twitter/communities" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_communities_members = {
	method: "GET" as const,
	path: "/v1/twitter/communities/members" as const,
	operationKey: "GET /v1/twitter/communities/members" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_communities_search = {
	method: "GET" as const,
	path: "/v1/twitter/communities/search" as const,
	operationKey: "GET /v1/twitter/communities/search" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_communities_tweets = {
	method: "GET" as const,
	path: "/v1/twitter/communities/tweets" as const,
	operationKey: "GET /v1/twitter/communities/tweets" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_friendships = {
	method: "GET" as const,
	path: "/v1/twitter/friendships" as const,
	operationKey: "GET /v1/twitter/friendships" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_hashtags = {
	method: "GET" as const,
	path: "/v1/twitter/hashtags" as const,
	operationKey: "GET /v1/twitter/hashtags" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_lists = {
	method: "GET" as const,
	path: "/v1/twitter/lists" as const,
	operationKey: "GET /v1/twitter/lists" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_lists_followers = {
	method: "GET" as const,
	path: "/v1/twitter/lists/followers" as const,
	operationKey: "GET /v1/twitter/lists/followers" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_lists_members = {
	method: "GET" as const,
	path: "/v1/twitter/lists/members" as const,
	operationKey: "GET /v1/twitter/lists/members" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_lists_tweets = {
	method: "GET" as const,
	path: "/v1/twitter/lists/tweets" as const,
	operationKey: "GET /v1/twitter/lists/tweets" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles = {
	method: "GET" as const,
	path: "/v1/twitter/profiles" as const,
	operationKey: "GET /v1/twitter/profiles" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle_about = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}/about" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}/about" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle_followers = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}/followers" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}/followers" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle_followers_ids = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}/followers/ids" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}/followers/ids" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle_followers_verified = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}/followers/verified" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}/followers/verified" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle_following = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}/following" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}/following" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle_following_ids = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}/following/ids" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}/following/ids" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle_media = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}/media" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}/media" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle_subscriptions = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}/subscriptions" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}/subscriptions" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_profiles_handle_tweets = {
	method: "GET" as const,
	path: "/v1/twitter/profiles/{handle}/tweets" as const,
	operationKey: "GET /v1/twitter/profiles/{handle}/tweets" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_search = {
	method: "GET" as const,
	path: "/v1/twitter/search" as const,
	operationKey: "GET /v1/twitter/search" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_spaces = {
	method: "GET" as const,
	path: "/v1/twitter/spaces" as const,
	operationKey: "GET /v1/twitter/spaces" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_spaces_stream = {
	method: "GET" as const,
	path: "/v1/twitter/spaces/stream" as const,
	operationKey: "GET /v1/twitter/spaces/stream" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_tweets = {
	method: "GET" as const,
	path: "/v1/twitter/tweets" as const,
	operationKey: "GET /v1/twitter/tweets" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_tweets_batch = {
	method: "GET" as const,
	path: "/v1/twitter/tweets/batch" as const,
	operationKey: "GET /v1/twitter/tweets/batch" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_tweets_quotes = {
	method: "GET" as const,
	path: "/v1/twitter/tweets/quotes" as const,
	operationKey: "GET /v1/twitter/tweets/quotes" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_tweets_replies = {
	method: "GET" as const,
	path: "/v1/twitter/tweets/replies" as const,
	operationKey: "GET /v1/twitter/tweets/replies" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_tweets_retweets = {
	method: "GET" as const,
	path: "/v1/twitter/tweets/retweets" as const,
	operationKey: "GET /v1/twitter/tweets/retweets" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_twitter_tweets_transcript = {
	method: "GET" as const,
	path: "/v1/twitter/tweets/transcript" as const,
	operationKey: "GET /v1/twitter/tweets/transcript" as const,
	tags: ["Twitter"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_categories = {
	method: "GET" as const,
	path: "/v1/vimeo/categories" as const,
	operationKey: "GET /v1/vimeo/categories" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_channels_search = {
	method: "GET" as const,
	path: "/v1/vimeo/channels/search" as const,
	operationKey: "GET /v1/vimeo/channels/search" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_channels_channel = {
	method: "GET" as const,
	path: "/v1/vimeo/channels/{channel}" as const,
	operationKey: "GET /v1/vimeo/channels/{channel}" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_channels_channel_subscribers = {
	method: "GET" as const,
	path: "/v1/vimeo/channels/{channel}/subscribers" as const,
	operationKey: "GET /v1/vimeo/channels/{channel}/subscribers" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_channels_channel_videos = {
	method: "GET" as const,
	path: "/v1/vimeo/channels/{channel}/videos" as const,
	operationKey: "GET /v1/vimeo/channels/{channel}/videos" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_groups_search = {
	method: "GET" as const,
	path: "/v1/vimeo/groups/search" as const,
	operationKey: "GET /v1/vimeo/groups/search" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_groups_group = {
	method: "GET" as const,
	path: "/v1/vimeo/groups/{group}" as const,
	operationKey: "GET /v1/vimeo/groups/{group}" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_groups_group_members = {
	method: "GET" as const,
	path: "/v1/vimeo/groups/{group}/members" as const,
	operationKey: "GET /v1/vimeo/groups/{group}/members" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_groups_group_videos = {
	method: "GET" as const,
	path: "/v1/vimeo/groups/{group}/videos" as const,
	operationKey: "GET /v1/vimeo/groups/{group}/videos" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_ondemand_slug = {
	method: "GET" as const,
	path: "/v1/vimeo/ondemand/{slug}" as const,
	operationKey: "GET /v1/vimeo/ondemand/{slug}" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_showcases_showcaseId = {
	method: "GET" as const,
	path: "/v1/vimeo/showcases/{showcaseId}" as const,
	operationKey: "GET /v1/vimeo/showcases/{showcaseId}" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_showcases_showcaseId_videos = {
	method: "GET" as const,
	path: "/v1/vimeo/showcases/{showcaseId}/videos" as const,
	operationKey: "GET /v1/vimeo/showcases/{showcaseId}/videos" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_tags_tag_videos = {
	method: "GET" as const,
	path: "/v1/vimeo/tags/{tag}/videos" as const,
	operationKey: "GET /v1/vimeo/tags/{tag}/videos" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_search = {
	method: "GET" as const,
	path: "/v1/vimeo/users/search" as const,
	operationKey: "GET /v1/vimeo/users/search" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_user = {
	method: "GET" as const,
	path: "/v1/vimeo/users/{user}" as const,
	operationKey: "GET /v1/vimeo/users/{user}" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_user_appearances = {
	method: "GET" as const,
	path: "/v1/vimeo/users/{user}/appearances" as const,
	operationKey: "GET /v1/vimeo/users/{user}/appearances" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_user_channels = {
	method: "GET" as const,
	path: "/v1/vimeo/users/{user}/channels" as const,
	operationKey: "GET /v1/vimeo/users/{user}/channels" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_user_followers = {
	method: "GET" as const,
	path: "/v1/vimeo/users/{user}/followers" as const,
	operationKey: "GET /v1/vimeo/users/{user}/followers" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_user_following = {
	method: "GET" as const,
	path: "/v1/vimeo/users/{user}/following" as const,
	operationKey: "GET /v1/vimeo/users/{user}/following" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_user_groups = {
	method: "GET" as const,
	path: "/v1/vimeo/users/{user}/groups" as const,
	operationKey: "GET /v1/vimeo/users/{user}/groups" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_user_likes = {
	method: "GET" as const,
	path: "/v1/vimeo/users/{user}/likes" as const,
	operationKey: "GET /v1/vimeo/users/{user}/likes" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_user_showcases = {
	method: "GET" as const,
	path: "/v1/vimeo/users/{user}/showcases" as const,
	operationKey: "GET /v1/vimeo/users/{user}/showcases" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_users_user_videos = {
	method: "GET" as const,
	path: "/v1/vimeo/users/{user}/videos" as const,
	operationKey: "GET /v1/vimeo/users/{user}/videos" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_videos_browse = {
	method: "GET" as const,
	path: "/v1/vimeo/videos/browse" as const,
	operationKey: "GET /v1/vimeo/videos/browse" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_videos_search = {
	method: "GET" as const,
	path: "/v1/vimeo/videos/search" as const,
	operationKey: "GET /v1/vimeo/videos/search" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_videos_videoId = {
	method: "GET" as const,
	path: "/v1/vimeo/videos/{videoId}" as const,
	operationKey: "GET /v1/vimeo/videos/{videoId}" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_videos_videoId_captions = {
	method: "GET" as const,
	path: "/v1/vimeo/videos/{videoId}/captions" as const,
	operationKey: "GET /v1/vimeo/videos/{videoId}/captions" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_videos_videoId_comments = {
	method: "GET" as const,
	path: "/v1/vimeo/videos/{videoId}/comments" as const,
	operationKey: "GET /v1/vimeo/videos/{videoId}/comments" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_videos_videoId_credits = {
	method: "GET" as const,
	path: "/v1/vimeo/videos/{videoId}/credits" as const,
	operationKey: "GET /v1/vimeo/videos/{videoId}/credits" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_videos_videoId_embed = {
	method: "GET" as const,
	path: "/v1/vimeo/videos/{videoId}/embed" as const,
	operationKey: "GET /v1/vimeo/videos/{videoId}/embed" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_vimeo_videos_videoId_likes = {
	method: "GET" as const,
	path: "/v1/vimeo/videos/{videoId}/likes" as const,
	operationKey: "GET /v1/vimeo/videos/{videoId}/likes" as const,
	tags: ["Vimeo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_walmart_category_products = {
	method: "GET" as const,
	path: "/v1/walmart/category/products" as const,
	operationKey: "GET /v1/walmart/category/products" as const,
	tags: ["Walmart"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_walmart_product = {
	method: "GET" as const,
	path: "/v1/walmart/product" as const,
	operationKey: "GET /v1/walmart/product" as const,
	tags: ["Walmart"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_walmart_product_reviews = {
	method: "GET" as const,
	path: "/v1/walmart/product/reviews" as const,
	operationKey: "GET /v1/walmart/product/reviews" as const,
	tags: ["Walmart"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_walmart_search = {
	method: "GET" as const,
	path: "/v1/walmart/search" as const,
	operationKey: "GET /v1/walmart/search" as const,
	tags: ["Walmart"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_web_ask = {
	method: "GET" as const,
	path: "/v1/web/ask" as const,
	operationKey: "GET /v1/web/ask" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_web_crawl = {
	method: "GET" as const,
	path: "/v1/web/crawl" as const,
	operationKey: "GET /v1/web/crawl" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_web_extract = {
	method: "POST" as const,
	path: "/v1/web/extract" as const,
	operationKey: "POST /v1/web/extract" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_web_html = {
	method: "GET" as const,
	path: "/v1/web/html" as const,
	operationKey: "GET /v1/web/html" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_web_map = {
	method: "GET" as const,
	path: "/v1/web/map" as const,
	operationKey: "GET /v1/web/map" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_web_markdown = {
	method: "GET" as const,
	path: "/v1/web/markdown" as const,
	operationKey: "GET /v1/web/markdown" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_web_network = {
	method: "GET" as const,
	path: "/v1/web/network" as const,
	operationKey: "GET /v1/web/network" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_web_screenshot = {
	method: "GET" as const,
	path: "/v1/web/screenshot" as const,
	operationKey: "GET /v1/web/screenshot" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_web_search = {
	method: "GET" as const,
	path: "/v1/web/search" as const,
	operationKey: "GET /v1/web/search" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_web_seo = {
	method: "GET" as const,
	path: "/v1/web/seo" as const,
	operationKey: "GET /v1/web/seo" as const,
	tags: ["Web"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_webhook_deliveries_id_redeliver = {
	method: "POST" as const,
	path: "/v1/webhook-deliveries/{id}/redeliver" as const,
	operationKey: "POST /v1/webhook-deliveries/{id}/redeliver" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_webhook_endpoints = {
	method: "GET" as const,
	path: "/v1/webhook-endpoints" as const,
	operationKey: "GET /v1/webhook-endpoints" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_webhook_endpoints = {
	method: "POST" as const,
	path: "/v1/webhook-endpoints" as const,
	operationKey: "POST /v1/webhook-endpoints" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_webhook_endpoints_id = {
	method: "GET" as const,
	path: "/v1/webhook-endpoints/{id}" as const,
	operationKey: "GET /v1/webhook-endpoints/{id}" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const DELETE_v1_webhook_endpoints_id = {
	method: "DELETE" as const,
	path: "/v1/webhook-endpoints/{id}" as const,
	operationKey: "DELETE /v1/webhook-endpoints/{id}" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const PATCH_v1_webhook_endpoints_id = {
	method: "PATCH" as const,
	path: "/v1/webhook-endpoints/{id}" as const,
	operationKey: "PATCH /v1/webhook-endpoints/{id}" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_webhook_endpoints_id_deliveries = {
	method: "GET" as const,
	path: "/v1/webhook-endpoints/{id}/deliveries" as const,
	operationKey: "GET /v1/webhook-endpoints/{id}/deliveries" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_webhook_endpoints_id_rotate_secret = {
	method: "POST" as const,
	path: "/v1/webhook-endpoints/{id}/rotate-secret" as const,
	operationKey: "POST /v1/webhook-endpoints/{id}/rotate-secret" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_webhook_endpoints_id_test = {
	method: "POST" as const,
	path: "/v1/webhook-endpoints/{id}/test" as const,
	operationKey: "POST /v1/webhook-endpoints/{id}/test" as const,
	tags: ["Monitors"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_weibo_comments_commentId_replies = {
	method: "GET" as const,
	path: "/v1/weibo/comments/{commentId}/replies" as const,
	operationKey: "GET /v1/weibo/comments/{commentId}/replies" as const,
	tags: ["Weibo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_weibo_posts_postId = {
	method: "GET" as const,
	path: "/v1/weibo/posts/{postId}" as const,
	operationKey: "GET /v1/weibo/posts/{postId}" as const,
	tags: ["Weibo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_weibo_posts_postId_comments = {
	method: "GET" as const,
	path: "/v1/weibo/posts/{postId}/comments" as const,
	operationKey: "GET /v1/weibo/posts/{postId}/comments" as const,
	tags: ["Weibo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_weibo_profiles_profileId = {
	method: "GET" as const,
	path: "/v1/weibo/profiles/{profileId}" as const,
	operationKey: "GET /v1/weibo/profiles/{profileId}" as const,
	tags: ["Weibo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_weibo_profiles_profileId_posts = {
	method: "GET" as const,
	path: "/v1/weibo/profiles/{profileId}/posts" as const,
	operationKey: "GET /v1/weibo/profiles/{profileId}/posts" as const,
	tags: ["Weibo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_weibo_search_posts = {
	method: "GET" as const,
	path: "/v1/weibo/search/posts" as const,
	operationKey: "GET /v1/weibo/search/posts" as const,
	tags: ["Weibo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_weibo_search_profiles = {
	method: "GET" as const,
	path: "/v1/weibo/search/profiles" as const,
	operationKey: "GET /v1/weibo/search/profiles" as const,
	tags: ["Weibo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_weibo_trending = {
	method: "GET" as const,
	path: "/v1/weibo/trending" as const,
	operationKey: "GET /v1/weibo/trending" as const,
	tags: ["Weibo"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_whoami = {
	method: "GET" as const,
	path: "/v1/whoami" as const,
	operationKey: "GET /v1/whoami" as const,
	tags: ["Auth"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_categories_title_members = {
	method: "GET" as const,
	path: "/v1/wikipedia/categories/{title}/members" as const,
	operationKey: "GET /v1/wikipedia/categories/{title}/members" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_feed = {
	method: "GET" as const,
	path: "/v1/wikipedia/feed" as const,
	operationKey: "GET /v1/wikipedia/feed" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_geosearch = {
	method: "GET" as const,
	path: "/v1/wikipedia/geosearch" as const,
	operationKey: "GET /v1/wikipedia/geosearch" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_logs = {
	method: "GET" as const,
	path: "/v1/wikipedia/logs" as const,
	operationKey: "GET /v1/wikipedia/logs" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_on_this_day = {
	method: "GET" as const,
	path: "/v1/wikipedia/on-this-day" as const,
	operationKey: "GET /v1/wikipedia/on-this-day" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages" as const,
	operationKey: "GET /v1/wikipedia/pages" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages_title = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages/{title}" as const,
	operationKey: "GET /v1/wikipedia/pages/{title}" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages_title_backlinks = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages/{title}/backlinks" as const,
	operationKey: "GET /v1/wikipedia/pages/{title}/backlinks" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages_title_content = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages/{title}/content" as const,
	operationKey: "GET /v1/wikipedia/pages/{title}/content" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages_title_history_stats = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages/{title}/history-stats" as const,
	operationKey: "GET /v1/wikipedia/pages/{title}/history-stats" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages_title_languages = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages/{title}/languages" as const,
	operationKey: "GET /v1/wikipedia/pages/{title}/languages" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages_title_links = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages/{title}/links" as const,
	operationKey: "GET /v1/wikipedia/pages/{title}/links" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages_title_media = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages/{title}/media" as const,
	operationKey: "GET /v1/wikipedia/pages/{title}/media" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages_title_pageviews = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages/{title}/pageviews" as const,
	operationKey: "GET /v1/wikipedia/pages/{title}/pageviews" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pages_title_revisions = {
	method: "GET" as const,
	path: "/v1/wikipedia/pages/{title}/revisions" as const,
	operationKey: "GET /v1/wikipedia/pages/{title}/revisions" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pageviews_site = {
	method: "GET" as const,
	path: "/v1/wikipedia/pageviews/site" as const,
	operationKey: "GET /v1/wikipedia/pageviews/site" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_pageviews_top = {
	method: "GET" as const,
	path: "/v1/wikipedia/pageviews/top" as const,
	operationKey: "GET /v1/wikipedia/pageviews/top" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_random = {
	method: "GET" as const,
	path: "/v1/wikipedia/random" as const,
	operationKey: "GET /v1/wikipedia/random" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_recent_changes = {
	method: "GET" as const,
	path: "/v1/wikipedia/recent-changes" as const,
	operationKey: "GET /v1/wikipedia/recent-changes" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_search = {
	method: "GET" as const,
	path: "/v1/wikipedia/search" as const,
	operationKey: "GET /v1/wikipedia/search" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_search_suggest = {
	method: "GET" as const,
	path: "/v1/wikipedia/search/suggest" as const,
	operationKey: "GET /v1/wikipedia/search/suggest" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_users_name = {
	method: "GET" as const,
	path: "/v1/wikipedia/users/{name}" as const,
	operationKey: "GET /v1/wikipedia/users/{name}" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_users_name_contributions = {
	method: "GET" as const,
	path: "/v1/wikipedia/users/{name}/contributions" as const,
	operationKey: "GET /v1/wikipedia/users/{name}/contributions" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_wikidata_entities_id = {
	method: "GET" as const,
	path: "/v1/wikipedia/wikidata/entities/{id}" as const,
	operationKey: "GET /v1/wikipedia/wikidata/entities/{id}" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_wikidata_query = {
	method: "GET" as const,
	path: "/v1/wikipedia/wikidata/query" as const,
	operationKey: "GET /v1/wikipedia/wikidata/query" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_wikipedia_wikidata_search = {
	method: "GET" as const,
	path: "/v1/wikipedia/wikidata/search" as const,
	operationKey: "GET /v1/wikipedia/wikidata/search" as const,
	tags: ["Wikipedia"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_xiaohongshu_notes_noteId = {
	method: "GET" as const,
	path: "/v1/xiaohongshu/notes/{noteId}" as const,
	operationKey: "GET /v1/xiaohongshu/notes/{noteId}" as const,
	tags: ["Xiaohongshu"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_xiaohongshu_notes_noteId_comments = {
	method: "GET" as const,
	path: "/v1/xiaohongshu/notes/{noteId}/comments" as const,
	operationKey: "GET /v1/xiaohongshu/notes/{noteId}/comments" as const,
	tags: ["Xiaohongshu"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_xiaohongshu_profiles_profileId = {
	method: "GET" as const,
	path: "/v1/xiaohongshu/profiles/{profileId}" as const,
	operationKey: "GET /v1/xiaohongshu/profiles/{profileId}" as const,
	tags: ["Xiaohongshu"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_xiaohongshu_profiles_profileId_notes = {
	method: "GET" as const,
	path: "/v1/xiaohongshu/profiles/{profileId}/notes" as const,
	operationKey: "GET /v1/xiaohongshu/profiles/{profileId}/notes" as const,
	tags: ["Xiaohongshu"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_xing_jobs_search = {
	method: "GET" as const,
	path: "/v1/xing/jobs/search" as const,
	operationKey: "GET /v1/xing/jobs/search" as const,
	tags: ["XING"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_xing_jobs_jobId = {
	method: "GET" as const,
	path: "/v1/xing/jobs/{jobId}" as const,
	operationKey: "GET /v1/xing/jobs/{jobId}" as const,
	tags: ["XING"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_calendar = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/calendar" as const,
	operationKey: "GET /v1/yahoo-finance/calendar" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_industries_industry = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/industries/{industry}" as const,
	operationKey: "GET /v1/yahoo-finance/industries/{industry}" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_analyst = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/analyst" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/analyst" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_chart = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/chart" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/chart" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_earnings = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/earnings" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/earnings" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_filings = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/filings" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/filings" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_financials = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/financials" as const,
	operationKey:
		"GET /v1/yahoo-finance/instruments/{symbol}/financials" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_fund = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/fund" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/fund" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_fundamentals = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/fundamentals" as const,
	operationKey:
		"GET /v1/yahoo-finance/instruments/{symbol}/fundamentals" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_holders = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/holders" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/holders" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_insiders = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/insiders" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/insiders" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_insights = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/insights" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/insights" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_news = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/news" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/news" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_options = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/options" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/options" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_profile = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/profile" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/profile" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_related = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/related" as const,
	operationKey: "GET /v1/yahoo-finance/instruments/{symbol}/related" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_statistics = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/statistics" as const,
	operationKey:
		"GET /v1/yahoo-finance/instruments/{symbol}/statistics" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_transcripts = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/transcripts" as const,
	operationKey:
		"GET /v1/yahoo-finance/instruments/{symbol}/transcripts" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_instruments_symbol_transcripts_eventId = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/instruments/{symbol}/transcripts/{eventId}" as const,
	operationKey:
		"GET /v1/yahoo-finance/instruments/{symbol}/transcripts/{eventId}" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_lookup = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/lookup" as const,
	operationKey: "GET /v1/yahoo-finance/lookup" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_markets = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/markets" as const,
	operationKey: "GET /v1/yahoo-finance/markets" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_quotes = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/quotes" as const,
	operationKey: "GET /v1/yahoo-finance/quotes" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const POST_v1_yahoo_finance_screener = {
	method: "POST" as const,
	path: "/v1/yahoo-finance/screener" as const,
	operationKey: "POST /v1/yahoo-finance/screener" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_screener_fields = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/screener/fields" as const,
	operationKey: "GET /v1/yahoo-finance/screener/fields" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_screeners = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/screeners" as const,
	operationKey: "GET /v1/yahoo-finance/screeners" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_screeners_screenerId = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/screeners/{screenerId}" as const,
	operationKey: "GET /v1/yahoo-finance/screeners/{screenerId}" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_search = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/search" as const,
	operationKey: "GET /v1/yahoo-finance/search" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_sectors_sector = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/sectors/{sector}" as const,
	operationKey: "GET /v1/yahoo-finance/sectors/{sector}" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yahoo_finance_trending = {
	method: "GET" as const,
	path: "/v1/yahoo-finance/trending" as const,
	operationKey: "GET /v1/yahoo-finance/trending" as const,
	tags: ["Yahoo Finance"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yelp_businesses_search = {
	method: "GET" as const,
	path: "/v1/yelp/businesses/search" as const,
	operationKey: "GET /v1/yelp/businesses/search" as const,
	tags: ["Yelp"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yelp_businesses_alias = {
	method: "GET" as const,
	path: "/v1/yelp/businesses/{alias}" as const,
	operationKey: "GET /v1/yelp/businesses/{alias}" as const,
	tags: ["Yelp"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yelp_businesses_alias_photos = {
	method: "GET" as const,
	path: "/v1/yelp/businesses/{alias}/photos" as const,
	operationKey: "GET /v1/yelp/businesses/{alias}/photos" as const,
	tags: ["Yelp"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_yelp_businesses_alias_reviews = {
	method: "GET" as const,
	path: "/v1/yelp/businesses/{alias}/reviews" as const,
	operationKey: "GET /v1/yelp/businesses/{alias}/reviews" as const,
	tags: ["Yelp"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_channel = {
	method: "GET" as const,
	path: "/v1/youtube/channel" as const,
	operationKey: "GET /v1/youtube/channel" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_channels_community_posts = {
	method: "GET" as const,
	path: "/v1/youtube/channels/community-posts" as const,
	operationKey: "GET /v1/youtube/channels/community-posts" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_channels_live_streams = {
	method: "GET" as const,
	path: "/v1/youtube/channels/live-streams" as const,
	operationKey: "GET /v1/youtube/channels/live-streams" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_channels_playlists = {
	method: "GET" as const,
	path: "/v1/youtube/channels/playlists" as const,
	operationKey: "GET /v1/youtube/channels/playlists" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_channels_search = {
	method: "GET" as const,
	path: "/v1/youtube/channels/search" as const,
	operationKey: "GET /v1/youtube/channels/search" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_channels_shorts = {
	method: "GET" as const,
	path: "/v1/youtube/channels/shorts" as const,
	operationKey: "GET /v1/youtube/channels/shorts" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_channels_videos = {
	method: "GET" as const,
	path: "/v1/youtube/channels/videos" as const,
	operationKey: "GET /v1/youtube/channels/videos" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_community_posts = {
	method: "GET" as const,
	path: "/v1/youtube/community-posts" as const,
	operationKey: "GET /v1/youtube/community-posts" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_playlists = {
	method: "GET" as const,
	path: "/v1/youtube/playlists" as const,
	operationKey: "GET /v1/youtube/playlists" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_search = {
	method: "GET" as const,
	path: "/v1/youtube/search" as const,
	operationKey: "GET /v1/youtube/search" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_search_hashtags = {
	method: "GET" as const,
	path: "/v1/youtube/search/hashtags" as const,
	operationKey: "GET /v1/youtube/search/hashtags" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_search_suggestions = {
	method: "GET" as const,
	path: "/v1/youtube/search/suggestions" as const,
	operationKey: "GET /v1/youtube/search/suggestions" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_shorts_trending = {
	method: "GET" as const,
	path: "/v1/youtube/shorts/trending" as const,
	operationKey: "GET /v1/youtube/shorts/trending" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_videos = {
	method: "GET" as const,
	path: "/v1/youtube/videos" as const,
	operationKey: "GET /v1/youtube/videos" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_videos_comments = {
	method: "GET" as const,
	path: "/v1/youtube/videos/comments" as const,
	operationKey: "GET /v1/youtube/videos/comments" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_videos_comments_analysis = {
	method: "GET" as const,
	path: "/v1/youtube/videos/comments/analysis" as const,
	operationKey: "GET /v1/youtube/videos/comments/analysis" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_videos_comments_replies = {
	method: "GET" as const,
	path: "/v1/youtube/videos/comments/replies" as const,
	operationKey: "GET /v1/youtube/videos/comments/replies" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_videos_sponsors = {
	method: "GET" as const,
	path: "/v1/youtube/videos/sponsors" as const,
	operationKey: "GET /v1/youtube/videos/sponsors" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v1_youtube_videos_transcript = {
	method: "GET" as const,
	path: "/v1/youtube/videos/transcript" as const,
	operationKey: "GET /v1/youtube/videos/transcript" as const,
	tags: ["YouTube"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_audio_search = {
	method: "GET" as const,
	path: "/v2/instagram/audio/search" as const,
	operationKey: "GET /v2/instagram/audio/search" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_audio_audioId = {
	method: "GET" as const,
	path: "/v2/instagram/audio/{audioId}" as const,
	operationKey: "GET /v2/instagram/audio/{audioId}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_audio_audioId_media = {
	method: "GET" as const,
	path: "/v2/instagram/audio/{audioId}/media" as const,
	operationKey: "GET /v2/instagram/audio/{audioId}/media" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_hashtags_search = {
	method: "GET" as const,
	path: "/v2/instagram/hashtags/search" as const,
	operationKey: "GET /v2/instagram/hashtags/search" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_hashtags_hashtag = {
	method: "GET" as const,
	path: "/v2/instagram/hashtags/{hashtag}" as const,
	operationKey: "GET /v2/instagram/hashtags/{hashtag}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_hashtags_hashtag_media = {
	method: "GET" as const,
	path: "/v2/instagram/hashtags/{hashtag}/media" as const,
	operationKey: "GET /v2/instagram/hashtags/{hashtag}/media" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_highlights_highlightId = {
	method: "GET" as const,
	path: "/v2/instagram/highlights/{highlightId}" as const,
	operationKey: "GET /v2/instagram/highlights/{highlightId}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_locations_search = {
	method: "GET" as const,
	path: "/v2/instagram/locations/search" as const,
	operationKey: "GET /v2/instagram/locations/search" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_locations_locationId = {
	method: "GET" as const,
	path: "/v2/instagram/locations/{locationId}" as const,
	operationKey: "GET /v2/instagram/locations/{locationId}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_locations_locationId_media = {
	method: "GET" as const,
	path: "/v2/instagram/locations/{locationId}/media" as const,
	operationKey: "GET /v2/instagram/locations/{locationId}/media" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_media_media = {
	method: "GET" as const,
	path: "/v2/instagram/media/{media}" as const,
	operationKey: "GET /v2/instagram/media/{media}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_media_media_comments = {
	method: "GET" as const,
	path: "/v2/instagram/media/{media}/comments" as const,
	operationKey: "GET /v2/instagram/media/{media}/comments" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_media_media_comments_commentId_likers = {
	method: "GET" as const,
	path: "/v2/instagram/media/{media}/comments/{commentId}/likers" as const,
	operationKey:
		"GET /v2/instagram/media/{media}/comments/{commentId}/likers" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_media_media_comments_commentId_replies = {
	method: "GET" as const,
	path: "/v2/instagram/media/{media}/comments/{commentId}/replies" as const,
	operationKey:
		"GET /v2/instagram/media/{media}/comments/{commentId}/replies" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_media_media_likers = {
	method: "GET" as const,
	path: "/v2/instagram/media/{media}/likers" as const,
	operationKey: "GET /v2/instagram/media/{media}/likers" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_media_media_transcript = {
	method: "GET" as const,
	path: "/v2/instagram/media/{media}/transcript" as const,
	operationKey: "GET /v2/instagram/media/{media}/transcript" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_search = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/search" as const,
	operationKey: "GET /v2/instagram/profiles/search" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}" as const,
	operationKey: "GET /v2/instagram/profiles/{profile}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile_engagement = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}/engagement" as const,
	operationKey: "GET /v2/instagram/profiles/{profile}/engagement" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile_followers = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}/followers" as const,
	operationKey: "GET /v2/instagram/profiles/{profile}/followers" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile_followers_search = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}/followers/search" as const,
	operationKey:
		"GET /v2/instagram/profiles/{profile}/followers/search" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile_following = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}/following" as const,
	operationKey: "GET /v2/instagram/profiles/{profile}/following" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile_following_search = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}/following/search" as const,
	operationKey:
		"GET /v2/instagram/profiles/{profile}/following/search" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile_highlights = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}/highlights" as const,
	operationKey: "GET /v2/instagram/profiles/{profile}/highlights" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile_media = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}/media" as const,
	operationKey: "GET /v2/instagram/profiles/{profile}/media" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile_similar = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}/similar" as const,
	operationKey: "GET /v2/instagram/profiles/{profile}/similar" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_profiles_profile_stories = {
	method: "GET" as const,
	path: "/v2/instagram/profiles/{profile}/stories" as const,
	operationKey: "GET /v2/instagram/profiles/{profile}/stories" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_reels_search = {
	method: "GET" as const,
	path: "/v2/instagram/reels/search" as const,
	operationKey: "GET /v2/instagram/reels/search" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_reels_trending = {
	method: "GET" as const,
	path: "/v2/instagram/reels/trending" as const,
	operationKey: "GET /v2/instagram/reels/trending" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_stories_storyId = {
	method: "GET" as const,
	path: "/v2/instagram/stories/{storyId}" as const,
	operationKey: "GET /v2/instagram/stories/{storyId}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_instagram_topics_topic = {
	method: "GET" as const,
	path: "/v2/instagram/topics/{topic}" as const,
	operationKey: "GET /v2/instagram/topics/{topic}" as const,
	tags: ["Instagram"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_activities_activityId = {
	method: "GET" as const,
	path: "/v2/linkedin/activities/{activityId}" as const,
	operationKey: "GET /v2/linkedin/activities/{activityId}" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_activities_activityId_comments = {
	method: "GET" as const,
	path: "/v2/linkedin/activities/{activityId}/comments" as const,
	operationKey: "GET /v2/linkedin/activities/{activityId}/comments" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_activities_activityId_reactions = {
	method: "GET" as const,
	path: "/v2/linkedin/activities/{activityId}/reactions" as const,
	operationKey: "GET /v2/linkedin/activities/{activityId}/reactions" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_comments_replies = {
	method: "GET" as const,
	path: "/v2/linkedin/comments/replies" as const,
	operationKey: "GET /v2/linkedin/comments/replies" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_groups_groupId = {
	method: "GET" as const,
	path: "/v2/linkedin/groups/{groupId}" as const,
	operationKey: "GET /v2/linkedin/groups/{groupId}" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_groups_groupId_posts = {
	method: "GET" as const,
	path: "/v2/linkedin/groups/{groupId}/posts" as const,
	operationKey: "GET /v2/linkedin/groups/{groupId}/posts" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_jobs_batch = {
	method: "GET" as const,
	path: "/v2/linkedin/jobs/batch" as const,
	operationKey: "GET /v2/linkedin/jobs/batch" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_jobs_search = {
	method: "GET" as const,
	path: "/v2/linkedin/jobs/search" as const,
	operationKey: "GET /v2/linkedin/jobs/search" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_jobs_jobId = {
	method: "GET" as const,
	path: "/v2/linkedin/jobs/{jobId}" as const,
	operationKey: "GET /v2/linkedin/jobs/{jobId}" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_jobs_jobId_hiring_team = {
	method: "GET" as const,
	path: "/v2/linkedin/jobs/{jobId}/hiring-team" as const,
	operationKey: "GET /v2/linkedin/jobs/{jobId}/hiring-team" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_jobs_jobId_related_views = {
	method: "GET" as const,
	path: "/v2/linkedin/jobs/{jobId}/related-views" as const,
	operationKey: "GET /v2/linkedin/jobs/{jobId}/related-views" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_jobs_jobId_similar = {
	method: "GET" as const,
	path: "/v2/linkedin/jobs/{jobId}/similar" as const,
	operationKey: "GET /v2/linkedin/jobs/{jobId}/similar" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_locations_search = {
	method: "GET" as const,
	path: "/v2/linkedin/locations/search" as const,
	operationKey: "GET /v2/linkedin/locations/search" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations" as const,
	operationKey: "GET /v2/linkedin/organizations" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations_batch = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations/batch" as const,
	operationKey: "GET /v2/linkedin/organizations/batch" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations_jobs = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations/jobs" as const,
	operationKey: "GET /v2/linkedin/organizations/jobs" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations_resolve = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations/resolve" as const,
	operationKey: "GET /v2/linkedin/organizations/resolve" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations_search = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations/search" as const,
	operationKey: "GET /v2/linkedin/organizations/search" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations_organizationId_affiliated = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations/{organizationId}/affiliated" as const,
	operationKey:
		"GET /v2/linkedin/organizations/{organizationId}/affiliated" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations_organizationId_headcount = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations/{organizationId}/headcount" as const,
	operationKey:
		"GET /v2/linkedin/organizations/{organizationId}/headcount" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations_organizationId_insights = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations/{organizationId}/insights" as const,
	operationKey:
		"GET /v2/linkedin/organizations/{organizationId}/insights" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations_organizationId_posts = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations/{organizationId}/posts" as const,
	operationKey:
		"GET /v2/linkedin/organizations/{organizationId}/posts" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_organizations_organizationId_similar = {
	method: "GET" as const,
	path: "/v2/linkedin/organizations/{organizationId}/similar" as const,
	operationKey:
		"GET /v2/linkedin/organizations/{organizationId}/similar" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_people_resolve = {
	method: "GET" as const,
	path: "/v2/linkedin/people/resolve" as const,
	operationKey: "GET /v2/linkedin/people/resolve" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_people_search = {
	method: "GET" as const,
	path: "/v2/linkedin/people/search" as const,
	operationKey: "GET /v2/linkedin/people/search" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_people_entityId_comments = {
	method: "GET" as const,
	path: "/v2/linkedin/people/{entityId}/comments" as const,
	operationKey: "GET /v2/linkedin/people/{entityId}/comments" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_people_entityId_employment_history = {
	method: "GET" as const,
	path: "/v2/linkedin/people/{entityId}/employment-history" as const,
	operationKey:
		"GET /v2/linkedin/people/{entityId}/employment-history" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_people_entityId_interests = {
	method: "GET" as const,
	path: "/v2/linkedin/people/{entityId}/interests" as const,
	operationKey: "GET /v2/linkedin/people/{entityId}/interests" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_people_entityId_posts = {
	method: "GET" as const,
	path: "/v2/linkedin/people/{entityId}/posts" as const,
	operationKey: "GET /v2/linkedin/people/{entityId}/posts" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_people_entityId_reactions = {
	method: "GET" as const,
	path: "/v2/linkedin/people/{entityId}/reactions" as const,
	operationKey: "GET /v2/linkedin/people/{entityId}/reactions" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_people_entityId_recommendations = {
	method: "GET" as const,
	path: "/v2/linkedin/people/{entityId}/recommendations" as const,
	operationKey: "GET /v2/linkedin/people/{entityId}/recommendations" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_people_entityId_similar = {
	method: "GET" as const,
	path: "/v2/linkedin/people/{entityId}/similar" as const,
	operationKey: "GET /v2/linkedin/people/{entityId}/similar" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_profiles = {
	method: "GET" as const,
	path: "/v2/linkedin/profiles" as const,
	operationKey: "GET /v2/linkedin/profiles" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_profiles_batch = {
	method: "GET" as const,
	path: "/v2/linkedin/profiles/batch" as const,
	operationKey: "GET /v2/linkedin/profiles/batch" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_profiles_contact = {
	method: "GET" as const,
	path: "/v2/linkedin/profiles/contact" as const,
	operationKey: "GET /v2/linkedin/profiles/contact" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_profiles_email = {
	method: "GET" as const,
	path: "/v2/linkedin/profiles/email" as const,
	operationKey: "GET /v2/linkedin/profiles/email" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_profiles_featured = {
	method: "GET" as const,
	path: "/v2/linkedin/profiles/featured" as const,
	operationKey: "GET /v2/linkedin/profiles/featured" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_profiles_phones = {
	method: "GET" as const,
	path: "/v2/linkedin/profiles/phones" as const,
	operationKey: "GET /v2/linkedin/profiles/phones" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const GET_v2_linkedin_schools_search = {
	method: "GET" as const,
	path: "/v2/linkedin/schools/search" as const,
	operationKey: "GET /v2/linkedin/schools/search" as const,
	tags: ["LinkedIn"] as const,
	requiresApiKey: true as const,
} as const;

export const sdkOperationList = [
	GET_health,
	GET_v1_airbnb_listings_listingId,
	GET_v1_airbnb_listings_listingId_availability,
	GET_v1_airbnb_listings_listingId_reviews,
	GET_v1_airbnb_search,
	GET_v1_amazon_shop,
	GET_v1_apple_app_store_apps,
	GET_v1_apple_app_store_apps_search,
	GET_v1_apple_app_store_apps_appId,
	GET_v1_apple_app_store_apps_appId_details,
	GET_v1_apple_app_store_apps_appId_in_app_purchases,
	GET_v1_apple_app_store_apps_appId_reviews,
	GET_v1_apple_app_store_charts,
	GET_v1_apple_app_store_developers_developerId,
	GET_v1_apple_music_album,
	GET_v1_apple_music_artist,
	GET_v1_apple_music_search,
	GET_v1_apple_music_track,
	POST_v1_ask,
	GET_v1_balance,
	GET_v1_behance_freelance_briefs,
	GET_v1_behance_freelance_briefs_briefId,
	GET_v1_behance_profiles_username,
	GET_v1_behance_profiles_username_projects,
	GET_v1_behance_projects_featured,
	GET_v1_behance_projects_recent,
	GET_v1_behance_projects_projectId,
	GET_v1_behance_tags,
	GET_v1_behance_tags_tag,
	GET_v1_bing_rank,
	GET_v1_bing_search,
	GET_v1_bing_search_suggest,
	GET_v1_bing_videos,
	GET_v1_bluesky_posts,
	GET_v1_bluesky_profiles_handle,
	GET_v1_bluesky_profiles_handle_posts,
	GET_v1_booking_properties_propertyId_reviews,
	GET_v1_booking_property,
	GET_v1_booking_search,
	GET_v1_composites_brand_mentions,
	GET_v1_composites_comments,
	GET_v1_composites_creator_card,
	GET_v1_composites_creator_search,
	GET_v1_composites_creator_vet,
	GET_v1_composites_profile_everywhere,
	GET_v1_cosmos_collections,
	GET_v1_cosmos_collections_posts,
	GET_v1_cosmos_posts,
	GET_v1_cosmos_profiles_handle,
	GET_v1_cosmos_profiles_handle_collections,
	GET_v1_cosmos_profiles_handle_posts,
	GET_v1_cosmos_search_posts,
	GET_v1_dailymotion_categories_categoryId_videos,
	GET_v1_dailymotion_channels,
	GET_v1_dailymotion_feed_shorts,
	GET_v1_dailymotion_hashtags_hashtag_videos,
	GET_v1_dailymotion_playlists_playlistId,
	GET_v1_dailymotion_users_search,
	GET_v1_dailymotion_users_user,
	GET_v1_dailymotion_users_user_followers,
	GET_v1_dailymotion_users_user_following,
	GET_v1_dailymotion_users_user_playlists,
	GET_v1_dailymotion_users_user_videos,
	GET_v1_dailymotion_videos_search,
	GET_v1_dailymotion_videos_videoId,
	GET_v1_dailymotion_videos_videoId_comments,
	GET_v1_dailymotion_videos_videoId_comments_commentId_replies,
	GET_v1_dailymotion_videos_videoId_related,
	GET_v1_dailymotion_videos_videoId_subtitles,
	GET_v1_dailymotion_videos_videoId_transcript,
	GET_v1_deezer_albums,
	GET_v1_deezer_albums_upc_upc,
	GET_v1_deezer_albums_albumId,
	GET_v1_deezer_artists,
	GET_v1_deezer_artists_artistId,
	GET_v1_deezer_artists_artistId_albums,
	GET_v1_deezer_artists_artistId_events,
	GET_v1_deezer_artists_artistId_mix,
	GET_v1_deezer_artists_artistId_playlists,
	GET_v1_deezer_artists_artistId_related,
	GET_v1_deezer_artists_artistId_top_tracks,
	GET_v1_deezer_charts,
	GET_v1_deezer_episodes_episodeId,
	GET_v1_deezer_events,
	GET_v1_deezer_events_eventId,
	GET_v1_deezer_genres,
	GET_v1_deezer_genres_genreId_artists,
	GET_v1_deezer_oembed,
	GET_v1_deezer_pages,
	GET_v1_deezer_playlists,
	GET_v1_deezer_playlists_playlistId,
	GET_v1_deezer_playlists_playlistId_tracks,
	GET_v1_deezer_radios,
	GET_v1_deezer_radios_radioId_tracks,
	GET_v1_deezer_search,
	GET_v1_deezer_shows_showId,
	GET_v1_deezer_shows_showId_episodes,
	GET_v1_deezer_stations_stationId,
	GET_v1_deezer_tracks,
	GET_v1_deezer_tracks_isrc_isrc,
	GET_v1_deezer_tracks_trackId,
	GET_v1_deezer_tracks_trackId_lyrics,
	GET_v1_deezer_users_userId,
	GET_v1_deezer_users_userId_connections,
	GET_v1_deezer_users_userId_library,
	GET_v1_deezer_users_userId_playlists,
	GET_v1_dev_to_article,
	GET_v1_dev_to_article_comments,
	GET_v1_dev_to_article_details,
	GET_v1_dev_to_articles,
	GET_v1_dev_to_articles_search,
	GET_v1_dev_to_comment,
	GET_v1_dev_to_communities,
	GET_v1_dev_to_events,
	GET_v1_dev_to_feed,
	GET_v1_dev_to_organization,
	GET_v1_dev_to_organization_members,
	GET_v1_dev_to_organizations,
	GET_v1_dev_to_podcast_episode,
	GET_v1_dev_to_podcast_episodes,
	GET_v1_dev_to_tag,
	GET_v1_dev_to_tags,
	GET_v1_dev_to_trend,
	GET_v1_dev_to_trends,
	GET_v1_dev_to_user,
	GET_v1_dev_to_user_profile,
	GET_v1_dev_to_videos,
	GET_v1_discord_announcement_channels_channelId,
	GET_v1_discord_announcement_channels_channelId_posts_messageId,
	GET_v1_discord_announcements_index,
	GET_v1_discord_applications_collections,
	GET_v1_discord_applications_index,
	GET_v1_discord_applications_applicationId,
	GET_v1_discord_applications_applicationId_similar,
	GET_v1_discord_games_index,
	GET_v1_discord_games_trending,
	GET_v1_discord_games_applicationId,
	GET_v1_discord_invites_code,
	GET_v1_discord_servers,
	GET_v1_discord_servers_index,
	GET_v1_discord_servers_search,
	GET_v1_discord_servers_serverId,
	GET_v1_discord_servers_serverId_widget,
	GET_v1_discord_templates_code,
	GET_v1_douyin_profiles_secUid,
	GET_v1_douyin_profiles_secUid_videos,
	GET_v1_douyin_trending,
	GET_v1_douyin_videos,
	GET_v1_douyin_videos_comments,
	GET_v1_dribbble_briefs,
	GET_v1_dribbble_briefs_briefId,
	GET_v1_dribbble_designers_search,
	GET_v1_dribbble_jobs_search,
	GET_v1_dribbble_jobs_jobId,
	GET_v1_dribbble_profiles_handle,
	GET_v1_dribbble_profiles_handle_articles,
	GET_v1_dribbble_profiles_handle_collections,
	GET_v1_dribbble_profiles_handle_collections_collectionId,
	GET_v1_dribbble_profiles_handle_members,
	GET_v1_dribbble_profiles_handle_reviews,
	GET_v1_dribbble_profiles_handle_services,
	GET_v1_dribbble_profiles_handle_shots,
	GET_v1_dribbble_services_search,
	GET_v1_dribbble_services_serviceId,
	GET_v1_dribbble_stories,
	GET_v1_dribbble_stories_slug,
	GET_v1_duckduckgo_images,
	GET_v1_duckduckgo_instant_answer,
	GET_v1_duckduckgo_news,
	GET_v1_duckduckgo_rank,
	GET_v1_duckduckgo_search,
	GET_v1_duckduckgo_search_suggest,
	GET_v1_duckduckgo_videos,
	GET_v1_economy_consumer_spend,
	GET_v1_economy_government_contracts,
	GET_v1_economy_government_spend,
	GET_v1_economy_imports,
	GET_v1_economy_tourism_spend,
	GET_v1_etsy_listing,
	GET_v1_etsy_listing_similar,
	GET_v1_etsy_search_suggestions,
	GET_v1_etsy_shop_listings,
	GET_v1_facebook_ad_library_ads,
	GET_v1_facebook_ad_library_ads_search,
	GET_v1_facebook_ad_library_companies_ads,
	GET_v1_facebook_ad_library_companies_search,
	GET_v1_facebook_events,
	GET_v1_facebook_events_details,
	GET_v1_facebook_events_search,
	GET_v1_facebook_groups,
	GET_v1_facebook_groups_posts,
	GET_v1_facebook_marketplace_items,
	GET_v1_facebook_marketplace_locations_search,
	GET_v1_facebook_marketplace_search,
	GET_v1_facebook_posts,
	GET_v1_facebook_posts_comments,
	GET_v1_facebook_posts_comments_replies,
	GET_v1_facebook_posts_transcript,
	GET_v1_facebook_profiles,
	GET_v1_facebook_profiles_events,
	GET_v1_facebook_profiles_photos,
	GET_v1_facebook_profiles_posts,
	GET_v1_facebook_profiles_reels,
	GET_v1_facebook_videos_search,
	GET_v1_fandom_wikis_wiki,
	GET_v1_fandom_wikis_wiki_activity,
	GET_v1_fandom_wikis_wiki_article_comments,
	GET_v1_fandom_wikis_wiki_category_members,
	GET_v1_fandom_wikis_wiki_discussions,
	GET_v1_fandom_wikis_wiki_discussions_threadId,
	GET_v1_fandom_wikis_wiki_page,
	GET_v1_fandom_wikis_wiki_pages,
	GET_v1_fandom_wikis_wiki_recent_changes,
	GET_v1_fandom_wikis_wiki_search,
	GET_v1_flickr_albums_albumId,
	GET_v1_flickr_commons_institutions,
	GET_v1_flickr_explore,
	GET_v1_flickr_galleries_galleryId,
	GET_v1_flickr_galleries_galleryId_comments,
	GET_v1_flickr_groups_search,
	GET_v1_flickr_groups_groupId,
	GET_v1_flickr_groups_groupId_discussions,
	GET_v1_flickr_groups_groupId_discussions_topicId_replies,
	GET_v1_flickr_groups_groupId_photos,
	GET_v1_flickr_photos_latest,
	GET_v1_flickr_photos_search,
	GET_v1_flickr_photos_photoId,
	GET_v1_flickr_photos_photoId_comments,
	GET_v1_flickr_photos_photoId_contexts,
	GET_v1_flickr_photos_photoId_exif,
	GET_v1_flickr_photos_photoId_favorites,
	GET_v1_flickr_tags_trending,
	GET_v1_flickr_tags_tag_photos,
	GET_v1_flickr_tags_tag_related,
	GET_v1_flickr_users_search,
	GET_v1_flickr_users_userId,
	GET_v1_flickr_users_userId_albums,
	GET_v1_flickr_users_userId_favorites,
	GET_v1_flickr_users_userId_following,
	GET_v1_flickr_users_userId_galleries,
	GET_v1_flickr_users_userId_groups,
	GET_v1_flickr_users_userId_photos,
	GET_v1_flickr_users_userId_photos_of,
	GET_v1_flickr_users_userId_photos_search,
	GET_v1_flickr_users_userId_tags,
	GET_v1_g2_categories,
	GET_v1_g2_categories_slug,
	GET_v1_g2_products,
	GET_v1_g2_products_slug,
	GET_v1_g2_products_slug_reviews,
	GET_v1_g2_sellers_slug,
	GET_v1_g2_sellers_slug_products,
	GET_v1_gab_posts,
	GET_v1_gab_posts_comments,
	GET_v1_gab_profiles_handle,
	GET_v1_gab_profiles_handle_posts,
	GET_v1_gab_search_groups,
	GET_v1_gab_search_posts,
	GET_v1_gab_search_profiles,
	GET_v1_github_profiles_handle,
	GET_v1_github_profiles_handle_activity,
	GET_v1_github_profiles_handle_contributions,
	GET_v1_github_profiles_handle_followers,
	GET_v1_github_profiles_handle_following,
	GET_v1_github_profiles_handle_pull_requests,
	GET_v1_github_profiles_handle_repositories,
	GET_v1_github_repositories,
	GET_v1_github_trending_developers,
	GET_v1_github_trending_repositories,
	GET_v1_goodreads_authors_authorId,
	GET_v1_goodreads_authors_authorId_books,
	GET_v1_goodreads_books_bookId,
	GET_v1_goodreads_books_bookId_editions,
	GET_v1_goodreads_books_bookId_reviews,
	GET_v1_goodreads_lists,
	GET_v1_goodreads_lists_listId,
	GET_v1_goodreads_quotes,
	GET_v1_goodreads_reviews_comments,
	GET_v1_goodreads_search,
	GET_v1_goodreads_series_seriesId,
	GET_v1_google_news_articles_resolve,
	GET_v1_google_news_headlines,
	GET_v1_google_news_home,
	GET_v1_google_news_publishers_publicationId,
	GET_v1_google_news_search,
	GET_v1_google_news_sections,
	GET_v1_google_news_stories_storyId,
	GET_v1_google_news_suggest,
	GET_v1_google_news_top_stories,
	GET_v1_google_news_topics_resolve,
	GET_v1_google_news_topics_topicId,
	GET_v1_google_play_apps_search,
	GET_v1_google_play_apps_appId,
	GET_v1_google_play_apps_appId_reviews,
	GET_v1_google_play_categories,
	GET_v1_google_play_charts,
	GET_v1_google_play_developers_developerId,
	GET_v1_google_play_languages,
	GET_v1_google_play_storefronts,
	GET_v1_google_play_suggestions,
	GET_v1_google_shopping_product,
	GET_v1_google_shopping_product_price_history,
	GET_v1_google_shopping_product_reviews,
	GET_v1_google_shopping_product_sellers,
	GET_v1_google_shopping_search,
	GET_v1_google_trends_categories,
	GET_v1_google_trends_geos,
	GET_v1_google_trends_interest_by_region,
	GET_v1_google_trends_interest_over_time,
	GET_v1_google_trends_related_queries,
	GET_v1_google_trends_report,
	GET_v1_google_trends_suggestions,
	GET_v1_google_trends_trending,
	GET_v1_google_trends_trending_headlines,
	GET_v1_google_ad_library_ads,
	GET_v1_google_ad_library_advertisers_search,
	GET_v1_google_ad_library_companies_ads,
	GET_v1_gumroad_categories,
	GET_v1_gumroad_creator,
	GET_v1_gumroad_creator_posts,
	GET_v1_gumroad_creator_products,
	GET_v1_gumroad_post,
	GET_v1_gumroad_post_comments,
	GET_v1_gumroad_product,
	GET_v1_gumroad_product_call_slots,
	GET_v1_gumroad_product_details,
	GET_v1_gumroad_product_related,
	GET_v1_gumroad_product_reviews,
	GET_v1_gumroad_search,
	GET_v1_gumroad_search_suggestions,
	GET_v1_gumroad_tags,
	GET_v1_gumroad_wishlist,
	GET_v1_gumroad_wishlist_items,
	GET_v1_gumtree_categories,
	GET_v1_gumtree_filters,
	GET_v1_gumtree_listings_listingId,
	GET_v1_gumtree_listings_listingId_similar,
	GET_v1_gumtree_locations,
	GET_v1_gumtree_locations_children,
	GET_v1_gumtree_search,
	GET_v1_gumtree_search_suggestions,
	GET_v1_gumtree_sellers_sellerId,
	GET_v1_gumtree_sellers_sellerId_listings,
	GET_v1_gumtree_trending,
	GET_v1_hackernews_comments_id_context,
	GET_v1_hackernews_feeds_feed,
	GET_v1_hackernews_items_id,
	GET_v1_hackernews_jobs_who_is_hiring,
	GET_v1_hackernews_maxitem,
	GET_v1_hackernews_search,
	GET_v1_hackernews_stories_id,
	GET_v1_hackernews_stories_id_comments,
	GET_v1_hackernews_updates,
	GET_v1_hackernews_users_username,
	GET_v1_hackernews_users_username_comments,
	GET_v1_hackernews_users_username_favorites,
	GET_v1_hackernews_users_username_submissions,
	GET_v1_hm_categories,
	GET_v1_hm_countries,
	GET_v1_hm_products_id,
	GET_v1_hm_products_id_reviews,
	GET_v1_hm_products_id_suppliers,
	GET_v1_hm_search,
	GET_v1_hm_search_suggest,
	GET_v1_hm_stores,
	GET_v1_home_depot_product,
	GET_v1_home_depot_product_questions,
	GET_v1_home_depot_product_reviews,
	GET_v1_home_depot_search,
	GET_v1_home_depot_stores,
	GET_v1_hugging_face_accounts_name,
	GET_v1_hugging_face_accounts_name_activity,
	GET_v1_hugging_face_accounts_name_buckets,
	GET_v1_hugging_face_accounts_name_followers,
	GET_v1_hugging_face_accounts_name_profile,
	GET_v1_hugging_face_accounts_name_repos,
	GET_v1_hugging_face_blog_posts,
	GET_v1_hugging_face_changes,
	GET_v1_hugging_face_collections,
	GET_v1_hugging_face_collections_owner_slug,
	GET_v1_hugging_face_datasets,
	GET_v1_hugging_face_datasets_owner_name,
	GET_v1_hugging_face_datasets_owner_name_rows,
	GET_v1_hugging_face_datasets_owner_name_statistics,
	GET_v1_hugging_face_datasets_owner_name_viewer,
	GET_v1_hugging_face_inference_providers_models,
	GET_v1_hugging_face_kernels,
	GET_v1_hugging_face_kernels_owner_name,
	GET_v1_hugging_face_models,
	GET_v1_hugging_face_models_owner_name,
	GET_v1_hugging_face_organizations_name_members,
	GET_v1_hugging_face_papers,
	GET_v1_hugging_face_papers_daily,
	GET_v1_hugging_face_papers_arxivId,
	GET_v1_hugging_face_papers_arxivId_content,
	GET_v1_hugging_face_papers_arxivId_repos,
	GET_v1_hugging_face_posts,
	GET_v1_hugging_face_repos_repoType_owner_name_commits,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions,
	GET_v1_hugging_face_repos_repoType_owner_name_discussions_number,
	GET_v1_hugging_face_repos_repoType_owner_name_files,
	GET_v1_hugging_face_repos_repoType_owner_name_likers,
	GET_v1_hugging_face_repos_repoType_owner_name_readme,
	GET_v1_hugging_face_search,
	GET_v1_hugging_face_search_readmes,
	GET_v1_hugging_face_spaces,
	GET_v1_hugging_face_spaces_semantic_search,
	GET_v1_hugging_face_spaces_owner_name,
	GET_v1_hugging_face_tags,
	GET_v1_hugging_face_trending,
	GET_v1_hugging_face_users_name_following,
	GET_v1_hugging_face_users_name_likes,
	GET_v1_instagram_audio_audioId_reels,
	GET_v1_instagram_highlights_highlightId,
	GET_v1_instagram_posts,
	GET_v1_instagram_posts_comments,
	GET_v1_instagram_posts_comments_replies,
	GET_v1_instagram_posts_download,
	GET_v1_instagram_posts_transcript,
	GET_v1_instagram_profiles_handle,
	GET_v1_instagram_profiles_handle_engagement,
	GET_v1_instagram_profiles_handle_highlights,
	GET_v1_instagram_profiles_handle_posts,
	GET_v1_instagram_profiles_handle_reels,
	GET_v1_instagram_profiles_userId_basic,
	GET_v1_instagram_profiles_userId_tagged_posts,
	GET_v1_instagram_reels_trending,
	GET_v1_instagram_search,
	GET_v1_instagram_search_hashtags,
	GET_v1_instagram_search_popular,
	GET_v1_instagram_search_profiles,
	GET_v1_instagram_search_reels,
	POST_v1_jobs,
	GET_v1_jobs_id,
	GET_v1_kick_categories,
	GET_v1_kick_categories_slug,
	GET_v1_kick_category_groups,
	GET_v1_kick_channels_slug,
	GET_v1_kick_channels_slug_chatters,
	GET_v1_kick_channels_slug_clips,
	GET_v1_kick_channels_slug_emotes,
	GET_v1_kick_channels_slug_goals,
	GET_v1_kick_channels_slug_leaderboard,
	GET_v1_kick_channels_slug_livestream,
	GET_v1_kick_channels_slug_rewards,
	GET_v1_kick_channels_slug_videos,
	GET_v1_kick_clips,
	GET_v1_kick_clips_clipId,
	GET_v1_kick_clips_clipId_transcript,
	GET_v1_kick_drops,
	GET_v1_kick_events,
	GET_v1_kick_livestreams,
	GET_v1_kick_livestreams_languages,
	GET_v1_kick_livestreams_top_gifted,
	GET_v1_kick_search,
	GET_v1_kick_top_categories,
	GET_v1_kick_top_channels,
	GET_v1_kick_users_username,
	GET_v1_kick_videos_videoId,
	GET_v1_klarna_categories_children,
	GET_v1_klarna_category,
	GET_v1_klarna_category_filters,
	GET_v1_klarna_category_guide,
	GET_v1_klarna_category_keywords,
	GET_v1_klarna_deals,
	GET_v1_klarna_deals_filters,
	GET_v1_klarna_product,
	GET_v1_klarna_product_offers,
	GET_v1_klarna_product_price_history,
	GET_v1_klarna_product_reviews,
	GET_v1_klarna_product_reviews_summary,
	GET_v1_klarna_product_similar,
	GET_v1_klarna_search,
	GET_v1_klarna_search_suggestions,
	GET_v1_klarna_store_products,
	GET_v1_klarna_stores,
	GET_v1_ko_fi_albums_slug,
	GET_v1_ko_fi_gallery_items_id,
	GET_v1_ko_fi_posts_slug,
	GET_v1_ko_fi_posts_slug_comments,
	GET_v1_ko_fi_profiles_handle,
	GET_v1_ko_fi_profiles_handle_albums,
	GET_v1_ko_fi_profiles_handle_commissions,
	GET_v1_ko_fi_profiles_handle_gallery,
	GET_v1_ko_fi_profiles_handle_posts,
	GET_v1_ko_fi_profiles_handle_shop,
	GET_v1_ko_fi_profiles_handle_supporters,
	GET_v1_ko_fi_profiles_handle_tiers,
	GET_v1_ko_fi_shop_items_alias,
	GET_v1_kohls_product_questions,
	GET_v1_kohls_product_reviews,
	GET_v1_kohls_search,
	GET_v1_komi_profiles_handle,
	GET_v1_kwai_profiles_handle,
	GET_v1_kwai_profiles_handle_videos,
	GET_v1_kwai_videos,
	GET_v1_lemmy_comment,
	GET_v1_lemmy_comments,
	GET_v1_lemmy_communities,
	GET_v1_lemmy_community,
	GET_v1_lemmy_instance,
	GET_v1_lemmy_instances,
	GET_v1_lemmy_modlog,
	GET_v1_lemmy_post,
	GET_v1_lemmy_post_comments,
	GET_v1_lemmy_posts,
	GET_v1_lemmy_search,
	GET_v1_lemmy_user,
	GET_v1_lemmy_user_comments,
	GET_v1_lemmy_user_posts,
	GET_v1_letterboxd_films_slug,
	GET_v1_letterboxd_members_popular,
	GET_v1_letterboxd_people_role_slug_films,
	GET_v1_letterboxd_users_username,
	GET_v1_letterboxd_users_username_activity,
	GET_v1_letterboxd_users_username_diary,
	GET_v1_letterboxd_users_username_films,
	GET_v1_letterboxd_users_username_films_slug_review,
	GET_v1_letterboxd_users_username_followers,
	GET_v1_letterboxd_users_username_following,
	GET_v1_letterboxd_users_username_lists,
	GET_v1_letterboxd_users_username_lists_slug,
	GET_v1_letterboxd_users_username_reviews,
	GET_v1_letterboxd_users_username_stats,
	GET_v1_letterboxd_users_username_tags,
	GET_v1_letterboxd_users_username_watchlist,
	GET_v1_linkedin_ad_library_ads,
	GET_v1_linkedin_ad_library_ads_search,
	GET_v1_linkedin_companies,
	GET_v1_linkedin_companies_posts,
	GET_v1_linkedin_jobs,
	GET_v1_linkedin_jobs_search,
	GET_v1_linkedin_organizations,
	GET_v1_linkedin_people_search,
	GET_v1_linkedin_posts,
	GET_v1_linkedin_posts_search,
	GET_v1_linkedin_posts_transcript,
	GET_v1_linkedin_profiles,
	GET_v1_linkedin_profiles_posts,
	GET_v1_linkme_profiles_handle,
	GET_v1_linktree_profiles_handle,
	GET_v1_lnk_bio_profiles,
	GET_v1_lnk_bio_profiles_handle,
	GET_v1_lnk_bio_profiles_handle_links,
	GET_v1_lnk_bio_profiles_handle_links_search,
	GET_v1_mastodon_directory,
	GET_v1_mastodon_hashtags_tag,
	GET_v1_mastodon_posts,
	GET_v1_mastodon_posts_batch,
	GET_v1_mastodon_posts_context,
	GET_v1_mastodon_posts_edits,
	GET_v1_mastodon_posts_reactions,
	GET_v1_mastodon_profiles_batch,
	GET_v1_mastodon_profiles_handle,
	GET_v1_mastodon_profiles_handle_collections,
	GET_v1_mastodon_profiles_handle_followers,
	GET_v1_mastodon_profiles_handle_following,
	GET_v1_mastodon_profiles_handle_posts,
	GET_v1_mastodon_search,
	GET_v1_mastodon_servers_host,
	GET_v1_mastodon_servers_host_activity,
	GET_v1_mastodon_servers_host_blocks,
	GET_v1_mastodon_servers_host_emojis,
	GET_v1_mastodon_servers_host_peers,
	GET_v1_mastodon_timelines_hashtags_tag,
	GET_v1_mastodon_timelines_public,
	GET_v1_mastodon_trends_hashtags,
	GET_v1_mastodon_trends_links,
	GET_v1_mastodon_trends_posts,
	GET_v1_medium_authors_username_posts,
	GET_v1_medium_discover_kind,
	GET_v1_medium_posts,
	GET_v1_medium_publications_slug_posts,
	GET_v1_medium_sitemap,
	GET_v1_medium_tags_tag_posts,
	GET_v1_monitors,
	POST_v1_monitors,
	GET_v1_monitors_sources,
	GET_v1_monitors_id,
	DELETE_v1_monitors_id,
	PATCH_v1_monitors_id,
	GET_v1_monitors_id_checks,
	GET_v1_monitors_id_events,
	POST_v1_monitors_id_trigger,
	GET_v1_myanimelist_anime_id,
	GET_v1_myanimelist_anime_id_characters,
	GET_v1_myanimelist_anime_id_episodes,
	GET_v1_myanimelist_anime_id_episodes_number,
	GET_v1_myanimelist_anime_id_pictures,
	GET_v1_myanimelist_anime_id_recommendations,
	GET_v1_myanimelist_anime_id_reviews,
	GET_v1_myanimelist_anime_id_statistics,
	GET_v1_myanimelist_anime_id_videos,
	GET_v1_myanimelist_characters_id,
	GET_v1_myanimelist_clubs_id,
	GET_v1_myanimelist_companies_id,
	GET_v1_myanimelist_featured,
	GET_v1_myanimelist_featured_id,
	GET_v1_myanimelist_forum_topics_id,
	GET_v1_myanimelist_genres_id_titles,
	GET_v1_myanimelist_manga_id,
	GET_v1_myanimelist_manga_id_characters,
	GET_v1_myanimelist_manga_id_pictures,
	GET_v1_myanimelist_manga_id_recommendations,
	GET_v1_myanimelist_manga_id_reviews,
	GET_v1_myanimelist_manga_id_statistics,
	GET_v1_myanimelist_news,
	GET_v1_myanimelist_news_id,
	GET_v1_myanimelist_people_id,
	GET_v1_myanimelist_search,
	GET_v1_myanimelist_seasons,
	GET_v1_myanimelist_seasons_year_season,
	GET_v1_myanimelist_stacks_id,
	GET_v1_myanimelist_suggest,
	GET_v1_myanimelist_top,
	GET_v1_myanimelist_users_username,
	GET_v1_myanimelist_users_username_activity,
	GET_v1_myanimelist_users_username_anime_list,
	GET_v1_myanimelist_users_username_manga_list,
	GET_v1_myanimelist_users_username_reviews,
	GET_v1_naver_blogs_blogId,
	GET_v1_naver_blogs_blogId_posts,
	GET_v1_naver_places_placeId,
	GET_v1_naver_places_placeId_rank,
	GET_v1_naver_places_placeId_reviews,
	GET_v1_naver_search_adult,
	GET_v1_naver_search_blogs,
	GET_v1_naver_search_brief,
	GET_v1_naver_search_cafes,
	GET_v1_naver_search_encyclopedia,
	GET_v1_naver_search_images,
	GET_v1_naver_search_kin,
	GET_v1_naver_search_news,
	GET_v1_naver_search_places,
	GET_v1_naver_search_typo,
	GET_v1_naver_search_web,
	GET_v1_naver_trends_search,
	GET_v1_naver_trends_shopping_categories,
	GET_v1_naver_trends_shopping_category,
	GET_v1_naver_trends_shopping_keywords,
	GET_v1_npm_org,
	GET_v1_npm_org_packages,
	GET_v1_npm_package,
	GET_v1_npm_package_advisories,
	GET_v1_npm_package_dependents,
	GET_v1_npm_package_details,
	GET_v1_npm_package_downloads,
	GET_v1_npm_package_downloads_versions,
	GET_v1_npm_package_provenance,
	GET_v1_npm_package_version,
	GET_v1_npm_package_versions,
	GET_v1_npm_packages_downloads,
	GET_v1_npm_packages_search,
	GET_v1_npm_registry_changes,
	GET_v1_npm_registry_packages,
	GET_v1_npm_registry_recent,
	GET_v1_npm_user,
	GET_v1_npm_user_packages,
	GET_v1_pillar_profiles_handle,
	GET_v1_pinterest_boards_pins,
	GET_v1_pinterest_pins,
	GET_v1_pinterest_profiles_handle,
	GET_v1_pinterest_profiles_handle_boards,
	GET_v1_pinterest_profiles_handle_pins,
	GET_v1_pinterest_search,
	GET_v1_pinterest_topics,
	GET_v1_polymarket_biggest_wins,
	GET_v1_polymarket_books,
	GET_v1_polymarket_events,
	GET_v1_polymarket_events_eventIdOrSlug,
	GET_v1_polymarket_events_eventIdOrSlug_annotations,
	GET_v1_polymarket_events_eventIdOrSlug_insights,
	GET_v1_polymarket_events_eventId_comments,
	GET_v1_polymarket_leaderboard,
	GET_v1_polymarket_markets,
	GET_v1_polymarket_markets_batch,
	GET_v1_polymarket_markets_conditionId_holders,
	GET_v1_polymarket_markets_conditionId_resolution,
	GET_v1_polymarket_markets_conditionId_stats,
	GET_v1_polymarket_markets_conditionId_trades,
	GET_v1_polymarket_markets_marketIdSlugOrConditionId,
	GET_v1_polymarket_movers,
	GET_v1_polymarket_perps_instruments,
	GET_v1_polymarket_perps_instruments_instrumentId_book,
	GET_v1_polymarket_perps_instruments_instrumentId_klines,
	GET_v1_polymarket_perps_instruments_instrumentId_trades,
	GET_v1_polymarket_perps_leaderboard,
	GET_v1_polymarket_perps_tickers,
	GET_v1_polymarket_prices,
	GET_v1_polymarket_search,
	GET_v1_polymarket_series,
	GET_v1_polymarket_series_idOrSlug,
	GET_v1_polymarket_sports,
	GET_v1_polymarket_tags,
	GET_v1_polymarket_tags_idOrSlug,
	GET_v1_polymarket_teams,
	GET_v1_polymarket_tokens_tokenId_price_history,
	GET_v1_polymarket_trades,
	GET_v1_polymarket_us_events,
	GET_v1_polymarket_us_events_idOrSlug,
	GET_v1_polymarket_us_markets_idOrSlug,
	GET_v1_polymarket_us_series,
	GET_v1_polymarket_users,
	GET_v1_polymarket_users_walletOrUsername,
	GET_v1_polymarket_users_wallet_activity,
	GET_v1_polymarket_users_wallet_pnl,
	GET_v1_polymarket_users_wallet_positions,
	GET_v1_polymarket_users_wallet_stats,
	GET_v1_product_hunt_categories_slug,
	GET_v1_product_hunt_launches,
	GET_v1_product_hunt_leaderboard,
	GET_v1_product_hunt_posts,
	GET_v1_product_hunt_posts_slug,
	GET_v1_product_hunt_posts_slug_comments,
	GET_v1_product_hunt_products_slug,
	GET_v1_product_hunt_products_slug_reviews,
	GET_v1_product_hunt_search,
	GET_v1_product_hunt_topics,
	GET_v1_product_hunt_topics_slug,
	GET_v1_product_hunt_topics_slug_posts,
	GET_v1_product_hunt_users_username,
	GET_v1_product_hunt_users_username_posts,
	POST_v1_query_search,
	POST_v1_query_suggest,
	POST_v1_query_validate,
	GET_v1_reddit_posts,
	GET_v1_reddit_posts_comments,
	GET_v1_reddit_posts_transcript,
	GET_v1_reddit_search,
	GET_v1_reddit_subreddits,
	GET_v1_reddit_subreddits_search,
	GET_v1_reddit_subreddits_subreddit_posts,
	GET_v1_rumble_channels_videos,
	GET_v1_rumble_search,
	GET_v1_rumble_videos,
	GET_v1_rumble_videos_comments,
	GET_v1_rumble_videos_transcript,
	GET_v1_saved_queries,
	POST_v1_saved_queries,
	GET_v1_saved_queries_stats_compare,
	GET_v1_saved_queries_id,
	DELETE_v1_saved_queries_id,
	PATCH_v1_saved_queries_id,
	GET_v1_saved_queries_id_exclusions,
	POST_v1_saved_queries_id_exclusions,
	GET_v1_saved_queries_id_matches,
	POST_v1_saved_queries_id_run,
	GET_v1_saved_queries_id_runs,
	GET_v1_saved_queries_id_sources,
	GET_v1_saved_queries_id_stats,
	GET_v1_sephora_brand_products,
	GET_v1_sephora_brands,
	GET_v1_sephora_categories,
	GET_v1_sephora_category,
	GET_v1_sephora_category_products,
	GET_v1_sephora_product,
	GET_v1_sephora_product_questions,
	GET_v1_sephora_product_reviews,
	GET_v1_sephora_search,
	GET_v1_sephora_search_suggestions,
	GET_v1_sephora_store,
	GET_v1_sephora_stores,
	GET_v1_shopify_blogs,
	GET_v1_shopify_blogs_blogHandle_articles,
	GET_v1_shopify_blogs_blogHandle_articles_handle,
	GET_v1_shopify_collections,
	GET_v1_shopify_collections_handle,
	GET_v1_shopify_collections_handle_products,
	GET_v1_shopify_pages,
	GET_v1_shopify_pages_handle,
	GET_v1_shopify_products,
	GET_v1_shopify_products_batch,
	GET_v1_shopify_products_handle,
	GET_v1_shopify_products_handle_availability,
	GET_v1_shopify_products_handle_metafields,
	GET_v1_shopify_products_handle_recommendations,
	GET_v1_shopify_products_handle_reviews,
	GET_v1_shopify_products_handle_reviews_summary,
	GET_v1_shopify_search,
	GET_v1_shopify_search_suggest,
	GET_v1_shopify_store,
	GET_v1_shopify_store_locations,
	GET_v1_shopify_store_menus_handle,
	GET_v1_shopify_store_policies,
	GET_v1_shopify_store_redirects,
	GET_v1_shopify_store_reviews,
	GET_v1_shopify_store_sitemap,
	GET_v1_snapchat_profiles_handle,
	GET_v1_snapchat_spotlights,
	GET_v1_snapchat_spotlights_comments,
	GET_v1_soundcloud_profiles_handle,
	GET_v1_soundcloud_profiles_handle_tracks,
	GET_v1_soundcloud_tracks,
	GET_v1_spotify_album,
	GET_v1_spotify_artist,
	GET_v1_spotify_playlist,
	GET_v1_spotify_podcast,
	GET_v1_spotify_podcast_episodes,
	GET_v1_spotify_search,
	GET_v1_spotify_track,
	GET_v1_stack_overflow_posts_comments,
	GET_v1_stack_overflow_posts_postId_citation,
	GET_v1_stack_overflow_posts_postId_comments,
	GET_v1_stack_overflow_posts_postId_revisions,
	GET_v1_stack_overflow_posts_postId_timeline,
	GET_v1_stack_overflow_questions,
	GET_v1_stack_overflow_questions_batch,
	GET_v1_stack_overflow_questions_search,
	GET_v1_stack_overflow_questions_title_search,
	GET_v1_stack_overflow_questions_questionId,
	GET_v1_stack_overflow_questions_questionId_answers,
	GET_v1_stack_overflow_sites,
	GET_v1_stack_overflow_tags,
	GET_v1_stack_overflow_tags_tag,
	GET_v1_stack_overflow_users_batch,
	GET_v1_stack_overflow_users_search,
	GET_v1_stack_overflow_users_memberId,
	GET_v1_stack_overflow_users_memberId_answers,
	GET_v1_stack_overflow_users_memberId_badges,
	GET_v1_stack_overflow_users_memberId_comments,
	GET_v1_stack_overflow_users_memberId_questions,
	GET_v1_stack_overflow_users_memberId_reputation,
	GET_v1_stack_overflow_users_memberId_tags,
	GET_v1_stan_store_creators,
	GET_v1_stan_store_creators_handle,
	GET_v1_stan_store_creators_handle_products,
	GET_v1_stan_store_creators_handle_products_slug,
	GET_v1_stan_store_creators_handle_products_slug_availability,
	GET_v1_steam_apps,
	GET_v1_steam_apps_browse,
	GET_v1_steam_apps_search,
	GET_v1_steam_apps_suggest,
	GET_v1_steam_apps_appId,
	GET_v1_steam_apps_appId_achievements,
	GET_v1_steam_apps_appId_community,
	GET_v1_steam_apps_appId_news,
	GET_v1_steam_apps_appId_players,
	GET_v1_steam_apps_appId_reviews,
	GET_v1_steam_apps_appId_reviews_histogram,
	GET_v1_steam_apps_appId_reviews_summary,
	GET_v1_steam_charts,
	GET_v1_steam_featured,
	GET_v1_steam_groups_name,
	GET_v1_steam_hardware_survey,
	GET_v1_steam_market_item,
	GET_v1_steam_market_items,
	GET_v1_steam_tags,
	GET_v1_substack_categories,
	GET_v1_substack_categories_categoryId_publications,
	GET_v1_substack_directory,
	GET_v1_substack_notes_explore,
	GET_v1_substack_notes_noteId,
	GET_v1_substack_notes_noteId_replies,
	GET_v1_substack_notes_noteId_restacks,
	GET_v1_substack_posts_post,
	GET_v1_substack_posts_post_comments,
	GET_v1_substack_posts_post_reactors,
	GET_v1_substack_posts_post_restackers,
	GET_v1_substack_profiles_handle,
	GET_v1_substack_profiles_handle_notes,
	GET_v1_substack_profiles_handle_posts,
	GET_v1_substack_profiles_handle_subscriptions,
	GET_v1_substack_publications_publication,
	GET_v1_substack_publications_publication_feed,
	GET_v1_substack_publications_publication_posts,
	GET_v1_substack_publications_publication_posts_bodies,
	GET_v1_substack_publications_publication_posts_index,
	GET_v1_substack_publications_publication_posts_search,
	GET_v1_substack_publications_publication_recommendations,
	GET_v1_substack_search,
	GET_v1_substack_search_podcasts,
	GET_v1_substack_search_profiles,
	GET_v1_substack_search_publications,
	GET_v1_telegram_channels_handle,
	GET_v1_telegram_channels_handle_posts,
	GET_v1_telegram_channels_handle_posts_postId,
	GET_v1_threads_posts,
	GET_v1_threads_profiles_handle,
	GET_v1_threads_profiles_handle_posts,
	GET_v1_threads_search,
	GET_v1_threads_users_search,
	GET_v1_tiktok_ad_library_ads,
	GET_v1_tiktok_ad_library_ads_search,
	GET_v1_tiktok_collections_videos,
	GET_v1_tiktok_feed_trending,
	GET_v1_tiktok_live,
	GET_v1_tiktok_music_clipId_videos,
	GET_v1_tiktok_products,
	GET_v1_tiktok_products_reviews,
	GET_v1_tiktok_profiles_handle,
	GET_v1_tiktok_profiles_handle_audience,
	GET_v1_tiktok_profiles_handle_engagement,
	GET_v1_tiktok_profiles_handle_followers,
	GET_v1_tiktok_profiles_handle_following,
	GET_v1_tiktok_profiles_handle_live,
	GET_v1_tiktok_profiles_handle_region,
	GET_v1_tiktok_profiles_handle_showcase_products,
	GET_v1_tiktok_profiles_handle_videos,
	GET_v1_tiktok_search,
	GET_v1_tiktok_search_hashtags,
	GET_v1_tiktok_search_suggestions,
	GET_v1_tiktok_search_top,
	GET_v1_tiktok_shop_products,
	GET_v1_tiktok_shop_products_search,
	GET_v1_tiktok_songs,
	GET_v1_tiktok_users_search,
	GET_v1_tiktok_videos,
	GET_v1_tiktok_videos_comments,
	GET_v1_tiktok_videos_comments_replies,
	GET_v1_tiktok_videos_download,
	GET_v1_tiktok_videos_transcript,
	GET_v1_tripadvisor_attractions,
	GET_v1_tripadvisor_attractions_types,
	GET_v1_tripadvisor_attractions_locationId,
	GET_v1_tripadvisor_attractions_locationId_reviews,
	GET_v1_tripadvisor_cruise_ships_locationId,
	GET_v1_tripadvisor_cruise_ships_locationId_reviews,
	GET_v1_tripadvisor_cruises,
	GET_v1_tripadvisor_hotels,
	GET_v1_tripadvisor_hotels_locationId,
	GET_v1_tripadvisor_hotels_locationId_reviews,
	GET_v1_tripadvisor_place,
	GET_v1_tripadvisor_places_locationId_reviews,
	GET_v1_tripadvisor_restaurants,
	GET_v1_tripadvisor_restaurants_locationId,
	GET_v1_tripadvisor_restaurants_locationId_reviews,
	GET_v1_tripadvisor_search,
	GET_v1_trustpilot_business,
	GET_v1_trustpilot_business_reviews,
	GET_v1_trustpilot_search,
	GET_v1_truthsocial_posts,
	GET_v1_truthsocial_profiles_handle,
	GET_v1_truthsocial_profiles_handle_posts,
	GET_v1_twitch_clips,
	GET_v1_twitch_clips_transcript,
	GET_v1_twitch_profiles_handle,
	GET_v1_twitch_profiles_handle_schedule,
	GET_v1_twitch_profiles_handle_videos,
	GET_v1_twitter_communities,
	GET_v1_twitter_communities_members,
	GET_v1_twitter_communities_search,
	GET_v1_twitter_communities_tweets,
	GET_v1_twitter_friendships,
	GET_v1_twitter_hashtags,
	GET_v1_twitter_lists,
	GET_v1_twitter_lists_followers,
	GET_v1_twitter_lists_members,
	GET_v1_twitter_lists_tweets,
	GET_v1_twitter_profiles,
	GET_v1_twitter_profiles_handle,
	GET_v1_twitter_profiles_handle_about,
	GET_v1_twitter_profiles_handle_followers,
	GET_v1_twitter_profiles_handle_followers_ids,
	GET_v1_twitter_profiles_handle_followers_verified,
	GET_v1_twitter_profiles_handle_following,
	GET_v1_twitter_profiles_handle_following_ids,
	GET_v1_twitter_profiles_handle_media,
	GET_v1_twitter_profiles_handle_subscriptions,
	GET_v1_twitter_profiles_handle_tweets,
	GET_v1_twitter_search,
	GET_v1_twitter_spaces,
	GET_v1_twitter_spaces_stream,
	GET_v1_twitter_tweets,
	GET_v1_twitter_tweets_batch,
	GET_v1_twitter_tweets_quotes,
	GET_v1_twitter_tweets_replies,
	GET_v1_twitter_tweets_retweets,
	GET_v1_twitter_tweets_transcript,
	GET_v1_vimeo_categories,
	GET_v1_vimeo_channels_search,
	GET_v1_vimeo_channels_channel,
	GET_v1_vimeo_channels_channel_subscribers,
	GET_v1_vimeo_channels_channel_videos,
	GET_v1_vimeo_groups_search,
	GET_v1_vimeo_groups_group,
	GET_v1_vimeo_groups_group_members,
	GET_v1_vimeo_groups_group_videos,
	GET_v1_vimeo_ondemand_slug,
	GET_v1_vimeo_showcases_showcaseId,
	GET_v1_vimeo_showcases_showcaseId_videos,
	GET_v1_vimeo_tags_tag_videos,
	GET_v1_vimeo_users_search,
	GET_v1_vimeo_users_user,
	GET_v1_vimeo_users_user_appearances,
	GET_v1_vimeo_users_user_channels,
	GET_v1_vimeo_users_user_followers,
	GET_v1_vimeo_users_user_following,
	GET_v1_vimeo_users_user_groups,
	GET_v1_vimeo_users_user_likes,
	GET_v1_vimeo_users_user_showcases,
	GET_v1_vimeo_users_user_videos,
	GET_v1_vimeo_videos_browse,
	GET_v1_vimeo_videos_search,
	GET_v1_vimeo_videos_videoId,
	GET_v1_vimeo_videos_videoId_captions,
	GET_v1_vimeo_videos_videoId_comments,
	GET_v1_vimeo_videos_videoId_credits,
	GET_v1_vimeo_videos_videoId_embed,
	GET_v1_vimeo_videos_videoId_likes,
	GET_v1_walmart_category_products,
	GET_v1_walmart_product,
	GET_v1_walmart_product_reviews,
	GET_v1_walmart_search,
	GET_v1_web_ask,
	GET_v1_web_crawl,
	POST_v1_web_extract,
	GET_v1_web_html,
	GET_v1_web_map,
	GET_v1_web_markdown,
	GET_v1_web_network,
	GET_v1_web_screenshot,
	GET_v1_web_search,
	GET_v1_web_seo,
	POST_v1_webhook_deliveries_id_redeliver,
	GET_v1_webhook_endpoints,
	POST_v1_webhook_endpoints,
	GET_v1_webhook_endpoints_id,
	DELETE_v1_webhook_endpoints_id,
	PATCH_v1_webhook_endpoints_id,
	GET_v1_webhook_endpoints_id_deliveries,
	POST_v1_webhook_endpoints_id_rotate_secret,
	POST_v1_webhook_endpoints_id_test,
	GET_v1_weibo_comments_commentId_replies,
	GET_v1_weibo_posts_postId,
	GET_v1_weibo_posts_postId_comments,
	GET_v1_weibo_profiles_profileId,
	GET_v1_weibo_profiles_profileId_posts,
	GET_v1_weibo_search_posts,
	GET_v1_weibo_search_profiles,
	GET_v1_weibo_trending,
	GET_v1_whoami,
	GET_v1_wikipedia_categories_title_members,
	GET_v1_wikipedia_feed,
	GET_v1_wikipedia_geosearch,
	GET_v1_wikipedia_logs,
	GET_v1_wikipedia_on_this_day,
	GET_v1_wikipedia_pages,
	GET_v1_wikipedia_pages_title,
	GET_v1_wikipedia_pages_title_backlinks,
	GET_v1_wikipedia_pages_title_content,
	GET_v1_wikipedia_pages_title_history_stats,
	GET_v1_wikipedia_pages_title_languages,
	GET_v1_wikipedia_pages_title_links,
	GET_v1_wikipedia_pages_title_media,
	GET_v1_wikipedia_pages_title_pageviews,
	GET_v1_wikipedia_pages_title_revisions,
	GET_v1_wikipedia_pageviews_site,
	GET_v1_wikipedia_pageviews_top,
	GET_v1_wikipedia_random,
	GET_v1_wikipedia_recent_changes,
	GET_v1_wikipedia_search,
	GET_v1_wikipedia_search_suggest,
	GET_v1_wikipedia_users_name,
	GET_v1_wikipedia_users_name_contributions,
	GET_v1_wikipedia_wikidata_entities_id,
	GET_v1_wikipedia_wikidata_query,
	GET_v1_wikipedia_wikidata_search,
	GET_v1_xiaohongshu_notes_noteId,
	GET_v1_xiaohongshu_notes_noteId_comments,
	GET_v1_xiaohongshu_profiles_profileId,
	GET_v1_xiaohongshu_profiles_profileId_notes,
	GET_v1_xing_jobs_search,
	GET_v1_xing_jobs_jobId,
	GET_v1_yahoo_finance_calendar,
	GET_v1_yahoo_finance_industries_industry,
	GET_v1_yahoo_finance_instruments_symbol,
	GET_v1_yahoo_finance_instruments_symbol_analyst,
	GET_v1_yahoo_finance_instruments_symbol_chart,
	GET_v1_yahoo_finance_instruments_symbol_earnings,
	GET_v1_yahoo_finance_instruments_symbol_filings,
	GET_v1_yahoo_finance_instruments_symbol_financials,
	GET_v1_yahoo_finance_instruments_symbol_fund,
	GET_v1_yahoo_finance_instruments_symbol_fundamentals,
	GET_v1_yahoo_finance_instruments_symbol_holders,
	GET_v1_yahoo_finance_instruments_symbol_insiders,
	GET_v1_yahoo_finance_instruments_symbol_insights,
	GET_v1_yahoo_finance_instruments_symbol_news,
	GET_v1_yahoo_finance_instruments_symbol_options,
	GET_v1_yahoo_finance_instruments_symbol_profile,
	GET_v1_yahoo_finance_instruments_symbol_related,
	GET_v1_yahoo_finance_instruments_symbol_statistics,
	GET_v1_yahoo_finance_instruments_symbol_transcripts,
	GET_v1_yahoo_finance_instruments_symbol_transcripts_eventId,
	GET_v1_yahoo_finance_lookup,
	GET_v1_yahoo_finance_markets,
	GET_v1_yahoo_finance_quotes,
	POST_v1_yahoo_finance_screener,
	GET_v1_yahoo_finance_screener_fields,
	GET_v1_yahoo_finance_screeners,
	GET_v1_yahoo_finance_screeners_screenerId,
	GET_v1_yahoo_finance_search,
	GET_v1_yahoo_finance_sectors_sector,
	GET_v1_yahoo_finance_trending,
	GET_v1_yelp_businesses_search,
	GET_v1_yelp_businesses_alias,
	GET_v1_yelp_businesses_alias_photos,
	GET_v1_yelp_businesses_alias_reviews,
	GET_v1_youtube_channel,
	GET_v1_youtube_channels_community_posts,
	GET_v1_youtube_channels_live_streams,
	GET_v1_youtube_channels_playlists,
	GET_v1_youtube_channels_search,
	GET_v1_youtube_channels_shorts,
	GET_v1_youtube_channels_videos,
	GET_v1_youtube_community_posts,
	GET_v1_youtube_playlists,
	GET_v1_youtube_search,
	GET_v1_youtube_search_hashtags,
	GET_v1_youtube_search_suggestions,
	GET_v1_youtube_shorts_trending,
	GET_v1_youtube_videos,
	GET_v1_youtube_videos_comments,
	GET_v1_youtube_videos_comments_analysis,
	GET_v1_youtube_videos_comments_replies,
	GET_v1_youtube_videos_sponsors,
	GET_v1_youtube_videos_transcript,
	GET_v2_instagram_audio_search,
	GET_v2_instagram_audio_audioId,
	GET_v2_instagram_audio_audioId_media,
	GET_v2_instagram_hashtags_search,
	GET_v2_instagram_hashtags_hashtag,
	GET_v2_instagram_hashtags_hashtag_media,
	GET_v2_instagram_highlights_highlightId,
	GET_v2_instagram_locations_search,
	GET_v2_instagram_locations_locationId,
	GET_v2_instagram_locations_locationId_media,
	GET_v2_instagram_media_media,
	GET_v2_instagram_media_media_comments,
	GET_v2_instagram_media_media_comments_commentId_likers,
	GET_v2_instagram_media_media_comments_commentId_replies,
	GET_v2_instagram_media_media_likers,
	GET_v2_instagram_media_media_transcript,
	GET_v2_instagram_profiles_search,
	GET_v2_instagram_profiles_profile,
	GET_v2_instagram_profiles_profile_engagement,
	GET_v2_instagram_profiles_profile_followers,
	GET_v2_instagram_profiles_profile_followers_search,
	GET_v2_instagram_profiles_profile_following,
	GET_v2_instagram_profiles_profile_following_search,
	GET_v2_instagram_profiles_profile_highlights,
	GET_v2_instagram_profiles_profile_media,
	GET_v2_instagram_profiles_profile_similar,
	GET_v2_instagram_profiles_profile_stories,
	GET_v2_instagram_reels_search,
	GET_v2_instagram_reels_trending,
	GET_v2_instagram_stories_storyId,
	GET_v2_instagram_topics_topic,
	GET_v2_linkedin_activities_activityId,
	GET_v2_linkedin_activities_activityId_comments,
	GET_v2_linkedin_activities_activityId_reactions,
	GET_v2_linkedin_comments_replies,
	GET_v2_linkedin_groups_groupId,
	GET_v2_linkedin_groups_groupId_posts,
	GET_v2_linkedin_jobs_batch,
	GET_v2_linkedin_jobs_search,
	GET_v2_linkedin_jobs_jobId,
	GET_v2_linkedin_jobs_jobId_hiring_team,
	GET_v2_linkedin_jobs_jobId_related_views,
	GET_v2_linkedin_jobs_jobId_similar,
	GET_v2_linkedin_locations_search,
	GET_v2_linkedin_organizations,
	GET_v2_linkedin_organizations_batch,
	GET_v2_linkedin_organizations_jobs,
	GET_v2_linkedin_organizations_resolve,
	GET_v2_linkedin_organizations_search,
	GET_v2_linkedin_organizations_organizationId_affiliated,
	GET_v2_linkedin_organizations_organizationId_headcount,
	GET_v2_linkedin_organizations_organizationId_insights,
	GET_v2_linkedin_organizations_organizationId_posts,
	GET_v2_linkedin_organizations_organizationId_similar,
	GET_v2_linkedin_people_resolve,
	GET_v2_linkedin_people_search,
	GET_v2_linkedin_people_entityId_comments,
	GET_v2_linkedin_people_entityId_employment_history,
	GET_v2_linkedin_people_entityId_interests,
	GET_v2_linkedin_people_entityId_posts,
	GET_v2_linkedin_people_entityId_reactions,
	GET_v2_linkedin_people_entityId_recommendations,
	GET_v2_linkedin_people_entityId_similar,
	GET_v2_linkedin_profiles,
	GET_v2_linkedin_profiles_batch,
	GET_v2_linkedin_profiles_contact,
	GET_v2_linkedin_profiles_email,
	GET_v2_linkedin_profiles_featured,
	GET_v2_linkedin_profiles_phones,
	GET_v2_linkedin_schools_search,
] as const;

export type SdkOperationRecord = (typeof sdkOperationList)[number];

export const sdkOperationByKey = {
	"GET /health": GET_health,
	"GET /v1/airbnb/listings/{listingId}": GET_v1_airbnb_listings_listingId,
	"GET /v1/airbnb/listings/{listingId}/availability":
		GET_v1_airbnb_listings_listingId_availability,
	"GET /v1/airbnb/listings/{listingId}/reviews":
		GET_v1_airbnb_listings_listingId_reviews,
	"GET /v1/airbnb/search": GET_v1_airbnb_search,
	"GET /v1/amazon/shop": GET_v1_amazon_shop,
	"GET /v1/apple-app-store/apps": GET_v1_apple_app_store_apps,
	"GET /v1/apple-app-store/apps/search": GET_v1_apple_app_store_apps_search,
	"GET /v1/apple-app-store/apps/{appId}": GET_v1_apple_app_store_apps_appId,
	"GET /v1/apple-app-store/apps/{appId}/details":
		GET_v1_apple_app_store_apps_appId_details,
	"GET /v1/apple-app-store/apps/{appId}/in-app-purchases":
		GET_v1_apple_app_store_apps_appId_in_app_purchases,
	"GET /v1/apple-app-store/apps/{appId}/reviews":
		GET_v1_apple_app_store_apps_appId_reviews,
	"GET /v1/apple-app-store/charts": GET_v1_apple_app_store_charts,
	"GET /v1/apple-app-store/developers/{developerId}":
		GET_v1_apple_app_store_developers_developerId,
	"GET /v1/apple-music/album": GET_v1_apple_music_album,
	"GET /v1/apple-music/artist": GET_v1_apple_music_artist,
	"GET /v1/apple-music/search": GET_v1_apple_music_search,
	"GET /v1/apple-music/track": GET_v1_apple_music_track,
	"POST /v1/ask": POST_v1_ask,
	"GET /v1/balance": GET_v1_balance,
	"GET /v1/behance/freelance-briefs": GET_v1_behance_freelance_briefs,
	"GET /v1/behance/freelance-briefs/{briefId}":
		GET_v1_behance_freelance_briefs_briefId,
	"GET /v1/behance/profiles/{username}": GET_v1_behance_profiles_username,
	"GET /v1/behance/profiles/{username}/projects":
		GET_v1_behance_profiles_username_projects,
	"GET /v1/behance/projects/featured": GET_v1_behance_projects_featured,
	"GET /v1/behance/projects/recent": GET_v1_behance_projects_recent,
	"GET /v1/behance/projects/{projectId}": GET_v1_behance_projects_projectId,
	"GET /v1/behance/tags": GET_v1_behance_tags,
	"GET /v1/behance/tags/{tag}": GET_v1_behance_tags_tag,
	"GET /v1/bing/rank": GET_v1_bing_rank,
	"GET /v1/bing/search": GET_v1_bing_search,
	"GET /v1/bing/search/suggest": GET_v1_bing_search_suggest,
	"GET /v1/bing/videos": GET_v1_bing_videos,
	"GET /v1/bluesky/posts": GET_v1_bluesky_posts,
	"GET /v1/bluesky/profiles/{handle}": GET_v1_bluesky_profiles_handle,
	"GET /v1/bluesky/profiles/{handle}/posts":
		GET_v1_bluesky_profiles_handle_posts,
	"GET /v1/booking/properties/{propertyId}/reviews":
		GET_v1_booking_properties_propertyId_reviews,
	"GET /v1/booking/property": GET_v1_booking_property,
	"GET /v1/booking/search": GET_v1_booking_search,
	"GET /v1/composites/brand-mentions": GET_v1_composites_brand_mentions,
	"GET /v1/composites/comments": GET_v1_composites_comments,
	"GET /v1/composites/creator-card": GET_v1_composites_creator_card,
	"GET /v1/composites/creator-search": GET_v1_composites_creator_search,
	"GET /v1/composites/creator-vet": GET_v1_composites_creator_vet,
	"GET /v1/composites/profile-everywhere": GET_v1_composites_profile_everywhere,
	"GET /v1/cosmos/collections": GET_v1_cosmos_collections,
	"GET /v1/cosmos/collections/posts": GET_v1_cosmos_collections_posts,
	"GET /v1/cosmos/posts": GET_v1_cosmos_posts,
	"GET /v1/cosmos/profiles/{handle}": GET_v1_cosmos_profiles_handle,
	"GET /v1/cosmos/profiles/{handle}/collections":
		GET_v1_cosmos_profiles_handle_collections,
	"GET /v1/cosmos/profiles/{handle}/posts": GET_v1_cosmos_profiles_handle_posts,
	"GET /v1/cosmos/search/posts": GET_v1_cosmos_search_posts,
	"GET /v1/dailymotion/categories/{categoryId}/videos":
		GET_v1_dailymotion_categories_categoryId_videos,
	"GET /v1/dailymotion/channels": GET_v1_dailymotion_channels,
	"GET /v1/dailymotion/feed/shorts": GET_v1_dailymotion_feed_shorts,
	"GET /v1/dailymotion/hashtags/{hashtag}/videos":
		GET_v1_dailymotion_hashtags_hashtag_videos,
	"GET /v1/dailymotion/playlists/{playlistId}":
		GET_v1_dailymotion_playlists_playlistId,
	"GET /v1/dailymotion/users/search": GET_v1_dailymotion_users_search,
	"GET /v1/dailymotion/users/{user}": GET_v1_dailymotion_users_user,
	"GET /v1/dailymotion/users/{user}/followers":
		GET_v1_dailymotion_users_user_followers,
	"GET /v1/dailymotion/users/{user}/following":
		GET_v1_dailymotion_users_user_following,
	"GET /v1/dailymotion/users/{user}/playlists":
		GET_v1_dailymotion_users_user_playlists,
	"GET /v1/dailymotion/users/{user}/videos":
		GET_v1_dailymotion_users_user_videos,
	"GET /v1/dailymotion/videos/search": GET_v1_dailymotion_videos_search,
	"GET /v1/dailymotion/videos/{videoId}": GET_v1_dailymotion_videos_videoId,
	"GET /v1/dailymotion/videos/{videoId}/comments":
		GET_v1_dailymotion_videos_videoId_comments,
	"GET /v1/dailymotion/videos/{videoId}/comments/{commentId}/replies":
		GET_v1_dailymotion_videos_videoId_comments_commentId_replies,
	"GET /v1/dailymotion/videos/{videoId}/related":
		GET_v1_dailymotion_videos_videoId_related,
	"GET /v1/dailymotion/videos/{videoId}/subtitles":
		GET_v1_dailymotion_videos_videoId_subtitles,
	"GET /v1/dailymotion/videos/{videoId}/transcript":
		GET_v1_dailymotion_videos_videoId_transcript,
	"GET /v1/deezer/albums": GET_v1_deezer_albums,
	"GET /v1/deezer/albums/upc/{upc}": GET_v1_deezer_albums_upc_upc,
	"GET /v1/deezer/albums/{albumId}": GET_v1_deezer_albums_albumId,
	"GET /v1/deezer/artists": GET_v1_deezer_artists,
	"GET /v1/deezer/artists/{artistId}": GET_v1_deezer_artists_artistId,
	"GET /v1/deezer/artists/{artistId}/albums":
		GET_v1_deezer_artists_artistId_albums,
	"GET /v1/deezer/artists/{artistId}/events":
		GET_v1_deezer_artists_artistId_events,
	"GET /v1/deezer/artists/{artistId}/mix": GET_v1_deezer_artists_artistId_mix,
	"GET /v1/deezer/artists/{artistId}/playlists":
		GET_v1_deezer_artists_artistId_playlists,
	"GET /v1/deezer/artists/{artistId}/related":
		GET_v1_deezer_artists_artistId_related,
	"GET /v1/deezer/artists/{artistId}/top-tracks":
		GET_v1_deezer_artists_artistId_top_tracks,
	"GET /v1/deezer/charts": GET_v1_deezer_charts,
	"GET /v1/deezer/episodes/{episodeId}": GET_v1_deezer_episodes_episodeId,
	"GET /v1/deezer/events": GET_v1_deezer_events,
	"GET /v1/deezer/events/{eventId}": GET_v1_deezer_events_eventId,
	"GET /v1/deezer/genres": GET_v1_deezer_genres,
	"GET /v1/deezer/genres/{genreId}/artists":
		GET_v1_deezer_genres_genreId_artists,
	"GET /v1/deezer/oembed": GET_v1_deezer_oembed,
	"GET /v1/deezer/pages": GET_v1_deezer_pages,
	"GET /v1/deezer/playlists": GET_v1_deezer_playlists,
	"GET /v1/deezer/playlists/{playlistId}": GET_v1_deezer_playlists_playlistId,
	"GET /v1/deezer/playlists/{playlistId}/tracks":
		GET_v1_deezer_playlists_playlistId_tracks,
	"GET /v1/deezer/radios": GET_v1_deezer_radios,
	"GET /v1/deezer/radios/{radioId}/tracks": GET_v1_deezer_radios_radioId_tracks,
	"GET /v1/deezer/search": GET_v1_deezer_search,
	"GET /v1/deezer/shows/{showId}": GET_v1_deezer_shows_showId,
	"GET /v1/deezer/shows/{showId}/episodes": GET_v1_deezer_shows_showId_episodes,
	"GET /v1/deezer/stations/{stationId}": GET_v1_deezer_stations_stationId,
	"GET /v1/deezer/tracks": GET_v1_deezer_tracks,
	"GET /v1/deezer/tracks/isrc/{isrc}": GET_v1_deezer_tracks_isrc_isrc,
	"GET /v1/deezer/tracks/{trackId}": GET_v1_deezer_tracks_trackId,
	"GET /v1/deezer/tracks/{trackId}/lyrics": GET_v1_deezer_tracks_trackId_lyrics,
	"GET /v1/deezer/users/{userId}": GET_v1_deezer_users_userId,
	"GET /v1/deezer/users/{userId}/connections":
		GET_v1_deezer_users_userId_connections,
	"GET /v1/deezer/users/{userId}/library": GET_v1_deezer_users_userId_library,
	"GET /v1/deezer/users/{userId}/playlists":
		GET_v1_deezer_users_userId_playlists,
	"GET /v1/dev-to/article": GET_v1_dev_to_article,
	"GET /v1/dev-to/article/comments": GET_v1_dev_to_article_comments,
	"GET /v1/dev-to/article/details": GET_v1_dev_to_article_details,
	"GET /v1/dev-to/articles": GET_v1_dev_to_articles,
	"GET /v1/dev-to/articles/search": GET_v1_dev_to_articles_search,
	"GET /v1/dev-to/comment": GET_v1_dev_to_comment,
	"GET /v1/dev-to/communities": GET_v1_dev_to_communities,
	"GET /v1/dev-to/events": GET_v1_dev_to_events,
	"GET /v1/dev-to/feed": GET_v1_dev_to_feed,
	"GET /v1/dev-to/organization": GET_v1_dev_to_organization,
	"GET /v1/dev-to/organization/members": GET_v1_dev_to_organization_members,
	"GET /v1/dev-to/organizations": GET_v1_dev_to_organizations,
	"GET /v1/dev-to/podcast/episode": GET_v1_dev_to_podcast_episode,
	"GET /v1/dev-to/podcast/episodes": GET_v1_dev_to_podcast_episodes,
	"GET /v1/dev-to/tag": GET_v1_dev_to_tag,
	"GET /v1/dev-to/tags": GET_v1_dev_to_tags,
	"GET /v1/dev-to/trend": GET_v1_dev_to_trend,
	"GET /v1/dev-to/trends": GET_v1_dev_to_trends,
	"GET /v1/dev-to/user": GET_v1_dev_to_user,
	"GET /v1/dev-to/user/profile": GET_v1_dev_to_user_profile,
	"GET /v1/dev-to/videos": GET_v1_dev_to_videos,
	"GET /v1/discord/announcement-channels/{channelId}":
		GET_v1_discord_announcement_channels_channelId,
	"GET /v1/discord/announcement-channels/{channelId}/posts/{messageId}":
		GET_v1_discord_announcement_channels_channelId_posts_messageId,
	"GET /v1/discord/announcements/index": GET_v1_discord_announcements_index,
	"GET /v1/discord/applications/collections":
		GET_v1_discord_applications_collections,
	"GET /v1/discord/applications/index": GET_v1_discord_applications_index,
	"GET /v1/discord/applications/{applicationId}":
		GET_v1_discord_applications_applicationId,
	"GET /v1/discord/applications/{applicationId}/similar":
		GET_v1_discord_applications_applicationId_similar,
	"GET /v1/discord/games/index": GET_v1_discord_games_index,
	"GET /v1/discord/games/trending": GET_v1_discord_games_trending,
	"GET /v1/discord/games/{applicationId}": GET_v1_discord_games_applicationId,
	"GET /v1/discord/invites/{code}": GET_v1_discord_invites_code,
	"GET /v1/discord/servers": GET_v1_discord_servers,
	"GET /v1/discord/servers/index": GET_v1_discord_servers_index,
	"GET /v1/discord/servers/search": GET_v1_discord_servers_search,
	"GET /v1/discord/servers/{serverId}": GET_v1_discord_servers_serverId,
	"GET /v1/discord/servers/{serverId}/widget":
		GET_v1_discord_servers_serverId_widget,
	"GET /v1/discord/templates/{code}": GET_v1_discord_templates_code,
	"GET /v1/douyin/profiles/{secUid}": GET_v1_douyin_profiles_secUid,
	"GET /v1/douyin/profiles/{secUid}/videos":
		GET_v1_douyin_profiles_secUid_videos,
	"GET /v1/douyin/trending": GET_v1_douyin_trending,
	"GET /v1/douyin/videos": GET_v1_douyin_videos,
	"GET /v1/douyin/videos/comments": GET_v1_douyin_videos_comments,
	"GET /v1/dribbble/briefs": GET_v1_dribbble_briefs,
	"GET /v1/dribbble/briefs/{briefId}": GET_v1_dribbble_briefs_briefId,
	"GET /v1/dribbble/designers/search": GET_v1_dribbble_designers_search,
	"GET /v1/dribbble/jobs/search": GET_v1_dribbble_jobs_search,
	"GET /v1/dribbble/jobs/{jobId}": GET_v1_dribbble_jobs_jobId,
	"GET /v1/dribbble/profiles/{handle}": GET_v1_dribbble_profiles_handle,
	"GET /v1/dribbble/profiles/{handle}/articles":
		GET_v1_dribbble_profiles_handle_articles,
	"GET /v1/dribbble/profiles/{handle}/collections":
		GET_v1_dribbble_profiles_handle_collections,
	"GET /v1/dribbble/profiles/{handle}/collections/{collectionId}":
		GET_v1_dribbble_profiles_handle_collections_collectionId,
	"GET /v1/dribbble/profiles/{handle}/members":
		GET_v1_dribbble_profiles_handle_members,
	"GET /v1/dribbble/profiles/{handle}/reviews":
		GET_v1_dribbble_profiles_handle_reviews,
	"GET /v1/dribbble/profiles/{handle}/services":
		GET_v1_dribbble_profiles_handle_services,
	"GET /v1/dribbble/profiles/{handle}/shots":
		GET_v1_dribbble_profiles_handle_shots,
	"GET /v1/dribbble/services/search": GET_v1_dribbble_services_search,
	"GET /v1/dribbble/services/{serviceId}": GET_v1_dribbble_services_serviceId,
	"GET /v1/dribbble/stories": GET_v1_dribbble_stories,
	"GET /v1/dribbble/stories/{slug}": GET_v1_dribbble_stories_slug,
	"GET /v1/duckduckgo/images": GET_v1_duckduckgo_images,
	"GET /v1/duckduckgo/instant-answer": GET_v1_duckduckgo_instant_answer,
	"GET /v1/duckduckgo/news": GET_v1_duckduckgo_news,
	"GET /v1/duckduckgo/rank": GET_v1_duckduckgo_rank,
	"GET /v1/duckduckgo/search": GET_v1_duckduckgo_search,
	"GET /v1/duckduckgo/search/suggest": GET_v1_duckduckgo_search_suggest,
	"GET /v1/duckduckgo/videos": GET_v1_duckduckgo_videos,
	"GET /v1/economy/consumer-spend": GET_v1_economy_consumer_spend,
	"GET /v1/economy/government-contracts": GET_v1_economy_government_contracts,
	"GET /v1/economy/government-spend": GET_v1_economy_government_spend,
	"GET /v1/economy/imports": GET_v1_economy_imports,
	"GET /v1/economy/tourism-spend": GET_v1_economy_tourism_spend,
	"GET /v1/etsy/listing": GET_v1_etsy_listing,
	"GET /v1/etsy/listing/similar": GET_v1_etsy_listing_similar,
	"GET /v1/etsy/search/suggestions": GET_v1_etsy_search_suggestions,
	"GET /v1/etsy/shop/listings": GET_v1_etsy_shop_listings,
	"GET /v1/facebook/ad-library/ads": GET_v1_facebook_ad_library_ads,
	"GET /v1/facebook/ad-library/ads/search":
		GET_v1_facebook_ad_library_ads_search,
	"GET /v1/facebook/ad-library/companies/ads":
		GET_v1_facebook_ad_library_companies_ads,
	"GET /v1/facebook/ad-library/companies/search":
		GET_v1_facebook_ad_library_companies_search,
	"GET /v1/facebook/events": GET_v1_facebook_events,
	"GET /v1/facebook/events/details": GET_v1_facebook_events_details,
	"GET /v1/facebook/events/search": GET_v1_facebook_events_search,
	"GET /v1/facebook/groups": GET_v1_facebook_groups,
	"GET /v1/facebook/groups/posts": GET_v1_facebook_groups_posts,
	"GET /v1/facebook/marketplace/items": GET_v1_facebook_marketplace_items,
	"GET /v1/facebook/marketplace/locations/search":
		GET_v1_facebook_marketplace_locations_search,
	"GET /v1/facebook/marketplace/search": GET_v1_facebook_marketplace_search,
	"GET /v1/facebook/posts": GET_v1_facebook_posts,
	"GET /v1/facebook/posts/comments": GET_v1_facebook_posts_comments,
	"GET /v1/facebook/posts/comments/replies":
		GET_v1_facebook_posts_comments_replies,
	"GET /v1/facebook/posts/transcript": GET_v1_facebook_posts_transcript,
	"GET /v1/facebook/profiles": GET_v1_facebook_profiles,
	"GET /v1/facebook/profiles/events": GET_v1_facebook_profiles_events,
	"GET /v1/facebook/profiles/photos": GET_v1_facebook_profiles_photos,
	"GET /v1/facebook/profiles/posts": GET_v1_facebook_profiles_posts,
	"GET /v1/facebook/profiles/reels": GET_v1_facebook_profiles_reels,
	"GET /v1/facebook/videos/search": GET_v1_facebook_videos_search,
	"GET /v1/fandom/wikis/{wiki}": GET_v1_fandom_wikis_wiki,
	"GET /v1/fandom/wikis/{wiki}/activity": GET_v1_fandom_wikis_wiki_activity,
	"GET /v1/fandom/wikis/{wiki}/article-comments":
		GET_v1_fandom_wikis_wiki_article_comments,
	"GET /v1/fandom/wikis/{wiki}/category-members":
		GET_v1_fandom_wikis_wiki_category_members,
	"GET /v1/fandom/wikis/{wiki}/discussions":
		GET_v1_fandom_wikis_wiki_discussions,
	"GET /v1/fandom/wikis/{wiki}/discussions/{threadId}":
		GET_v1_fandom_wikis_wiki_discussions_threadId,
	"GET /v1/fandom/wikis/{wiki}/page": GET_v1_fandom_wikis_wiki_page,
	"GET /v1/fandom/wikis/{wiki}/pages": GET_v1_fandom_wikis_wiki_pages,
	"GET /v1/fandom/wikis/{wiki}/recent-changes":
		GET_v1_fandom_wikis_wiki_recent_changes,
	"GET /v1/fandom/wikis/{wiki}/search": GET_v1_fandom_wikis_wiki_search,
	"GET /v1/flickr/albums/{albumId}": GET_v1_flickr_albums_albumId,
	"GET /v1/flickr/commons/institutions": GET_v1_flickr_commons_institutions,
	"GET /v1/flickr/explore": GET_v1_flickr_explore,
	"GET /v1/flickr/galleries/{galleryId}": GET_v1_flickr_galleries_galleryId,
	"GET /v1/flickr/galleries/{galleryId}/comments":
		GET_v1_flickr_galleries_galleryId_comments,
	"GET /v1/flickr/groups/search": GET_v1_flickr_groups_search,
	"GET /v1/flickr/groups/{groupId}": GET_v1_flickr_groups_groupId,
	"GET /v1/flickr/groups/{groupId}/discussions":
		GET_v1_flickr_groups_groupId_discussions,
	"GET /v1/flickr/groups/{groupId}/discussions/{topicId}/replies":
		GET_v1_flickr_groups_groupId_discussions_topicId_replies,
	"GET /v1/flickr/groups/{groupId}/photos": GET_v1_flickr_groups_groupId_photos,
	"GET /v1/flickr/photos/latest": GET_v1_flickr_photos_latest,
	"GET /v1/flickr/photos/search": GET_v1_flickr_photos_search,
	"GET /v1/flickr/photos/{photoId}": GET_v1_flickr_photos_photoId,
	"GET /v1/flickr/photos/{photoId}/comments":
		GET_v1_flickr_photos_photoId_comments,
	"GET /v1/flickr/photos/{photoId}/contexts":
		GET_v1_flickr_photos_photoId_contexts,
	"GET /v1/flickr/photos/{photoId}/exif": GET_v1_flickr_photos_photoId_exif,
	"GET /v1/flickr/photos/{photoId}/favorites":
		GET_v1_flickr_photos_photoId_favorites,
	"GET /v1/flickr/tags/trending": GET_v1_flickr_tags_trending,
	"GET /v1/flickr/tags/{tag}/photos": GET_v1_flickr_tags_tag_photos,
	"GET /v1/flickr/tags/{tag}/related": GET_v1_flickr_tags_tag_related,
	"GET /v1/flickr/users/search": GET_v1_flickr_users_search,
	"GET /v1/flickr/users/{userId}": GET_v1_flickr_users_userId,
	"GET /v1/flickr/users/{userId}/albums": GET_v1_flickr_users_userId_albums,
	"GET /v1/flickr/users/{userId}/favorites":
		GET_v1_flickr_users_userId_favorites,
	"GET /v1/flickr/users/{userId}/following":
		GET_v1_flickr_users_userId_following,
	"GET /v1/flickr/users/{userId}/galleries":
		GET_v1_flickr_users_userId_galleries,
	"GET /v1/flickr/users/{userId}/groups": GET_v1_flickr_users_userId_groups,
	"GET /v1/flickr/users/{userId}/photos": GET_v1_flickr_users_userId_photos,
	"GET /v1/flickr/users/{userId}/photos-of":
		GET_v1_flickr_users_userId_photos_of,
	"GET /v1/flickr/users/{userId}/photos/search":
		GET_v1_flickr_users_userId_photos_search,
	"GET /v1/flickr/users/{userId}/tags": GET_v1_flickr_users_userId_tags,
	"GET /v1/g2/categories": GET_v1_g2_categories,
	"GET /v1/g2/categories/{slug}": GET_v1_g2_categories_slug,
	"GET /v1/g2/products": GET_v1_g2_products,
	"GET /v1/g2/products/{slug}": GET_v1_g2_products_slug,
	"GET /v1/g2/products/{slug}/reviews": GET_v1_g2_products_slug_reviews,
	"GET /v1/g2/sellers/{slug}": GET_v1_g2_sellers_slug,
	"GET /v1/g2/sellers/{slug}/products": GET_v1_g2_sellers_slug_products,
	"GET /v1/gab/posts": GET_v1_gab_posts,
	"GET /v1/gab/posts/comments": GET_v1_gab_posts_comments,
	"GET /v1/gab/profiles/{handle}": GET_v1_gab_profiles_handle,
	"GET /v1/gab/profiles/{handle}/posts": GET_v1_gab_profiles_handle_posts,
	"GET /v1/gab/search/groups": GET_v1_gab_search_groups,
	"GET /v1/gab/search/posts": GET_v1_gab_search_posts,
	"GET /v1/gab/search/profiles": GET_v1_gab_search_profiles,
	"GET /v1/github/profiles/{handle}": GET_v1_github_profiles_handle,
	"GET /v1/github/profiles/{handle}/activity":
		GET_v1_github_profiles_handle_activity,
	"GET /v1/github/profiles/{handle}/contributions":
		GET_v1_github_profiles_handle_contributions,
	"GET /v1/github/profiles/{handle}/followers":
		GET_v1_github_profiles_handle_followers,
	"GET /v1/github/profiles/{handle}/following":
		GET_v1_github_profiles_handle_following,
	"GET /v1/github/profiles/{handle}/pull-requests":
		GET_v1_github_profiles_handle_pull_requests,
	"GET /v1/github/profiles/{handle}/repositories":
		GET_v1_github_profiles_handle_repositories,
	"GET /v1/github/repositories": GET_v1_github_repositories,
	"GET /v1/github/trending/developers": GET_v1_github_trending_developers,
	"GET /v1/github/trending/repositories": GET_v1_github_trending_repositories,
	"GET /v1/goodreads/authors/{authorId}": GET_v1_goodreads_authors_authorId,
	"GET /v1/goodreads/authors/{authorId}/books":
		GET_v1_goodreads_authors_authorId_books,
	"GET /v1/goodreads/books/{bookId}": GET_v1_goodreads_books_bookId,
	"GET /v1/goodreads/books/{bookId}/editions":
		GET_v1_goodreads_books_bookId_editions,
	"GET /v1/goodreads/books/{bookId}/reviews":
		GET_v1_goodreads_books_bookId_reviews,
	"GET /v1/goodreads/lists": GET_v1_goodreads_lists,
	"GET /v1/goodreads/lists/{listId}": GET_v1_goodreads_lists_listId,
	"GET /v1/goodreads/quotes": GET_v1_goodreads_quotes,
	"GET /v1/goodreads/reviews/comments": GET_v1_goodreads_reviews_comments,
	"GET /v1/goodreads/search": GET_v1_goodreads_search,
	"GET /v1/goodreads/series/{seriesId}": GET_v1_goodreads_series_seriesId,
	"GET /v1/google-news/articles/resolve": GET_v1_google_news_articles_resolve,
	"GET /v1/google-news/headlines": GET_v1_google_news_headlines,
	"GET /v1/google-news/home": GET_v1_google_news_home,
	"GET /v1/google-news/publishers/{publicationId}":
		GET_v1_google_news_publishers_publicationId,
	"GET /v1/google-news/search": GET_v1_google_news_search,
	"GET /v1/google-news/sections": GET_v1_google_news_sections,
	"GET /v1/google-news/stories/{storyId}": GET_v1_google_news_stories_storyId,
	"GET /v1/google-news/suggest": GET_v1_google_news_suggest,
	"GET /v1/google-news/top-stories": GET_v1_google_news_top_stories,
	"GET /v1/google-news/topics/resolve": GET_v1_google_news_topics_resolve,
	"GET /v1/google-news/topics/{topicId}": GET_v1_google_news_topics_topicId,
	"GET /v1/google-play/apps/search": GET_v1_google_play_apps_search,
	"GET /v1/google-play/apps/{appId}": GET_v1_google_play_apps_appId,
	"GET /v1/google-play/apps/{appId}/reviews":
		GET_v1_google_play_apps_appId_reviews,
	"GET /v1/google-play/categories": GET_v1_google_play_categories,
	"GET /v1/google-play/charts": GET_v1_google_play_charts,
	"GET /v1/google-play/developers/{developerId}":
		GET_v1_google_play_developers_developerId,
	"GET /v1/google-play/languages": GET_v1_google_play_languages,
	"GET /v1/google-play/storefronts": GET_v1_google_play_storefronts,
	"GET /v1/google-play/suggestions": GET_v1_google_play_suggestions,
	"GET /v1/google-shopping/product": GET_v1_google_shopping_product,
	"GET /v1/google-shopping/product/price-history":
		GET_v1_google_shopping_product_price_history,
	"GET /v1/google-shopping/product/reviews":
		GET_v1_google_shopping_product_reviews,
	"GET /v1/google-shopping/product/sellers":
		GET_v1_google_shopping_product_sellers,
	"GET /v1/google-shopping/search": GET_v1_google_shopping_search,
	"GET /v1/google-trends/categories": GET_v1_google_trends_categories,
	"GET /v1/google-trends/geos": GET_v1_google_trends_geos,
	"GET /v1/google-trends/interest-by-region":
		GET_v1_google_trends_interest_by_region,
	"GET /v1/google-trends/interest-over-time":
		GET_v1_google_trends_interest_over_time,
	"GET /v1/google-trends/related-queries": GET_v1_google_trends_related_queries,
	"GET /v1/google-trends/report": GET_v1_google_trends_report,
	"GET /v1/google-trends/suggestions": GET_v1_google_trends_suggestions,
	"GET /v1/google-trends/trending": GET_v1_google_trends_trending,
	"GET /v1/google-trends/trending/headlines":
		GET_v1_google_trends_trending_headlines,
	"GET /v1/google/ad-library/ads": GET_v1_google_ad_library_ads,
	"GET /v1/google/ad-library/advertisers/search":
		GET_v1_google_ad_library_advertisers_search,
	"GET /v1/google/ad-library/companies/ads":
		GET_v1_google_ad_library_companies_ads,
	"GET /v1/gumroad/categories": GET_v1_gumroad_categories,
	"GET /v1/gumroad/creator": GET_v1_gumroad_creator,
	"GET /v1/gumroad/creator/posts": GET_v1_gumroad_creator_posts,
	"GET /v1/gumroad/creator/products": GET_v1_gumroad_creator_products,
	"GET /v1/gumroad/post": GET_v1_gumroad_post,
	"GET /v1/gumroad/post/comments": GET_v1_gumroad_post_comments,
	"GET /v1/gumroad/product": GET_v1_gumroad_product,
	"GET /v1/gumroad/product/call-slots": GET_v1_gumroad_product_call_slots,
	"GET /v1/gumroad/product/details": GET_v1_gumroad_product_details,
	"GET /v1/gumroad/product/related": GET_v1_gumroad_product_related,
	"GET /v1/gumroad/product/reviews": GET_v1_gumroad_product_reviews,
	"GET /v1/gumroad/search": GET_v1_gumroad_search,
	"GET /v1/gumroad/search/suggestions": GET_v1_gumroad_search_suggestions,
	"GET /v1/gumroad/tags": GET_v1_gumroad_tags,
	"GET /v1/gumroad/wishlist": GET_v1_gumroad_wishlist,
	"GET /v1/gumroad/wishlist/items": GET_v1_gumroad_wishlist_items,
	"GET /v1/gumtree/categories": GET_v1_gumtree_categories,
	"GET /v1/gumtree/filters": GET_v1_gumtree_filters,
	"GET /v1/gumtree/listings/{listingId}": GET_v1_gumtree_listings_listingId,
	"GET /v1/gumtree/listings/{listingId}/similar":
		GET_v1_gumtree_listings_listingId_similar,
	"GET /v1/gumtree/locations": GET_v1_gumtree_locations,
	"GET /v1/gumtree/locations/children": GET_v1_gumtree_locations_children,
	"GET /v1/gumtree/search": GET_v1_gumtree_search,
	"GET /v1/gumtree/search/suggestions": GET_v1_gumtree_search_suggestions,
	"GET /v1/gumtree/sellers/{sellerId}": GET_v1_gumtree_sellers_sellerId,
	"GET /v1/gumtree/sellers/{sellerId}/listings":
		GET_v1_gumtree_sellers_sellerId_listings,
	"GET /v1/gumtree/trending": GET_v1_gumtree_trending,
	"GET /v1/hackernews/comments/{id}/context":
		GET_v1_hackernews_comments_id_context,
	"GET /v1/hackernews/feeds/{feed}": GET_v1_hackernews_feeds_feed,
	"GET /v1/hackernews/items/{id}": GET_v1_hackernews_items_id,
	"GET /v1/hackernews/jobs/who-is-hiring": GET_v1_hackernews_jobs_who_is_hiring,
	"GET /v1/hackernews/maxitem": GET_v1_hackernews_maxitem,
	"GET /v1/hackernews/search": GET_v1_hackernews_search,
	"GET /v1/hackernews/stories/{id}": GET_v1_hackernews_stories_id,
	"GET /v1/hackernews/stories/{id}/comments":
		GET_v1_hackernews_stories_id_comments,
	"GET /v1/hackernews/updates": GET_v1_hackernews_updates,
	"GET /v1/hackernews/users/{username}": GET_v1_hackernews_users_username,
	"GET /v1/hackernews/users/{username}/comments":
		GET_v1_hackernews_users_username_comments,
	"GET /v1/hackernews/users/{username}/favorites":
		GET_v1_hackernews_users_username_favorites,
	"GET /v1/hackernews/users/{username}/submissions":
		GET_v1_hackernews_users_username_submissions,
	"GET /v1/hm/categories": GET_v1_hm_categories,
	"GET /v1/hm/countries": GET_v1_hm_countries,
	"GET /v1/hm/products/{id}": GET_v1_hm_products_id,
	"GET /v1/hm/products/{id}/reviews": GET_v1_hm_products_id_reviews,
	"GET /v1/hm/products/{id}/suppliers": GET_v1_hm_products_id_suppliers,
	"GET /v1/hm/search": GET_v1_hm_search,
	"GET /v1/hm/search/suggest": GET_v1_hm_search_suggest,
	"GET /v1/hm/stores": GET_v1_hm_stores,
	"GET /v1/home-depot/product": GET_v1_home_depot_product,
	"GET /v1/home-depot/product/questions": GET_v1_home_depot_product_questions,
	"GET /v1/home-depot/product/reviews": GET_v1_home_depot_product_reviews,
	"GET /v1/home-depot/search": GET_v1_home_depot_search,
	"GET /v1/home-depot/stores": GET_v1_home_depot_stores,
	"GET /v1/hugging-face/accounts/{name}": GET_v1_hugging_face_accounts_name,
	"GET /v1/hugging-face/accounts/{name}/activity":
		GET_v1_hugging_face_accounts_name_activity,
	"GET /v1/hugging-face/accounts/{name}/buckets":
		GET_v1_hugging_face_accounts_name_buckets,
	"GET /v1/hugging-face/accounts/{name}/followers":
		GET_v1_hugging_face_accounts_name_followers,
	"GET /v1/hugging-face/accounts/{name}/profile":
		GET_v1_hugging_face_accounts_name_profile,
	"GET /v1/hugging-face/accounts/{name}/repos":
		GET_v1_hugging_face_accounts_name_repos,
	"GET /v1/hugging-face/blog/posts": GET_v1_hugging_face_blog_posts,
	"GET /v1/hugging-face/changes": GET_v1_hugging_face_changes,
	"GET /v1/hugging-face/collections": GET_v1_hugging_face_collections,
	"GET /v1/hugging-face/collections/{owner}/{slug}":
		GET_v1_hugging_face_collections_owner_slug,
	"GET /v1/hugging-face/datasets": GET_v1_hugging_face_datasets,
	"GET /v1/hugging-face/datasets/{owner}/{name}":
		GET_v1_hugging_face_datasets_owner_name,
	"GET /v1/hugging-face/datasets/{owner}/{name}/rows":
		GET_v1_hugging_face_datasets_owner_name_rows,
	"GET /v1/hugging-face/datasets/{owner}/{name}/statistics":
		GET_v1_hugging_face_datasets_owner_name_statistics,
	"GET /v1/hugging-face/datasets/{owner}/{name}/viewer":
		GET_v1_hugging_face_datasets_owner_name_viewer,
	"GET /v1/hugging-face/inference-providers/models":
		GET_v1_hugging_face_inference_providers_models,
	"GET /v1/hugging-face/kernels": GET_v1_hugging_face_kernels,
	"GET /v1/hugging-face/kernels/{owner}/{name}":
		GET_v1_hugging_face_kernels_owner_name,
	"GET /v1/hugging-face/models": GET_v1_hugging_face_models,
	"GET /v1/hugging-face/models/{owner}/{name}":
		GET_v1_hugging_face_models_owner_name,
	"GET /v1/hugging-face/organizations/{name}/members":
		GET_v1_hugging_face_organizations_name_members,
	"GET /v1/hugging-face/papers": GET_v1_hugging_face_papers,
	"GET /v1/hugging-face/papers/daily": GET_v1_hugging_face_papers_daily,
	"GET /v1/hugging-face/papers/{arxivId}": GET_v1_hugging_face_papers_arxivId,
	"GET /v1/hugging-face/papers/{arxivId}/content":
		GET_v1_hugging_face_papers_arxivId_content,
	"GET /v1/hugging-face/papers/{arxivId}/repos":
		GET_v1_hugging_face_papers_arxivId_repos,
	"GET /v1/hugging-face/posts": GET_v1_hugging_face_posts,
	"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/commits":
		GET_v1_hugging_face_repos_repoType_owner_name_commits,
	"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/discussions":
		GET_v1_hugging_face_repos_repoType_owner_name_discussions,
	"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/discussions/{number}":
		GET_v1_hugging_face_repos_repoType_owner_name_discussions_number,
	"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/files":
		GET_v1_hugging_face_repos_repoType_owner_name_files,
	"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/likers":
		GET_v1_hugging_face_repos_repoType_owner_name_likers,
	"GET /v1/hugging-face/repos/{repoType}/{owner}/{name}/readme":
		GET_v1_hugging_face_repos_repoType_owner_name_readme,
	"GET /v1/hugging-face/search": GET_v1_hugging_face_search,
	"GET /v1/hugging-face/search/readmes": GET_v1_hugging_face_search_readmes,
	"GET /v1/hugging-face/spaces": GET_v1_hugging_face_spaces,
	"GET /v1/hugging-face/spaces/semantic-search":
		GET_v1_hugging_face_spaces_semantic_search,
	"GET /v1/hugging-face/spaces/{owner}/{name}":
		GET_v1_hugging_face_spaces_owner_name,
	"GET /v1/hugging-face/tags": GET_v1_hugging_face_tags,
	"GET /v1/hugging-face/trending": GET_v1_hugging_face_trending,
	"GET /v1/hugging-face/users/{name}/following":
		GET_v1_hugging_face_users_name_following,
	"GET /v1/hugging-face/users/{name}/likes":
		GET_v1_hugging_face_users_name_likes,
	"GET /v1/instagram/audio/{audioId}/reels":
		GET_v1_instagram_audio_audioId_reels,
	"GET /v1/instagram/highlights/{highlightId}":
		GET_v1_instagram_highlights_highlightId,
	"GET /v1/instagram/posts": GET_v1_instagram_posts,
	"GET /v1/instagram/posts/comments": GET_v1_instagram_posts_comments,
	"GET /v1/instagram/posts/comments/replies":
		GET_v1_instagram_posts_comments_replies,
	"GET /v1/instagram/posts/download": GET_v1_instagram_posts_download,
	"GET /v1/instagram/posts/transcript": GET_v1_instagram_posts_transcript,
	"GET /v1/instagram/profiles/{handle}": GET_v1_instagram_profiles_handle,
	"GET /v1/instagram/profiles/{handle}/engagement":
		GET_v1_instagram_profiles_handle_engagement,
	"GET /v1/instagram/profiles/{handle}/highlights":
		GET_v1_instagram_profiles_handle_highlights,
	"GET /v1/instagram/profiles/{handle}/posts":
		GET_v1_instagram_profiles_handle_posts,
	"GET /v1/instagram/profiles/{handle}/reels":
		GET_v1_instagram_profiles_handle_reels,
	"GET /v1/instagram/profiles/{userId}/basic":
		GET_v1_instagram_profiles_userId_basic,
	"GET /v1/instagram/profiles/{userId}/tagged-posts":
		GET_v1_instagram_profiles_userId_tagged_posts,
	"GET /v1/instagram/reels/trending": GET_v1_instagram_reels_trending,
	"GET /v1/instagram/search": GET_v1_instagram_search,
	"GET /v1/instagram/search/hashtags": GET_v1_instagram_search_hashtags,
	"GET /v1/instagram/search/popular": GET_v1_instagram_search_popular,
	"GET /v1/instagram/search/profiles": GET_v1_instagram_search_profiles,
	"GET /v1/instagram/search/reels": GET_v1_instagram_search_reels,
	"POST /v1/jobs": POST_v1_jobs,
	"GET /v1/jobs/{id}": GET_v1_jobs_id,
	"GET /v1/kick/categories": GET_v1_kick_categories,
	"GET /v1/kick/categories/{slug}": GET_v1_kick_categories_slug,
	"GET /v1/kick/category-groups": GET_v1_kick_category_groups,
	"GET /v1/kick/channels/{slug}": GET_v1_kick_channels_slug,
	"GET /v1/kick/channels/{slug}/chatters": GET_v1_kick_channels_slug_chatters,
	"GET /v1/kick/channels/{slug}/clips": GET_v1_kick_channels_slug_clips,
	"GET /v1/kick/channels/{slug}/emotes": GET_v1_kick_channels_slug_emotes,
	"GET /v1/kick/channels/{slug}/goals": GET_v1_kick_channels_slug_goals,
	"GET /v1/kick/channels/{slug}/leaderboard":
		GET_v1_kick_channels_slug_leaderboard,
	"GET /v1/kick/channels/{slug}/livestream":
		GET_v1_kick_channels_slug_livestream,
	"GET /v1/kick/channels/{slug}/rewards": GET_v1_kick_channels_slug_rewards,
	"GET /v1/kick/channels/{slug}/videos": GET_v1_kick_channels_slug_videos,
	"GET /v1/kick/clips": GET_v1_kick_clips,
	"GET /v1/kick/clips/{clipId}": GET_v1_kick_clips_clipId,
	"GET /v1/kick/clips/{clipId}/transcript": GET_v1_kick_clips_clipId_transcript,
	"GET /v1/kick/drops": GET_v1_kick_drops,
	"GET /v1/kick/events": GET_v1_kick_events,
	"GET /v1/kick/livestreams": GET_v1_kick_livestreams,
	"GET /v1/kick/livestreams/languages": GET_v1_kick_livestreams_languages,
	"GET /v1/kick/livestreams/top-gifted": GET_v1_kick_livestreams_top_gifted,
	"GET /v1/kick/search": GET_v1_kick_search,
	"GET /v1/kick/top-categories": GET_v1_kick_top_categories,
	"GET /v1/kick/top-channels": GET_v1_kick_top_channels,
	"GET /v1/kick/users/{username}": GET_v1_kick_users_username,
	"GET /v1/kick/videos/{videoId}": GET_v1_kick_videos_videoId,
	"GET /v1/klarna/categories/children": GET_v1_klarna_categories_children,
	"GET /v1/klarna/category": GET_v1_klarna_category,
	"GET /v1/klarna/category/filters": GET_v1_klarna_category_filters,
	"GET /v1/klarna/category/guide": GET_v1_klarna_category_guide,
	"GET /v1/klarna/category/keywords": GET_v1_klarna_category_keywords,
	"GET /v1/klarna/deals": GET_v1_klarna_deals,
	"GET /v1/klarna/deals/filters": GET_v1_klarna_deals_filters,
	"GET /v1/klarna/product": GET_v1_klarna_product,
	"GET /v1/klarna/product/offers": GET_v1_klarna_product_offers,
	"GET /v1/klarna/product/price-history": GET_v1_klarna_product_price_history,
	"GET /v1/klarna/product/reviews": GET_v1_klarna_product_reviews,
	"GET /v1/klarna/product/reviews/summary":
		GET_v1_klarna_product_reviews_summary,
	"GET /v1/klarna/product/similar": GET_v1_klarna_product_similar,
	"GET /v1/klarna/search": GET_v1_klarna_search,
	"GET /v1/klarna/search/suggestions": GET_v1_klarna_search_suggestions,
	"GET /v1/klarna/store/products": GET_v1_klarna_store_products,
	"GET /v1/klarna/stores": GET_v1_klarna_stores,
	"GET /v1/ko-fi/albums/{slug}": GET_v1_ko_fi_albums_slug,
	"GET /v1/ko-fi/gallery-items/{id}": GET_v1_ko_fi_gallery_items_id,
	"GET /v1/ko-fi/posts/{slug}": GET_v1_ko_fi_posts_slug,
	"GET /v1/ko-fi/posts/{slug}/comments": GET_v1_ko_fi_posts_slug_comments,
	"GET /v1/ko-fi/profiles/{handle}": GET_v1_ko_fi_profiles_handle,
	"GET /v1/ko-fi/profiles/{handle}/albums": GET_v1_ko_fi_profiles_handle_albums,
	"GET /v1/ko-fi/profiles/{handle}/commissions":
		GET_v1_ko_fi_profiles_handle_commissions,
	"GET /v1/ko-fi/profiles/{handle}/gallery":
		GET_v1_ko_fi_profiles_handle_gallery,
	"GET /v1/ko-fi/profiles/{handle}/posts": GET_v1_ko_fi_profiles_handle_posts,
	"GET /v1/ko-fi/profiles/{handle}/shop": GET_v1_ko_fi_profiles_handle_shop,
	"GET /v1/ko-fi/profiles/{handle}/supporters":
		GET_v1_ko_fi_profiles_handle_supporters,
	"GET /v1/ko-fi/profiles/{handle}/tiers": GET_v1_ko_fi_profiles_handle_tiers,
	"GET /v1/ko-fi/shop-items/{alias}": GET_v1_ko_fi_shop_items_alias,
	"GET /v1/kohls/product/questions": GET_v1_kohls_product_questions,
	"GET /v1/kohls/product/reviews": GET_v1_kohls_product_reviews,
	"GET /v1/kohls/search": GET_v1_kohls_search,
	"GET /v1/komi/profiles/{handle}": GET_v1_komi_profiles_handle,
	"GET /v1/kwai/profiles/{handle}": GET_v1_kwai_profiles_handle,
	"GET /v1/kwai/profiles/{handle}/videos": GET_v1_kwai_profiles_handle_videos,
	"GET /v1/kwai/videos": GET_v1_kwai_videos,
	"GET /v1/lemmy/comment": GET_v1_lemmy_comment,
	"GET /v1/lemmy/comments": GET_v1_lemmy_comments,
	"GET /v1/lemmy/communities": GET_v1_lemmy_communities,
	"GET /v1/lemmy/community": GET_v1_lemmy_community,
	"GET /v1/lemmy/instance": GET_v1_lemmy_instance,
	"GET /v1/lemmy/instances": GET_v1_lemmy_instances,
	"GET /v1/lemmy/modlog": GET_v1_lemmy_modlog,
	"GET /v1/lemmy/post": GET_v1_lemmy_post,
	"GET /v1/lemmy/post/comments": GET_v1_lemmy_post_comments,
	"GET /v1/lemmy/posts": GET_v1_lemmy_posts,
	"GET /v1/lemmy/search": GET_v1_lemmy_search,
	"GET /v1/lemmy/user": GET_v1_lemmy_user,
	"GET /v1/lemmy/user/comments": GET_v1_lemmy_user_comments,
	"GET /v1/lemmy/user/posts": GET_v1_lemmy_user_posts,
	"GET /v1/letterboxd/films/{slug}": GET_v1_letterboxd_films_slug,
	"GET /v1/letterboxd/members/popular": GET_v1_letterboxd_members_popular,
	"GET /v1/letterboxd/people/{role}/{slug}/films":
		GET_v1_letterboxd_people_role_slug_films,
	"GET /v1/letterboxd/users/{username}": GET_v1_letterboxd_users_username,
	"GET /v1/letterboxd/users/{username}/activity":
		GET_v1_letterboxd_users_username_activity,
	"GET /v1/letterboxd/users/{username}/diary":
		GET_v1_letterboxd_users_username_diary,
	"GET /v1/letterboxd/users/{username}/films":
		GET_v1_letterboxd_users_username_films,
	"GET /v1/letterboxd/users/{username}/films/{slug}/review":
		GET_v1_letterboxd_users_username_films_slug_review,
	"GET /v1/letterboxd/users/{username}/followers":
		GET_v1_letterboxd_users_username_followers,
	"GET /v1/letterboxd/users/{username}/following":
		GET_v1_letterboxd_users_username_following,
	"GET /v1/letterboxd/users/{username}/lists":
		GET_v1_letterboxd_users_username_lists,
	"GET /v1/letterboxd/users/{username}/lists/{slug}":
		GET_v1_letterboxd_users_username_lists_slug,
	"GET /v1/letterboxd/users/{username}/reviews":
		GET_v1_letterboxd_users_username_reviews,
	"GET /v1/letterboxd/users/{username}/stats":
		GET_v1_letterboxd_users_username_stats,
	"GET /v1/letterboxd/users/{username}/tags":
		GET_v1_letterboxd_users_username_tags,
	"GET /v1/letterboxd/users/{username}/watchlist":
		GET_v1_letterboxd_users_username_watchlist,
	"GET /v1/linkedin/ad-library/ads": GET_v1_linkedin_ad_library_ads,
	"GET /v1/linkedin/ad-library/ads/search":
		GET_v1_linkedin_ad_library_ads_search,
	"GET /v1/linkedin/companies": GET_v1_linkedin_companies,
	"GET /v1/linkedin/companies/posts": GET_v1_linkedin_companies_posts,
	"GET /v1/linkedin/jobs": GET_v1_linkedin_jobs,
	"GET /v1/linkedin/jobs/search": GET_v1_linkedin_jobs_search,
	"GET /v1/linkedin/organizations": GET_v1_linkedin_organizations,
	"GET /v1/linkedin/people/search": GET_v1_linkedin_people_search,
	"GET /v1/linkedin/posts": GET_v1_linkedin_posts,
	"GET /v1/linkedin/posts/search": GET_v1_linkedin_posts_search,
	"GET /v1/linkedin/posts/transcript": GET_v1_linkedin_posts_transcript,
	"GET /v1/linkedin/profiles": GET_v1_linkedin_profiles,
	"GET /v1/linkedin/profiles/posts": GET_v1_linkedin_profiles_posts,
	"GET /v1/linkme/profiles/{handle}": GET_v1_linkme_profiles_handle,
	"GET /v1/linktree/profiles/{handle}": GET_v1_linktree_profiles_handle,
	"GET /v1/lnk-bio/profiles": GET_v1_lnk_bio_profiles,
	"GET /v1/lnk-bio/profiles/{handle}": GET_v1_lnk_bio_profiles_handle,
	"GET /v1/lnk-bio/profiles/{handle}/links":
		GET_v1_lnk_bio_profiles_handle_links,
	"GET /v1/lnk-bio/profiles/{handle}/links/search":
		GET_v1_lnk_bio_profiles_handle_links_search,
	"GET /v1/mastodon/directory": GET_v1_mastodon_directory,
	"GET /v1/mastodon/hashtags/{tag}": GET_v1_mastodon_hashtags_tag,
	"GET /v1/mastodon/posts": GET_v1_mastodon_posts,
	"GET /v1/mastodon/posts/batch": GET_v1_mastodon_posts_batch,
	"GET /v1/mastodon/posts/context": GET_v1_mastodon_posts_context,
	"GET /v1/mastodon/posts/edits": GET_v1_mastodon_posts_edits,
	"GET /v1/mastodon/posts/reactions": GET_v1_mastodon_posts_reactions,
	"GET /v1/mastodon/profiles/batch": GET_v1_mastodon_profiles_batch,
	"GET /v1/mastodon/profiles/{handle}": GET_v1_mastodon_profiles_handle,
	"GET /v1/mastodon/profiles/{handle}/collections":
		GET_v1_mastodon_profiles_handle_collections,
	"GET /v1/mastodon/profiles/{handle}/followers":
		GET_v1_mastodon_profiles_handle_followers,
	"GET /v1/mastodon/profiles/{handle}/following":
		GET_v1_mastodon_profiles_handle_following,
	"GET /v1/mastodon/profiles/{handle}/posts":
		GET_v1_mastodon_profiles_handle_posts,
	"GET /v1/mastodon/search": GET_v1_mastodon_search,
	"GET /v1/mastodon/servers/{host}": GET_v1_mastodon_servers_host,
	"GET /v1/mastodon/servers/{host}/activity":
		GET_v1_mastodon_servers_host_activity,
	"GET /v1/mastodon/servers/{host}/blocks": GET_v1_mastodon_servers_host_blocks,
	"GET /v1/mastodon/servers/{host}/emojis": GET_v1_mastodon_servers_host_emojis,
	"GET /v1/mastodon/servers/{host}/peers": GET_v1_mastodon_servers_host_peers,
	"GET /v1/mastodon/timelines/hashtags/{tag}":
		GET_v1_mastodon_timelines_hashtags_tag,
	"GET /v1/mastodon/timelines/public": GET_v1_mastodon_timelines_public,
	"GET /v1/mastodon/trends/hashtags": GET_v1_mastodon_trends_hashtags,
	"GET /v1/mastodon/trends/links": GET_v1_mastodon_trends_links,
	"GET /v1/mastodon/trends/posts": GET_v1_mastodon_trends_posts,
	"GET /v1/medium/authors/{username}/posts":
		GET_v1_medium_authors_username_posts,
	"GET /v1/medium/discover/{kind}": GET_v1_medium_discover_kind,
	"GET /v1/medium/posts": GET_v1_medium_posts,
	"GET /v1/medium/publications/{slug}/posts":
		GET_v1_medium_publications_slug_posts,
	"GET /v1/medium/sitemap": GET_v1_medium_sitemap,
	"GET /v1/medium/tags/{tag}/posts": GET_v1_medium_tags_tag_posts,
	"GET /v1/monitors": GET_v1_monitors,
	"POST /v1/monitors": POST_v1_monitors,
	"GET /v1/monitors/sources": GET_v1_monitors_sources,
	"GET /v1/monitors/{id}": GET_v1_monitors_id,
	"DELETE /v1/monitors/{id}": DELETE_v1_monitors_id,
	"PATCH /v1/monitors/{id}": PATCH_v1_monitors_id,
	"GET /v1/monitors/{id}/checks": GET_v1_monitors_id_checks,
	"GET /v1/monitors/{id}/events": GET_v1_monitors_id_events,
	"POST /v1/monitors/{id}/trigger": POST_v1_monitors_id_trigger,
	"GET /v1/myanimelist/anime/{id}": GET_v1_myanimelist_anime_id,
	"GET /v1/myanimelist/anime/{id}/characters":
		GET_v1_myanimelist_anime_id_characters,
	"GET /v1/myanimelist/anime/{id}/episodes":
		GET_v1_myanimelist_anime_id_episodes,
	"GET /v1/myanimelist/anime/{id}/episodes/{number}":
		GET_v1_myanimelist_anime_id_episodes_number,
	"GET /v1/myanimelist/anime/{id}/pictures":
		GET_v1_myanimelist_anime_id_pictures,
	"GET /v1/myanimelist/anime/{id}/recommendations":
		GET_v1_myanimelist_anime_id_recommendations,
	"GET /v1/myanimelist/anime/{id}/reviews": GET_v1_myanimelist_anime_id_reviews,
	"GET /v1/myanimelist/anime/{id}/statistics":
		GET_v1_myanimelist_anime_id_statistics,
	"GET /v1/myanimelist/anime/{id}/videos": GET_v1_myanimelist_anime_id_videos,
	"GET /v1/myanimelist/characters/{id}": GET_v1_myanimelist_characters_id,
	"GET /v1/myanimelist/clubs/{id}": GET_v1_myanimelist_clubs_id,
	"GET /v1/myanimelist/companies/{id}": GET_v1_myanimelist_companies_id,
	"GET /v1/myanimelist/featured": GET_v1_myanimelist_featured,
	"GET /v1/myanimelist/featured/{id}": GET_v1_myanimelist_featured_id,
	"GET /v1/myanimelist/forum/topics/{id}": GET_v1_myanimelist_forum_topics_id,
	"GET /v1/myanimelist/genres/{id}/titles": GET_v1_myanimelist_genres_id_titles,
	"GET /v1/myanimelist/manga/{id}": GET_v1_myanimelist_manga_id,
	"GET /v1/myanimelist/manga/{id}/characters":
		GET_v1_myanimelist_manga_id_characters,
	"GET /v1/myanimelist/manga/{id}/pictures":
		GET_v1_myanimelist_manga_id_pictures,
	"GET /v1/myanimelist/manga/{id}/recommendations":
		GET_v1_myanimelist_manga_id_recommendations,
	"GET /v1/myanimelist/manga/{id}/reviews": GET_v1_myanimelist_manga_id_reviews,
	"GET /v1/myanimelist/manga/{id}/statistics":
		GET_v1_myanimelist_manga_id_statistics,
	"GET /v1/myanimelist/news": GET_v1_myanimelist_news,
	"GET /v1/myanimelist/news/{id}": GET_v1_myanimelist_news_id,
	"GET /v1/myanimelist/people/{id}": GET_v1_myanimelist_people_id,
	"GET /v1/myanimelist/search": GET_v1_myanimelist_search,
	"GET /v1/myanimelist/seasons": GET_v1_myanimelist_seasons,
	"GET /v1/myanimelist/seasons/{year}/{season}":
		GET_v1_myanimelist_seasons_year_season,
	"GET /v1/myanimelist/stacks/{id}": GET_v1_myanimelist_stacks_id,
	"GET /v1/myanimelist/suggest": GET_v1_myanimelist_suggest,
	"GET /v1/myanimelist/top": GET_v1_myanimelist_top,
	"GET /v1/myanimelist/users/{username}": GET_v1_myanimelist_users_username,
	"GET /v1/myanimelist/users/{username}/activity":
		GET_v1_myanimelist_users_username_activity,
	"GET /v1/myanimelist/users/{username}/anime-list":
		GET_v1_myanimelist_users_username_anime_list,
	"GET /v1/myanimelist/users/{username}/manga-list":
		GET_v1_myanimelist_users_username_manga_list,
	"GET /v1/myanimelist/users/{username}/reviews":
		GET_v1_myanimelist_users_username_reviews,
	"GET /v1/naver/blogs/{blogId}": GET_v1_naver_blogs_blogId,
	"GET /v1/naver/blogs/{blogId}/posts": GET_v1_naver_blogs_blogId_posts,
	"GET /v1/naver/places/{placeId}": GET_v1_naver_places_placeId,
	"GET /v1/naver/places/{placeId}/rank": GET_v1_naver_places_placeId_rank,
	"GET /v1/naver/places/{placeId}/reviews": GET_v1_naver_places_placeId_reviews,
	"GET /v1/naver/search/adult": GET_v1_naver_search_adult,
	"GET /v1/naver/search/blogs": GET_v1_naver_search_blogs,
	"GET /v1/naver/search/brief": GET_v1_naver_search_brief,
	"GET /v1/naver/search/cafes": GET_v1_naver_search_cafes,
	"GET /v1/naver/search/encyclopedia": GET_v1_naver_search_encyclopedia,
	"GET /v1/naver/search/images": GET_v1_naver_search_images,
	"GET /v1/naver/search/kin": GET_v1_naver_search_kin,
	"GET /v1/naver/search/news": GET_v1_naver_search_news,
	"GET /v1/naver/search/places": GET_v1_naver_search_places,
	"GET /v1/naver/search/typo": GET_v1_naver_search_typo,
	"GET /v1/naver/search/web": GET_v1_naver_search_web,
	"GET /v1/naver/trends/search": GET_v1_naver_trends_search,
	"GET /v1/naver/trends/shopping-categories":
		GET_v1_naver_trends_shopping_categories,
	"GET /v1/naver/trends/shopping-category":
		GET_v1_naver_trends_shopping_category,
	"GET /v1/naver/trends/shopping-keywords":
		GET_v1_naver_trends_shopping_keywords,
	"GET /v1/npm/org": GET_v1_npm_org,
	"GET /v1/npm/org/packages": GET_v1_npm_org_packages,
	"GET /v1/npm/package": GET_v1_npm_package,
	"GET /v1/npm/package/advisories": GET_v1_npm_package_advisories,
	"GET /v1/npm/package/dependents": GET_v1_npm_package_dependents,
	"GET /v1/npm/package/details": GET_v1_npm_package_details,
	"GET /v1/npm/package/downloads": GET_v1_npm_package_downloads,
	"GET /v1/npm/package/downloads/versions":
		GET_v1_npm_package_downloads_versions,
	"GET /v1/npm/package/provenance": GET_v1_npm_package_provenance,
	"GET /v1/npm/package/version": GET_v1_npm_package_version,
	"GET /v1/npm/package/versions": GET_v1_npm_package_versions,
	"GET /v1/npm/packages/downloads": GET_v1_npm_packages_downloads,
	"GET /v1/npm/packages/search": GET_v1_npm_packages_search,
	"GET /v1/npm/registry/changes": GET_v1_npm_registry_changes,
	"GET /v1/npm/registry/packages": GET_v1_npm_registry_packages,
	"GET /v1/npm/registry/recent": GET_v1_npm_registry_recent,
	"GET /v1/npm/user": GET_v1_npm_user,
	"GET /v1/npm/user/packages": GET_v1_npm_user_packages,
	"GET /v1/pillar/profiles/{handle}": GET_v1_pillar_profiles_handle,
	"GET /v1/pinterest/boards/pins": GET_v1_pinterest_boards_pins,
	"GET /v1/pinterest/pins": GET_v1_pinterest_pins,
	"GET /v1/pinterest/profiles/{handle}": GET_v1_pinterest_profiles_handle,
	"GET /v1/pinterest/profiles/{handle}/boards":
		GET_v1_pinterest_profiles_handle_boards,
	"GET /v1/pinterest/profiles/{handle}/pins":
		GET_v1_pinterest_profiles_handle_pins,
	"GET /v1/pinterest/search": GET_v1_pinterest_search,
	"GET /v1/pinterest/topics": GET_v1_pinterest_topics,
	"GET /v1/polymarket/biggest-wins": GET_v1_polymarket_biggest_wins,
	"GET /v1/polymarket/books": GET_v1_polymarket_books,
	"GET /v1/polymarket/events": GET_v1_polymarket_events,
	"GET /v1/polymarket/events/{eventIdOrSlug}":
		GET_v1_polymarket_events_eventIdOrSlug,
	"GET /v1/polymarket/events/{eventIdOrSlug}/annotations":
		GET_v1_polymarket_events_eventIdOrSlug_annotations,
	"GET /v1/polymarket/events/{eventIdOrSlug}/insights":
		GET_v1_polymarket_events_eventIdOrSlug_insights,
	"GET /v1/polymarket/events/{eventId}/comments":
		GET_v1_polymarket_events_eventId_comments,
	"GET /v1/polymarket/leaderboard": GET_v1_polymarket_leaderboard,
	"GET /v1/polymarket/markets": GET_v1_polymarket_markets,
	"GET /v1/polymarket/markets/batch": GET_v1_polymarket_markets_batch,
	"GET /v1/polymarket/markets/{conditionId}/holders":
		GET_v1_polymarket_markets_conditionId_holders,
	"GET /v1/polymarket/markets/{conditionId}/resolution":
		GET_v1_polymarket_markets_conditionId_resolution,
	"GET /v1/polymarket/markets/{conditionId}/stats":
		GET_v1_polymarket_markets_conditionId_stats,
	"GET /v1/polymarket/markets/{conditionId}/trades":
		GET_v1_polymarket_markets_conditionId_trades,
	"GET /v1/polymarket/markets/{marketIdSlugOrConditionId}":
		GET_v1_polymarket_markets_marketIdSlugOrConditionId,
	"GET /v1/polymarket/movers": GET_v1_polymarket_movers,
	"GET /v1/polymarket/perps/instruments": GET_v1_polymarket_perps_instruments,
	"GET /v1/polymarket/perps/instruments/{instrumentId}/book":
		GET_v1_polymarket_perps_instruments_instrumentId_book,
	"GET /v1/polymarket/perps/instruments/{instrumentId}/klines":
		GET_v1_polymarket_perps_instruments_instrumentId_klines,
	"GET /v1/polymarket/perps/instruments/{instrumentId}/trades":
		GET_v1_polymarket_perps_instruments_instrumentId_trades,
	"GET /v1/polymarket/perps/leaderboard": GET_v1_polymarket_perps_leaderboard,
	"GET /v1/polymarket/perps/tickers": GET_v1_polymarket_perps_tickers,
	"GET /v1/polymarket/prices": GET_v1_polymarket_prices,
	"GET /v1/polymarket/search": GET_v1_polymarket_search,
	"GET /v1/polymarket/series": GET_v1_polymarket_series,
	"GET /v1/polymarket/series/{idOrSlug}": GET_v1_polymarket_series_idOrSlug,
	"GET /v1/polymarket/sports": GET_v1_polymarket_sports,
	"GET /v1/polymarket/tags": GET_v1_polymarket_tags,
	"GET /v1/polymarket/tags/{idOrSlug}": GET_v1_polymarket_tags_idOrSlug,
	"GET /v1/polymarket/teams": GET_v1_polymarket_teams,
	"GET /v1/polymarket/tokens/{tokenId}/price-history":
		GET_v1_polymarket_tokens_tokenId_price_history,
	"GET /v1/polymarket/trades": GET_v1_polymarket_trades,
	"GET /v1/polymarket/us/events": GET_v1_polymarket_us_events,
	"GET /v1/polymarket/us/events/{idOrSlug}":
		GET_v1_polymarket_us_events_idOrSlug,
	"GET /v1/polymarket/us/markets/{idOrSlug}":
		GET_v1_polymarket_us_markets_idOrSlug,
	"GET /v1/polymarket/us/series": GET_v1_polymarket_us_series,
	"GET /v1/polymarket/users": GET_v1_polymarket_users,
	"GET /v1/polymarket/users/{walletOrUsername}":
		GET_v1_polymarket_users_walletOrUsername,
	"GET /v1/polymarket/users/{wallet}/activity":
		GET_v1_polymarket_users_wallet_activity,
	"GET /v1/polymarket/users/{wallet}/pnl": GET_v1_polymarket_users_wallet_pnl,
	"GET /v1/polymarket/users/{wallet}/positions":
		GET_v1_polymarket_users_wallet_positions,
	"GET /v1/polymarket/users/{wallet}/stats":
		GET_v1_polymarket_users_wallet_stats,
	"GET /v1/product-hunt/categories/{slug}": GET_v1_product_hunt_categories_slug,
	"GET /v1/product-hunt/launches": GET_v1_product_hunt_launches,
	"GET /v1/product-hunt/leaderboard": GET_v1_product_hunt_leaderboard,
	"GET /v1/product-hunt/posts": GET_v1_product_hunt_posts,
	"GET /v1/product-hunt/posts/{slug}": GET_v1_product_hunt_posts_slug,
	"GET /v1/product-hunt/posts/{slug}/comments":
		GET_v1_product_hunt_posts_slug_comments,
	"GET /v1/product-hunt/products/{slug}": GET_v1_product_hunt_products_slug,
	"GET /v1/product-hunt/products/{slug}/reviews":
		GET_v1_product_hunt_products_slug_reviews,
	"GET /v1/product-hunt/search": GET_v1_product_hunt_search,
	"GET /v1/product-hunt/topics": GET_v1_product_hunt_topics,
	"GET /v1/product-hunt/topics/{slug}": GET_v1_product_hunt_topics_slug,
	"GET /v1/product-hunt/topics/{slug}/posts":
		GET_v1_product_hunt_topics_slug_posts,
	"GET /v1/product-hunt/users/{username}": GET_v1_product_hunt_users_username,
	"GET /v1/product-hunt/users/{username}/posts":
		GET_v1_product_hunt_users_username_posts,
	"POST /v1/query/search": POST_v1_query_search,
	"POST /v1/query/suggest": POST_v1_query_suggest,
	"POST /v1/query/validate": POST_v1_query_validate,
	"GET /v1/reddit/posts": GET_v1_reddit_posts,
	"GET /v1/reddit/posts/comments": GET_v1_reddit_posts_comments,
	"GET /v1/reddit/posts/transcript": GET_v1_reddit_posts_transcript,
	"GET /v1/reddit/search": GET_v1_reddit_search,
	"GET /v1/reddit/subreddits": GET_v1_reddit_subreddits,
	"GET /v1/reddit/subreddits/search": GET_v1_reddit_subreddits_search,
	"GET /v1/reddit/subreddits/{subreddit}/posts":
		GET_v1_reddit_subreddits_subreddit_posts,
	"GET /v1/rumble/channels/videos": GET_v1_rumble_channels_videos,
	"GET /v1/rumble/search": GET_v1_rumble_search,
	"GET /v1/rumble/videos": GET_v1_rumble_videos,
	"GET /v1/rumble/videos/comments": GET_v1_rumble_videos_comments,
	"GET /v1/rumble/videos/transcript": GET_v1_rumble_videos_transcript,
	"GET /v1/saved-queries": GET_v1_saved_queries,
	"POST /v1/saved-queries": POST_v1_saved_queries,
	"GET /v1/saved-queries/stats/compare": GET_v1_saved_queries_stats_compare,
	"GET /v1/saved-queries/{id}": GET_v1_saved_queries_id,
	"DELETE /v1/saved-queries/{id}": DELETE_v1_saved_queries_id,
	"PATCH /v1/saved-queries/{id}": PATCH_v1_saved_queries_id,
	"GET /v1/saved-queries/{id}/exclusions": GET_v1_saved_queries_id_exclusions,
	"POST /v1/saved-queries/{id}/exclusions": POST_v1_saved_queries_id_exclusions,
	"GET /v1/saved-queries/{id}/matches": GET_v1_saved_queries_id_matches,
	"POST /v1/saved-queries/{id}/run": POST_v1_saved_queries_id_run,
	"GET /v1/saved-queries/{id}/runs": GET_v1_saved_queries_id_runs,
	"GET /v1/saved-queries/{id}/sources": GET_v1_saved_queries_id_sources,
	"GET /v1/saved-queries/{id}/stats": GET_v1_saved_queries_id_stats,
	"GET /v1/sephora/brand/products": GET_v1_sephora_brand_products,
	"GET /v1/sephora/brands": GET_v1_sephora_brands,
	"GET /v1/sephora/categories": GET_v1_sephora_categories,
	"GET /v1/sephora/category": GET_v1_sephora_category,
	"GET /v1/sephora/category/products": GET_v1_sephora_category_products,
	"GET /v1/sephora/product": GET_v1_sephora_product,
	"GET /v1/sephora/product/questions": GET_v1_sephora_product_questions,
	"GET /v1/sephora/product/reviews": GET_v1_sephora_product_reviews,
	"GET /v1/sephora/search": GET_v1_sephora_search,
	"GET /v1/sephora/search/suggestions": GET_v1_sephora_search_suggestions,
	"GET /v1/sephora/store": GET_v1_sephora_store,
	"GET /v1/sephora/stores": GET_v1_sephora_stores,
	"GET /v1/shopify/blogs": GET_v1_shopify_blogs,
	"GET /v1/shopify/blogs/{blogHandle}/articles":
		GET_v1_shopify_blogs_blogHandle_articles,
	"GET /v1/shopify/blogs/{blogHandle}/articles/{handle}":
		GET_v1_shopify_blogs_blogHandle_articles_handle,
	"GET /v1/shopify/collections": GET_v1_shopify_collections,
	"GET /v1/shopify/collections/{handle}": GET_v1_shopify_collections_handle,
	"GET /v1/shopify/collections/{handle}/products":
		GET_v1_shopify_collections_handle_products,
	"GET /v1/shopify/pages": GET_v1_shopify_pages,
	"GET /v1/shopify/pages/{handle}": GET_v1_shopify_pages_handle,
	"GET /v1/shopify/products": GET_v1_shopify_products,
	"GET /v1/shopify/products/batch": GET_v1_shopify_products_batch,
	"GET /v1/shopify/products/{handle}": GET_v1_shopify_products_handle,
	"GET /v1/shopify/products/{handle}/availability":
		GET_v1_shopify_products_handle_availability,
	"GET /v1/shopify/products/{handle}/metafields":
		GET_v1_shopify_products_handle_metafields,
	"GET /v1/shopify/products/{handle}/recommendations":
		GET_v1_shopify_products_handle_recommendations,
	"GET /v1/shopify/products/{handle}/reviews":
		GET_v1_shopify_products_handle_reviews,
	"GET /v1/shopify/products/{handle}/reviews/summary":
		GET_v1_shopify_products_handle_reviews_summary,
	"GET /v1/shopify/search": GET_v1_shopify_search,
	"GET /v1/shopify/search/suggest": GET_v1_shopify_search_suggest,
	"GET /v1/shopify/store": GET_v1_shopify_store,
	"GET /v1/shopify/store/locations": GET_v1_shopify_store_locations,
	"GET /v1/shopify/store/menus/{handle}": GET_v1_shopify_store_menus_handle,
	"GET /v1/shopify/store/policies": GET_v1_shopify_store_policies,
	"GET /v1/shopify/store/redirects": GET_v1_shopify_store_redirects,
	"GET /v1/shopify/store/reviews": GET_v1_shopify_store_reviews,
	"GET /v1/shopify/store/sitemap": GET_v1_shopify_store_sitemap,
	"GET /v1/snapchat/profiles/{handle}": GET_v1_snapchat_profiles_handle,
	"GET /v1/snapchat/spotlights": GET_v1_snapchat_spotlights,
	"GET /v1/snapchat/spotlights/comments": GET_v1_snapchat_spotlights_comments,
	"GET /v1/soundcloud/profiles/{handle}": GET_v1_soundcloud_profiles_handle,
	"GET /v1/soundcloud/profiles/{handle}/tracks":
		GET_v1_soundcloud_profiles_handle_tracks,
	"GET /v1/soundcloud/tracks": GET_v1_soundcloud_tracks,
	"GET /v1/spotify/album": GET_v1_spotify_album,
	"GET /v1/spotify/artist": GET_v1_spotify_artist,
	"GET /v1/spotify/playlist": GET_v1_spotify_playlist,
	"GET /v1/spotify/podcast": GET_v1_spotify_podcast,
	"GET /v1/spotify/podcast/episodes": GET_v1_spotify_podcast_episodes,
	"GET /v1/spotify/search": GET_v1_spotify_search,
	"GET /v1/spotify/track": GET_v1_spotify_track,
	"GET /v1/stack-overflow/posts/comments": GET_v1_stack_overflow_posts_comments,
	"GET /v1/stack-overflow/posts/{postId}/citation":
		GET_v1_stack_overflow_posts_postId_citation,
	"GET /v1/stack-overflow/posts/{postId}/comments":
		GET_v1_stack_overflow_posts_postId_comments,
	"GET /v1/stack-overflow/posts/{postId}/revisions":
		GET_v1_stack_overflow_posts_postId_revisions,
	"GET /v1/stack-overflow/posts/{postId}/timeline":
		GET_v1_stack_overflow_posts_postId_timeline,
	"GET /v1/stack-overflow/questions": GET_v1_stack_overflow_questions,
	"GET /v1/stack-overflow/questions/batch":
		GET_v1_stack_overflow_questions_batch,
	"GET /v1/stack-overflow/questions/search":
		GET_v1_stack_overflow_questions_search,
	"GET /v1/stack-overflow/questions/title-search":
		GET_v1_stack_overflow_questions_title_search,
	"GET /v1/stack-overflow/questions/{questionId}":
		GET_v1_stack_overflow_questions_questionId,
	"GET /v1/stack-overflow/questions/{questionId}/answers":
		GET_v1_stack_overflow_questions_questionId_answers,
	"GET /v1/stack-overflow/sites": GET_v1_stack_overflow_sites,
	"GET /v1/stack-overflow/tags": GET_v1_stack_overflow_tags,
	"GET /v1/stack-overflow/tags/{tag}": GET_v1_stack_overflow_tags_tag,
	"GET /v1/stack-overflow/users/batch": GET_v1_stack_overflow_users_batch,
	"GET /v1/stack-overflow/users/search": GET_v1_stack_overflow_users_search,
	"GET /v1/stack-overflow/users/{memberId}":
		GET_v1_stack_overflow_users_memberId,
	"GET /v1/stack-overflow/users/{memberId}/answers":
		GET_v1_stack_overflow_users_memberId_answers,
	"GET /v1/stack-overflow/users/{memberId}/badges":
		GET_v1_stack_overflow_users_memberId_badges,
	"GET /v1/stack-overflow/users/{memberId}/comments":
		GET_v1_stack_overflow_users_memberId_comments,
	"GET /v1/stack-overflow/users/{memberId}/questions":
		GET_v1_stack_overflow_users_memberId_questions,
	"GET /v1/stack-overflow/users/{memberId}/reputation":
		GET_v1_stack_overflow_users_memberId_reputation,
	"GET /v1/stack-overflow/users/{memberId}/tags":
		GET_v1_stack_overflow_users_memberId_tags,
	"GET /v1/stan-store/creators": GET_v1_stan_store_creators,
	"GET /v1/stan-store/creators/{handle}": GET_v1_stan_store_creators_handle,
	"GET /v1/stan-store/creators/{handle}/products":
		GET_v1_stan_store_creators_handle_products,
	"GET /v1/stan-store/creators/{handle}/products/{slug}":
		GET_v1_stan_store_creators_handle_products_slug,
	"GET /v1/stan-store/creators/{handle}/products/{slug}/availability":
		GET_v1_stan_store_creators_handle_products_slug_availability,
	"GET /v1/steam/apps": GET_v1_steam_apps,
	"GET /v1/steam/apps/browse": GET_v1_steam_apps_browse,
	"GET /v1/steam/apps/search": GET_v1_steam_apps_search,
	"GET /v1/steam/apps/suggest": GET_v1_steam_apps_suggest,
	"GET /v1/steam/apps/{appId}": GET_v1_steam_apps_appId,
	"GET /v1/steam/apps/{appId}/achievements":
		GET_v1_steam_apps_appId_achievements,
	"GET /v1/steam/apps/{appId}/community": GET_v1_steam_apps_appId_community,
	"GET /v1/steam/apps/{appId}/news": GET_v1_steam_apps_appId_news,
	"GET /v1/steam/apps/{appId}/players": GET_v1_steam_apps_appId_players,
	"GET /v1/steam/apps/{appId}/reviews": GET_v1_steam_apps_appId_reviews,
	"GET /v1/steam/apps/{appId}/reviews/histogram":
		GET_v1_steam_apps_appId_reviews_histogram,
	"GET /v1/steam/apps/{appId}/reviews/summary":
		GET_v1_steam_apps_appId_reviews_summary,
	"GET /v1/steam/charts": GET_v1_steam_charts,
	"GET /v1/steam/featured": GET_v1_steam_featured,
	"GET /v1/steam/groups/{name}": GET_v1_steam_groups_name,
	"GET /v1/steam/hardware-survey": GET_v1_steam_hardware_survey,
	"GET /v1/steam/market/item": GET_v1_steam_market_item,
	"GET /v1/steam/market/items": GET_v1_steam_market_items,
	"GET /v1/steam/tags": GET_v1_steam_tags,
	"GET /v1/substack/categories": GET_v1_substack_categories,
	"GET /v1/substack/categories/{categoryId}/publications":
		GET_v1_substack_categories_categoryId_publications,
	"GET /v1/substack/directory": GET_v1_substack_directory,
	"GET /v1/substack/notes/explore": GET_v1_substack_notes_explore,
	"GET /v1/substack/notes/{noteId}": GET_v1_substack_notes_noteId,
	"GET /v1/substack/notes/{noteId}/replies":
		GET_v1_substack_notes_noteId_replies,
	"GET /v1/substack/notes/{noteId}/restacks":
		GET_v1_substack_notes_noteId_restacks,
	"GET /v1/substack/posts/{post}": GET_v1_substack_posts_post,
	"GET /v1/substack/posts/{post}/comments": GET_v1_substack_posts_post_comments,
	"GET /v1/substack/posts/{post}/reactors": GET_v1_substack_posts_post_reactors,
	"GET /v1/substack/posts/{post}/restackers":
		GET_v1_substack_posts_post_restackers,
	"GET /v1/substack/profiles/{handle}": GET_v1_substack_profiles_handle,
	"GET /v1/substack/profiles/{handle}/notes":
		GET_v1_substack_profiles_handle_notes,
	"GET /v1/substack/profiles/{handle}/posts":
		GET_v1_substack_profiles_handle_posts,
	"GET /v1/substack/profiles/{handle}/subscriptions":
		GET_v1_substack_profiles_handle_subscriptions,
	"GET /v1/substack/publications/{publication}":
		GET_v1_substack_publications_publication,
	"GET /v1/substack/publications/{publication}/feed":
		GET_v1_substack_publications_publication_feed,
	"GET /v1/substack/publications/{publication}/posts":
		GET_v1_substack_publications_publication_posts,
	"GET /v1/substack/publications/{publication}/posts/bodies":
		GET_v1_substack_publications_publication_posts_bodies,
	"GET /v1/substack/publications/{publication}/posts/index":
		GET_v1_substack_publications_publication_posts_index,
	"GET /v1/substack/publications/{publication}/posts/search":
		GET_v1_substack_publications_publication_posts_search,
	"GET /v1/substack/publications/{publication}/recommendations":
		GET_v1_substack_publications_publication_recommendations,
	"GET /v1/substack/search": GET_v1_substack_search,
	"GET /v1/substack/search/podcasts": GET_v1_substack_search_podcasts,
	"GET /v1/substack/search/profiles": GET_v1_substack_search_profiles,
	"GET /v1/substack/search/publications": GET_v1_substack_search_publications,
	"GET /v1/telegram/channels/{handle}": GET_v1_telegram_channels_handle,
	"GET /v1/telegram/channels/{handle}/posts":
		GET_v1_telegram_channels_handle_posts,
	"GET /v1/telegram/channels/{handle}/posts/{postId}":
		GET_v1_telegram_channels_handle_posts_postId,
	"GET /v1/threads/posts": GET_v1_threads_posts,
	"GET /v1/threads/profiles/{handle}": GET_v1_threads_profiles_handle,
	"GET /v1/threads/profiles/{handle}/posts":
		GET_v1_threads_profiles_handle_posts,
	"GET /v1/threads/search": GET_v1_threads_search,
	"GET /v1/threads/users/search": GET_v1_threads_users_search,
	"GET /v1/tiktok/ad-library/ads": GET_v1_tiktok_ad_library_ads,
	"GET /v1/tiktok/ad-library/ads/search": GET_v1_tiktok_ad_library_ads_search,
	"GET /v1/tiktok/collections/videos": GET_v1_tiktok_collections_videos,
	"GET /v1/tiktok/feed/trending": GET_v1_tiktok_feed_trending,
	"GET /v1/tiktok/live": GET_v1_tiktok_live,
	"GET /v1/tiktok/music/{clipId}/videos": GET_v1_tiktok_music_clipId_videos,
	"GET /v1/tiktok/products": GET_v1_tiktok_products,
	"GET /v1/tiktok/products/reviews": GET_v1_tiktok_products_reviews,
	"GET /v1/tiktok/profiles/{handle}": GET_v1_tiktok_profiles_handle,
	"GET /v1/tiktok/profiles/{handle}/audience":
		GET_v1_tiktok_profiles_handle_audience,
	"GET /v1/tiktok/profiles/{handle}/engagement":
		GET_v1_tiktok_profiles_handle_engagement,
	"GET /v1/tiktok/profiles/{handle}/followers":
		GET_v1_tiktok_profiles_handle_followers,
	"GET /v1/tiktok/profiles/{handle}/following":
		GET_v1_tiktok_profiles_handle_following,
	"GET /v1/tiktok/profiles/{handle}/live": GET_v1_tiktok_profiles_handle_live,
	"GET /v1/tiktok/profiles/{handle}/region":
		GET_v1_tiktok_profiles_handle_region,
	"GET /v1/tiktok/profiles/{handle}/showcase-products":
		GET_v1_tiktok_profiles_handle_showcase_products,
	"GET /v1/tiktok/profiles/{handle}/videos":
		GET_v1_tiktok_profiles_handle_videos,
	"GET /v1/tiktok/search": GET_v1_tiktok_search,
	"GET /v1/tiktok/search/hashtags": GET_v1_tiktok_search_hashtags,
	"GET /v1/tiktok/search/suggestions": GET_v1_tiktok_search_suggestions,
	"GET /v1/tiktok/search/top": GET_v1_tiktok_search_top,
	"GET /v1/tiktok/shop/products": GET_v1_tiktok_shop_products,
	"GET /v1/tiktok/shop/products/search": GET_v1_tiktok_shop_products_search,
	"GET /v1/tiktok/songs": GET_v1_tiktok_songs,
	"GET /v1/tiktok/users/search": GET_v1_tiktok_users_search,
	"GET /v1/tiktok/videos": GET_v1_tiktok_videos,
	"GET /v1/tiktok/videos/comments": GET_v1_tiktok_videos_comments,
	"GET /v1/tiktok/videos/comments/replies":
		GET_v1_tiktok_videos_comments_replies,
	"GET /v1/tiktok/videos/download": GET_v1_tiktok_videos_download,
	"GET /v1/tiktok/videos/transcript": GET_v1_tiktok_videos_transcript,
	"GET /v1/tripadvisor/attractions": GET_v1_tripadvisor_attractions,
	"GET /v1/tripadvisor/attractions/types": GET_v1_tripadvisor_attractions_types,
	"GET /v1/tripadvisor/attractions/{locationId}":
		GET_v1_tripadvisor_attractions_locationId,
	"GET /v1/tripadvisor/attractions/{locationId}/reviews":
		GET_v1_tripadvisor_attractions_locationId_reviews,
	"GET /v1/tripadvisor/cruise-ships/{locationId}":
		GET_v1_tripadvisor_cruise_ships_locationId,
	"GET /v1/tripadvisor/cruise-ships/{locationId}/reviews":
		GET_v1_tripadvisor_cruise_ships_locationId_reviews,
	"GET /v1/tripadvisor/cruises": GET_v1_tripadvisor_cruises,
	"GET /v1/tripadvisor/hotels": GET_v1_tripadvisor_hotels,
	"GET /v1/tripadvisor/hotels/{locationId}":
		GET_v1_tripadvisor_hotels_locationId,
	"GET /v1/tripadvisor/hotels/{locationId}/reviews":
		GET_v1_tripadvisor_hotels_locationId_reviews,
	"GET /v1/tripadvisor/place": GET_v1_tripadvisor_place,
	"GET /v1/tripadvisor/places/{locationId}/reviews":
		GET_v1_tripadvisor_places_locationId_reviews,
	"GET /v1/tripadvisor/restaurants": GET_v1_tripadvisor_restaurants,
	"GET /v1/tripadvisor/restaurants/{locationId}":
		GET_v1_tripadvisor_restaurants_locationId,
	"GET /v1/tripadvisor/restaurants/{locationId}/reviews":
		GET_v1_tripadvisor_restaurants_locationId_reviews,
	"GET /v1/tripadvisor/search": GET_v1_tripadvisor_search,
	"GET /v1/trustpilot/business": GET_v1_trustpilot_business,
	"GET /v1/trustpilot/business/reviews": GET_v1_trustpilot_business_reviews,
	"GET /v1/trustpilot/search": GET_v1_trustpilot_search,
	"GET /v1/truthsocial/posts": GET_v1_truthsocial_posts,
	"GET /v1/truthsocial/profiles/{handle}": GET_v1_truthsocial_profiles_handle,
	"GET /v1/truthsocial/profiles/{handle}/posts":
		GET_v1_truthsocial_profiles_handle_posts,
	"GET /v1/twitch/clips": GET_v1_twitch_clips,
	"GET /v1/twitch/clips/transcript": GET_v1_twitch_clips_transcript,
	"GET /v1/twitch/profiles/{handle}": GET_v1_twitch_profiles_handle,
	"GET /v1/twitch/profiles/{handle}/schedule":
		GET_v1_twitch_profiles_handle_schedule,
	"GET /v1/twitch/profiles/{handle}/videos":
		GET_v1_twitch_profiles_handle_videos,
	"GET /v1/twitter/communities": GET_v1_twitter_communities,
	"GET /v1/twitter/communities/members": GET_v1_twitter_communities_members,
	"GET /v1/twitter/communities/search": GET_v1_twitter_communities_search,
	"GET /v1/twitter/communities/tweets": GET_v1_twitter_communities_tweets,
	"GET /v1/twitter/friendships": GET_v1_twitter_friendships,
	"GET /v1/twitter/hashtags": GET_v1_twitter_hashtags,
	"GET /v1/twitter/lists": GET_v1_twitter_lists,
	"GET /v1/twitter/lists/followers": GET_v1_twitter_lists_followers,
	"GET /v1/twitter/lists/members": GET_v1_twitter_lists_members,
	"GET /v1/twitter/lists/tweets": GET_v1_twitter_lists_tweets,
	"GET /v1/twitter/profiles": GET_v1_twitter_profiles,
	"GET /v1/twitter/profiles/{handle}": GET_v1_twitter_profiles_handle,
	"GET /v1/twitter/profiles/{handle}/about":
		GET_v1_twitter_profiles_handle_about,
	"GET /v1/twitter/profiles/{handle}/followers":
		GET_v1_twitter_profiles_handle_followers,
	"GET /v1/twitter/profiles/{handle}/followers/ids":
		GET_v1_twitter_profiles_handle_followers_ids,
	"GET /v1/twitter/profiles/{handle}/followers/verified":
		GET_v1_twitter_profiles_handle_followers_verified,
	"GET /v1/twitter/profiles/{handle}/following":
		GET_v1_twitter_profiles_handle_following,
	"GET /v1/twitter/profiles/{handle}/following/ids":
		GET_v1_twitter_profiles_handle_following_ids,
	"GET /v1/twitter/profiles/{handle}/media":
		GET_v1_twitter_profiles_handle_media,
	"GET /v1/twitter/profiles/{handle}/subscriptions":
		GET_v1_twitter_profiles_handle_subscriptions,
	"GET /v1/twitter/profiles/{handle}/tweets":
		GET_v1_twitter_profiles_handle_tweets,
	"GET /v1/twitter/search": GET_v1_twitter_search,
	"GET /v1/twitter/spaces": GET_v1_twitter_spaces,
	"GET /v1/twitter/spaces/stream": GET_v1_twitter_spaces_stream,
	"GET /v1/twitter/tweets": GET_v1_twitter_tweets,
	"GET /v1/twitter/tweets/batch": GET_v1_twitter_tweets_batch,
	"GET /v1/twitter/tweets/quotes": GET_v1_twitter_tweets_quotes,
	"GET /v1/twitter/tweets/replies": GET_v1_twitter_tweets_replies,
	"GET /v1/twitter/tweets/retweets": GET_v1_twitter_tweets_retweets,
	"GET /v1/twitter/tweets/transcript": GET_v1_twitter_tweets_transcript,
	"GET /v1/vimeo/categories": GET_v1_vimeo_categories,
	"GET /v1/vimeo/channels/search": GET_v1_vimeo_channels_search,
	"GET /v1/vimeo/channels/{channel}": GET_v1_vimeo_channels_channel,
	"GET /v1/vimeo/channels/{channel}/subscribers":
		GET_v1_vimeo_channels_channel_subscribers,
	"GET /v1/vimeo/channels/{channel}/videos":
		GET_v1_vimeo_channels_channel_videos,
	"GET /v1/vimeo/groups/search": GET_v1_vimeo_groups_search,
	"GET /v1/vimeo/groups/{group}": GET_v1_vimeo_groups_group,
	"GET /v1/vimeo/groups/{group}/members": GET_v1_vimeo_groups_group_members,
	"GET /v1/vimeo/groups/{group}/videos": GET_v1_vimeo_groups_group_videos,
	"GET /v1/vimeo/ondemand/{slug}": GET_v1_vimeo_ondemand_slug,
	"GET /v1/vimeo/showcases/{showcaseId}": GET_v1_vimeo_showcases_showcaseId,
	"GET /v1/vimeo/showcases/{showcaseId}/videos":
		GET_v1_vimeo_showcases_showcaseId_videos,
	"GET /v1/vimeo/tags/{tag}/videos": GET_v1_vimeo_tags_tag_videos,
	"GET /v1/vimeo/users/search": GET_v1_vimeo_users_search,
	"GET /v1/vimeo/users/{user}": GET_v1_vimeo_users_user,
	"GET /v1/vimeo/users/{user}/appearances": GET_v1_vimeo_users_user_appearances,
	"GET /v1/vimeo/users/{user}/channels": GET_v1_vimeo_users_user_channels,
	"GET /v1/vimeo/users/{user}/followers": GET_v1_vimeo_users_user_followers,
	"GET /v1/vimeo/users/{user}/following": GET_v1_vimeo_users_user_following,
	"GET /v1/vimeo/users/{user}/groups": GET_v1_vimeo_users_user_groups,
	"GET /v1/vimeo/users/{user}/likes": GET_v1_vimeo_users_user_likes,
	"GET /v1/vimeo/users/{user}/showcases": GET_v1_vimeo_users_user_showcases,
	"GET /v1/vimeo/users/{user}/videos": GET_v1_vimeo_users_user_videos,
	"GET /v1/vimeo/videos/browse": GET_v1_vimeo_videos_browse,
	"GET /v1/vimeo/videos/search": GET_v1_vimeo_videos_search,
	"GET /v1/vimeo/videos/{videoId}": GET_v1_vimeo_videos_videoId,
	"GET /v1/vimeo/videos/{videoId}/captions":
		GET_v1_vimeo_videos_videoId_captions,
	"GET /v1/vimeo/videos/{videoId}/comments":
		GET_v1_vimeo_videos_videoId_comments,
	"GET /v1/vimeo/videos/{videoId}/credits": GET_v1_vimeo_videos_videoId_credits,
	"GET /v1/vimeo/videos/{videoId}/embed": GET_v1_vimeo_videos_videoId_embed,
	"GET /v1/vimeo/videos/{videoId}/likes": GET_v1_vimeo_videos_videoId_likes,
	"GET /v1/walmart/category/products": GET_v1_walmart_category_products,
	"GET /v1/walmart/product": GET_v1_walmart_product,
	"GET /v1/walmart/product/reviews": GET_v1_walmart_product_reviews,
	"GET /v1/walmart/search": GET_v1_walmart_search,
	"GET /v1/web/ask": GET_v1_web_ask,
	"GET /v1/web/crawl": GET_v1_web_crawl,
	"POST /v1/web/extract": POST_v1_web_extract,
	"GET /v1/web/html": GET_v1_web_html,
	"GET /v1/web/map": GET_v1_web_map,
	"GET /v1/web/markdown": GET_v1_web_markdown,
	"GET /v1/web/network": GET_v1_web_network,
	"GET /v1/web/screenshot": GET_v1_web_screenshot,
	"GET /v1/web/search": GET_v1_web_search,
	"GET /v1/web/seo": GET_v1_web_seo,
	"POST /v1/webhook-deliveries/{id}/redeliver":
		POST_v1_webhook_deliveries_id_redeliver,
	"GET /v1/webhook-endpoints": GET_v1_webhook_endpoints,
	"POST /v1/webhook-endpoints": POST_v1_webhook_endpoints,
	"GET /v1/webhook-endpoints/{id}": GET_v1_webhook_endpoints_id,
	"DELETE /v1/webhook-endpoints/{id}": DELETE_v1_webhook_endpoints_id,
	"PATCH /v1/webhook-endpoints/{id}": PATCH_v1_webhook_endpoints_id,
	"GET /v1/webhook-endpoints/{id}/deliveries":
		GET_v1_webhook_endpoints_id_deliveries,
	"POST /v1/webhook-endpoints/{id}/rotate-secret":
		POST_v1_webhook_endpoints_id_rotate_secret,
	"POST /v1/webhook-endpoints/{id}/test": POST_v1_webhook_endpoints_id_test,
	"GET /v1/weibo/comments/{commentId}/replies":
		GET_v1_weibo_comments_commentId_replies,
	"GET /v1/weibo/posts/{postId}": GET_v1_weibo_posts_postId,
	"GET /v1/weibo/posts/{postId}/comments": GET_v1_weibo_posts_postId_comments,
	"GET /v1/weibo/profiles/{profileId}": GET_v1_weibo_profiles_profileId,
	"GET /v1/weibo/profiles/{profileId}/posts":
		GET_v1_weibo_profiles_profileId_posts,
	"GET /v1/weibo/search/posts": GET_v1_weibo_search_posts,
	"GET /v1/weibo/search/profiles": GET_v1_weibo_search_profiles,
	"GET /v1/weibo/trending": GET_v1_weibo_trending,
	"GET /v1/whoami": GET_v1_whoami,
	"GET /v1/wikipedia/categories/{title}/members":
		GET_v1_wikipedia_categories_title_members,
	"GET /v1/wikipedia/feed": GET_v1_wikipedia_feed,
	"GET /v1/wikipedia/geosearch": GET_v1_wikipedia_geosearch,
	"GET /v1/wikipedia/logs": GET_v1_wikipedia_logs,
	"GET /v1/wikipedia/on-this-day": GET_v1_wikipedia_on_this_day,
	"GET /v1/wikipedia/pages": GET_v1_wikipedia_pages,
	"GET /v1/wikipedia/pages/{title}": GET_v1_wikipedia_pages_title,
	"GET /v1/wikipedia/pages/{title}/backlinks":
		GET_v1_wikipedia_pages_title_backlinks,
	"GET /v1/wikipedia/pages/{title}/content":
		GET_v1_wikipedia_pages_title_content,
	"GET /v1/wikipedia/pages/{title}/history-stats":
		GET_v1_wikipedia_pages_title_history_stats,
	"GET /v1/wikipedia/pages/{title}/languages":
		GET_v1_wikipedia_pages_title_languages,
	"GET /v1/wikipedia/pages/{title}/links": GET_v1_wikipedia_pages_title_links,
	"GET /v1/wikipedia/pages/{title}/media": GET_v1_wikipedia_pages_title_media,
	"GET /v1/wikipedia/pages/{title}/pageviews":
		GET_v1_wikipedia_pages_title_pageviews,
	"GET /v1/wikipedia/pages/{title}/revisions":
		GET_v1_wikipedia_pages_title_revisions,
	"GET /v1/wikipedia/pageviews/site": GET_v1_wikipedia_pageviews_site,
	"GET /v1/wikipedia/pageviews/top": GET_v1_wikipedia_pageviews_top,
	"GET /v1/wikipedia/random": GET_v1_wikipedia_random,
	"GET /v1/wikipedia/recent-changes": GET_v1_wikipedia_recent_changes,
	"GET /v1/wikipedia/search": GET_v1_wikipedia_search,
	"GET /v1/wikipedia/search/suggest": GET_v1_wikipedia_search_suggest,
	"GET /v1/wikipedia/users/{name}": GET_v1_wikipedia_users_name,
	"GET /v1/wikipedia/users/{name}/contributions":
		GET_v1_wikipedia_users_name_contributions,
	"GET /v1/wikipedia/wikidata/entities/{id}":
		GET_v1_wikipedia_wikidata_entities_id,
	"GET /v1/wikipedia/wikidata/query": GET_v1_wikipedia_wikidata_query,
	"GET /v1/wikipedia/wikidata/search": GET_v1_wikipedia_wikidata_search,
	"GET /v1/xiaohongshu/notes/{noteId}": GET_v1_xiaohongshu_notes_noteId,
	"GET /v1/xiaohongshu/notes/{noteId}/comments":
		GET_v1_xiaohongshu_notes_noteId_comments,
	"GET /v1/xiaohongshu/profiles/{profileId}":
		GET_v1_xiaohongshu_profiles_profileId,
	"GET /v1/xiaohongshu/profiles/{profileId}/notes":
		GET_v1_xiaohongshu_profiles_profileId_notes,
	"GET /v1/xing/jobs/search": GET_v1_xing_jobs_search,
	"GET /v1/xing/jobs/{jobId}": GET_v1_xing_jobs_jobId,
	"GET /v1/yahoo-finance/calendar": GET_v1_yahoo_finance_calendar,
	"GET /v1/yahoo-finance/industries/{industry}":
		GET_v1_yahoo_finance_industries_industry,
	"GET /v1/yahoo-finance/instruments/{symbol}":
		GET_v1_yahoo_finance_instruments_symbol,
	"GET /v1/yahoo-finance/instruments/{symbol}/analyst":
		GET_v1_yahoo_finance_instruments_symbol_analyst,
	"GET /v1/yahoo-finance/instruments/{symbol}/chart":
		GET_v1_yahoo_finance_instruments_symbol_chart,
	"GET /v1/yahoo-finance/instruments/{symbol}/earnings":
		GET_v1_yahoo_finance_instruments_symbol_earnings,
	"GET /v1/yahoo-finance/instruments/{symbol}/filings":
		GET_v1_yahoo_finance_instruments_symbol_filings,
	"GET /v1/yahoo-finance/instruments/{symbol}/financials":
		GET_v1_yahoo_finance_instruments_symbol_financials,
	"GET /v1/yahoo-finance/instruments/{symbol}/fund":
		GET_v1_yahoo_finance_instruments_symbol_fund,
	"GET /v1/yahoo-finance/instruments/{symbol}/fundamentals":
		GET_v1_yahoo_finance_instruments_symbol_fundamentals,
	"GET /v1/yahoo-finance/instruments/{symbol}/holders":
		GET_v1_yahoo_finance_instruments_symbol_holders,
	"GET /v1/yahoo-finance/instruments/{symbol}/insiders":
		GET_v1_yahoo_finance_instruments_symbol_insiders,
	"GET /v1/yahoo-finance/instruments/{symbol}/insights":
		GET_v1_yahoo_finance_instruments_symbol_insights,
	"GET /v1/yahoo-finance/instruments/{symbol}/news":
		GET_v1_yahoo_finance_instruments_symbol_news,
	"GET /v1/yahoo-finance/instruments/{symbol}/options":
		GET_v1_yahoo_finance_instruments_symbol_options,
	"GET /v1/yahoo-finance/instruments/{symbol}/profile":
		GET_v1_yahoo_finance_instruments_symbol_profile,
	"GET /v1/yahoo-finance/instruments/{symbol}/related":
		GET_v1_yahoo_finance_instruments_symbol_related,
	"GET /v1/yahoo-finance/instruments/{symbol}/statistics":
		GET_v1_yahoo_finance_instruments_symbol_statistics,
	"GET /v1/yahoo-finance/instruments/{symbol}/transcripts":
		GET_v1_yahoo_finance_instruments_symbol_transcripts,
	"GET /v1/yahoo-finance/instruments/{symbol}/transcripts/{eventId}":
		GET_v1_yahoo_finance_instruments_symbol_transcripts_eventId,
	"GET /v1/yahoo-finance/lookup": GET_v1_yahoo_finance_lookup,
	"GET /v1/yahoo-finance/markets": GET_v1_yahoo_finance_markets,
	"GET /v1/yahoo-finance/quotes": GET_v1_yahoo_finance_quotes,
	"POST /v1/yahoo-finance/screener": POST_v1_yahoo_finance_screener,
	"GET /v1/yahoo-finance/screener/fields": GET_v1_yahoo_finance_screener_fields,
	"GET /v1/yahoo-finance/screeners": GET_v1_yahoo_finance_screeners,
	"GET /v1/yahoo-finance/screeners/{screenerId}":
		GET_v1_yahoo_finance_screeners_screenerId,
	"GET /v1/yahoo-finance/search": GET_v1_yahoo_finance_search,
	"GET /v1/yahoo-finance/sectors/{sector}": GET_v1_yahoo_finance_sectors_sector,
	"GET /v1/yahoo-finance/trending": GET_v1_yahoo_finance_trending,
	"GET /v1/yelp/businesses/search": GET_v1_yelp_businesses_search,
	"GET /v1/yelp/businesses/{alias}": GET_v1_yelp_businesses_alias,
	"GET /v1/yelp/businesses/{alias}/photos": GET_v1_yelp_businesses_alias_photos,
	"GET /v1/yelp/businesses/{alias}/reviews":
		GET_v1_yelp_businesses_alias_reviews,
	"GET /v1/youtube/channel": GET_v1_youtube_channel,
	"GET /v1/youtube/channels/community-posts":
		GET_v1_youtube_channels_community_posts,
	"GET /v1/youtube/channels/live-streams": GET_v1_youtube_channels_live_streams,
	"GET /v1/youtube/channels/playlists": GET_v1_youtube_channels_playlists,
	"GET /v1/youtube/channels/search": GET_v1_youtube_channels_search,
	"GET /v1/youtube/channels/shorts": GET_v1_youtube_channels_shorts,
	"GET /v1/youtube/channels/videos": GET_v1_youtube_channels_videos,
	"GET /v1/youtube/community-posts": GET_v1_youtube_community_posts,
	"GET /v1/youtube/playlists": GET_v1_youtube_playlists,
	"GET /v1/youtube/search": GET_v1_youtube_search,
	"GET /v1/youtube/search/hashtags": GET_v1_youtube_search_hashtags,
	"GET /v1/youtube/search/suggestions": GET_v1_youtube_search_suggestions,
	"GET /v1/youtube/shorts/trending": GET_v1_youtube_shorts_trending,
	"GET /v1/youtube/videos": GET_v1_youtube_videos,
	"GET /v1/youtube/videos/comments": GET_v1_youtube_videos_comments,
	"GET /v1/youtube/videos/comments/analysis":
		GET_v1_youtube_videos_comments_analysis,
	"GET /v1/youtube/videos/comments/replies":
		GET_v1_youtube_videos_comments_replies,
	"GET /v1/youtube/videos/sponsors": GET_v1_youtube_videos_sponsors,
	"GET /v1/youtube/videos/transcript": GET_v1_youtube_videos_transcript,
	"GET /v2/instagram/audio/search": GET_v2_instagram_audio_search,
	"GET /v2/instagram/audio/{audioId}": GET_v2_instagram_audio_audioId,
	"GET /v2/instagram/audio/{audioId}/media":
		GET_v2_instagram_audio_audioId_media,
	"GET /v2/instagram/hashtags/search": GET_v2_instagram_hashtags_search,
	"GET /v2/instagram/hashtags/{hashtag}": GET_v2_instagram_hashtags_hashtag,
	"GET /v2/instagram/hashtags/{hashtag}/media":
		GET_v2_instagram_hashtags_hashtag_media,
	"GET /v2/instagram/highlights/{highlightId}":
		GET_v2_instagram_highlights_highlightId,
	"GET /v2/instagram/locations/search": GET_v2_instagram_locations_search,
	"GET /v2/instagram/locations/{locationId}":
		GET_v2_instagram_locations_locationId,
	"GET /v2/instagram/locations/{locationId}/media":
		GET_v2_instagram_locations_locationId_media,
	"GET /v2/instagram/media/{media}": GET_v2_instagram_media_media,
	"GET /v2/instagram/media/{media}/comments":
		GET_v2_instagram_media_media_comments,
	"GET /v2/instagram/media/{media}/comments/{commentId}/likers":
		GET_v2_instagram_media_media_comments_commentId_likers,
	"GET /v2/instagram/media/{media}/comments/{commentId}/replies":
		GET_v2_instagram_media_media_comments_commentId_replies,
	"GET /v2/instagram/media/{media}/likers": GET_v2_instagram_media_media_likers,
	"GET /v2/instagram/media/{media}/transcript":
		GET_v2_instagram_media_media_transcript,
	"GET /v2/instagram/profiles/search": GET_v2_instagram_profiles_search,
	"GET /v2/instagram/profiles/{profile}": GET_v2_instagram_profiles_profile,
	"GET /v2/instagram/profiles/{profile}/engagement":
		GET_v2_instagram_profiles_profile_engagement,
	"GET /v2/instagram/profiles/{profile}/followers":
		GET_v2_instagram_profiles_profile_followers,
	"GET /v2/instagram/profiles/{profile}/followers/search":
		GET_v2_instagram_profiles_profile_followers_search,
	"GET /v2/instagram/profiles/{profile}/following":
		GET_v2_instagram_profiles_profile_following,
	"GET /v2/instagram/profiles/{profile}/following/search":
		GET_v2_instagram_profiles_profile_following_search,
	"GET /v2/instagram/profiles/{profile}/highlights":
		GET_v2_instagram_profiles_profile_highlights,
	"GET /v2/instagram/profiles/{profile}/media":
		GET_v2_instagram_profiles_profile_media,
	"GET /v2/instagram/profiles/{profile}/similar":
		GET_v2_instagram_profiles_profile_similar,
	"GET /v2/instagram/profiles/{profile}/stories":
		GET_v2_instagram_profiles_profile_stories,
	"GET /v2/instagram/reels/search": GET_v2_instagram_reels_search,
	"GET /v2/instagram/reels/trending": GET_v2_instagram_reels_trending,
	"GET /v2/instagram/stories/{storyId}": GET_v2_instagram_stories_storyId,
	"GET /v2/instagram/topics/{topic}": GET_v2_instagram_topics_topic,
	"GET /v2/linkedin/activities/{activityId}":
		GET_v2_linkedin_activities_activityId,
	"GET /v2/linkedin/activities/{activityId}/comments":
		GET_v2_linkedin_activities_activityId_comments,
	"GET /v2/linkedin/activities/{activityId}/reactions":
		GET_v2_linkedin_activities_activityId_reactions,
	"GET /v2/linkedin/comments/replies": GET_v2_linkedin_comments_replies,
	"GET /v2/linkedin/groups/{groupId}": GET_v2_linkedin_groups_groupId,
	"GET /v2/linkedin/groups/{groupId}/posts":
		GET_v2_linkedin_groups_groupId_posts,
	"GET /v2/linkedin/jobs/batch": GET_v2_linkedin_jobs_batch,
	"GET /v2/linkedin/jobs/search": GET_v2_linkedin_jobs_search,
	"GET /v2/linkedin/jobs/{jobId}": GET_v2_linkedin_jobs_jobId,
	"GET /v2/linkedin/jobs/{jobId}/hiring-team":
		GET_v2_linkedin_jobs_jobId_hiring_team,
	"GET /v2/linkedin/jobs/{jobId}/related-views":
		GET_v2_linkedin_jobs_jobId_related_views,
	"GET /v2/linkedin/jobs/{jobId}/similar": GET_v2_linkedin_jobs_jobId_similar,
	"GET /v2/linkedin/locations/search": GET_v2_linkedin_locations_search,
	"GET /v2/linkedin/organizations": GET_v2_linkedin_organizations,
	"GET /v2/linkedin/organizations/batch": GET_v2_linkedin_organizations_batch,
	"GET /v2/linkedin/organizations/jobs": GET_v2_linkedin_organizations_jobs,
	"GET /v2/linkedin/organizations/resolve":
		GET_v2_linkedin_organizations_resolve,
	"GET /v2/linkedin/organizations/search": GET_v2_linkedin_organizations_search,
	"GET /v2/linkedin/organizations/{organizationId}/affiliated":
		GET_v2_linkedin_organizations_organizationId_affiliated,
	"GET /v2/linkedin/organizations/{organizationId}/headcount":
		GET_v2_linkedin_organizations_organizationId_headcount,
	"GET /v2/linkedin/organizations/{organizationId}/insights":
		GET_v2_linkedin_organizations_organizationId_insights,
	"GET /v2/linkedin/organizations/{organizationId}/posts":
		GET_v2_linkedin_organizations_organizationId_posts,
	"GET /v2/linkedin/organizations/{organizationId}/similar":
		GET_v2_linkedin_organizations_organizationId_similar,
	"GET /v2/linkedin/people/resolve": GET_v2_linkedin_people_resolve,
	"GET /v2/linkedin/people/search": GET_v2_linkedin_people_search,
	"GET /v2/linkedin/people/{entityId}/comments":
		GET_v2_linkedin_people_entityId_comments,
	"GET /v2/linkedin/people/{entityId}/employment-history":
		GET_v2_linkedin_people_entityId_employment_history,
	"GET /v2/linkedin/people/{entityId}/interests":
		GET_v2_linkedin_people_entityId_interests,
	"GET /v2/linkedin/people/{entityId}/posts":
		GET_v2_linkedin_people_entityId_posts,
	"GET /v2/linkedin/people/{entityId}/reactions":
		GET_v2_linkedin_people_entityId_reactions,
	"GET /v2/linkedin/people/{entityId}/recommendations":
		GET_v2_linkedin_people_entityId_recommendations,
	"GET /v2/linkedin/people/{entityId}/similar":
		GET_v2_linkedin_people_entityId_similar,
	"GET /v2/linkedin/profiles": GET_v2_linkedin_profiles,
	"GET /v2/linkedin/profiles/batch": GET_v2_linkedin_profiles_batch,
	"GET /v2/linkedin/profiles/contact": GET_v2_linkedin_profiles_contact,
	"GET /v2/linkedin/profiles/email": GET_v2_linkedin_profiles_email,
	"GET /v2/linkedin/profiles/featured": GET_v2_linkedin_profiles_featured,
	"GET /v2/linkedin/profiles/phones": GET_v2_linkedin_profiles_phones,
	"GET /v2/linkedin/schools/search": GET_v2_linkedin_schools_search,
} as const;

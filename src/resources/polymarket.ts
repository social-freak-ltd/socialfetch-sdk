import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_polymarket_biggest_wins_PathParams,
	GET_v1_polymarket_biggest_wins_Query,
	GET_v1_polymarket_biggest_wins_Response,
	GET_v1_polymarket_books_PathParams,
	GET_v1_polymarket_books_Query,
	GET_v1_polymarket_books_Response,
	GET_v1_polymarket_events_eventId_comments_PathParams,
	GET_v1_polymarket_events_eventId_comments_Query,
	GET_v1_polymarket_events_eventId_comments_Response,
	GET_v1_polymarket_events_eventIdOrSlug_annotations_PathParams,
	GET_v1_polymarket_events_eventIdOrSlug_annotations_Query,
	GET_v1_polymarket_events_eventIdOrSlug_annotations_Response,
	GET_v1_polymarket_events_eventIdOrSlug_insights_PathParams,
	GET_v1_polymarket_events_eventIdOrSlug_insights_Query,
	GET_v1_polymarket_events_eventIdOrSlug_insights_Response,
	GET_v1_polymarket_events_eventIdOrSlug_PathParams,
	GET_v1_polymarket_events_eventIdOrSlug_Query,
	GET_v1_polymarket_events_eventIdOrSlug_Response,
	GET_v1_polymarket_events_PathParams,
	GET_v1_polymarket_events_Query,
	GET_v1_polymarket_events_Response,
	GET_v1_polymarket_leaderboard_PathParams,
	GET_v1_polymarket_leaderboard_Query,
	GET_v1_polymarket_leaderboard_Response,
	GET_v1_polymarket_markets_batch_PathParams,
	GET_v1_polymarket_markets_batch_Query,
	GET_v1_polymarket_markets_batch_Response,
	GET_v1_polymarket_markets_conditionId_holders_PathParams,
	GET_v1_polymarket_markets_conditionId_holders_Query,
	GET_v1_polymarket_markets_conditionId_holders_Response,
	GET_v1_polymarket_markets_conditionId_resolution_PathParams,
	GET_v1_polymarket_markets_conditionId_resolution_Query,
	GET_v1_polymarket_markets_conditionId_resolution_Response,
	GET_v1_polymarket_markets_conditionId_stats_PathParams,
	GET_v1_polymarket_markets_conditionId_stats_Query,
	GET_v1_polymarket_markets_conditionId_stats_Response,
	GET_v1_polymarket_markets_conditionId_trades_PathParams,
	GET_v1_polymarket_markets_conditionId_trades_Query,
	GET_v1_polymarket_markets_conditionId_trades_Response,
	GET_v1_polymarket_markets_marketIdSlugOrConditionId_PathParams,
	GET_v1_polymarket_markets_marketIdSlugOrConditionId_Query,
	GET_v1_polymarket_markets_marketIdSlugOrConditionId_Response,
	GET_v1_polymarket_markets_PathParams,
	GET_v1_polymarket_markets_Query,
	GET_v1_polymarket_markets_Response,
	GET_v1_polymarket_movers_PathParams,
	GET_v1_polymarket_movers_Query,
	GET_v1_polymarket_movers_Response,
	GET_v1_polymarket_perps_instruments_instrumentId_book_PathParams,
	GET_v1_polymarket_perps_instruments_instrumentId_book_Query,
	GET_v1_polymarket_perps_instruments_instrumentId_book_Response,
	GET_v1_polymarket_perps_instruments_instrumentId_klines_PathParams,
	GET_v1_polymarket_perps_instruments_instrumentId_klines_Query,
	GET_v1_polymarket_perps_instruments_instrumentId_klines_Response,
	GET_v1_polymarket_perps_instruments_instrumentId_trades_PathParams,
	GET_v1_polymarket_perps_instruments_instrumentId_trades_Query,
	GET_v1_polymarket_perps_instruments_instrumentId_trades_Response,
	GET_v1_polymarket_perps_instruments_PathParams,
	GET_v1_polymarket_perps_instruments_Query,
	GET_v1_polymarket_perps_instruments_Response,
	GET_v1_polymarket_perps_leaderboard_PathParams,
	GET_v1_polymarket_perps_leaderboard_Query,
	GET_v1_polymarket_perps_leaderboard_Response,
	GET_v1_polymarket_perps_tickers_PathParams,
	GET_v1_polymarket_perps_tickers_Query,
	GET_v1_polymarket_perps_tickers_Response,
	GET_v1_polymarket_prices_PathParams,
	GET_v1_polymarket_prices_Query,
	GET_v1_polymarket_prices_Response,
	GET_v1_polymarket_search_PathParams,
	GET_v1_polymarket_search_Query,
	GET_v1_polymarket_search_Response,
	GET_v1_polymarket_series_idOrSlug_PathParams,
	GET_v1_polymarket_series_idOrSlug_Query,
	GET_v1_polymarket_series_idOrSlug_Response,
	GET_v1_polymarket_series_PathParams,
	GET_v1_polymarket_series_Query,
	GET_v1_polymarket_series_Response,
	GET_v1_polymarket_sports_PathParams,
	GET_v1_polymarket_sports_Query,
	GET_v1_polymarket_sports_Response,
	GET_v1_polymarket_tags_idOrSlug_PathParams,
	GET_v1_polymarket_tags_idOrSlug_Query,
	GET_v1_polymarket_tags_idOrSlug_Response,
	GET_v1_polymarket_tags_PathParams,
	GET_v1_polymarket_tags_Query,
	GET_v1_polymarket_tags_Response,
	GET_v1_polymarket_teams_PathParams,
	GET_v1_polymarket_teams_Query,
	GET_v1_polymarket_teams_Response,
	GET_v1_polymarket_tokens_tokenId_price_history_PathParams,
	GET_v1_polymarket_tokens_tokenId_price_history_Query,
	GET_v1_polymarket_tokens_tokenId_price_history_Response,
	GET_v1_polymarket_trades_PathParams,
	GET_v1_polymarket_trades_Query,
	GET_v1_polymarket_trades_Response,
	GET_v1_polymarket_us_events_idOrSlug_PathParams,
	GET_v1_polymarket_us_events_idOrSlug_Query,
	GET_v1_polymarket_us_events_idOrSlug_Response,
	GET_v1_polymarket_us_events_PathParams,
	GET_v1_polymarket_us_events_Query,
	GET_v1_polymarket_us_events_Response,
	GET_v1_polymarket_us_markets_idOrSlug_PathParams,
	GET_v1_polymarket_us_markets_idOrSlug_Query,
	GET_v1_polymarket_us_markets_idOrSlug_Response,
	GET_v1_polymarket_us_series_PathParams,
	GET_v1_polymarket_us_series_Query,
	GET_v1_polymarket_us_series_Response,
	GET_v1_polymarket_users_PathParams,
	GET_v1_polymarket_users_Query,
	GET_v1_polymarket_users_Response,
	GET_v1_polymarket_users_wallet_activity_PathParams,
	GET_v1_polymarket_users_wallet_activity_Query,
	GET_v1_polymarket_users_wallet_activity_Response,
	GET_v1_polymarket_users_wallet_pnl_PathParams,
	GET_v1_polymarket_users_wallet_pnl_Query,
	GET_v1_polymarket_users_wallet_pnl_Response,
	GET_v1_polymarket_users_wallet_positions_PathParams,
	GET_v1_polymarket_users_wallet_positions_Query,
	GET_v1_polymarket_users_wallet_positions_Response,
	GET_v1_polymarket_users_wallet_stats_PathParams,
	GET_v1_polymarket_users_wallet_stats_Query,
	GET_v1_polymarket_users_wallet_stats_Response,
	GET_v1_polymarket_users_walletOrUsername_PathParams,
	GET_v1_polymarket_users_walletOrUsername_Query,
	GET_v1_polymarket_users_walletOrUsername_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_polymarket_biggest_wins,
	GET_v1_polymarket_books,
	GET_v1_polymarket_events,
	GET_v1_polymarket_events_eventId_comments,
	GET_v1_polymarket_events_eventIdOrSlug,
	GET_v1_polymarket_events_eventIdOrSlug_annotations,
	GET_v1_polymarket_events_eventIdOrSlug_insights,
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
	GET_v1_polymarket_users_wallet_activity,
	GET_v1_polymarket_users_wallet_pnl,
	GET_v1_polymarket_users_wallet_positions,
	GET_v1_polymarket_users_wallet_stats,
	GET_v1_polymarket_users_walletOrUsername,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) {
			query[key] = value as string | number | boolean;
		}
	}
	return query;
}

export type PolymarketListEventsResponse = GET_v1_polymarket_events_Response;
export type PolymarketListEventsParams = GET_v1_polymarket_events_PathParams &
	GET_v1_polymarket_events_Query;

export type PolymarketGetEventResponse =
	GET_v1_polymarket_events_eventIdOrSlug_Response;
export type PolymarketGetEventParams =
	GET_v1_polymarket_events_eventIdOrSlug_PathParams &
		GET_v1_polymarket_events_eventIdOrSlug_Query;

export type PolymarketGetEventInsightsResponse =
	GET_v1_polymarket_events_eventIdOrSlug_insights_Response;
export type PolymarketGetEventInsightsParams =
	GET_v1_polymarket_events_eventIdOrSlug_insights_PathParams &
		GET_v1_polymarket_events_eventIdOrSlug_insights_Query;

export type PolymarketListEventAnnotationsResponse =
	GET_v1_polymarket_events_eventIdOrSlug_annotations_Response;
export type PolymarketListEventAnnotationsParams =
	GET_v1_polymarket_events_eventIdOrSlug_annotations_PathParams &
		GET_v1_polymarket_events_eventIdOrSlug_annotations_Query;

export type PolymarketListEventCommentsResponse =
	GET_v1_polymarket_events_eventId_comments_Response;
export type PolymarketListEventCommentsParams =
	GET_v1_polymarket_events_eventId_comments_PathParams &
		GET_v1_polymarket_events_eventId_comments_Query;

export type PolymarketListMarketsResponse = GET_v1_polymarket_markets_Response;
export type PolymarketListMarketsParams = GET_v1_polymarket_markets_PathParams &
	GET_v1_polymarket_markets_Query;

export type PolymarketGetMarketsBatchResponse =
	GET_v1_polymarket_markets_batch_Response;
export type PolymarketGetMarketsBatchParams =
	GET_v1_polymarket_markets_batch_PathParams &
		GET_v1_polymarket_markets_batch_Query;

export type PolymarketGetMarketResponse =
	GET_v1_polymarket_markets_marketIdSlugOrConditionId_Response;
export type PolymarketGetMarketParams =
	GET_v1_polymarket_markets_marketIdSlugOrConditionId_PathParams &
		GET_v1_polymarket_markets_marketIdSlugOrConditionId_Query;

export type PolymarketGetMarketResolutionResponse =
	GET_v1_polymarket_markets_conditionId_resolution_Response;
export type PolymarketGetMarketResolutionParams =
	GET_v1_polymarket_markets_conditionId_resolution_PathParams &
		GET_v1_polymarket_markets_conditionId_resolution_Query;

export type PolymarketGetMarketStatsResponse =
	GET_v1_polymarket_markets_conditionId_stats_Response;
export type PolymarketGetMarketStatsParams =
	GET_v1_polymarket_markets_conditionId_stats_PathParams &
		GET_v1_polymarket_markets_conditionId_stats_Query;

export type PolymarketListMarketHoldersResponse =
	GET_v1_polymarket_markets_conditionId_holders_Response;
export type PolymarketListMarketHoldersParams =
	GET_v1_polymarket_markets_conditionId_holders_PathParams &
		GET_v1_polymarket_markets_conditionId_holders_Query;

export type PolymarketListMarketTradesResponse =
	GET_v1_polymarket_markets_conditionId_trades_Response;
export type PolymarketListMarketTradesParams =
	GET_v1_polymarket_markets_conditionId_trades_PathParams &
		GET_v1_polymarket_markets_conditionId_trades_Query;

export type PolymarketGetBooksResponse = GET_v1_polymarket_books_Response;
export type PolymarketGetBooksParams = GET_v1_polymarket_books_PathParams &
	GET_v1_polymarket_books_Query;

export type PolymarketGetPricesResponse = GET_v1_polymarket_prices_Response;
export type PolymarketGetPricesParams = GET_v1_polymarket_prices_PathParams &
	GET_v1_polymarket_prices_Query;

export type PolymarketListPriceHistoryResponse =
	GET_v1_polymarket_tokens_tokenId_price_history_Response;
export type PolymarketListPriceHistoryParams =
	GET_v1_polymarket_tokens_tokenId_price_history_PathParams &
		GET_v1_polymarket_tokens_tokenId_price_history_Query;

export type PolymarketListTradesResponse = GET_v1_polymarket_trades_Response;
export type PolymarketListTradesParams = GET_v1_polymarket_trades_PathParams &
	GET_v1_polymarket_trades_Query;

export type PolymarketListTagsResponse = GET_v1_polymarket_tags_Response;
export type PolymarketListTagsParams = GET_v1_polymarket_tags_PathParams &
	GET_v1_polymarket_tags_Query;

export type PolymarketGetTagResponse = GET_v1_polymarket_tags_idOrSlug_Response;
export type PolymarketGetTagParams =
	GET_v1_polymarket_tags_idOrSlug_PathParams &
		GET_v1_polymarket_tags_idOrSlug_Query;

export type PolymarketListSeriesResponse = GET_v1_polymarket_series_Response;
export type PolymarketListSeriesParams = GET_v1_polymarket_series_PathParams &
	GET_v1_polymarket_series_Query;

export type PolymarketGetSeriesResponse =
	GET_v1_polymarket_series_idOrSlug_Response;
export type PolymarketGetSeriesParams =
	GET_v1_polymarket_series_idOrSlug_PathParams &
		GET_v1_polymarket_series_idOrSlug_Query;

export type PolymarketListSportsResponse = GET_v1_polymarket_sports_Response;
export type PolymarketListSportsParams = GET_v1_polymarket_sports_PathParams &
	GET_v1_polymarket_sports_Query;

export type PolymarketListTeamsResponse = GET_v1_polymarket_teams_Response;
export type PolymarketListTeamsParams = GET_v1_polymarket_teams_PathParams &
	GET_v1_polymarket_teams_Query;

export type PolymarketSearchResponse = GET_v1_polymarket_search_Response;
export type PolymarketSearchParams = GET_v1_polymarket_search_PathParams &
	GET_v1_polymarket_search_Query;

export type PolymarketListMoversResponse = GET_v1_polymarket_movers_Response;
export type PolymarketListMoversParams = GET_v1_polymarket_movers_PathParams &
	GET_v1_polymarket_movers_Query;

export type PolymarketGetUserResponse =
	GET_v1_polymarket_users_walletOrUsername_Response;
export type PolymarketGetUserParams =
	GET_v1_polymarket_users_walletOrUsername_PathParams &
		GET_v1_polymarket_users_walletOrUsername_Query;

export type PolymarketSearchUsersResponse = GET_v1_polymarket_users_Response;
export type PolymarketSearchUsersParams = GET_v1_polymarket_users_PathParams &
	GET_v1_polymarket_users_Query;

export type PolymarketListUserPositionsResponse =
	GET_v1_polymarket_users_wallet_positions_Response;
export type PolymarketListUserPositionsParams =
	GET_v1_polymarket_users_wallet_positions_PathParams &
		GET_v1_polymarket_users_wallet_positions_Query;

export type PolymarketListUserActivityResponse =
	GET_v1_polymarket_users_wallet_activity_Response;
export type PolymarketListUserActivityParams =
	GET_v1_polymarket_users_wallet_activity_PathParams &
		GET_v1_polymarket_users_wallet_activity_Query;

export type PolymarketGetUserStatsResponse =
	GET_v1_polymarket_users_wallet_stats_Response;
export type PolymarketGetUserStatsParams =
	GET_v1_polymarket_users_wallet_stats_PathParams &
		GET_v1_polymarket_users_wallet_stats_Query;

export type PolymarketListUserPnlResponse =
	GET_v1_polymarket_users_wallet_pnl_Response;
export type PolymarketListUserPnlParams =
	GET_v1_polymarket_users_wallet_pnl_PathParams &
		GET_v1_polymarket_users_wallet_pnl_Query;

export type PolymarketListLeaderboardResponse =
	GET_v1_polymarket_leaderboard_Response;
export type PolymarketListLeaderboardParams =
	GET_v1_polymarket_leaderboard_PathParams &
		GET_v1_polymarket_leaderboard_Query;

export type PolymarketListBiggestWinsResponse =
	GET_v1_polymarket_biggest_wins_Response;
export type PolymarketListBiggestWinsParams =
	GET_v1_polymarket_biggest_wins_PathParams &
		GET_v1_polymarket_biggest_wins_Query;

export type PolymarketListPerpsInstrumentsResponse =
	GET_v1_polymarket_perps_instruments_Response;
export type PolymarketListPerpsInstrumentsParams =
	GET_v1_polymarket_perps_instruments_PathParams &
		GET_v1_polymarket_perps_instruments_Query;

export type PolymarketListPerpsTickersResponse =
	GET_v1_polymarket_perps_tickers_Response;
export type PolymarketListPerpsTickersParams =
	GET_v1_polymarket_perps_tickers_PathParams &
		GET_v1_polymarket_perps_tickers_Query;

export type PolymarketListPerpsKlinesResponse =
	GET_v1_polymarket_perps_instruments_instrumentId_klines_Response;
export type PolymarketListPerpsKlinesParams =
	GET_v1_polymarket_perps_instruments_instrumentId_klines_PathParams &
		GET_v1_polymarket_perps_instruments_instrumentId_klines_Query;

export type PolymarketGetPerpsBookResponse =
	GET_v1_polymarket_perps_instruments_instrumentId_book_Response;
export type PolymarketGetPerpsBookParams =
	GET_v1_polymarket_perps_instruments_instrumentId_book_PathParams &
		GET_v1_polymarket_perps_instruments_instrumentId_book_Query;

export type PolymarketListPerpsTradesResponse =
	GET_v1_polymarket_perps_instruments_instrumentId_trades_Response;
export type PolymarketListPerpsTradesParams =
	GET_v1_polymarket_perps_instruments_instrumentId_trades_PathParams &
		GET_v1_polymarket_perps_instruments_instrumentId_trades_Query;

export type PolymarketListPerpsLeaderboardResponse =
	GET_v1_polymarket_perps_leaderboard_Response;
export type PolymarketListPerpsLeaderboardParams =
	GET_v1_polymarket_perps_leaderboard_PathParams &
		GET_v1_polymarket_perps_leaderboard_Query;

export type PolymarketListUsEventsResponse =
	GET_v1_polymarket_us_events_Response;
export type PolymarketListUsEventsParams =
	GET_v1_polymarket_us_events_PathParams & GET_v1_polymarket_us_events_Query;

export type PolymarketGetUsEventResponse =
	GET_v1_polymarket_us_events_idOrSlug_Response;
export type PolymarketGetUsEventParams =
	GET_v1_polymarket_us_events_idOrSlug_PathParams &
		GET_v1_polymarket_us_events_idOrSlug_Query;

export type PolymarketGetUsMarketResponse =
	GET_v1_polymarket_us_markets_idOrSlug_Response;
export type PolymarketGetUsMarketParams =
	GET_v1_polymarket_us_markets_idOrSlug_PathParams &
		GET_v1_polymarket_us_markets_idOrSlug_Query;

export type PolymarketListUsSeriesResponse =
	GET_v1_polymarket_us_series_Response;
export type PolymarketListUsSeriesParams =
	GET_v1_polymarket_us_series_PathParams & GET_v1_polymarket_us_series_Query;

/** Polymarket: events, markets, trading data, people, Perps and the US exchange. */
export class SocialFetchPolymarketResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** List Polymarket events with their markets' headline numbers. */
	listEvents(
		params: PolymarketListEventsParams,
	): Promise<Result<PolymarketListEventsResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_events.path, {});
		return requestJson<PolymarketListEventsResponse>(this.config, path, {
			method: GET_v1_polymarket_events.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one event with full market records. */
	getEvent(
		params: PolymarketGetEventParams,
	): Promise<Result<PolymarketGetEventResponse, SocialFetchSdkError>> {
		const { eventIdOrSlug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_events_eventIdOrSlug.path,
			{ eventIdOrSlug: params.eventIdOrSlug },
		);
		return requestJson<PolymarketGetEventResponse>(this.config, path, {
			method: GET_v1_polymarket_events_eventIdOrSlug.method,
			query: toQuery(queryRest),
		});
	}

	/** Get the written context behind an event. */
	getEventInsights(
		params: PolymarketGetEventInsightsParams,
	): Promise<Result<PolymarketGetEventInsightsResponse, SocialFetchSdkError>> {
		const { eventIdOrSlug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_events_eventIdOrSlug_insights.path,
			{ eventIdOrSlug: params.eventIdOrSlug },
		);
		return requestJson<PolymarketGetEventInsightsResponse>(this.config, path, {
			method: GET_v1_polymarket_events_eventIdOrSlug_insights.method,
			query: toQuery(queryRest),
		});
	}

	/** List dated explanations of an event's price moves. */
	listEventAnnotations(
		params: PolymarketListEventAnnotationsParams,
	): Promise<
		Result<PolymarketListEventAnnotationsResponse, SocialFetchSdkError>
	> {
		const { eventIdOrSlug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_events_eventIdOrSlug_annotations.path,
			{ eventIdOrSlug: params.eventIdOrSlug },
		);
		return requestJson<PolymarketListEventAnnotationsResponse>(
			this.config,
			path,
			{
				method: GET_v1_polymarket_events_eventIdOrSlug_annotations.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List comments and replies on an event. */
	listEventComments(
		params: PolymarketListEventCommentsParams,
	): Promise<Result<PolymarketListEventCommentsResponse, SocialFetchSdkError>> {
		const { eventId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_events_eventId_comments.path,
			{ eventId: params.eventId },
		);
		return requestJson<PolymarketListEventCommentsResponse>(this.config, path, {
			method: GET_v1_polymarket_events_eventId_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** List Polymarket markets with filters and sorting. */
	listMarkets(
		params: PolymarketListMarketsParams,
	): Promise<Result<PolymarketListMarketsResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_markets.path, {});
		return requestJson<PolymarketListMarketsResponse>(this.config, path, {
			method: GET_v1_polymarket_markets.method,
			query: toQuery(queryRest),
		});
	}

	/** Look up several markets by condition id or token id. */
	getMarketsBatch(
		params: PolymarketGetMarketsBatchParams,
	): Promise<Result<PolymarketGetMarketsBatchResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_markets_batch.path,
			{},
		);
		return requestJson<PolymarketGetMarketsBatchResponse>(this.config, path, {
			method: GET_v1_polymarket_markets_batch.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one market by id, slug or condition id. */
	getMarket(
		params: PolymarketGetMarketParams,
	): Promise<Result<PolymarketGetMarketResponse, SocialFetchSdkError>> {
		const { marketIdSlugOrConditionId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_markets_marketIdSlugOrConditionId.path,
			{ marketIdSlugOrConditionId: params.marketIdSlugOrConditionId },
		);
		return requestJson<PolymarketGetMarketResponse>(this.config, path, {
			method: GET_v1_polymarket_markets_marketIdSlugOrConditionId.method,
			query: toQuery(queryRest),
		});
	}

	/** Read how a market resolved or is resolving. */
	getMarketResolution(
		params: PolymarketGetMarketResolutionParams,
	): Promise<
		Result<PolymarketGetMarketResolutionResponse, SocialFetchSdkError>
	> {
		const { conditionId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_markets_conditionId_resolution.path,
			{ conditionId: params.conditionId },
		);
		return requestJson<PolymarketGetMarketResolutionResponse>(
			this.config,
			path,
			{
				method: GET_v1_polymarket_markets_conditionId_resolution.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Read open interest and taker volume for a market. */
	getMarketStats(
		params: PolymarketGetMarketStatsParams,
	): Promise<Result<PolymarketGetMarketStatsResponse, SocialFetchSdkError>> {
		const { conditionId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_markets_conditionId_stats.path,
			{ conditionId: params.conditionId },
		);
		return requestJson<PolymarketGetMarketStatsResponse>(this.config, path, {
			method: GET_v1_polymarket_markets_conditionId_stats.method,
			query: toQuery(queryRest),
		});
	}

	/** List the largest holders of a market's outcomes. */
	listMarketHolders(
		params: PolymarketListMarketHoldersParams,
	): Promise<Result<PolymarketListMarketHoldersResponse, SocialFetchSdkError>> {
		const { conditionId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_markets_conditionId_holders.path,
			{ conditionId: params.conditionId },
		);
		return requestJson<PolymarketListMarketHoldersResponse>(this.config, path, {
			method: GET_v1_polymarket_markets_conditionId_holders.method,
			query: toQuery(queryRest),
		});
	}

	/** Page the public trade tape for one market. */
	listMarketTrades(
		params: PolymarketListMarketTradesParams,
	): Promise<Result<PolymarketListMarketTradesResponse, SocialFetchSdkError>> {
		const { conditionId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_markets_conditionId_trades.path,
			{ conditionId: params.conditionId },
		);
		return requestJson<PolymarketListMarketTradesResponse>(this.config, path, {
			method: GET_v1_polymarket_markets_conditionId_trades.method,
			query: toQuery(queryRest),
		});
	}

	/** Get order books for up to 150 outcome tokens. */
	getBooks(
		params: PolymarketGetBooksParams,
	): Promise<Result<PolymarketGetBooksResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_books.path, {});
		return requestJson<PolymarketGetBooksResponse>(this.config, path, {
			method: GET_v1_polymarket_books.method,
			query: toQuery(queryRest),
		});
	}

	/** Get best bid, ask, midpoint and spread for up to 150 tokens. */
	getPrices(
		params: PolymarketGetPricesParams,
	): Promise<Result<PolymarketGetPricesResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_prices.path, {});
		return requestJson<PolymarketGetPricesResponse>(this.config, path, {
			method: GET_v1_polymarket_prices.method,
			query: toQuery(queryRest),
		});
	}

	/** Read a token's bucketed price history. */
	listPriceHistory(
		params: PolymarketListPriceHistoryParams,
	): Promise<Result<PolymarketListPriceHistoryResponse, SocialFetchSdkError>> {
		const { tokenId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_tokens_tokenId_price_history.path,
			{ tokenId: params.tokenId },
		);
		return requestJson<PolymarketListPriceHistoryResponse>(this.config, path, {
			method: GET_v1_polymarket_tokens_tokenId_price_history.method,
			query: toQuery(queryRest),
		});
	}

	/** Page the public trade tape across markets. */
	listTrades(
		params: PolymarketListTradesParams,
	): Promise<Result<PolymarketListTradesResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_trades.path, {});
		return requestJson<PolymarketListTradesResponse>(this.config, path, {
			method: GET_v1_polymarket_trades.method,
			query: toQuery(queryRest),
		});
	}

	/** List topic tags with ids and slugs. */
	listTags(
		params: PolymarketListTagsParams,
	): Promise<Result<PolymarketListTagsResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_tags.path, {});
		return requestJson<PolymarketListTagsResponse>(this.config, path, {
			method: GET_v1_polymarket_tags.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one tag by id or slug, with optional related tags. */
	getTag(
		params: PolymarketGetTagParams,
	): Promise<Result<PolymarketGetTagResponse, SocialFetchSdkError>> {
		const { idOrSlug, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_tags_idOrSlug.path, {
			idOrSlug: params.idOrSlug,
		});
		return requestJson<PolymarketGetTagResponse>(this.config, path, {
			method: GET_v1_polymarket_tags_idOrSlug.method,
			query: toQuery(queryRest),
		});
	}

	/** List recurring series, filtered by recurrence and state. */
	listSeries(
		params: PolymarketListSeriesParams,
	): Promise<Result<PolymarketListSeriesResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_series.path, {});
		return requestJson<PolymarketListSeriesResponse>(this.config, path, {
			method: GET_v1_polymarket_series.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one series by id or slug, with optional recent events. */
	getSeries(
		params: PolymarketGetSeriesParams,
	): Promise<Result<PolymarketGetSeriesResponse, SocialFetchSdkError>> {
		const { idOrSlug, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_series_idOrSlug.path, {
			idOrSlug: params.idOrSlug,
		});
		return requestJson<PolymarketGetSeriesResponse>(this.config, path, {
			method: GET_v1_polymarket_series_idOrSlug.method,
			query: toQuery(queryRest),
		});
	}

	/** List the sports and leagues Polymarket covers. */
	listSports(
		params: PolymarketListSportsParams,
	): Promise<Result<PolymarketListSportsResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_sports.path, {});
		return requestJson<PolymarketListSportsResponse>(this.config, path, {
			method: GET_v1_polymarket_sports.method,
			query: toQuery(queryRest),
		});
	}

	/** List teams and fighters by league or name. */
	listTeams(
		params: PolymarketListTeamsParams,
	): Promise<Result<PolymarketListTeamsResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_teams.path, {});
		return requestJson<PolymarketListTeamsResponse>(this.config, path, {
			method: GET_v1_polymarket_teams.method,
			query: toQuery(queryRest),
		});
	}

	/** Search events, tags and profiles in one call. */
	search(
		params: PolymarketSearchParams,
	): Promise<Result<PolymarketSearchResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_search.path, {});
		return requestJson<PolymarketSearchResponse>(this.config, path, {
			method: GET_v1_polymarket_search.method,
			query: toQuery(queryRest),
		});
	}

	/** List the markets that moved most. */
	listMovers(
		params: PolymarketListMoversParams,
	): Promise<Result<PolymarketListMoversResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_movers.path, {});
		return requestJson<PolymarketListMoversResponse>(this.config, path, {
			method: GET_v1_polymarket_movers.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a trader's public profile and headline stats. */
	getUser(
		params: PolymarketGetUserParams,
	): Promise<Result<PolymarketGetUserResponse, SocialFetchSdkError>> {
		const { walletOrUsername, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_users_walletOrUsername.path,
			{ walletOrUsername: params.walletOrUsername },
		);
		return requestJson<PolymarketGetUserResponse>(this.config, path, {
			method: GET_v1_polymarket_users_walletOrUsername.method,
			query: toQuery(queryRest),
		});
	}

	/** Search trader profiles by username. */
	searchUsers(
		params: PolymarketSearchUsersParams,
	): Promise<Result<PolymarketSearchUsersResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_users.path, {});
		return requestJson<PolymarketSearchUsersResponse>(this.config, path, {
			method: GET_v1_polymarket_users.method,
			query: toQuery(queryRest),
		});
	}

	/** List a wallet's positions with cost and PnL. */
	listUserPositions(
		params: PolymarketListUserPositionsParams,
	): Promise<Result<PolymarketListUserPositionsResponse, SocialFetchSdkError>> {
		const { wallet, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_users_wallet_positions.path,
			{ wallet: params.wallet },
		);
		return requestJson<PolymarketListUserPositionsResponse>(this.config, path, {
			method: GET_v1_polymarket_users_wallet_positions.method,
			query: toQuery(queryRest),
		});
	}

	/** Page a wallet's trades, rewards and redemptions. */
	listUserActivity(
		params: PolymarketListUserActivityParams,
	): Promise<Result<PolymarketListUserActivityResponse, SocialFetchSdkError>> {
		const { wallet, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_users_wallet_activity.path,
			{ wallet: params.wallet },
		);
		return requestJson<PolymarketListUserActivityResponse>(this.config, path, {
			method: GET_v1_polymarket_users_wallet_activity.method,
			query: toQuery(queryRest),
		});
	}

	/** Read a wallet's headline stats and PnL breakdown. */
	getUserStats(
		params: PolymarketGetUserStatsParams,
	): Promise<Result<PolymarketGetUserStatsResponse, SocialFetchSdkError>> {
		const { wallet, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_users_wallet_stats.path,
			{ wallet: params.wallet },
		);
		return requestJson<PolymarketGetUserStatsResponse>(this.config, path, {
			method: GET_v1_polymarket_users_wallet_stats.method,
			query: toQuery(queryRest),
		});
	}

	/** Read a wallet's profit series over time. */
	listUserPnl(
		params: PolymarketListUserPnlParams,
	): Promise<Result<PolymarketListUserPnlResponse, SocialFetchSdkError>> {
		const { wallet, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_users_wallet_pnl.path,
			{ wallet: params.wallet },
		);
		return requestJson<PolymarketListUserPnlResponse>(this.config, path, {
			method: GET_v1_polymarket_users_wallet_pnl.method,
			query: toQuery(queryRest),
		});
	}

	/** Page the trader leaderboard by profit or volume. */
	listLeaderboard(
		params: PolymarketListLeaderboardParams,
	): Promise<Result<PolymarketListLeaderboardResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_leaderboard.path, {});
		return requestJson<PolymarketListLeaderboardResponse>(this.config, path, {
			method: GET_v1_polymarket_leaderboard.method,
			query: toQuery(queryRest),
		});
	}

	/** List the biggest winning positions. */
	listBiggestWins(
		params: PolymarketListBiggestWinsParams,
	): Promise<Result<PolymarketListBiggestWinsResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_biggest_wins.path, {});
		return requestJson<PolymarketListBiggestWinsResponse>(this.config, path, {
			method: GET_v1_polymarket_biggest_wins.method,
			query: toQuery(queryRest),
		});
	}

	/** List Perps instruments with leverage and risk tiers. */
	listPerpsInstruments(
		params: PolymarketListPerpsInstrumentsParams,
	): Promise<
		Result<PolymarketListPerpsInstrumentsResponse, SocialFetchSdkError>
	> {
		const queryRest = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_perps_instruments.path,
			{},
		);
		return requestJson<PolymarketListPerpsInstrumentsResponse>(
			this.config,
			path,
			{
				method: GET_v1_polymarket_perps_instruments.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** Read Perps tickers with prices, open interest and funding. */
	listPerpsTickers(
		params: PolymarketListPerpsTickersParams,
	): Promise<Result<PolymarketListPerpsTickersResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_perps_tickers.path,
			{},
		);
		return requestJson<PolymarketListPerpsTickersResponse>(this.config, path, {
			method: GET_v1_polymarket_perps_tickers.method,
			query: toQuery(queryRest),
		});
	}

	/** Read OHLC candles for a Perps instrument. */
	listPerpsKlines(
		params: PolymarketListPerpsKlinesParams,
	): Promise<Result<PolymarketListPerpsKlinesResponse, SocialFetchSdkError>> {
		const { instrumentId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_perps_instruments_instrumentId_klines.path,
			{ instrumentId: params.instrumentId },
		);
		return requestJson<PolymarketListPerpsKlinesResponse>(this.config, path, {
			method: GET_v1_polymarket_perps_instruments_instrumentId_klines.method,
			query: toQuery(queryRest),
		});
	}

	/** Read the order book of a Perps instrument. */
	getPerpsBook(
		params: PolymarketGetPerpsBookParams,
	): Promise<Result<PolymarketGetPerpsBookResponse, SocialFetchSdkError>> {
		const { instrumentId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_perps_instruments_instrumentId_book.path,
			{ instrumentId: params.instrumentId },
		);
		return requestJson<PolymarketGetPerpsBookResponse>(this.config, path, {
			method: GET_v1_polymarket_perps_instruments_instrumentId_book.method,
			query: toQuery(queryRest),
		});
	}

	/** Page recent trades on a Perps instrument. */
	listPerpsTrades(
		params: PolymarketListPerpsTradesParams,
	): Promise<Result<PolymarketListPerpsTradesResponse, SocialFetchSdkError>> {
		const { instrumentId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_perps_instruments_instrumentId_trades.path,
			{ instrumentId: params.instrumentId },
		);
		return requestJson<PolymarketListPerpsTradesResponse>(this.config, path, {
			method: GET_v1_polymarket_perps_instruments_instrumentId_trades.method,
			query: toQuery(queryRest),
		});
	}

	/** Page the Perps leaderboard by profit. */
	listPerpsLeaderboard(
		params: PolymarketListPerpsLeaderboardParams,
	): Promise<
		Result<PolymarketListPerpsLeaderboardResponse, SocialFetchSdkError>
	> {
		const queryRest = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_perps_leaderboard.path,
			{},
		);
		return requestJson<PolymarketListPerpsLeaderboardResponse>(
			this.config,
			path,
			{
				method: GET_v1_polymarket_perps_leaderboard.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List events on the Polymarket US exchange. */
	listUsEvents(
		params: PolymarketListUsEventsParams,
	): Promise<Result<PolymarketListUsEventsResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_us_events.path, {});
		return requestJson<PolymarketListUsEventsResponse>(this.config, path, {
			method: GET_v1_polymarket_us_events.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one Polymarket US exchange event. */
	getUsEvent(
		params: PolymarketGetUsEventParams,
	): Promise<Result<PolymarketGetUsEventResponse, SocialFetchSdkError>> {
		const { idOrSlug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_us_events_idOrSlug.path,
			{ idOrSlug: params.idOrSlug },
		);
		return requestJson<PolymarketGetUsEventResponse>(this.config, path, {
			method: GET_v1_polymarket_us_events_idOrSlug.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one Polymarket US exchange market, with an optional book. */
	getUsMarket(
		params: PolymarketGetUsMarketParams,
	): Promise<Result<PolymarketGetUsMarketResponse, SocialFetchSdkError>> {
		const { idOrSlug, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_polymarket_us_markets_idOrSlug.path,
			{ idOrSlug: params.idOrSlug },
		);
		return requestJson<PolymarketGetUsMarketResponse>(this.config, path, {
			method: GET_v1_polymarket_us_markets_idOrSlug.method,
			query: toQuery(queryRest),
		});
	}

	/** List series on the Polymarket US exchange. */
	listUsSeries(
		params: PolymarketListUsSeriesParams,
	): Promise<Result<PolymarketListUsSeriesResponse, SocialFetchSdkError>> {
		const queryRest = params;
		const path = buildPathFromTemplate(GET_v1_polymarket_us_series.path, {});
		return requestJson<PolymarketListUsSeriesResponse>(this.config, path, {
			method: GET_v1_polymarket_us_series.method,
			query: toQuery(queryRest),
		});
	}
}

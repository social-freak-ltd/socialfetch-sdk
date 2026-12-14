import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_yahoo_finance_calendar_Query,
	GET_v1_yahoo_finance_calendar_Response,
	GET_v1_yahoo_finance_industries_industry_PathParams,
	GET_v1_yahoo_finance_industries_industry_Response,
	GET_v1_yahoo_finance_instruments_symbol_analyst_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_analyst_Response,
	GET_v1_yahoo_finance_instruments_symbol_chart_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_chart_Query,
	GET_v1_yahoo_finance_instruments_symbol_chart_Response,
	GET_v1_yahoo_finance_instruments_symbol_earnings_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_earnings_Response,
	GET_v1_yahoo_finance_instruments_symbol_filings_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_filings_Response,
	GET_v1_yahoo_finance_instruments_symbol_financials_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_financials_Query,
	GET_v1_yahoo_finance_instruments_symbol_financials_Response,
	GET_v1_yahoo_finance_instruments_symbol_fund_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_fund_Response,
	GET_v1_yahoo_finance_instruments_symbol_fundamentals_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_fundamentals_Query,
	GET_v1_yahoo_finance_instruments_symbol_fundamentals_Response,
	GET_v1_yahoo_finance_instruments_symbol_holders_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_holders_Response,
	GET_v1_yahoo_finance_instruments_symbol_insiders_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_insiders_Response,
	GET_v1_yahoo_finance_instruments_symbol_insights_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_insights_Response,
	GET_v1_yahoo_finance_instruments_symbol_news_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_news_Query,
	GET_v1_yahoo_finance_instruments_symbol_news_Response,
	GET_v1_yahoo_finance_instruments_symbol_options_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_options_Query,
	GET_v1_yahoo_finance_instruments_symbol_options_Response,
	GET_v1_yahoo_finance_instruments_symbol_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_profile_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_profile_Response,
	GET_v1_yahoo_finance_instruments_symbol_Query,
	GET_v1_yahoo_finance_instruments_symbol_Response,
	GET_v1_yahoo_finance_instruments_symbol_related_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_related_Response,
	GET_v1_yahoo_finance_instruments_symbol_statistics_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_statistics_Response,
	GET_v1_yahoo_finance_instruments_symbol_transcripts_eventId_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_transcripts_eventId_Response,
	GET_v1_yahoo_finance_instruments_symbol_transcripts_PathParams,
	GET_v1_yahoo_finance_instruments_symbol_transcripts_Response,
	GET_v1_yahoo_finance_lookup_Query,
	GET_v1_yahoo_finance_lookup_Response,
	GET_v1_yahoo_finance_markets_Query,
	GET_v1_yahoo_finance_markets_Response,
	GET_v1_yahoo_finance_quotes_Query,
	GET_v1_yahoo_finance_quotes_Response,
	GET_v1_yahoo_finance_screener_fields_Query,
	GET_v1_yahoo_finance_screener_fields_Response,
	GET_v1_yahoo_finance_screeners_Response,
	GET_v1_yahoo_finance_screeners_screenerId_PathParams,
	GET_v1_yahoo_finance_screeners_screenerId_Query,
	GET_v1_yahoo_finance_screeners_screenerId_Response,
	GET_v1_yahoo_finance_search_Query,
	GET_v1_yahoo_finance_search_Response,
	GET_v1_yahoo_finance_sectors_sector_PathParams,
	GET_v1_yahoo_finance_sectors_sector_Response,
	GET_v1_yahoo_finance_trending_Query,
	GET_v1_yahoo_finance_trending_Response,
	POST_v1_yahoo_finance_screener_Body,
	POST_v1_yahoo_finance_screener_Response,
} from "../generated/operation-aliases.generated.js";
import {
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
	GET_v1_yahoo_finance_screener_fields,
	GET_v1_yahoo_finance_screeners,
	GET_v1_yahoo_finance_screeners_screenerId,
	GET_v1_yahoo_finance_search,
	GET_v1_yahoo_finance_sectors_sector,
	GET_v1_yahoo_finance_trending,
	POST_v1_yahoo_finance_screener,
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

export type YahooFinanceInstrumentResponse =
	GET_v1_yahoo_finance_instruments_symbol_Response;
export type GetYahooFinanceInstrumentParams =
	GET_v1_yahoo_finance_instruments_symbol_PathParams &
		GET_v1_yahoo_finance_instruments_symbol_Query;

export type YahooFinanceQuotesResponse = GET_v1_yahoo_finance_quotes_Response;
export type ListYahooFinanceQuotesParams = GET_v1_yahoo_finance_quotes_Query;

export type YahooFinanceChartResponse =
	GET_v1_yahoo_finance_instruments_symbol_chart_Response;
export type GetYahooFinanceChartParams =
	GET_v1_yahoo_finance_instruments_symbol_chart_PathParams &
		GET_v1_yahoo_finance_instruments_symbol_chart_Query;

export type YahooFinanceProfileResponse =
	GET_v1_yahoo_finance_instruments_symbol_profile_Response;
export type GetYahooFinanceProfileParams =
	GET_v1_yahoo_finance_instruments_symbol_profile_PathParams;

export type YahooFinanceStatisticsResponse =
	GET_v1_yahoo_finance_instruments_symbol_statistics_Response;
export type GetYahooFinanceStatisticsParams =
	GET_v1_yahoo_finance_instruments_symbol_statistics_PathParams;

export type YahooFinanceFinancialsResponse =
	GET_v1_yahoo_finance_instruments_symbol_financials_Response;
export type ListYahooFinanceFinancialsParams =
	GET_v1_yahoo_finance_instruments_symbol_financials_PathParams &
		GET_v1_yahoo_finance_instruments_symbol_financials_Query;

export type YahooFinanceFundamentalsResponse =
	GET_v1_yahoo_finance_instruments_symbol_fundamentals_Response;
export type ListYahooFinanceFundamentalsParams =
	GET_v1_yahoo_finance_instruments_symbol_fundamentals_PathParams &
		GET_v1_yahoo_finance_instruments_symbol_fundamentals_Query;

export type YahooFinanceEarningsResponse =
	GET_v1_yahoo_finance_instruments_symbol_earnings_Response;
export type GetYahooFinanceEarningsParams =
	GET_v1_yahoo_finance_instruments_symbol_earnings_PathParams;

export type YahooFinanceAnalystResponse =
	GET_v1_yahoo_finance_instruments_symbol_analyst_Response;
export type GetYahooFinanceAnalystParams =
	GET_v1_yahoo_finance_instruments_symbol_analyst_PathParams;

export type YahooFinanceHoldersResponse =
	GET_v1_yahoo_finance_instruments_symbol_holders_Response;
export type GetYahooFinanceHoldersParams =
	GET_v1_yahoo_finance_instruments_symbol_holders_PathParams;

export type YahooFinanceInsidersResponse =
	GET_v1_yahoo_finance_instruments_symbol_insiders_Response;
export type GetYahooFinanceInsidersParams =
	GET_v1_yahoo_finance_instruments_symbol_insiders_PathParams;

export type YahooFinanceOptionsResponse =
	GET_v1_yahoo_finance_instruments_symbol_options_Response;
export type GetYahooFinanceOptionsParams =
	GET_v1_yahoo_finance_instruments_symbol_options_PathParams &
		GET_v1_yahoo_finance_instruments_symbol_options_Query;

export type YahooFinanceFundResponse =
	GET_v1_yahoo_finance_instruments_symbol_fund_Response;
export type GetYahooFinanceFundParams =
	GET_v1_yahoo_finance_instruments_symbol_fund_PathParams;

export type YahooFinanceFilingsResponse =
	GET_v1_yahoo_finance_instruments_symbol_filings_Response;
export type ListYahooFinanceFilingsParams =
	GET_v1_yahoo_finance_instruments_symbol_filings_PathParams;

export type YahooFinanceInsightsResponse =
	GET_v1_yahoo_finance_instruments_symbol_insights_Response;
export type GetYahooFinanceInsightsParams =
	GET_v1_yahoo_finance_instruments_symbol_insights_PathParams;

export type YahooFinanceRelatedResponse =
	GET_v1_yahoo_finance_instruments_symbol_related_Response;
export type ListYahooFinanceRelatedParams =
	GET_v1_yahoo_finance_instruments_symbol_related_PathParams;

export type YahooFinanceNewsResponse =
	GET_v1_yahoo_finance_instruments_symbol_news_Response;
export type ListYahooFinanceNewsParams =
	GET_v1_yahoo_finance_instruments_symbol_news_PathParams &
		GET_v1_yahoo_finance_instruments_symbol_news_Query;

export type YahooFinanceTranscriptsResponse =
	GET_v1_yahoo_finance_instruments_symbol_transcripts_Response;
export type ListYahooFinanceTranscriptsParams =
	GET_v1_yahoo_finance_instruments_symbol_transcripts_PathParams;

export type YahooFinanceTranscriptResponse =
	GET_v1_yahoo_finance_instruments_symbol_transcripts_eventId_Response;
export type GetYahooFinanceTranscriptParams =
	GET_v1_yahoo_finance_instruments_symbol_transcripts_eventId_PathParams;

export type YahooFinanceSearchResponse = GET_v1_yahoo_finance_search_Response;
export type SearchYahooFinanceParams = GET_v1_yahoo_finance_search_Query;

export type YahooFinanceLookupResponse = GET_v1_yahoo_finance_lookup_Response;
export type LookupYahooFinanceParams = GET_v1_yahoo_finance_lookup_Query;

export type YahooFinanceScreenersResponse =
	GET_v1_yahoo_finance_screeners_Response;

export type YahooFinanceScreenerResponse =
	GET_v1_yahoo_finance_screeners_screenerId_Response;
export type GetYahooFinanceScreenerParams =
	GET_v1_yahoo_finance_screeners_screenerId_PathParams &
		GET_v1_yahoo_finance_screeners_screenerId_Query;

export type YahooFinanceScreenerSearchResponse =
	POST_v1_yahoo_finance_screener_Response;
export type SearchYahooFinanceScreenerParams =
	POST_v1_yahoo_finance_screener_Body;

export type YahooFinanceScreenerFieldsResponse =
	GET_v1_yahoo_finance_screener_fields_Response;
export type ListYahooFinanceScreenerFieldsParams =
	GET_v1_yahoo_finance_screener_fields_Query;

export type YahooFinanceCalendarResponse =
	GET_v1_yahoo_finance_calendar_Response;
export type ListYahooFinanceCalendarParams =
	GET_v1_yahoo_finance_calendar_Query;

export type YahooFinanceSectorResponse =
	GET_v1_yahoo_finance_sectors_sector_Response;
export type GetYahooFinanceSectorParams =
	GET_v1_yahoo_finance_sectors_sector_PathParams;

export type YahooFinanceIndustryResponse =
	GET_v1_yahoo_finance_industries_industry_Response;
export type GetYahooFinanceIndustryParams =
	GET_v1_yahoo_finance_industries_industry_PathParams;

export type YahooFinanceTrendingResponse =
	GET_v1_yahoo_finance_trending_Response;
export type ListYahooFinanceTrendingParams =
	GET_v1_yahoo_finance_trending_Query;

export type YahooFinanceMarketResponse = GET_v1_yahoo_finance_markets_Response;
export type GetYahooFinanceMarketParams = GET_v1_yahoo_finance_markets_Query;

/** Yahoo Finance: quotes, charts, company data, screeners, calendars and news. */
export class SocialFetchYahooFinanceResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get one instrument's quote record and quote type. */
	getInstrument(
		params: GetYahooFinanceInstrumentParams,
	): Promise<Result<YahooFinanceInstrumentResponse, SocialFetchSdkError>> {
		const { symbol, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol.path,
			{ symbol },
		);
		return requestJson<YahooFinanceInstrumentResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol.method,
			query: toQuery(queryRest),
		});
	}

	/** Get quote records for a comma list of up to 200 symbols. */
	listQuotes(
		params: ListYahooFinanceQuotesParams,
	): Promise<Result<YahooFinanceQuotesResponse, SocialFetchSdkError>> {
		return requestJson<YahooFinanceQuotesResponse>(
			this.config,
			GET_v1_yahoo_finance_quotes.path,
			{
				method: GET_v1_yahoo_finance_quotes.method,
				query: toQuery(params),
			},
		);
	}

	/** Get OHLCV bars and corporate events for a symbol and window. */
	getChart(
		params: GetYahooFinanceChartParams,
	): Promise<Result<YahooFinanceChartResponse, SocialFetchSdkError>> {
		const { symbol, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_chart.path,
			{ symbol },
		);
		return requestJson<YahooFinanceChartResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_chart.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a company profile: address, website, officers, sector and industry. */
	getProfile(
		params: GetYahooFinanceProfileParams,
	): Promise<Result<YahooFinanceProfileResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_profile.path,
			{ symbol },
		);
		return requestJson<YahooFinanceProfileResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_profile.method,
		});
	}

	/** Get key statistics, summary detail, financial data and valuation ratios. */
	getStatistics(
		params: GetYahooFinanceStatisticsParams,
	): Promise<Result<YahooFinanceStatisticsResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_statistics.path,
			{ symbol },
		);
		return requestJson<YahooFinanceStatisticsResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_statistics.method,
		});
	}

	/** List normalised financial statement periods for a symbol. */
	listFinancials(
		params: ListYahooFinanceFinancialsParams,
	): Promise<Result<YahooFinanceFinancialsResponse, SocialFetchSdkError>> {
		const { symbol, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_financials.path,
			{ symbol },
		);
		return requestJson<YahooFinanceFinancialsResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_financials.method,
			query: toQuery(queryRest),
		});
	}

	/** List known fundamental metrics for a symbol and period. */
	listFundamentals(
		params: ListYahooFinanceFundamentalsParams,
	): Promise<Result<YahooFinanceFundamentalsResponse, SocialFetchSdkError>> {
		const { symbol, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_fundamentals.path,
			{ symbol },
		);
		return requestJson<YahooFinanceFundamentalsResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_fundamentals.method,
			query: toQuery(queryRest),
		});
	}

	/** Get quarterly and yearly earnings, estimates and calendar events. */
	getEarnings(
		params: GetYahooFinanceEarningsParams,
	): Promise<Result<YahooFinanceEarningsResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_earnings.path,
			{ symbol },
		);
		return requestJson<YahooFinanceEarningsResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_earnings.method,
		});
	}

	/** Get the recommendation trend, analyst upgrades and price targets. */
	getAnalyst(
		params: GetYahooFinanceAnalystParams,
	): Promise<Result<YahooFinanceAnalystResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_analyst.path,
			{ symbol },
		);
		return requestJson<YahooFinanceAnalystResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_analyst.method,
		});
	}

	/** Get institutional and fund holders plus the holder breakdown. */
	getHolders(
		params: GetYahooFinanceHoldersParams,
	): Promise<Result<YahooFinanceHoldersResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_holders.path,
			{ symbol },
		);
		return requestJson<YahooFinanceHoldersResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_holders.method,
		});
	}

	/** Get insider holders, insider transactions and net share purchases. */
	getInsiders(
		params: GetYahooFinanceInsidersParams,
	): Promise<Result<YahooFinanceInsidersResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_insiders.path,
			{ symbol },
		);
		return requestJson<YahooFinanceInsidersResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_insiders.method,
		});
	}

	/** Get option expiries, strikes, calls and puts. */
	getOptions(
		params: GetYahooFinanceOptionsParams,
	): Promise<Result<YahooFinanceOptionsResponse, SocialFetchSdkError>> {
		const { symbol, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_options.path,
			{ symbol },
		);
		return requestJson<YahooFinanceOptionsResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_options.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a fund profile, performance, risk statistics and top holdings. */
	getFund(
		params: GetYahooFinanceFundParams,
	): Promise<Result<YahooFinanceFundResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_fund.path,
			{ symbol },
		);
		return requestJson<YahooFinanceFundResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_fund.method,
		});
	}

	/** List SEC filings with EDGAR links and exhibits. */
	listFilings(
		params: ListYahooFinanceFilingsParams,
	): Promise<Result<YahooFinanceFilingsResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_filings.path,
			{ symbol },
		);
		return requestJson<YahooFinanceFilingsResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_filings.method,
		});
	}

	/** Get technical events, key technicals, valuation and company snapshot. */
	getInsights(
		params: GetYahooFinanceInsightsParams,
	): Promise<Result<YahooFinanceInsightsResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_insights.path,
			{ symbol },
		);
		return requestJson<YahooFinanceInsightsResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_insights.method,
		});
	}

	/** List related tickers and their recommendation scores. */
	listRelated(
		params: ListYahooFinanceRelatedParams,
	): Promise<Result<YahooFinanceRelatedResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_related.path,
			{ symbol },
		);
		return requestJson<YahooFinanceRelatedResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_related.method,
		});
	}

	/** List per-symbol headlines with publisher, link and publish time. */
	listNews(
		params: ListYahooFinanceNewsParams,
	): Promise<Result<YahooFinanceNewsResponse, SocialFetchSdkError>> {
		const { symbol, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_news.path,
			{ symbol },
		);
		return requestJson<YahooFinanceNewsResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_news.method,
			query: toQuery(queryRest),
		});
	}

	/** List the newest earnings-call transcripts for a company. */
	listTranscripts(
		params: ListYahooFinanceTranscriptsParams,
	): Promise<Result<YahooFinanceTranscriptsResponse, SocialFetchSdkError>> {
		const { symbol } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_transcripts.path,
			{ symbol },
		);
		return requestJson<YahooFinanceTranscriptsResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_instruments_symbol_transcripts.method,
		});
	}

	/** Get one earnings-call transcript with speakers and paragraphs. */
	getTranscript(
		params: GetYahooFinanceTranscriptParams,
	): Promise<Result<YahooFinanceTranscriptResponse, SocialFetchSdkError>> {
		const { symbol, eventId } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_instruments_symbol_transcripts_eventId.path,
			{ symbol, eventId: String(eventId) },
		);
		return requestJson<YahooFinanceTranscriptResponse>(this.config, path, {
			method:
				GET_v1_yahoo_finance_instruments_symbol_transcripts_eventId.method,
		});
	}

	/** Search entities, news, lists and research reports. */
	search(
		params: SearchYahooFinanceParams,
	): Promise<Result<YahooFinanceSearchResponse, SocialFetchSdkError>> {
		return requestJson<YahooFinanceSearchResponse>(
			this.config,
			GET_v1_yahoo_finance_search.path,
			{
				method: GET_v1_yahoo_finance_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Look up symbols of one instrument kind with offset paging. */
	lookup(
		params: LookupYahooFinanceParams,
	): Promise<Result<YahooFinanceLookupResponse, SocialFetchSdkError>> {
		return requestJson<YahooFinanceLookupResponse>(
			this.config,
			GET_v1_yahoo_finance_lookup.path,
			{
				method: GET_v1_yahoo_finance_lookup.method,
				query: toQuery(params),
			},
		);
	}

	/** List the predefined screener catalogue. */
	listScreeners(): Promise<
		Result<YahooFinanceScreenersResponse, SocialFetchSdkError>
	> {
		return requestJson<YahooFinanceScreenersResponse>(
			this.config,
			GET_v1_yahoo_finance_screeners.path,
			{ method: GET_v1_yahoo_finance_screeners.method },
		);
	}

	/** Get one page of a predefined screener. */
	getScreener(
		params: GetYahooFinanceScreenerParams,
	): Promise<Result<YahooFinanceScreenerResponse, SocialFetchSdkError>> {
		const { screenerId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_screeners_screenerId.path,
			{ screenerId },
		);
		return requestJson<YahooFinanceScreenerResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_screeners_screenerId.method,
			query: toQuery(queryRest),
		});
	}

	/** Run a custom screener query with filters and offset paging. */
	searchScreener(
		params: SearchYahooFinanceScreenerParams,
	): Promise<Result<YahooFinanceScreenerSearchResponse, SocialFetchSdkError>> {
		return requestJson<YahooFinanceScreenerSearchResponse>(
			this.config,
			POST_v1_yahoo_finance_screener.path,
			{
				method: POST_v1_yahoo_finance_screener.method,
				body: params,
			},
		);
	}

	/** List the screener filter and output field catalogue. */
	listScreenerFields(
		params: ListYahooFinanceScreenerFieldsParams,
	): Promise<Result<YahooFinanceScreenerFieldsResponse, SocialFetchSdkError>> {
		return requestJson<YahooFinanceScreenerFieldsResponse>(
			this.config,
			GET_v1_yahoo_finance_screener_fields.path,
			{
				method: GET_v1_yahoo_finance_screener_fields.method,
				query: toQuery(params),
			},
		);
	}

	/** List calendar rows for a type and date window. */
	listCalendar(
		params: ListYahooFinanceCalendarParams,
	): Promise<Result<YahooFinanceCalendarResponse, SocialFetchSdkError>> {
		return requestJson<YahooFinanceCalendarResponse>(
			this.config,
			GET_v1_yahoo_finance_calendar.path,
			{
				method: GET_v1_yahoo_finance_calendar.method,
				query: toQuery(params),
			},
		);
	}

	/** Get a sector overview, performance and top companies. */
	getSector(
		params: GetYahooFinanceSectorParams,
	): Promise<Result<YahooFinanceSectorResponse, SocialFetchSdkError>> {
		const { sector } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_sectors_sector.path,
			{ sector },
		);
		return requestJson<YahooFinanceSectorResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_sectors_sector.method,
		});
	}

	/** Get an industry overview, performance and top companies. */
	getIndustry(
		params: GetYahooFinanceIndustryParams,
	): Promise<Result<YahooFinanceIndustryResponse, SocialFetchSdkError>> {
		const { industry } = params;
		const path = buildPathFromTemplate(
			GET_v1_yahoo_finance_industries_industry.path,
			{ industry },
		);
		return requestJson<YahooFinanceIndustryResponse>(this.config, path, {
			method: GET_v1_yahoo_finance_industries_industry.method,
		});
	}

	/** List trending symbols for a region. */
	listTrending(
		params: ListYahooFinanceTrendingParams,
	): Promise<Result<YahooFinanceTrendingResponse, SocialFetchSdkError>> {
		return requestJson<YahooFinanceTrendingResponse>(
			this.config,
			GET_v1_yahoo_finance_trending.path,
			{
				method: GET_v1_yahoo_finance_trending.method,
				query: toQuery(params),
			},
		);
	}

	/** Get the market summary, clock, ticker lists and currency catalogue. */
	getMarket(
		params: GetYahooFinanceMarketParams,
	): Promise<Result<YahooFinanceMarketResponse, SocialFetchSdkError>> {
		return requestJson<YahooFinanceMarketResponse>(
			this.config,
			GET_v1_yahoo_finance_markets.path,
			{
				method: GET_v1_yahoo_finance_markets.method,
				query: toQuery(params),
			},
		);
	}
}

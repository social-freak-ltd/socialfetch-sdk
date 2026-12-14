import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const AIRBNB_OPERATIONS = {
	search: { method: "GET", path: "/v1/airbnb/search" },
	listing: { method: "GET", path: "/v1/airbnb/listings/{listingId}" },
	listingReviews: {
		method: "GET",
		path: "/v1/airbnb/listings/{listingId}/reviews",
	},
	listingAvailability: {
		method: "GET",
		path: "/v1/airbnb/listings/{listingId}/availability",
	},
} as const;

type AirbnbRecord = Record<string, unknown>;

/** The `{ data, meta }` envelope every Airbnb route answers with. */
type AirbnbResponse<TData extends AirbnbRecord = AirbnbRecord> = {
	data: TData;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type LookupStatus = { lookupStatus: "found" | "not_found" };
type AirbnbPage = {
	page: number;
	hasMore: boolean;
	nextCursor: string | null;
};

export type SearchAirbnbStaysParams = {
	location: string;
	/** `YYYY-MM-DD`; pass it with `checkOut`. */
	checkIn?: string;
	checkOut?: string;
	adults?: number;
	children?: number;
	infants?: number;
	pets?: number;
	/** Three-letter code, default `USD`. */
	currency?: string;
	cursor?: string;
};
export type AirbnbSearchResponse = AirbnbResponse<
	LookupStatus & {
		location: string;
		resolvedLocation: string | null;
		checkIn: string | null;
		checkOut: string | null;
		adults: number;
		children: number;
		infants: number;
		pets: number;
		currency: string;
		totalResults: number | null;
		totalResultsText: string | null;
		listings: AirbnbRecord[];
		page: AirbnbPage & { lastPage: number | null; truncated: boolean };
	}
>;

export type GetAirbnbListingParams = { listingId: string };
export type AirbnbListingResponse = AirbnbResponse<
	LookupStatus & { listingId: string; listing: AirbnbRecord | null }
>;

export type ListAirbnbListingReviewsParams = {
	listingId: string;
	sort?: "most_recent" | "most_relevant" | "highest_rated" | "lowest_rated";
	/** 1 to 50, default 24. */
	limit?: number;
	/** Language for translations, dates and topic names, e.g. `de`, `ja` or `zh-TW`; default `en`. */
	language?: string;
	cursor?: string;
};
export type AirbnbListingReviewsResponse = AirbnbResponse<
	LookupStatus & {
		listingId: string;
		sort: string;
		language: string;
		totalCount: number | null;
		tags: { name: string; label: string; count: number | null }[];
		reviews: AirbnbRecord[];
		page: AirbnbPage;
	}
>;

export type GetAirbnbListingAvailabilityParams = {
	listingId: string;
	/** First month, `YYYY-MM`; default this month. */
	month?: string;
	/** 1 to 12, default 12. */
	months?: number;
};
export type AirbnbListingAvailabilityResponse = AirbnbResponse<
	LookupStatus & {
		listingId: string;
		month: string;
		months: number;
		availableDays: number;
		days: {
			date: string;
			available: boolean;
			availableForCheckIn: boolean | null;
			availableForCheckOut: boolean | null;
			bookable: boolean | null;
			minNights: number | null;
			maxNights: number | null;
		}[];
	}
>;

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) query[key] = value as string | number | boolean;
	}
	return query;
}

function airbnbGet<T>(
	config: ResolvedSocialFetchConfig,
	operation: { method: "GET"; path: string },
	pathParams: Record<string, string>,
	query: Record<string, unknown>,
): Promise<Result<T, SocialFetchSdkError>> {
	return requestJson<T>(
		config,
		buildPathFromTemplate(operation.path, pathParams),
		{
			method: operation.method,
			query: toQuery(query),
		},
	);
}

/** `client.airbnb`: Airbnb stays search, listings, guest reviews and availability calendars. */
export class SocialFetchAirbnbResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Search Airbnb stays in a place for dates and guests, with prices. */
	searchStays(
		params: SearchAirbnbStaysParams,
	): Promise<Result<AirbnbSearchResponse, SocialFetchSdkError>> {
		return airbnbGet(this.config, AIRBNB_OPERATIONS.search, {}, params);
	}

	/** Get one listing by its id or URL. */
	getListing(
		params: GetAirbnbListingParams,
	): Promise<Result<AirbnbListingResponse, SocialFetchSdkError>> {
		return airbnbGet(
			this.config,
			AIRBNB_OPERATIONS.listing,
			{ listingId: params.listingId },
			{},
		);
	}

	/** List the guest reviews of a listing. */
	listListingReviews(
		params: ListAirbnbListingReviewsParams,
	): Promise<Result<AirbnbListingReviewsResponse, SocialFetchSdkError>> {
		const { listingId, ...query } = params;
		return airbnbGet(
			this.config,
			AIRBNB_OPERATIONS.listingReviews,
			{ listingId },
			query,
		);
	}

	/** Get a listing's availability calendar, day by day. */
	getListingAvailability(
		params: GetAirbnbListingAvailabilityParams,
	): Promise<Result<AirbnbListingAvailabilityResponse, SocialFetchSdkError>> {
		const { listingId, ...query } = params;
		return airbnbGet(
			this.config,
			AIRBNB_OPERATIONS.listingAvailability,
			{ listingId },
			query,
		);
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const PATHS = {
	search: "/v1/booking/search",
	reviews: "/v1/booking/properties/{propertyId}/reviews",
	property: "/v1/booking/property",
} as const;

/** A Booking.com answer: `data` as the endpoint documents it, and `meta`. */
export type BookingResponse = {
	data: Record<string, unknown>;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type Query = Record<string, string | number | boolean | undefined>;

export type SearchBookingPropertiesParams = {
	query: string;
	/** `YYYY-MM-DD`; default 14 days from today. */
	checkIn?: string;
	/** `YYYY-MM-DD`; default one night after check-in. */
	checkOut?: string;
	adults?: number;
	/** Each child's age, 0 to 17. */
	childrenAges?: readonly number[];
	rooms?: number;
	currency?: string;
	language?: string;
	country?: string;
	/** The site's own filter ids, such as `class=5`. */
	filters?: readonly string[];
	/** Default `price_lowest_first`, the order the site pages consistently. */
	sort?:
		| "popularity"
		| "homes_first"
		| "price_lowest_first"
		| "price_highest_first"
		| "stars_highest_first"
		| "stars_lowest_first"
		| "stars_and_price"
		| "distance"
		| "review_score";
	limit?: number;
	cursor?: string;
};

export type GetBookingPropertyParams = {
	/** Property page URL, such as `https://www.booking.com/hotel/gb/the-savoy.html` (`url` in search results). */
	url: string;
	/** Default `en-us`. */
	language?: string;
	/** Currency of the meal and extra bed prices; default `USD`. */
	currency?: string;
};

export type ListBookingPropertyReviewsParams = {
	propertyId: number | string;
	sort?: "relevance" | "newest" | "oldest" | "score_highest" | "score_lowest";
	language?: string;
	travellerType?:
		| "families"
		| "couples"
		| "groups_of_friends"
		| "solo_travellers"
		| "business_travellers";
	season?: "mar_may" | "jun_aug" | "sep_nov" | "dec_feb";
	query?: string;
	limit?: number;
	cursor?: string;
};

/** Query values as the API reads them: lists comma-separated. */
function toQuery(params: Record<string, unknown>, skip: string[]): Query {
	const query: Query = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined || skip.includes(key)) continue;
		query[key] = Array.isArray(value)
			? value.join(",")
			: (value as string | number | boolean);
	}
	return query;
}

/** `client.booking`: Booking.com property search, property details and guest reviews. */
export class SocialFetchBookingResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	#get(
		template: string,
		pathParams: Record<string, string>,
		query?: Query,
	): Promise<Result<BookingResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(template, pathParams);
		return requestJson<BookingResponse>(this.config, path, {
			method: "GET",
			...(query && Object.keys(query).length > 0 ? { query } : {}),
		});
	}

	/** Properties for a destination and stay, with prices: `GET /v1/booking/search`. */
	searchProperties(params: SearchBookingPropertiesParams) {
		return this.#get(PATHS.search, {}, toQuery(params, []));
	}

	/** A property's details, rooms and policies: `GET /v1/booking/property`. */
	getProperty(params: GetBookingPropertyParams) {
		return this.#get(PATHS.property, {}, toQuery(params, []));
	}

	/** A property's guest reviews: `GET /v1/booking/properties/{propertyId}/reviews`. */
	listPropertyReviews(params: ListBookingPropertyReviewsParams) {
		return this.#get(
			PATHS.reviews,
			{ propertyId: String(params.propertyId) },
			toQuery(params, ["propertyId"]),
		);
	}
}

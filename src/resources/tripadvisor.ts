import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const PATHS = {
	search: "/v1/tripadvisor/search",
	place: "/v1/tripadvisor/place",
	hotels: "/v1/tripadvisor/hotels",
	restaurants: "/v1/tripadvisor/restaurants",
	attractions: "/v1/tripadvisor/attractions",
	hotel: "/v1/tripadvisor/hotels/{locationId}",
	restaurant: "/v1/tripadvisor/restaurants/{locationId}",
	attraction: "/v1/tripadvisor/attractions/{locationId}",
	placeReviews: "/v1/tripadvisor/places/{locationId}/reviews",
	hotelReviews: "/v1/tripadvisor/hotels/{locationId}/reviews",
	restaurantReviews: "/v1/tripadvisor/restaurants/{locationId}/reviews",
	attractionReviews: "/v1/tripadvisor/attractions/{locationId}/reviews",
	attractionTypes: "/v1/tripadvisor/attractions/types",
	cruises: "/v1/tripadvisor/cruises",
	cruiseShip: "/v1/tripadvisor/cruise-ships/{locationId}",
	cruiseShipReviews: "/v1/tripadvisor/cruise-ships/{locationId}/reviews",
} as const;

/** A Tripadvisor answer: `data` as the endpoint documents it, and `meta`. */
export type TripadvisorResponse = {
	data: Record<string, unknown>;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type Query = Record<string, string | number | boolean | undefined>;

export type SearchTripadvisorParams = {
	/** A place, hotel, restaurant or attraction name, such as `eiffel tower`. */
	query: string;
	/** Only matches of this kind; omit for every kind. */
	type?: "geo" | "hotel" | "restaurant" | "attraction";
};

export type GetTripadvisorPlaceParams = {
	/** A Tripadvisor hotel, restaurant or attraction page. */
	url: string;
};

export type TripadvisorLocationParams = {
	/** The `d` number in a place's Tripadvisor address, such as `93450`. */
	locationId: number | string;
};

export type ListTripadvisorReviewsParams = TripadvisorLocationParams & {
	cursor?: string;
};

export type ListTripadvisorPlacesParams = {
	/** The `g` number of a city or region, such as `186338` (London). */
	geoId: number | string;
	cursor?: string;
};

function toQuery(params: Record<string, unknown>, skip: string[]): Query {
	const query: Query = {};
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined || skip.includes(key)) continue;
		query[key] = value as string | number | boolean;
	}
	return query;
}

export type ListTripadvisorAttractionTypesParams = {
	/** The `g` number of a city or region, such as `187147` (Paris). */
	geoId: number | string;
};

export type SearchTripadvisorCruisesParams = {
	/** The `g` number of a cruise destination, such as `147237` (Caribbean) or `28923` (Alaska). */
	geoId: number | string;
	/** Only cruises with a sailing that month, as `YYYY-MM`. */
	departureMonth?: string;
	cabinType?: "inside" | "oceanview" | "balcony" | "suite";
	/** Length in days. */
	length?: "1-2" | "3-5" | "6-9" | "10-14" | "15+" | "weekend";
	cursor?: string;
};

/** `client.tripadvisor`: Tripadvisor search, places, cruise ships, city lists and reviews. */
export class SocialFetchTripadvisorResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	#get(
		template: string,
		pathParams: Record<string, string>,
		query?: Query,
	): Promise<Result<TripadvisorResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(template, pathParams);
		return requestJson<TripadvisorResponse>(this.config, path, {
			method: "GET",
			...(query && Object.keys(query).length > 0 ? { query } : {}),
		});
	}

	#byId(template: string, params: ListTripadvisorReviewsParams) {
		return this.#get(
			template,
			{ locationId: String(params.locationId) },
			toQuery(params, ["locationId"]),
		);
	}

	/** Cities, hotels, restaurants and attractions by name: `GET /v1/tripadvisor/search`. */
	search(params: SearchTripadvisorParams) {
		return this.#get(PATHS.search, {}, toQuery(params, []));
	}

	/** A place from its Tripadvisor page link: `GET /v1/tripadvisor/place`. */
	getPlace(params: GetTripadvisorPlaceParams) {
		return this.#get(PATHS.place, {}, toQuery(params, []));
	}

	/** The hotels of a city or region, up to the site's 10,000 (see `truncated`): `GET /v1/tripadvisor/hotels`. */
	listHotels(params: ListTripadvisorPlacesParams) {
		return this.#get(PATHS.hotels, {}, toQuery(params, []));
	}

	/** The restaurants of a city or region, up to the site's 10,000 (see `truncated`): `GET /v1/tripadvisor/restaurants`. */
	listRestaurants(params: ListTripadvisorPlacesParams) {
		return this.#get(PATHS.restaurants, {}, toQuery(params, []));
	}

	/** The attractions of a city or region, up to the site's 10,000 (see `truncated`): `GET /v1/tripadvisor/attractions`. */
	listAttractions(params: ListTripadvisorPlacesParams) {
		return this.#get(PATHS.attractions, {}, toQuery(params, []));
	}

	/** A hotel: `GET /v1/tripadvisor/hotels/{locationId}`. */
	getHotel(params: TripadvisorLocationParams) {
		return this.#byId(PATHS.hotel, params);
	}

	/** A restaurant: `GET /v1/tripadvisor/restaurants/{locationId}`. */
	getRestaurant(params: TripadvisorLocationParams) {
		return this.#byId(PATHS.restaurant, params);
	}

	/** An attraction: `GET /v1/tripadvisor/attractions/{locationId}`. */
	getAttraction(params: TripadvisorLocationParams) {
		return this.#byId(PATHS.attraction, params);
	}

	/** Reviews of a place of any kind: `GET /v1/tripadvisor/places/{locationId}/reviews`. */
	listPlaceReviews(params: ListTripadvisorReviewsParams) {
		return this.#byId(PATHS.placeReviews, params);
	}

	/** A hotel's reviews: `GET /v1/tripadvisor/hotels/{locationId}/reviews`. */
	listHotelReviews(params: ListTripadvisorReviewsParams) {
		return this.#byId(PATHS.hotelReviews, params);
	}

	/** A restaurant's reviews: `GET /v1/tripadvisor/restaurants/{locationId}/reviews`. */
	listRestaurantReviews(params: ListTripadvisorReviewsParams) {
		return this.#byId(PATHS.restaurantReviews, params);
	}

	/** An attraction's reviews: `GET /v1/tripadvisor/attractions/{locationId}/reviews`. */
	listAttractionReviews(params: ListTripadvisorReviewsParams) {
		return this.#byId(PATHS.attractionReviews, params);
	}

	/** The kinds of attractions in a city, with counts: `GET /v1/tripadvisor/attractions/types`. */
	listAttractionTypes(params: ListTripadvisorAttractionTypesParams) {
		return this.#get(PATHS.attractionTypes, {}, toQuery(params, []));
	}

	/** Cruises to a destination, most popular first: `GET /v1/tripadvisor/cruises`. */
	searchCruises(params: SearchTripadvisorCruisesParams) {
		return this.#get(PATHS.cruises, {}, toQuery(params, []));
	}

	/** A cruise ship: `GET /v1/tripadvisor/cruise-ships/{locationId}`. */
	getCruiseShip(params: TripadvisorLocationParams) {
		return this.#byId(PATHS.cruiseShip, params);
	}

	/** A cruise ship's reviews; past the first page the text is a snippet: `GET /v1/tripadvisor/cruise-ships/{locationId}/reviews`. */
	listCruiseShipReviews(params: ListTripadvisorReviewsParams) {
		return this.#byId(PATHS.cruiseShipReviews, params);
	}
}

import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type { Result } from "../result.js";

const CONSUMER_SPEND = "/v1/economy/consumer-spend";
const TOURISM_SPEND = "/v1/economy/tourism-spend";
const GOVERNMENT_SPEND = "/v1/economy/government-spend";
const GOVERNMENT_CONTRACTS = "/v1/economy/government-contracts";
const IMPORTS = "/v1/economy/imports";

type Meta = { requestId: string; creditsCharged: number; version: string };
type Envelope<T> = { data: T; meta: Meta };
type Source = {
	publisher: string;
	dataset: string | null;
	title: string | null;
	updatedAt: string | null;
	url: string | null;
	licence: string;
	attribution: string;
};
type Point = { year: number; value: number | null; status: string | null };
type Series = Record<string, unknown> & {
	country: string;
	category: string;
	points: Point[];
};

export type EconomyConsumerSpendResponse = Envelope<
	{
		series: Series[];
		countriesWithoutData: string[];
		source: Source;
	} & Record<string, unknown>
>;
export type EconomyTourismSpendResponse = EconomyConsumerSpendResponse;

export type GetEconomyConsumerSpendParams = {
	/** Up to 10 European countries, comma-separated ISO codes, e.g. `DE,FR`, or `EU27`. */
	country: string;
	/** Categories, comma-separated, e.g. `total,transport`. */
	category?: string;
	unit?:
		| "eur_millions"
		| "eur_per_capita"
		| "share_of_total"
		| "share_of_gdp"
		| "national_currency_millions"
		| "national_currency_per_capita"
		| "real_growth_percent";
	fromYear?: number;
	toYear?: number;
};

export type GetEconomyTourismSpendParams = {
	country: string;
	category?: string;
	purpose?: "total" | "personal" | "business";
	destination?: "world" | "domestic" | "foreign" | "eu" | "non_eu";
	measure?: "total" | "per_trip" | "per_night";
	tripLength?: "any" | "short" | "long";
	fromYear?: number;
	toYear?: number;
};

type FederalFilters = {
	/** NAICS codes, comma-separated, 2, 4 or 6 digits. */
	naics?: string;
	/** Product and service codes, comma-separated. */
	psc?: string;
	keyword?: string;
	/** Two-letter USPS state code. */
	state?: string;
	/** `YYYY-MM-DD`. */
	from?: string;
	/** `YYYY-MM-DD`. */
	to?: string;
};

export type GetEconomyGovernmentSpendParams = FederalFilters & {
	level?: "state" | "county" | "country";
	scope?: "place_of_performance" | "recipient_location";
	awardType?:
		| "contracts"
		| "grants"
		| "loans"
		| "direct_payments"
		| "other"
		| "all";
};

export type EconomyGovernmentSpendResponse = Envelope<
	{
		totalAmount: number;
		regions: {
			code: string;
			name: string | null;
			amount: number;
			population: number | null;
			perCapita: number | null;
		}[];
		source: Source;
	} & Record<string, unknown>
>;

export type SearchEconomyGovernmentContractsParams = FederalFilters & {
	recipient?: string;
	type?:
		| "all"
		| "definitive_contract"
		| "purchase_order"
		| "delivery_order"
		| "bpa_call";
	sort?: "amount" | "start_date" | "end_date" | "recipient";
	order?: "desc" | "asc";
	limit?: number;
	cursor?: string;
};

export type EconomyGovernmentContractsResponse = Envelope<
	{
		total: number | null;
		awards: (Record<string, unknown> & { id: string; url: string })[];
		page: { hasMore: boolean; nextCursor: string | null };
		source: Source;
	} & Record<string, unknown>
>;

export type GetEconomyImportsParams = {
	/** A brand, a filed name or the `company.id` of an earlier answer. */
	company: string;
};

export type EconomyImportsResponse = Envelope<
	{
		lookupStatus: "found" | "not_found";
		company: (Record<string, unknown> & { id: string; name: string }) | null;
		source: Source;
	} & Record<string, unknown>
>;

function query(params: object): Record<string, string | undefined> {
	return Object.fromEntries(
		Object.entries(params).map(([key, value]) => [
			key,
			value === undefined ? undefined : String(value),
		]),
	);
}

/** Economy: household, travel and federal spending, federal contracts and US importers. */
export class SocialFetchEconomyResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Household spending by European country, category and year. */
	getConsumerSpend(
		params: GetEconomyConsumerSpendParams,
	): Promise<Result<EconomyConsumerSpendResponse, SocialFetchSdkError>> {
		return requestJson<EconomyConsumerSpendResponse>(
			this.config,
			CONSUMER_SPEND,
			{ method: "GET", query: query(params) },
		);
	}

	/** Travel spending by residents of European countries, by category and year. */
	getTourismSpend(
		params: GetEconomyTourismSpendParams,
	): Promise<Result<EconomyTourismSpendResponse, SocialFetchSdkError>> {
		return requestJson<EconomyTourismSpendResponse>(
			this.config,
			TOURISM_SPEND,
			{ method: "GET", query: query(params) },
		);
	}

	/** US federal spending summed by state, county or country. */
	getGovernmentSpend(
		params: GetEconomyGovernmentSpendParams = {},
	): Promise<Result<EconomyGovernmentSpendResponse, SocialFetchSdkError>> {
		return requestJson<EconomyGovernmentSpendResponse>(
			this.config,
			GOVERNMENT_SPEND,
			{ method: "GET", query: query(params) },
		);
	}

	/** Search US federal contract awards, with a cursor. */
	searchGovernmentContracts(
		params: SearchEconomyGovernmentContractsParams,
	): Promise<Result<EconomyGovernmentContractsResponse, SocialFetchSdkError>> {
		return requestJson<EconomyGovernmentContractsResponse>(
			this.config,
			GOVERNMENT_CONTRACTS,
			{ method: "GET", query: query(params) },
		);
	}

	/** A US importer's suppliers, products and sea shipments. */
	getImports(
		params: GetEconomyImportsParams,
	): Promise<Result<EconomyImportsResponse, SocialFetchSdkError>> {
		return requestJson<EconomyImportsResponse>(this.config, IMPORTS, {
			method: "GET",
			query: query(params),
		});
	}
}

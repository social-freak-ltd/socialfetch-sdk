import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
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

/**
 * The response envelope. The Naver endpoints were added after the generated SDK registry, so the
 * data is typed loosely until the owner's next generate step adds the exact types.
 */
export type NaverResponse = {
	data: Record<string, unknown>;
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type NaverSearchBlogsParams = {
	query: string;
	page?: number;
	sort?: string;
};

export type NaverSearchNewsParams = {
	query: string;
	page?: number;
	sort?: string;
};

export type NaverSearchCafesParams = {
	query: string;
	page?: number;
	sort?: string;
};

export type NaverSearchKinParams = {
	query: string;
	page?: number;
	sort?: string;
};

export type NaverSearchImagesParams = {
	query: string;
	page?: number;
};

export type NaverSearchWebParams = {
	query: string;
};

export type NaverSearchEncyclopediaParams = {
	query: string;
};

export type NaverSearchPlacesParams = {
	query: string;
	page?: number;
	limit?: number;
	latitude?: number;
	longitude?: number;
};

export type NaverSearchBriefParams = {
	query: string;
	limit?: number;
};

export type NaverSearchTypoParams = {
	query: string;
};

export type NaverSearchAdultParams = {
	query: string;
};

export type NaverPlaceParams = {
	placeId: string;
};

export type NaverPlaceReviewsParams = {
	placeId: string;
	cursor?: string;
	limit?: number;
	sort?: string;
};

export type NaverPlaceRankParams = {
	placeId: string;
	query: string;
	depth?: number;
	/** `mobile` (default): the Naver Map app's list. `desktop`: desktop Naver Map's list. */
	list?: "mobile" | "desktop";
	latitude?: number;
	longitude?: number;
};

export type NaverBlogParams = {
	blogId: string;
};

export type NaverBlogPostsParams = {
	blogId: string;
	page?: number;
	limit?: number;
	categoryId?: number;
};

export type NaverTrendsSearchParams = {
	query: string;
	startDate?: string;
	endDate?: string;
	timeUnit?: string;
	device?: string;
	gender?: string;
	ages?: string;
};

export type NaverTrendsShoppingCategoryParams = {
	category: string;
	startDate?: string;
	endDate?: string;
	timeUnit?: string;
	device?: string;
	gender?: string;
	ages?: string;
};

export type NaverTrendsShoppingKeywordsParams = {
	category: string;
	query: string;
	startDate?: string;
	endDate?: string;
	timeUnit?: string;
	device?: string;
	gender?: string;
	ages?: string;
};

export type NaverTrendsShoppingCategoriesParams = {
	parent?: string;
};

/** `client.naver`: Naver search, blogs, places and trends. One method per public endpoint. */
export class SocialFetchNaverResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Search Naver blogs. `GET /v1/naver/search/blogs` */
	searchBlogs(
		params: NaverSearchBlogsParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/blogs", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Search Naver News. `GET /v1/naver/search/news` */
	searchNews(
		params: NaverSearchNewsParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/news", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Search Naver cafe articles. `GET /v1/naver/search/cafes` */
	searchCafes(
		params: NaverSearchCafesParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/cafes", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Search Naver KnowledgeiN. `GET /v1/naver/search/kin` */
	searchKin(
		params: NaverSearchKinParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/kin", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Search Naver images. `GET /v1/naver/search/images` */
	searchImages(
		params: NaverSearchImagesParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/images", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Search Naver's encyclopedia, first 30 entries. `GET /v1/naver/search/encyclopedia` */
	searchEncyclopedia(
		params: NaverSearchEncyclopediaParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(
			this.config,
			"/v1/naver/search/encyclopedia",
			{
				method: "GET",
				query: toQuery(params),
			},
		);
	}

	/** Search Naver web documents. `GET /v1/naver/search/web` */
	searchWeb(
		params: NaverSearchWebParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/web", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Search Naver Map places. `GET /v1/naver/search/places` */
	searchPlaces(
		params: NaverSearchPlacesParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/places", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Get Naver search brief. `GET /v1/naver/search/brief` */
	getSearchBrief(
		params: NaverSearchBriefParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/brief", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Check Naver search typo. `GET /v1/naver/search/typo` */
	checkTypo(
		params: NaverSearchTypoParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/typo", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Check Naver adult search term. `GET /v1/naver/search/adult` */
	checkAdultTerm(
		params: NaverSearchAdultParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/search/adult", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Get Naver place. `GET /v1/naver/places/{placeId}` */
	getPlace(
		params: NaverPlaceParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(
			this.config,
			buildPathFromTemplate("/v1/naver/places/{placeId}", {
				placeId: params.placeId,
			}),
			{
				method: "GET",
				query: toQuery({ ...params, placeId: undefined }),
			},
		);
	}

	/** List Naver place reviews. `GET /v1/naver/places/{placeId}/reviews` */
	listPlaceReviews(
		params: NaverPlaceReviewsParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(
			this.config,
			buildPathFromTemplate("/v1/naver/places/{placeId}/reviews", {
				placeId: params.placeId,
			}),
			{
				method: "GET",
				query: toQuery({ ...params, placeId: undefined }),
			},
		);
	}

	/** Get Naver place rank. `GET /v1/naver/places/{placeId}/rank` */
	getPlaceRank(
		params: NaverPlaceRankParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(
			this.config,
			buildPathFromTemplate("/v1/naver/places/{placeId}/rank", {
				placeId: params.placeId,
			}),
			{
				method: "GET",
				query: toQuery({ ...params, placeId: undefined }),
			},
		);
	}

	/** Get Naver blog. `GET /v1/naver/blogs/{blogId}` */
	getBlog(
		params: NaverBlogParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(
			this.config,
			buildPathFromTemplate("/v1/naver/blogs/{blogId}", {
				blogId: params.blogId,
			}),
			{
				method: "GET",
				query: toQuery({ ...params, blogId: undefined }),
			},
		);
	}

	/** List Naver blog posts. `GET /v1/naver/blogs/{blogId}/posts` */
	listBlogPosts(
		params: NaverBlogPostsParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(
			this.config,
			buildPathFromTemplate("/v1/naver/blogs/{blogId}/posts", {
				blogId: params.blogId,
			}),
			{
				method: "GET",
				query: toQuery({ ...params, blogId: undefined }),
			},
		);
	}

	/** Get Naver search trend. `GET /v1/naver/trends/search` */
	getSearchTrend(
		params: NaverTrendsSearchParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(this.config, "/v1/naver/trends/search", {
			method: "GET",
			query: toQuery(params),
		});
	}

	/** Get Naver Shopping category trend. `GET /v1/naver/trends/shopping-category` */
	getShoppingCategoryTrend(
		params: NaverTrendsShoppingCategoryParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(
			this.config,
			"/v1/naver/trends/shopping-category",
			{
				method: "GET",
				query: toQuery(params),
			},
		);
	}

	/** Get Naver Shopping keyword trend. `GET /v1/naver/trends/shopping-keywords` */
	getShoppingKeywordTrend(
		params: NaverTrendsShoppingKeywordsParams,
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(
			this.config,
			"/v1/naver/trends/shopping-keywords",
			{
				method: "GET",
				query: toQuery(params),
			},
		);
	}

	/** List Naver Shopping categories. `GET /v1/naver/trends/shopping-categories` */
	listShoppingCategories(
		params: NaverTrendsShoppingCategoriesParams = {},
	): Promise<Result<NaverResponse, SocialFetchSdkError>> {
		return requestJson<NaverResponse>(
			this.config,
			"/v1/naver/trends/shopping-categories",
			{
				method: "GET",
				query: toQuery(params),
			},
		);
	}
}

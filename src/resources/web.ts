import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	AskWebParams,
	AuditWebSeoParams,
	CaptureWebNetworkParams,
	CrawlWebParams,
	ExtractWebParams,
	GetWebHtmlParams,
	GetWebMarkdownParams,
	GetWebScreenshotParams,
	MapWebParams,
	SearchWebParams,
	WebAskResponse,
	WebCrawlResponse,
	WebExtractResponse,
	WebHtmlResponse,
	WebMapResponse,
	WebMarkdownResponse,
	WebNetworkResponse,
	WebScreenshotResponse,
	WebSearchResponse,
	WebSeoResponse,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_web_ask,
	GET_v1_web_crawl,
	GET_v1_web_html,
	GET_v1_web_map,
	GET_v1_web_markdown,
	GET_v1_web_network,
	GET_v1_web_screenshot,
	GET_v1_web_search,
	GET_v1_web_seo,
	POST_v1_web_extract,
} from "../generated/operation-registry.generated.js";
import type { Result } from "../result.js";

export type {
	AskWebParams,
	AuditWebSeoParams,
	CaptureWebNetworkParams,
	CrawlWebParams,
	ExtractWebParams,
	GetWebHtmlParams,
	GetWebMarkdownParams,
	GetWebScreenshotParams,
	MapWebParams,
	SearchWebParams,
	WebAskResponse,
	WebCrawlResponse,
	WebExtractResponse,
	WebHtmlResponse,
	WebMapResponse,
	WebMarkdownResponse,
	WebNetworkResponse,
	WebScreenshotResponse,
	WebSearchResponse,
	WebSeoResponse,
};

export class SocialFetchWebResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	getMarkdown(
		params: GetWebMarkdownParams,
	): Promise<Result<WebMarkdownResponse, SocialFetchSdkError>> {
		return requestJson<WebMarkdownResponse>(
			this.config,
			GET_v1_web_markdown.path,
			{
				method: GET_v1_web_markdown.method,
				query: params,
			},
		);
	}

	getHtml(
		params: GetWebHtmlParams,
	): Promise<Result<WebHtmlResponse, SocialFetchSdkError>> {
		return requestJson<WebHtmlResponse>(this.config, GET_v1_web_html.path, {
			method: GET_v1_web_html.method,
			query: params,
		});
	}

	/**
	 * Load a page and return the fetch/XHR responses its own scripts made whose
	 * URL contains `match`. Costs 1 credit on the datacenter proxy; `proxy` and
	 * `maxCredits` allow more (see the docs).
	 */
	captureNetwork(
		params: CaptureWebNetworkParams,
	): Promise<Result<WebNetworkResponse, SocialFetchSdkError>> {
		return requestJson<WebNetworkResponse>(
			this.config,
			GET_v1_web_network.path,
			{
				method: GET_v1_web_network.method,
				query: params,
			},
		);
	}

	auditSeo(
		params: AuditWebSeoParams,
	): Promise<Result<WebSeoResponse, SocialFetchSdkError>> {
		return requestJson<WebSeoResponse>(this.config, GET_v1_web_seo.path, {
			method: GET_v1_web_seo.method,
			query: params,
		});
	}

	map(
		params: MapWebParams,
	): Promise<Result<WebMapResponse, SocialFetchSdkError>> {
		return requestJson<WebMapResponse>(this.config, GET_v1_web_map.path, {
			method: GET_v1_web_map.method,
			query: params,
		});
	}

	getScreenshot(
		params: GetWebScreenshotParams,
	): Promise<Result<WebScreenshotResponse, SocialFetchSdkError>> {
		const query: Record<
			string,
			string | number | boolean | string[] | undefined
		> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value === undefined || value === null) {
				continue;
			}
			query[key] = value as string | number | boolean | string[];
		}
		return requestJson<WebScreenshotResponse>(
			this.config,
			GET_v1_web_screenshot.path,
			{
				method: GET_v1_web_screenshot.method,
				query,
			},
		);
	}

	ask(
		params: AskWebParams,
	): Promise<Result<WebAskResponse, SocialFetchSdkError>> {
		return requestJson<WebAskResponse>(this.config, GET_v1_web_ask.path, {
			method: GET_v1_web_ask.method,
			query: params,
		});
	}

	crawl(
		params: CrawlWebParams,
	): Promise<Result<WebCrawlResponse, SocialFetchSdkError>> {
		return requestJson<WebCrawlResponse>(this.config, GET_v1_web_crawl.path, {
			method: GET_v1_web_crawl.method,
			query: { url: params.urls ?? undefined },
		});
	}

	extract(
		params: ExtractWebParams,
	): Promise<Result<WebExtractResponse, SocialFetchSdkError>> {
		return requestJson<WebExtractResponse>(
			this.config,
			POST_v1_web_extract.path,
			{
				method: POST_v1_web_extract.method,
				body: params,
			},
		);
	}

	search(
		params: SearchWebParams,
	): Promise<Result<WebSearchResponse, SocialFetchSdkError>> {
		const query: Record<
			string,
			string | number | boolean | string[] | undefined
		> = {};
		for (const [key, value] of Object.entries(params)) {
			if (value === undefined || value === null) {
				continue;
			}
			query[key] = value as string | number | boolean | string[];
		}
		return requestJson<WebSearchResponse>(this.config, GET_v1_web_search.path, {
			method: GET_v1_web_search.method,
			query,
		});
	}
}

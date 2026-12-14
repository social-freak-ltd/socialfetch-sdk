import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const SEARCH_JOBS = { method: "GET", path: "/v1/xing/jobs/search" } as const;
const GET_JOB = { method: "GET", path: "/v1/xing/jobs/{jobId}" } as const;

type Meta = { requestId: string; creditsCharged: number; version: string };
type XingJobRow = Record<string, unknown> & {
	id: string;
	slug: string;
	url: string;
};

export type XingJobsSearchResponse = {
	data: {
		jobs: XingJobRow[];
		total: number | null;
		totalIsLowerBound: boolean;
		page: { hasMore: boolean; nextCursor: string | null };
	};
	meta: Meta;
};

export type SearchXingJobsParams = {
	query?: string;
	location?: string;
	employmentType?:
		| "full_time"
		| "part_time"
		| "self_employed"
		| "student"
		| "seasonal"
		| "temporary"
		| "volunteer";
	careerLevel?:
		| "student_intern"
		| "entry_level"
		| "professional"
		| "manager"
		| "executive"
		| "senior_executive";
	remote?: "remote" | "hybrid" | "on_site";
	cursor?: string;
};

export type XingJobResponse = {
	data: { lookupStatus: "found" | "not_found"; job: XingJobRow | null };
	meta: Meta;
};

export type GetXingJobParams = {
	/** The job's slug from its URL (search returns it as `slug`), or the job URL. */
	jobId: string;
};

/** XING: job search and job listings. */
export class SocialFetchXingResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Search XING jobs by keyword, location and filters, 20 a page. */
	searchJobs(
		params: SearchXingJobsParams = {},
	): Promise<Result<XingJobsSearchResponse, SocialFetchSdkError>> {
		const query: Record<string, string | undefined> = { ...params };
		return requestJson<XingJobsSearchResponse>(this.config, SEARCH_JOBS.path, {
			method: SEARCH_JOBS.method,
			query,
		});
	}

	/** Get one XING job with its full description. */
	getJob(
		params: GetXingJobParams,
	): Promise<Result<XingJobResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_JOB.path, { jobId: params.jobId });
		return requestJson<XingJobResponse>(this.config, path, {
			method: GET_JOB.method,
		});
	}
}

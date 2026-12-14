import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const GET_LINKME_PROFILE = {
	method: "GET",
	path: "/v1/linkme/profiles/{handle}",
} as const;

type LinkmeRow = Record<string, unknown> & { position: number };

/** A Linkme profile: identity, links, socials, gallery and sections. */
export type LinkmeProfileResponse = {
	data: {
		lookupStatus: "found" | "not_found";
		profile: (Record<string, unknown> & { handle: string; id: string }) | null;
		links: LinkmeRow[];
		socials: { platform: string; url: string }[];
		linksTotal: number | null;
		linksTruncated: boolean;
		gallery: LinkmeRow[];
		sections: LinkmeRow[];
	};
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetLinkmeProfileParams = {
	/** The profile path, e.g. `danucd` for link.me/danucd. */
	handle: string;
};

/** Linkme: public profiles. */
export class SocialFetchLinkmeResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a public Linkme profile with its links, socials and gallery. */
	getProfile(
		params: GetLinkmeProfileParams,
	): Promise<Result<LinkmeProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_LINKME_PROFILE.path, {
			handle: params.handle,
		});
		return requestJson<LinkmeProfileResponse>(this.config, path, {
			method: GET_LINKME_PROFILE.method,
		});
	}
}

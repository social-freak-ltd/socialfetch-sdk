import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const GET_PILLAR_PROFILE = {
	method: "GET",
	path: "/v1/pillar/profiles/{handle}",
} as const;

type PillarRow = Record<string, unknown> & { position: number };

/** A Pillar page: identity, socials, links and the page's blocks. */
export type PillarProfileResponse = {
	data: {
		lookupStatus: "found" | "not_found";
		profile: (Record<string, unknown> & { handle: string; id: string }) | null;
		links: PillarRow[];
		socials: { platform: string; url: string }[];
		sections: PillarRow[];
		products: PillarRow[];
		offers: PillarRow[];
		videos: PillarRow[];
		embeds: PillarRow[];
		mediaKit: {
			url: string;
			gated: boolean;
			brandCollaborations: Record<string, unknown>[];
		} | null;
	};
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetPillarProfileParams = {
	/** The page path, e.g. `angelstrife` for pillar.io/angelstrife. */
	handle: string;
};

/** Pillar: public creator pages. */
export class SocialFetchPillarResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a public Pillar page with its links, products, offers, videos and media kit. */
	getProfile(
		params: GetPillarProfileParams,
	): Promise<Result<PillarProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_PILLAR_PROFILE.path, {
			handle: params.handle,
		});
		return requestJson<PillarProfileResponse>(this.config, path, {
			method: GET_PILLAR_PROFILE.method,
		});
	}
}

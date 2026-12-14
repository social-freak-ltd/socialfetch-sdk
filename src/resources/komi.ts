import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

const GET_KOMI_PROFILE = {
	method: "GET",
	path: "/v1/komi/profiles/{handle}",
} as const;

type KomiRow = Record<string, unknown> & { position: number };

/** A Komi page: identity, socials, links and the page's blocks. */
export type KomiProfileResponse = {
	data: {
		lookupStatus: "found" | "not_found";
		profile: (Record<string, unknown> & { handle: string; id: string }) | null;
		links: KomiRow[];
		socials: { platform: string; url: string }[];
		sections: KomiRow[];
		products: KomiRow[];
		videos: KomiRow[];
		music: KomiRow[];
		podcasts: KomiRow[];
		events: KomiRow[];
		texts: KomiRow[];
	};
	meta: { requestId: string; creditsCharged: number; version: string };
};

export type GetKomiProfileParams = {
	/** The page's subdomain, e.g. `kimkardashian` for kimkardashian.komi.io. */
	handle: string;
};

/** Komi: public creator pages. */
export class SocialFetchKomiResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a public Komi page with its links, products, videos, music, podcasts and events. */
	getProfile(
		params: GetKomiProfileParams,
	): Promise<Result<KomiProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(GET_KOMI_PROFILE.path, {
			handle: params.handle,
		});
		return requestJson<KomiProfileResponse>(this.config, path, {
			method: GET_KOMI_PROFILE.method,
		});
	}
}

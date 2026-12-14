import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

/** The success envelope every Xiaohongshu endpoint answers with. */
type XiaohongshuEnvelope<T> = {
	data: T;
	meta: { requestId: string; creditsCharged: number; version: string };
};

type XiaohongshuRecord = Record<string, unknown>;

/** The page block of a Xiaohongshu list: one page only, with the true total. */
type XiaohongshuPage = {
	hasMore: boolean;
	nextCursor: string | null;
	truncated: boolean;
	total: number | null;
};

export type XiaohongshuProfileResponse = XiaohongshuEnvelope<{
	lookupStatus: "found" | "not_found";
	profile: XiaohongshuRecord | null;
}>;
export type GetXiaohongshuProfileParams = { profileId: string };

export type XiaohongshuProfileNotesResponse = XiaohongshuEnvelope<{
	lookupStatus: "found" | "not_found";
	profile: XiaohongshuRecord | null;
	notes: XiaohongshuRecord[];
	page: XiaohongshuPage;
}>;
export type ListXiaohongshuProfileNotesParams = { profileId: string };

export type XiaohongshuNoteResponse = XiaohongshuEnvelope<{
	lookupStatus: "found" | "not_found";
	note: XiaohongshuRecord | null;
}>;
/**
 * `noteId` is the id, the whole note link (its `xsec_token` is read from it) or
 * an `xhslink.com` share link. Most notes open only with the link's token:
 * pass it as `xsecToken` with a bare id.
 */
export type GetXiaohongshuNoteParams = { noteId: string; xsecToken?: string };

export type XiaohongshuNoteCommentsResponse = XiaohongshuEnvelope<{
	lookupStatus: "found" | "not_found";
	noteId: string;
	commentCount: number | null;
	comments: XiaohongshuRecord[];
	page: XiaohongshuPage;
}>;
export type ListXiaohongshuNoteCommentsParams = {
	noteId: string;
	xsecToken?: string;
};

function noteQuery(params: {
	xsecToken?: string;
}): Record<string, string | undefined> {
	return params.xsecToken !== undefined ? { xsecToken: params.xsecToken } : {};
}

/** Xiaohongshu (RedNote): creator profiles, a creator's notes, single notes and note comments. */
export class SocialFetchXiaohongshuResource {
	constructor(protected readonly config: ResolvedSocialFetchConfig) {}

	/** Get a creator profile by profile id (or profile link), with its totals. */
	getProfile(
		params: GetXiaohongshuProfileParams,
	): Promise<Result<XiaohongshuProfileResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/xiaohongshu/profiles/{profileId}", {
			profileId: params.profileId,
		});
		return requestJson<XiaohongshuProfileResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** List the notes a creator's profile shows, about 30, with the creator's true note total. */
	listProfileNotes(
		params: ListXiaohongshuProfileNotesParams,
	): Promise<Result<XiaohongshuProfileNotesResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			"/v1/xiaohongshu/profiles/{profileId}/notes",
			{ profileId: params.profileId },
		);
		return requestJson<XiaohongshuProfileNotesResponse>(this.config, path, {
			method: "GET",
		});
	}

	/** Get one note by id (or link), with its text, media and counts. */
	getNote(
		params: GetXiaohongshuNoteParams,
	): Promise<Result<XiaohongshuNoteResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate("/v1/xiaohongshu/notes/{noteId}", {
			noteId: params.noteId,
		});
		return requestJson<XiaohongshuNoteResponse>(this.config, path, {
			method: "GET",
			query: noteQuery(params),
		});
	}

	/** List a note's top comments with their first replies, and the true totals. */
	listNoteComments(
		params: ListXiaohongshuNoteCommentsParams,
	): Promise<Result<XiaohongshuNoteCommentsResponse, SocialFetchSdkError>> {
		const path = buildPathFromTemplate(
			"/v1/xiaohongshu/notes/{noteId}/comments",
			{ noteId: params.noteId },
		);
		return requestJson<XiaohongshuNoteCommentsResponse>(this.config, path, {
			method: "GET",
			query: noteQuery(params),
		});
	}
}

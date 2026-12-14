import type { SocialFetchSdkError } from "./errors.js";
import type { Result } from "./result.js";

export class SocialFetchUnwrapError extends Error {
	readonly detail: SocialFetchSdkError;

	constructor(detail: SocialFetchSdkError) {
		super(detail.message);
		this.name = "SocialFetchUnwrapError";
		this.detail = detail;
	}
}

/**
 * Returns the success value or throws {@link SocialFetchUnwrapError} with the normalized SDK error.
 */
export function unwrap<T>(result: Result<T, SocialFetchSdkError>): T {
	if (result.ok) return result.value;
	throw new SocialFetchUnwrapError(result.error);
}

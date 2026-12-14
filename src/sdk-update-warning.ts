import { SDK_VERSION } from "./generated/sdk-version.generated.js";

/** Response header with the latest SDK version. */
export const SOCIALFETCH_SDK_LATEST_HEADER = "X-SocialFetch-SDK-Latest";

/** Response header sent when a newer SDK is out. */
export const SOCIALFETCH_SDK_UPDATE_HEADER = "X-SocialFetch-SDK-Update";

/** The update header's value when an upgrade is recommended. */
export const SOCIALFETCH_SDK_UPDATE_RECOMMENDED = "recommended";

let warnedThisProcess = false;

/** Test-only: allow a later request to emit the warning again. */
export function resetSdkUpdateWarningForTests(): void {
	warnedThisProcess = false;
}

export function formatSdkUpdateWarning(
	installedVersion: string,
	latestVersion: string,
): string {
	return `[@socialfetch/sdk] Installed version ${installedVersion} is behind ${latestVersion}. Update with \`npm install @socialfetch/sdk@latest\`. Requests are not blocked.`;
}

/**
 * Soft upgrade hint from API response headers. Emits at most once per process
 * so batch callers are not flooded.
 */
export function maybeWarnSdkUpdate(
	headers: Headers,
	enabled: boolean,
	log: (message: string) => void = console.warn,
	installedVersion: string = SDK_VERSION,
): void {
	if (!enabled || warnedThisProcess) {
		return;
	}
	const update = headers.get(SOCIALFETCH_SDK_UPDATE_HEADER);
	const latest = headers.get(SOCIALFETCH_SDK_LATEST_HEADER)?.trim();
	if (update !== SOCIALFETCH_SDK_UPDATE_RECOMMENDED || !latest) {
		return;
	}
	warnedThisProcess = true;
	log(formatSdkUpdateWarning(installedVersion, latest));
}

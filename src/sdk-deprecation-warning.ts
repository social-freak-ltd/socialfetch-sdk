const warnedEndpoints = new Set<string>();

/** Test-only: allow a later request to emit the warning again. */
export function resetDeprecationWarningsForTests(): void {
	warnedEndpoints.clear();
}

/** The `successor-version` target of a `Link` header, if any. */
export function successorFromLinkHeader(link: string | null): string | null {
	if (!link) return null;
	for (const part of link.split(",")) {
		const url = part.match(/<([^>]+)>/)?.[1];
		if (url && /rel="?[^"]*successor-version/i.test(part)) return url;
	}
	return null;
}

export function formatDeprecationWarning(
	method: string,
	path: string,
	successor: string | null,
): string {
	const next = successor ? ` Use its replacement: ${successor}.` : "";
	return `[@socialfetch/sdk] ${method} ${path} is deprecated.${next} Requests still work.`;
}

/**
 * Warns once per deprecated endpoint per process when a response carries a
 * `Deprecation` header. Keyed by the successor link (one per endpoint), or by
 * the path when there is none, so batch callers are not flooded.
 */
export function maybeWarnDeprecatedEndpoint(
	headers: Headers,
	method: string,
	path: string,
	enabled: boolean,
	log: (message: string) => void = console.warn,
): void {
	if (!enabled || !headers.get("deprecation")) return;
	const successor = successorFromLinkHeader(headers.get("link"));
	const pathname = path.split("?")[0] ?? path;
	const key = successor ?? `${method} ${pathname}`;
	if (warnedEndpoints.has(key)) return;
	warnedEndpoints.add(key);
	log(formatDeprecationWarning(method, pathname, successor));
}

/**
 * Substitutes `{param}` segments in an OpenAPI path template with encoded values.
 */
export function buildPathFromTemplate(
	template: string,
	pathParams: Record<string, string>,
): string {
	let out = template;
	for (const [key, value] of Object.entries(pathParams)) {
		out = out.split(`{${key}}`).join(encodeURIComponent(value));
	}
	if (out.includes("{")) {
		throw new Error(
			`buildPathFromTemplate: unresolved placeholders in template "${template}"`,
		);
	}
	return out;
}

import { resolve } from "node:path";
import ts from "typescript";
import { expect, it } from "vitest";

it("accepts typed v2 lookups while rejecting unsupported arguments", () => {
	const fileName = resolve("src/__linkedin_v2_usage__.mts").replaceAll(
		"\\",
		"/",
	);
	const source = `
import type { SocialFetchClient } from "./index.js";
declare const client: SocialFetchClient;
client.linkedin.getProfile({ handle: "ryanroslansky" });
client.linkedin.getProfile({ entityId: "person-id" });
client.linkedin.v1.getProfile({ url: "https://www.linkedin.com/in/ryanroslansky/" });
client.linkedin.v2.getJob({ jobId: "4468687278" });
client.linkedin.v2.getActivity({ activityId: "7506405584091541505" });
client.linkedin.v2.getEmploymentHistory({ entityId: "person-id" });
client.linkedin.v2.getRecommendations({ entityId: "person-id" });
client.linkedin.v2.getSimilarPeople({ entityId: "person-id" });
client.linkedin.v2.getInterests({ entityId: "person-id" });
client.linkedin.v2.getOrganizationHeadcount({ organizationId: "1441" });
client.linkedin.v2.getProfile({ handle: "ryanroslansky" });
client.linkedin.v2.getProfile({ entityId: "person-id" });
client.linkedin.v2.getOrganization({ id: "1441" });
client.linkedin.v2.getOrganization({ slug: "stripe" });
client.linkedin.v2.getProfiles({ url: ["https://www.linkedin.com/in/ryanroslansky/"] });
// @ts-expect-error Legacy URL lookups live on v1.
client.linkedin.getProfile({ url: "https://www.linkedin.com/in/ryanroslansky/" });
// @ts-expect-error The lookup identity is required.
client.linkedin.v2.getJob({});
// @ts-expect-error Identifiers remain strings.
client.linkedin.v2.getActivity({ activityId: 7506405584091541505 });
// @ts-expect-error Live base lookups do not accept include flags.
client.linkedin.v2.getProfile({ handle: "ryanroslansky", includePosts: true });
// @ts-expect-error The batch SDK contract requires an array.
client.linkedin.v2.getProfiles({ url: "https://www.linkedin.com/in/ryanroslansky/" });
`;
	const options: ts.CompilerOptions = {
		noEmit: true,
		strict: true,
		skipLibCheck: true,
		target: ts.ScriptTarget.ESNext,
		module: ts.ModuleKind.NodeNext,
		moduleResolution: ts.ModuleResolutionKind.NodeNext,
	};
	const host = ts.createCompilerHost(options);
	const readFile = host.readFile;
	const fileExists = host.fileExists;
	host.readFile = (path) => (path === fileName ? source : readFile(path));
	host.fileExists = (path) => path === fileName || fileExists(path);
	const program = ts.createProgram([fileName], options, host);
	const diagnostics = ts.getPreEmitDiagnostics(program);
	expect(
		diagnostics.map((item) =>
			ts.flattenDiagnosticMessageText(item.messageText, "\n"),
		),
	).toEqual([]);
}, 30_000);

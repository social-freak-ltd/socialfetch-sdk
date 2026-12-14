// LinkedIn: a public profile, a company and the company's latest posts.
// Run: SOCIALFETCH_API_KEY=sfk_... npx tsx examples/linkedin.ts [profile-handle] [company-slug]
import { SocialFetchClient, unwrap } from "@socialfetch/sdk";

const client = new SocialFetchClient({
	apiKey: process.env.SOCIALFETCH_API_KEY ?? "",
});
const handle = process.argv[2] ?? "reidhoffman";
const slug = process.argv[3] ?? "google";

const person = unwrap(await client.linkedin.v2.getProfile({ handle }));
console.log(
	person.data.profile
		? `${person.data.profile.fullName}: ${person.data.profile.headline}`
		: `${handle}: ${person.data.lookupStatus}`,
);

const company = unwrap(await client.linkedin.v2.getOrganization({ slug }));
const organization = company.data.organization;
if (!organization?.liveOrganizationId) {
	console.log(`${slug}: ${company.data.lookupStatus}`);
	process.exit();
}
console.log(
	`${organization.name}: ${organization.followerCount} followers, ${organization.staffCountRange}\n`,
);

const posts = unwrap(
	await client.linkedin.v2.getOrganizationPosts({
		organizationId: organization.liveOrganizationId,
	}),
);
for (const post of posts.data.activities ?? []) {
	console.log(`${post?.engagements?.totalReactions} reactions  ${post?.url}`);
}

// Instagram: a public profile and its latest posts.
// Run: SOCIALFETCH_API_KEY=sfk_... npx tsx examples/instagram.ts [handle]
import { SocialFetchClient, unwrap } from "@socialfetch/sdk";

const client = new SocialFetchClient({
	apiKey: process.env.SOCIALFETCH_API_KEY ?? "",
});
const handle = process.argv[2] ?? "nike";

const { data, meta } = unwrap(
	await client.instagram.getProfileV2({ profile: handle }),
);
if (data.lookupStatus !== "found" || !data.profile) {
	console.log(`@${handle}: ${data.lookupStatus}`);
	process.exit();
}
console.log(`${data.profile.displayName} (@${data.profile.handle})`);
console.log(`${data.profile.metrics?.followers} followers`);
console.log(`${meta.creditsCharged} credit(s), request ${meta.requestId}\n`);

// Two pages of posts. Pass `nextCursor` back for the next page.
let cursor: string | undefined;
for (let page = 1; page <= 2; page++) {
	const posts = unwrap(
		await client.instagram.listProfileMediaV2({
			profile: handle,
			tab: "posts",
			cursor,
		}),
	);
	for (const post of posts.data.media) {
		console.log(
			`${post.createdAt}  ${post.metrics.likeCount} likes  ${post.url}`,
		);
	}
	if (!posts.data.page.hasMore || !posts.data.page.nextCursor) break;
	cursor = posts.data.page.nextCursor;
}

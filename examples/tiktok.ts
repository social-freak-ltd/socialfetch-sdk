// TikTok: a public profile, its latest videos and the transcript of the newest one.
// Run: SOCIALFETCH_API_KEY=sfk_... npx tsx examples/tiktok.ts [handle]
import { SocialFetchClient, unwrap } from "@socialfetch/sdk";

const client = new SocialFetchClient({
	apiKey: process.env.SOCIALFETCH_API_KEY ?? "",
});
const handle = process.argv[2] ?? "mrbeast";

const { data } = unwrap(await client.tiktok.getProfile({ handle }));
if (data.lookupStatus !== "found" || !data.profile) {
	console.log(`@${handle}: ${data.lookupStatus}`);
	process.exit();
}
console.log(`${data.profile.displayName} (@${data.profile.handle})`);
console.log(`${data.metrics?.followers} followers\n`);

const videos = unwrap(
	await client.tiktok.getProfileVideos({ handle, sortBy: "latest" }),
);
for (const video of videos.data.videos) {
	console.log(`${video.createdAt}  ${video.stats?.views} views  ${video.url}`);
}

const newest = videos.data.videos[0];
if (newest?.url) {
	// Without `unwrap`, a failed call is a value you can inspect.
	const transcript = await client.tiktok.getVideoTranscript({
		url: newest.url,
	});
	if (transcript.ok) {
		console.log(
			`\n${transcript.value.data.transcript?.content ?? "No transcript"}`,
		);
	} else {
		console.error(transcript.error.code, transcript.error.requestId);
	}
}

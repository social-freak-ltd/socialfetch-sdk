// Ad libraries: search Meta, Google, LinkedIn and TikTok for one brand.
// Run: SOCIALFETCH_API_KEY=sfk_... npx tsx examples/ad-libraries.ts [brand]
import { SocialFetchClient } from "@socialfetch/sdk";

const client = new SocialFetchClient({
	apiKey: process.env.SOCIALFETCH_API_KEY ?? "",
});
const brand = process.argv[2] ?? "spotify";

// Each call returns a `Result`, so one library failing doesn't stop the others.
const [meta, google, linkedin, tiktok] = await Promise.all([
	client.facebook.searchAdLibraryAds({ query: brand, status: "active" }),
	client.google.searchAdLibraryAdvertisers({ query: brand }),
	client.linkedin.searchAdLibraryAds({ company: brand }),
	client.tiktok.searchAdLibraryAds({ query: brand }),
]);

console.log("Meta");
if (meta.ok) {
	for (const ad of meta.value.data.ads) {
		console.log(`  ${ad.page?.name}: ${ad.url}`);
	}
} else console.error(`  ${meta.error.code}: ${meta.error.message}`);

console.log("Google advertisers");
if (google.ok) {
	for (const advertiser of google.value.data.advertisers) {
		console.log(`  ${advertiser.name}: ${advertiser.advertiserId}`);
	}
} else console.error(`  ${google.error.code}: ${google.error.message}`);

console.log("LinkedIn");
if (linkedin.ok) {
	for (const ad of linkedin.value.data.ads) {
		console.log(`  ${ad.advertiser?.name}: ${ad.url}`);
	}
} else console.error(`  ${linkedin.error.code}: ${linkedin.error.message}`);

console.log("TikTok");
if (tiktok.ok) {
	for (const ad of tiktok.value.data.ads) {
		console.log(`  ${ad.brandName}: ${ad.url}`);
	}
} else console.error(`  ${tiktok.error.code}: ${tiktok.error.message}`);

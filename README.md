<div align="center">

<a href="https://www.socialfetch.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/wordmark-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/wordmark-light.svg" />
    <img src="./assets/wordmark-light.svg" alt="Social Fetch" width="280" />
  </picture>
</a>

### The official TypeScript SDK for Social Fetch

Public profiles, posts, comments, transcripts, search and ad libraries from **80+ platforms** as typed JSON.<br />
One API key, one client, **1,100+ operations**.

[![npm](https://img.shields.io/npm/v/@socialfetch/sdk?style=flat-square&label=npm&labelColor=0a0a0a&color=80ef80)](https://www.npmjs.com/package/@socialfetch/sdk)
[![Platforms](https://img.shields.io/badge/platforms-80%2B-80ef80?style=flat-square&labelColor=0a0a0a)](https://www.socialfetch.dev/platforms)
[![Operations](https://img.shields.io/badge/operations-1%2C100%2B-80ef80?style=flat-square&labelColor=0a0a0a)](https://www.socialfetch.dev/docs/api)
[![Types included](https://img.shields.io/badge/types-included-80ef80?style=flat-square&logo=typescript&logoColor=white&labelColor=0a0a0a)](https://www.npmjs.com/package/@socialfetch/sdk)
[![Dependencies](https://img.shields.io/badge/dependencies-0-80ef80?style=flat-square&labelColor=0a0a0a)](./package.json)
[![Node.js](https://img.shields.io/node/v/@socialfetch/sdk?style=flat-square&label=node&labelColor=0a0a0a&color=80ef80)](https://www.npmjs.com/package/@socialfetch/sdk)
[![License: MIT](https://img.shields.io/badge/license-MIT-80ef80?style=flat-square&labelColor=0a0a0a)](./LICENSE)

[**Website**](https://www.socialfetch.dev) · [**SDK guide**](https://www.socialfetch.dev/docs/sdk) · [**API reference**](https://www.socialfetch.dev/docs/api) · [**MCP server**](https://www.socialfetch.dev/mcp) · [**Pricing**](https://www.socialfetch.dev/pricing)

<br />

<a href="https://www.socialfetch.dev">
  <img src="./assets/hero.png" alt="Social Fetch: a TikTok profile request and its clean JSON response, with logos for 80+ platforms" width="100%" />
</a>

</div>

## Install

```bash
npm install @socialfetch/sdk
```

Needs Node.js 18 or later. The package is ESM only, has zero runtime dependencies and ships its own types.

## Quick start

Create an API key at [app.socialfetch.dev](https://app.socialfetch.dev). New accounts get **100 free credits, with no card**.

```ts
import { SocialFetchClient, unwrap } from "@socialfetch/sdk";

const client = new SocialFetchClient({
	apiKey: process.env.SOCIALFETCH_API_KEY!,
});

const { data, meta } = unwrap(
	await client.tiktok.getProfile({ handle: "mrbeast" }),
);

console.log(data.profile?.displayName, data.metrics?.followers);
console.log(meta.creditsCharged, meta.requestId);
```

Keep the key on your server. Never ship it in a browser or mobile app.

### Try any call in the playground first

Every endpoint in the [Social Fetch playground](https://app.socialfetch.dev) has a **TypeScript SDK** tab with the exact call to copy, so you can send a request, check the response and paste working code.

<p align="center">
  <img src="./assets/playground-sdk.webp" alt="The Social Fetch playground on Get TikTok profile, with the TypeScript SDK tab showing the client.tiktok.getProfile call" width="100%" />
</p>

## Platforms

Each platform is a property on the client: `client.tiktok`, `client.instagram`, `client.youtube`, `client.twitter`, `client.linkedin`, `client.reddit`, `client.facebook`, `client.threads`, `client.google`, `client.github`, `client.spotify` and more. Every response comes back in the same `{ data, meta }` envelope.

<p align="center">
  <img src="./assets/every-platform.png" alt="The same profile lookup on TikTok, Instagram, YouTube and X, each returning live follower counts for 1 credit" width="100%" />
</p>

A few of the calls you'll reach for most:

| Platform | Calls |
| --- | --- |
| TikTok | `getProfile`, `getProfileVideos`, `getVideoTranscript`, `searchVideos` |
| Instagram | `getProfileV2`, `listProfileMediaV2`, `listMediaCommentsV2`, `getMediaTranscriptV2` |
| YouTube | `getChannel`, `getChannelVideos`, `getVideo`, `getVideoTranscript`, `search` |
| X | `getProfile`, `getProfileTweets`, `listProfileFollowers` |
| LinkedIn | `getProfile`, `getCompany`, `listCompanyPosts`, `searchJobs` |
| Reddit | `search`, `getSubreddit`, `listSubredditPosts`, `listPostComments` |
| Facebook | `getPost`, `getPostComments`, `searchAdLibraryAds` |

Every method is in [`src/resources`](./src/resources), and every platform is listed at [socialfetch.dev/platforms](https://www.socialfetch.dev/platforms). Request and response types are exported from the package root:

```ts
import type {
	GetInstagramProfileV2Params,
	InstagramProfileV2Response,
} from "@socialfetch/sdk";
```

## Examples

Each file in [`examples/`](./examples) is a small script you can run:

| Example | What it does |
| --- | --- |
| [`instagram.ts`](./examples/instagram.ts) | Gets a profile and pages through its posts |
| [`linkedin.ts`](./examples/linkedin.ts) | Gets a person, a company and the company's posts |
| [`tiktok.ts`](./examples/tiktok.ts) | Gets a profile, its latest videos and a transcript |
| [`ad-libraries.ts`](./examples/ad-libraries.ts) | Searches the Meta, Google, LinkedIn and TikTok ad libraries for a brand |

```bash
git clone https://github.com/social-freak-ltd/socialfetch-sdk.git
cd socialfetch-sdk
npm install
npm run build
SOCIALFETCH_API_KEY=sfk_... npx tsx examples/instagram.ts nike
```

The examples call the live API and use credits.

## Handling errors

Methods return a `Result` instead of throwing. Check `ok`, or use `unwrap()` to throw a `SocialFetchUnwrapError`.

```ts
const result = await client.instagram.getProfileV2({ profile: "nike" });

if (result.ok) {
	console.log(result.value.data.profile?.handle);
} else {
	console.error(result.error.code, result.error.message, result.error.requestId);
}
```

A successful call doesn't mean the account exists. Read `data.lookupStatus` (`found`, `not_found`, `private` and so on) before you use the data.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `apiKey` | Required | Your API key, sent as `x-api-key` |
| `baseUrl` | `https://api.socialfetch.dev` | API origin |
| `fetch` | Global `fetch` | Your own `fetch` implementation |
| `retryOnRetryAfter` | `false` | Retries 429 and 503 responses after their `Retry-After` time. Pass `true` or `{ maxRetries, maxWaitMs }` |
| `warnOnSdkUpdate` | `true` | Logs one warning when a newer SDK is out |
| `warnOnDeprecatedEndpoints` | `true` | Logs one warning for each deprecated endpoint you call |

## Webhooks

Verify and parse webhooks from [Social Fetch monitors](https://www.socialfetch.dev/docs) with `@socialfetch/sdk/webhooks`:

```ts
import { constructEvent } from "@socialfetch/sdk/webhooks";

const event = await constructEvent({
	payload: rawBody,
	signatureHeader,
	secret: process.env.SOCIALFETCH_WEBHOOK_SECRET!,
});
```

To receive them on your machine while you build, run `npx @socialfetch/sdk listen --forward-to http://localhost:3000/webhooks`.

## AI agents

Connect Claude, Cursor, Codex and other MCP clients to the hosted server at `https://api.socialfetch.dev/mcp`. Setup is at [socialfetch.dev/mcp](https://www.socialfetch.dev/mcp).

```bash
claude mcp add --transport http socialfetch https://api.socialfetch.dev/mcp
```

If a coding agent is writing code with this SDK, point it at [`AGENTS.md`](./AGENTS.md).

## More from Social Fetch

| Project | What it is |
| --- | --- |
| [socialfetch-python](https://github.com/social-freak-ltd/socialfetch-python) | The official Python SDK |
| [adscope](https://github.com/social-freak-ltd/adscope) | Search the Meta, Google, LinkedIn and TikTok ad libraries from your terminal or AI agent. Free, local, MIT |
| [creatorcheck](https://github.com/social-freak-ltd/creatorcheck) | Check a YouTube, TikTok or Instagram creator's numbers before you pay for a sponsorship. Free, local, MIT |

## Development

```bash
npm install
npm run build
npm run typecheck
npm test
npm run lint
```

`src/generated` is generated from the public [OpenAPI spec](https://www.socialfetch.dev/openapi.json), so don't edit it by hand. This source is synced from our main codebase and can be a version ahead of npm.

## Support

Report bugs and request features in [Issues](https://github.com/social-freak-ltd/socialfetch-sdk/issues), or email [support@socialfetch.dev](mailto:support@socialfetch.dev). Include the `requestId` from the response.

## License

[MIT](./LICENSE) © Social Fetch

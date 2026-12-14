<p align="left">
  <a href="https://www.socialfetch.dev">
    <img src="https://raw.githubusercontent.com/social-freak-ltd/socialfetch-sdk/main/social-fetch.svg" alt="Social Fetch" width="240" />
  </a>
</p>

# Social Fetch TypeScript SDK

[![npm version](https://img.shields.io/npm/v/@socialfetch/sdk.svg)](https://www.npmjs.com/package/@socialfetch/sdk)
[![Node.js](https://img.shields.io/node/v/@socialfetch/sdk.svg)](https://www.npmjs.com/package/@socialfetch/sdk)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Docs](https://img.shields.io/badge/docs-socialfetch.dev-0ea5e9)](https://www.socialfetch.dev/docs/sdk)

The official TypeScript client for [Social Fetch](https://www.socialfetch.dev), one API for public social data on 87 platforms. Get profiles, posts, comments, transcripts, search results and ad libraries from TikTok, Instagram, YouTube, X, LinkedIn, Reddit and more as typed JSON.

[npm](https://www.npmjs.com/package/@socialfetch/sdk) · [SDK guide](https://www.socialfetch.dev/docs/sdk) · [API reference](https://www.socialfetch.dev/docs/api) · [MCP server](https://www.socialfetch.dev/mcp) · [Pricing](https://www.socialfetch.dev/pricing)

## Install

```bash
npm install @socialfetch/sdk
```

Needs Node.js 18 or later. The package is ESM only, has no runtime dependencies and ships its types.

## Quick start

Create an API key at [app.socialfetch.dev](https://app.socialfetch.dev). New accounts get 100 free credits, with no card.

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

## Platforms

Each platform is a property on the client: `client.tiktok`, `client.instagram`, `client.youtube`, `client.twitter`, `client.linkedin`, `client.reddit`, `client.facebook`, `client.threads`, `client.google`, `client.github`, `client.spotify` and more. The methods are in [`src/resources`](./src/resources), and every platform is listed at [socialfetch.dev/platforms](https://www.socialfetch.dev/platforms).

Request and response types are exported from the package root:

```ts
import type {
	GetInstagramProfileV2Params,
	InstagramProfileV2Response,
} from "@socialfetch/sdk";
```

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

Using Python? See [socialfetch-python](https://github.com/social-freak-ltd/socialfetch-python).

## License

[MIT](./LICENSE)

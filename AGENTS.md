# @socialfetch/sdk: guide for coding agents

Typed client for the Social Fetch REST API (public social data: profiles, posts, comments, transcripts, search). Source ships in this package under `src/`; `dist/*.d.ts.map` files point at it.

## Set up in four steps

1. `npm install @socialfetch/sdk` (ESM only, Node 18+ with global `fetch`).
2. A human creates an API key (`sfk_...`) at https://app.socialfetch.dev. New accounts get 100 free credits, no card. This is the only step an agent cannot do alone.
3. Keep the key server-side, for example in `SOCIALFETCH_API_KEY`. Never ship it in browser or mobile bundles.
4. Make a first call:

```ts
import { SocialFetchClient, unwrap } from "@socialfetch/sdk";

const client = new SocialFetchClient({
	apiKey: process.env.SOCIALFETCH_API_KEY!,
});

const profile = unwrap(await client.tiktok.getProfile({ handle: "charlidamelio" }));
```

## Rules

- **Do not invent methods or endpoints.** Every method is a property of a resource on the client (`client.tiktok`, `client.instagram`, `client.youtube`, `client.twitter`, `client.reddit`, `client.linkedin`, ...). List them from the types in `src/resources/` or from https://www.socialfetch.dev/llms-endpoints.txt.
- **Calls return a `Result`, not exceptions.** Check `result.ok`; on failure read `result.error.code` and `result.error.requestId`. `unwrap(result)` throws instead, which is fine in scripts.
- **HTTP 200 is not "found".** Lookups report `data.lookupStatus` (`found`, `not_found`, `private`, ...). Treat it as data. A `not_found` lookup is still billed, so do not retry it hoping for a different answer.
- **Log `meta.requestId`** and quote it when contacting support@socialfetch.dev.
- **Credits:** each response reports `meta.creditsCharged`. `client.auth.whoami()` and `client.billing` balance reads are free. When the balance is empty, metered calls fail with `402 insufficient_credits`.
- **One-shot natural language:** `client.ask({ query })` routes a plain-English request to the right endpoint.

## Where to read more

- Machine-readable index of every operation: https://www.socialfetch.dev/llms-endpoints.txt (per platform: `/llms-tiktok.txt`, `/llms-reddit.txt`, ...)
- Any docs page as markdown: append `.mdx` to the URL, or send `Accept: text/markdown`.
- Pricing and credit rates as markdown: https://www.socialfetch.dev/pricing.mdx
- Orientation and crawl rules: https://www.socialfetch.dev/llms.txt and https://www.socialfetch.dev/agents.txt
- MCP server and Agent Skills: https://www.socialfetch.dev/docs/integrations/mcp.mdx

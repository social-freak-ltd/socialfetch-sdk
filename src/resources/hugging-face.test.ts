import { describe, expect, it, vi } from "vitest";

import { SocialFetchClient } from "../client.js";

const cases = [
	{
		name: "searchModels",
		path: "/v1/hugging-face/models",
		call: (client: SocialFetchClient) =>
			client.huggingFace.searchModels({ query: "bert", limit: 5 }),
	},
	{
		name: "getModel",
		path: "/v1/hugging-face/models/openai-community/gpt2",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getModel({ owner: "openai-community", name: "gpt2" }),
	},
	{
		name: "searchDatasets",
		path: "/v1/hugging-face/datasets",
		call: (client: SocialFetchClient) =>
			client.huggingFace.searchDatasets({ query: "imdb", limit: 5 }),
	},
	{
		name: "getDataset",
		path: "/v1/hugging-face/datasets/stanfordnlp/imdb",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getDataset({ owner: "stanfordnlp", name: "imdb" }),
	},
	{
		name: "searchSpaces",
		path: "/v1/hugging-face/spaces",
		call: (client: SocialFetchClient) =>
			client.huggingFace.searchSpaces({ query: "gradio", limit: 5 }),
	},
	{
		name: "getSpace",
		path: "/v1/hugging-face/spaces/gradio/hello_world",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getSpace({ owner: "gradio", name: "hello_world" }),
	},
	{
		name: "getReadme",
		path: "/v1/hugging-face/repos/models/openai-community/gpt2/readme",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getReadme({
				repoType: "models",
				owner: "openai-community",
				name: "gpt2",
			}),
	},
	{
		name: "listFiles",
		path: "/v1/hugging-face/repos/models/openai-community/gpt2/files",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listFiles({
				repoType: "models",
				owner: "openai-community",
				name: "gpt2",
				limit: 20,
			}),
	},
	{
		name: "listCommits",
		path: "/v1/hugging-face/repos/models/openai-community/gpt2/commits",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listCommits({
				repoType: "models",
				owner: "openai-community",
				name: "gpt2",
				limit: 5,
			}),
	},
	{
		name: "listDiscussions",
		path: "/v1/hugging-face/repos/models/openai-community/gpt2/discussions",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listDiscussions({
				repoType: "models",
				owner: "openai-community",
				name: "gpt2",
			}),
	},
	{
		name: "getDiscussion",
		path: "/v1/hugging-face/repos/models/openai-community/gpt2/discussions/1",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getDiscussion({
				repoType: "models",
				owner: "openai-community",
				name: "gpt2",
				number: 1,
			}),
	},
	{
		name: "listLikers",
		path: "/v1/hugging-face/repos/models/openai-community/gpt2/likers",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listLikers({
				repoType: "models",
				owner: "openai-community",
				name: "gpt2",
				limit: 10,
			}),
	},
	{
		name: "getAccount",
		path: "/v1/hugging-face/accounts/huggingface",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getAccount({ name: "huggingface" }),
	},
	{
		name: "listAccountRepos",
		path: "/v1/hugging-face/accounts/huggingface/repos",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listAccountRepos({ name: "huggingface", limit: 5 }),
	},
	{
		name: "listFollowers",
		path: "/v1/hugging-face/accounts/huggingface/followers",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listFollowers({ name: "huggingface", limit: 10 }),
	},
	{
		name: "listFollowing",
		path: "/v1/hugging-face/users/julien-c/following",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listFollowing({ name: "julien-c" }),
	},
	{
		name: "listLikes",
		path: "/v1/hugging-face/users/julien-c/likes",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listLikes({ name: "julien-c", limit: 5 }),
	},
	{
		name: "listActivity",
		path: "/v1/hugging-face/accounts/huggingface/activity",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listActivity({ name: "huggingface", limit: 5 }),
	},
	{
		name: "listOrganizationMembers",
		path: "/v1/hugging-face/organizations/huggingface/members",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listOrganizationMembers({ name: "huggingface" }),
	},
	{
		name: "listBuckets",
		path: "/v1/hugging-face/accounts/huggingface/buckets",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listBuckets({ name: "huggingface" }),
	},
	{
		name: "getProfile",
		path: "/v1/hugging-face/accounts/huggingface/profile",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getProfile({ name: "huggingface" }),
	},
	{
		name: "listDailyPapers",
		path: "/v1/hugging-face/papers/daily",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listDailyPapers({ limit: 5 }),
	},
	{
		name: "searchPapers",
		path: "/v1/hugging-face/papers",
		call: (client: SocialFetchClient) =>
			client.huggingFace.searchPapers({ query: "attention", limit: 5 }),
	},
	{
		name: "getPaper",
		path: "/v1/hugging-face/papers/1706.03762",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getPaper({ arxivId: "1706.03762" }),
	},
	{
		name: "listPaperRepos",
		path: "/v1/hugging-face/papers/1706.03762/repos",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listPaperRepos({ arxivId: "1706.03762" }),
	},
	{
		name: "getPaperContent",
		path: "/v1/hugging-face/papers/1706.03762/content",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getPaperContent({ arxivId: "1706.03762" }),
	},
	{
		name: "searchCollections",
		path: "/v1/hugging-face/collections",
		call: (client: SocialFetchClient) =>
			client.huggingFace.searchCollections({ query: "gemma", limit: 3 }),
	},
	{
		name: "getCollection",
		path: "/v1/hugging-face/collections/google/gemma-4-69ce8ad93186d46744cb42f1",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getCollection({
				owner: "google",
				slug: "gemma-4-69ce8ad93186d46744cb42f1",
			}),
	},
	{
		name: "listPosts",
		path: "/v1/hugging-face/posts",
		call: (client: SocialFetchClient) => client.huggingFace.listPosts({}),
	},
	{
		name: "listBlogPosts",
		path: "/v1/hugging-face/blog/posts",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listBlogPosts({ limit: 5 }),
	},
	{
		name: "listTrending",
		path: "/v1/hugging-face/trending",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listTrending({ limit: 5 }),
	},
	{
		name: "searchAll",
		path: "/v1/hugging-face/search",
		call: (client: SocialFetchClient) =>
			client.huggingFace.searchAll({ query: "llama" }),
	},
	{
		name: "searchReadmes",
		path: "/v1/hugging-face/search/readmes",
		call: (client: SocialFetchClient) =>
			client.huggingFace.searchReadmes({ query: "transformers", limit: 5 }),
	},
	{
		name: "searchSpacesByDescription",
		path: "/v1/hugging-face/spaces/semantic-search",
		call: (client: SocialFetchClient) =>
			client.huggingFace.searchSpacesByDescription({
				query: "image generator",
			}),
	},
	{
		name: "listTags",
		path: "/v1/hugging-face/tags",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listTags({ group: "pipeline_tag" }),
	},
	{
		name: "listInferenceModels",
		path: "/v1/hugging-face/inference-providers/models",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listInferenceModels({}),
	},
	{
		name: "listChanges",
		path: "/v1/hugging-face/changes",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listChanges({ type: "models", limit: 5 }),
	},
	{
		name: "getDatasetViewer",
		path: "/v1/hugging-face/datasets/stanfordnlp/imdb/viewer",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getDatasetViewer({
				owner: "stanfordnlp",
				name: "imdb",
			}),
	},
	{
		name: "listDatasetRows",
		path: "/v1/hugging-face/datasets/stanfordnlp/imdb/rows",
		call: (client: SocialFetchClient) =>
			client.huggingFace.listDatasetRows({
				owner: "stanfordnlp",
				name: "imdb",
				limit: 5,
			}),
	},
	{
		name: "getDatasetStatistics",
		path: "/v1/hugging-face/datasets/stanfordnlp/imdb/statistics",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getDatasetStatistics({
				owner: "stanfordnlp",
				name: "imdb",
			}),
	},
	{
		name: "searchKernels",
		path: "/v1/hugging-face/kernels",
		call: (client: SocialFetchClient) =>
			client.huggingFace.searchKernels({ limit: 5 }),
	},
	{
		name: "getKernel",
		path: "/v1/hugging-face/kernels/kernels-community/finegrained-fp8",
		call: (client: SocialFetchClient) =>
			client.huggingFace.getKernel({
				owner: "kernels-community",
				name: "finegrained-fp8",
			}),
	},
];

describe("SocialFetchHuggingFaceResource", () => {
	it.each(cases)("$name calls $path", async ({ call, path }) => {
		const fetchImpl = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: { lookupStatus: "found" },
					meta: {
						requestId: "req_sdk",
						creditsCharged: 1,
						version: "v1",
					},
				}),
				{ status: 200, headers: { "content-type": "application/json" } },
			),
		);
		const client = new SocialFetchClient({
			apiKey: "sk_test",
			baseUrl: "https://api.example.com",
			fetch: fetchImpl,
		});
		const result = await call(client);
		expect(result.ok).toBe(true);
		const url = String(fetchImpl.mock.calls[0]?.[0]);
		expect(url).toContain("https://api.example.com");
		expect(url).toContain(path);
	});
});

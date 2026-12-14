import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_stack_overflow_posts_comments_Query,
	GET_v1_stack_overflow_posts_comments_Response,
	GET_v1_stack_overflow_posts_postId_citation_PathParams,
	GET_v1_stack_overflow_posts_postId_citation_Query,
	GET_v1_stack_overflow_posts_postId_citation_Response,
	GET_v1_stack_overflow_posts_postId_comments_PathParams,
	GET_v1_stack_overflow_posts_postId_comments_Query,
	GET_v1_stack_overflow_posts_postId_comments_Response,
	GET_v1_stack_overflow_posts_postId_revisions_PathParams,
	GET_v1_stack_overflow_posts_postId_revisions_Query,
	GET_v1_stack_overflow_posts_postId_revisions_Response,
	GET_v1_stack_overflow_posts_postId_timeline_PathParams,
	GET_v1_stack_overflow_posts_postId_timeline_Query,
	GET_v1_stack_overflow_posts_postId_timeline_Response,
	GET_v1_stack_overflow_questions_batch_Query,
	GET_v1_stack_overflow_questions_batch_Response,
	GET_v1_stack_overflow_questions_Query,
	GET_v1_stack_overflow_questions_questionId_answers_PathParams,
	GET_v1_stack_overflow_questions_questionId_answers_Query,
	GET_v1_stack_overflow_questions_questionId_answers_Response,
	GET_v1_stack_overflow_questions_questionId_PathParams,
	GET_v1_stack_overflow_questions_questionId_Query,
	GET_v1_stack_overflow_questions_questionId_Response,
	GET_v1_stack_overflow_questions_Response,
	GET_v1_stack_overflow_questions_search_Query,
	GET_v1_stack_overflow_questions_search_Response,
	GET_v1_stack_overflow_questions_title_search_Query,
	GET_v1_stack_overflow_questions_title_search_Response,
	GET_v1_stack_overflow_sites_Query,
	GET_v1_stack_overflow_sites_Response,
	GET_v1_stack_overflow_tags_Query,
	GET_v1_stack_overflow_tags_Response,
	GET_v1_stack_overflow_tags_tag_PathParams,
	GET_v1_stack_overflow_tags_tag_Query,
	GET_v1_stack_overflow_tags_tag_Response,
	GET_v1_stack_overflow_users_batch_Query,
	GET_v1_stack_overflow_users_batch_Response,
	GET_v1_stack_overflow_users_memberId_answers_PathParams,
	GET_v1_stack_overflow_users_memberId_answers_Query,
	GET_v1_stack_overflow_users_memberId_answers_Response,
	GET_v1_stack_overflow_users_memberId_badges_PathParams,
	GET_v1_stack_overflow_users_memberId_badges_Query,
	GET_v1_stack_overflow_users_memberId_badges_Response,
	GET_v1_stack_overflow_users_memberId_comments_PathParams,
	GET_v1_stack_overflow_users_memberId_comments_Query,
	GET_v1_stack_overflow_users_memberId_comments_Response,
	GET_v1_stack_overflow_users_memberId_PathParams,
	GET_v1_stack_overflow_users_memberId_Query,
	GET_v1_stack_overflow_users_memberId_questions_PathParams,
	GET_v1_stack_overflow_users_memberId_questions_Query,
	GET_v1_stack_overflow_users_memberId_questions_Response,
	GET_v1_stack_overflow_users_memberId_Response,
	GET_v1_stack_overflow_users_memberId_reputation_PathParams,
	GET_v1_stack_overflow_users_memberId_reputation_Query,
	GET_v1_stack_overflow_users_memberId_reputation_Response,
	GET_v1_stack_overflow_users_memberId_tags_PathParams,
	GET_v1_stack_overflow_users_memberId_tags_Query,
	GET_v1_stack_overflow_users_memberId_tags_Response,
	GET_v1_stack_overflow_users_search_Query,
	GET_v1_stack_overflow_users_search_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_stack_overflow_posts_comments,
	GET_v1_stack_overflow_posts_postId_citation,
	GET_v1_stack_overflow_posts_postId_comments,
	GET_v1_stack_overflow_posts_postId_revisions,
	GET_v1_stack_overflow_posts_postId_timeline,
	GET_v1_stack_overflow_questions,
	GET_v1_stack_overflow_questions_batch,
	GET_v1_stack_overflow_questions_questionId,
	GET_v1_stack_overflow_questions_questionId_answers,
	GET_v1_stack_overflow_questions_search,
	GET_v1_stack_overflow_questions_title_search,
	GET_v1_stack_overflow_sites,
	GET_v1_stack_overflow_tags,
	GET_v1_stack_overflow_tags_tag,
	GET_v1_stack_overflow_users_batch,
	GET_v1_stack_overflow_users_memberId,
	GET_v1_stack_overflow_users_memberId_answers,
	GET_v1_stack_overflow_users_memberId_badges,
	GET_v1_stack_overflow_users_memberId_comments,
	GET_v1_stack_overflow_users_memberId_questions,
	GET_v1_stack_overflow_users_memberId_reputation,
	GET_v1_stack_overflow_users_memberId_tags,
	GET_v1_stack_overflow_users_search,
} from "../generated/operation-registry.generated.js";
import { buildPathFromTemplate } from "../path-template.js";
import type { Result } from "../result.js";

function toQuery(
	params: Record<string, unknown>,
): Record<string, string | number | boolean | undefined> {
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined) {
			query[key] = value as string | number | boolean;
		}
	}
	return query;
}

export type StackOverflowQuestionResponse =
	GET_v1_stack_overflow_questions_questionId_Response;
export type GetStackOverflowQuestionParams =
	GET_v1_stack_overflow_questions_questionId_PathParams &
		GET_v1_stack_overflow_questions_questionId_Query;

export type StackOverflowQuestionsResponse =
	GET_v1_stack_overflow_questions_Response;
export type ListStackOverflowQuestionsParams =
	Partial<GET_v1_stack_overflow_questions_Query>;

export type StackOverflowQuestionsBatchResponse =
	GET_v1_stack_overflow_questions_batch_Response;
export type GetStackOverflowQuestionsBatchParams =
	GET_v1_stack_overflow_questions_batch_Query;

export type StackOverflowQuestionsSearchResponse =
	GET_v1_stack_overflow_questions_search_Response;
export type SearchStackOverflowQuestionsParams =
	Partial<GET_v1_stack_overflow_questions_search_Query>;

export type StackOverflowTitleSearchResponse =
	GET_v1_stack_overflow_questions_title_search_Response;
export type SearchStackOverflowTitlesParams =
	GET_v1_stack_overflow_questions_title_search_Query;

export type StackOverflowQuestionAnswersResponse =
	GET_v1_stack_overflow_questions_questionId_answers_Response;
export type ListStackOverflowQuestionAnswersParams =
	GET_v1_stack_overflow_questions_questionId_answers_PathParams &
		GET_v1_stack_overflow_questions_questionId_answers_Query;

export type StackOverflowPostCommentsResponse =
	GET_v1_stack_overflow_posts_postId_comments_Response;
export type ListStackOverflowPostCommentsParams =
	GET_v1_stack_overflow_posts_postId_comments_PathParams &
		GET_v1_stack_overflow_posts_postId_comments_Query;

export type StackOverflowPostsCommentsResponse =
	GET_v1_stack_overflow_posts_comments_Response;
export type GetStackOverflowPostsCommentsParams =
	GET_v1_stack_overflow_posts_comments_Query;

export type StackOverflowPostRevisionsResponse =
	GET_v1_stack_overflow_posts_postId_revisions_Response;
export type ListStackOverflowPostRevisionsParams =
	GET_v1_stack_overflow_posts_postId_revisions_PathParams &
		GET_v1_stack_overflow_posts_postId_revisions_Query;

export type StackOverflowPostTimelineResponse =
	GET_v1_stack_overflow_posts_postId_timeline_Response;
export type ListStackOverflowPostTimelineParams =
	GET_v1_stack_overflow_posts_postId_timeline_PathParams &
		GET_v1_stack_overflow_posts_postId_timeline_Query;

export type StackOverflowPostCitationResponse =
	GET_v1_stack_overflow_posts_postId_citation_Response;
export type GetStackOverflowPostCitationParams =
	GET_v1_stack_overflow_posts_postId_citation_PathParams &
		GET_v1_stack_overflow_posts_postId_citation_Query;

export type StackOverflowUserResponse =
	GET_v1_stack_overflow_users_memberId_Response;
export type GetStackOverflowUserParams =
	GET_v1_stack_overflow_users_memberId_PathParams &
		GET_v1_stack_overflow_users_memberId_Query;

export type StackOverflowUsersBatchResponse =
	GET_v1_stack_overflow_users_batch_Response;
export type GetStackOverflowUsersBatchParams =
	GET_v1_stack_overflow_users_batch_Query;

export type StackOverflowUsersSearchResponse =
	GET_v1_stack_overflow_users_search_Response;
export type SearchStackOverflowUsersParams =
	GET_v1_stack_overflow_users_search_Query;

export type StackOverflowUserAnswersResponse =
	GET_v1_stack_overflow_users_memberId_answers_Response;
export type ListStackOverflowUserAnswersParams =
	GET_v1_stack_overflow_users_memberId_answers_PathParams &
		GET_v1_stack_overflow_users_memberId_answers_Query;

export type StackOverflowUserQuestionsResponse =
	GET_v1_stack_overflow_users_memberId_questions_Response;
export type ListStackOverflowUserQuestionsParams =
	GET_v1_stack_overflow_users_memberId_questions_PathParams &
		GET_v1_stack_overflow_users_memberId_questions_Query;

export type StackOverflowUserCommentsResponse =
	GET_v1_stack_overflow_users_memberId_comments_Response;
export type ListStackOverflowUserCommentsParams =
	GET_v1_stack_overflow_users_memberId_comments_PathParams &
		GET_v1_stack_overflow_users_memberId_comments_Query;

export type StackOverflowUserTagsResponse =
	GET_v1_stack_overflow_users_memberId_tags_Response;
export type ListStackOverflowUserTagsParams =
	GET_v1_stack_overflow_users_memberId_tags_PathParams &
		GET_v1_stack_overflow_users_memberId_tags_Query;

export type StackOverflowUserBadgesResponse =
	GET_v1_stack_overflow_users_memberId_badges_Response;
export type ListStackOverflowUserBadgesParams =
	GET_v1_stack_overflow_users_memberId_badges_PathParams &
		GET_v1_stack_overflow_users_memberId_badges_Query;

export type StackOverflowUserReputationResponse =
	GET_v1_stack_overflow_users_memberId_reputation_Response;
export type ListStackOverflowUserReputationParams =
	GET_v1_stack_overflow_users_memberId_reputation_PathParams &
		GET_v1_stack_overflow_users_memberId_reputation_Query;

export type StackOverflowTagsResponse = GET_v1_stack_overflow_tags_Response;
export type ListStackOverflowTagsParams = GET_v1_stack_overflow_tags_Query;

export type StackOverflowTagResponse = GET_v1_stack_overflow_tags_tag_Response;
export type GetStackOverflowTagParams =
	GET_v1_stack_overflow_tags_tag_PathParams &
		GET_v1_stack_overflow_tags_tag_Query;

export type StackOverflowSitesResponse = GET_v1_stack_overflow_sites_Response;
export type ListStackOverflowSitesParams = GET_v1_stack_overflow_sites_Query;

/**
 * Stack Overflow and the Stack Exchange network: questions, answers, comments, users, tags, post
 * history and citations. Every method takes `site` to read a network site other than Stack Overflow.
 */
export class SocialFetchStackOverflowResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	/** Get one question, with its answers, comments, or both. */
	getQuestion(
		params: GetStackOverflowQuestionParams,
	): Promise<Result<StackOverflowQuestionResponse, SocialFetchSdkError>> {
		const { questionId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_questions_questionId.path,
			{ questionId: String(questionId) },
		);
		return requestJson<StackOverflowQuestionResponse>(this.config, path, {
			method: GET_v1_stack_overflow_questions_questionId.method,
			query: toQuery(queryRest),
		});
	}

	/** List questions by sort, tag, date, unanswered status, related or linked question. */
	listQuestions(
		params: ListStackOverflowQuestionsParams = {},
	): Promise<Result<StackOverflowQuestionsResponse, SocialFetchSdkError>> {
		return requestJson<StackOverflowQuestionsResponse>(
			this.config,
			GET_v1_stack_overflow_questions.path,
			{
				method: GET_v1_stack_overflow_questions.method,
				query: toQuery(params),
			},
		);
	}

	/** Get up to 100 questions by id, with one lookup status per id. */
	getQuestionsBatch(
		params: GetStackOverflowQuestionsBatchParams,
	): Promise<Result<StackOverflowQuestionsBatchResponse, SocialFetchSdkError>> {
		return requestJson<StackOverflowQuestionsBatchResponse>(
			this.config,
			GET_v1_stack_overflow_questions_batch.path,
			{
				method: GET_v1_stack_overflow_questions_batch.method,
				query: toQuery(params),
			},
		);
	}

	/** Search questions by text, title, body, tag, user and status. */
	searchQuestions(
		params: SearchStackOverflowQuestionsParams,
	): Promise<
		Result<StackOverflowQuestionsSearchResponse, SocialFetchSdkError>
	> {
		return requestJson<StackOverflowQuestionsSearchResponse>(
			this.config,
			GET_v1_stack_overflow_questions_search.path,
			{
				method: GET_v1_stack_overflow_questions_search.method,
				query: toQuery(params),
			},
		);
	}

	/** Find up to 25 questions with titles similar to one you are drafting. */
	searchTitles(
		params: SearchStackOverflowTitlesParams,
	): Promise<Result<StackOverflowTitleSearchResponse, SocialFetchSdkError>> {
		return requestJson<StackOverflowTitleSearchResponse>(
			this.config,
			GET_v1_stack_overflow_questions_title_search.path,
			{
				method: GET_v1_stack_overflow_questions_title_search.method,
				query: toQuery(params),
			},
		);
	}

	/** List the answers to one question, optionally with their comments. */
	listQuestionAnswers(
		params: ListStackOverflowQuestionAnswersParams,
	): Promise<
		Result<StackOverflowQuestionAnswersResponse, SocialFetchSdkError>
	> {
		const { questionId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_questions_questionId_answers.path,
			{ questionId: String(questionId) },
		);
		return requestJson<StackOverflowQuestionAnswersResponse>(
			this.config,
			path,
			{
				method: GET_v1_stack_overflow_questions_questionId_answers.method,
				query: toQuery(queryRest),
			},
		);
	}

	/** List every comment on one question or answer. */
	listPostComments(
		params: ListStackOverflowPostCommentsParams,
	): Promise<Result<StackOverflowPostCommentsResponse, SocialFetchSdkError>> {
		const { postId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_posts_postId_comments.path,
			{ postId: String(postId) },
		);
		return requestJson<StackOverflowPostCommentsResponse>(this.config, path, {
			method: GET_v1_stack_overflow_posts_postId_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** List the comments on up to 100 posts in one call. */
	getPostsComments(
		params: GetStackOverflowPostsCommentsParams,
	): Promise<Result<StackOverflowPostsCommentsResponse, SocialFetchSdkError>> {
		return requestJson<StackOverflowPostsCommentsResponse>(
			this.config,
			GET_v1_stack_overflow_posts_comments.path,
			{
				method: GET_v1_stack_overflow_posts_comments.method,
				query: toQuery(params),
			},
		);
	}

	/** List a post's revision history, newest first. */
	listPostRevisions(
		params: ListStackOverflowPostRevisionsParams,
	): Promise<Result<StackOverflowPostRevisionsResponse, SocialFetchSdkError>> {
		const { postId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_posts_postId_revisions.path,
			{ postId: String(postId) },
		);
		return requestJson<StackOverflowPostRevisionsResponse>(this.config, path, {
			method: GET_v1_stack_overflow_posts_postId_revisions.method,
			query: toQuery(queryRest),
		});
	}

	/** List what happened to a post: answers, comments, edits, reviews, votes and locks. */
	listPostTimeline(
		params: ListStackOverflowPostTimelineParams,
	): Promise<Result<StackOverflowPostTimelineResponse, SocialFetchSdkError>> {
		const { postId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_posts_postId_timeline.path,
			{ postId: String(postId) },
		);
		return requestJson<StackOverflowPostTimelineResponse>(this.config, path, {
			method: GET_v1_stack_overflow_posts_postId_timeline.method,
			query: toQuery(queryRest),
		});
	}

	/** Get a post's citation in BibTeX and AMS form, plus an example. */
	getPostCitation(
		params: GetStackOverflowPostCitationParams,
	): Promise<Result<StackOverflowPostCitationResponse, SocialFetchSdkError>> {
		const { postId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_posts_postId_citation.path,
			{ postId: String(postId) },
		);
		return requestJson<StackOverflowPostCitationResponse>(this.config, path, {
			method: GET_v1_stack_overflow_posts_postId_citation.method,
			query: toQuery(queryRest),
		});
	}

	/** Get one user's profile, reputation, badges and activity counts. */
	getUser(
		params: GetStackOverflowUserParams,
	): Promise<Result<StackOverflowUserResponse, SocialFetchSdkError>> {
		const { memberId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_users_memberId.path,
			{ memberId: String(memberId) },
		);
		return requestJson<StackOverflowUserResponse>(this.config, path, {
			method: GET_v1_stack_overflow_users_memberId.method,
			query: toQuery(queryRest),
		});
	}

	/** Get up to 100 users by id, with one lookup status per id. */
	getUsersBatch(
		params: GetStackOverflowUsersBatchParams,
	): Promise<Result<StackOverflowUsersBatchResponse, SocialFetchSdkError>> {
		return requestJson<StackOverflowUsersBatchResponse>(
			this.config,
			GET_v1_stack_overflow_users_batch.path,
			{
				method: GET_v1_stack_overflow_users_batch.method,
				query: toQuery(params),
			},
		);
	}

	/** Search users by display name, reputation range or join date. */
	searchUsers(
		params: SearchStackOverflowUsersParams,
	): Promise<Result<StackOverflowUsersSearchResponse, SocialFetchSdkError>> {
		return requestJson<StackOverflowUsersSearchResponse>(
			this.config,
			GET_v1_stack_overflow_users_search.path,
			{
				method: GET_v1_stack_overflow_users_search.method,
				query: toQuery(params),
			},
		);
	}

	/** List the answers a user has given. */
	listUserAnswers(
		params: ListStackOverflowUserAnswersParams,
	): Promise<Result<StackOverflowUserAnswersResponse, SocialFetchSdkError>> {
		const { memberId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_users_memberId_answers.path,
			{ memberId: String(memberId) },
		);
		return requestJson<StackOverflowUserAnswersResponse>(this.config, path, {
			method: GET_v1_stack_overflow_users_memberId_answers.method,
			query: toQuery(queryRest),
		});
	}

	/** List the questions a user has asked. */
	listUserQuestions(
		params: ListStackOverflowUserQuestionsParams,
	): Promise<Result<StackOverflowUserQuestionsResponse, SocialFetchSdkError>> {
		const { memberId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_users_memberId_questions.path,
			{ memberId: String(memberId) },
		);
		return requestJson<StackOverflowUserQuestionsResponse>(this.config, path, {
			method: GET_v1_stack_overflow_users_memberId_questions.method,
			query: toQuery(queryRest),
		});
	}

	/** List the comments a user has written. */
	listUserComments(
		params: ListStackOverflowUserCommentsParams,
	): Promise<Result<StackOverflowUserCommentsResponse, SocialFetchSdkError>> {
		const { memberId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_users_memberId_comments.path,
			{ memberId: String(memberId) },
		);
		return requestJson<StackOverflowUserCommentsResponse>(this.config, path, {
			method: GET_v1_stack_overflow_users_memberId_comments.method,
			query: toQuery(queryRest),
		});
	}

	/** List the tags a user posts under, with question and answer counts and scores. */
	listUserTags(
		params: ListStackOverflowUserTagsParams,
	): Promise<Result<StackOverflowUserTagsResponse, SocialFetchSdkError>> {
		const { memberId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_users_memberId_tags.path,
			{ memberId: String(memberId) },
		);
		return requestJson<StackOverflowUserTagsResponse>(this.config, path, {
			method: GET_v1_stack_overflow_users_memberId_tags.method,
			query: toQuery(queryRest),
		});
	}

	/** List the badges a user has earned. */
	listUserBadges(
		params: ListStackOverflowUserBadgesParams,
	): Promise<Result<StackOverflowUserBadgesResponse, SocialFetchSdkError>> {
		const { memberId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_users_memberId_badges.path,
			{ memberId: String(memberId) },
		);
		return requestJson<StackOverflowUserBadgesResponse>(this.config, path, {
			method: GET_v1_stack_overflow_users_memberId_badges.method,
			query: toQuery(queryRest),
		});
	}

	/** List a user's reputation history, newest first. */
	listUserReputation(
		params: ListStackOverflowUserReputationParams,
	): Promise<Result<StackOverflowUserReputationResponse, SocialFetchSdkError>> {
		const { memberId, ...queryRest } = params;
		const path = buildPathFromTemplate(
			GET_v1_stack_overflow_users_memberId_reputation.path,
			{ memberId: String(memberId) },
		);
		return requestJson<StackOverflowUserReputationResponse>(this.config, path, {
			method: GET_v1_stack_overflow_users_memberId_reputation.method,
			query: toQuery(queryRest),
		});
	}

	/** List tags by popularity, activity or name. */
	listTags(
		params: ListStackOverflowTagsParams = {},
	): Promise<Result<StackOverflowTagsResponse, SocialFetchSdkError>> {
		return requestJson<StackOverflowTagsResponse>(
			this.config,
			GET_v1_stack_overflow_tags.path,
			{
				method: GET_v1_stack_overflow_tags.method,
				query: toQuery(params),
			},
		);
	}

	/** Get one tag with its wiki, synonyms, related tags and top answerers. */
	getTag(
		params: GetStackOverflowTagParams,
	): Promise<Result<StackOverflowTagResponse, SocialFetchSdkError>> {
		const { tag, ...queryRest } = params;
		const path = buildPathFromTemplate(GET_v1_stack_overflow_tags_tag.path, {
			tag,
		});
		return requestJson<StackOverflowTagResponse>(this.config, path, {
			method: GET_v1_stack_overflow_tags_tag.method,
			query: toQuery(queryRest),
		});
	}

	/** List the Stack Exchange sites and the `site` name each one takes. */
	listSites(
		params: ListStackOverflowSitesParams = {},
	): Promise<Result<StackOverflowSitesResponse, SocialFetchSdkError>> {
		return requestJson<StackOverflowSitesResponse>(
			this.config,
			GET_v1_stack_overflow_sites.path,
			{
				method: GET_v1_stack_overflow_sites.method,
				query: toQuery(params),
			},
		);
	}
}

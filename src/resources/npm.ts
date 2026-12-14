import type { ResolvedSocialFetchConfig } from "../config.js";
import type { SocialFetchSdkError } from "../errors.js";
import { requestJson } from "../fetch.js";
import type {
	GET_v1_npm_org_packages_Query,
	GET_v1_npm_org_packages_Response,
	GET_v1_npm_org_Query,
	GET_v1_npm_org_Response,
	GET_v1_npm_package_advisories_Query,
	GET_v1_npm_package_advisories_Response,
	GET_v1_npm_package_dependents_Query,
	GET_v1_npm_package_dependents_Response,
	GET_v1_npm_package_details_Query,
	GET_v1_npm_package_details_Response,
	GET_v1_npm_package_downloads_Query,
	GET_v1_npm_package_downloads_Response,
	GET_v1_npm_package_downloads_versions_Query,
	GET_v1_npm_package_downloads_versions_Response,
	GET_v1_npm_package_provenance_Query,
	GET_v1_npm_package_provenance_Response,
	GET_v1_npm_package_Query,
	GET_v1_npm_package_Response,
	GET_v1_npm_package_version_Query,
	GET_v1_npm_package_version_Response,
	GET_v1_npm_package_versions_Query,
	GET_v1_npm_package_versions_Response,
	GET_v1_npm_packages_downloads_Query,
	GET_v1_npm_packages_downloads_Response,
	GET_v1_npm_packages_search_Query,
	GET_v1_npm_packages_search_Response,
	GET_v1_npm_registry_changes_Query,
	GET_v1_npm_registry_changes_Response,
	GET_v1_npm_registry_packages_Query,
	GET_v1_npm_registry_packages_Response,
	GET_v1_npm_registry_recent_Query,
	GET_v1_npm_registry_recent_Response,
	GET_v1_npm_user_packages_Query,
	GET_v1_npm_user_packages_Response,
	GET_v1_npm_user_Query,
	GET_v1_npm_user_Response,
} from "../generated/operation-aliases.generated.js";
import {
	GET_v1_npm_org,
	GET_v1_npm_org_packages,
	GET_v1_npm_package,
	GET_v1_npm_package_advisories,
	GET_v1_npm_package_dependents,
	GET_v1_npm_package_details,
	GET_v1_npm_package_downloads,
	GET_v1_npm_package_downloads_versions,
	GET_v1_npm_package_provenance,
	GET_v1_npm_package_version,
	GET_v1_npm_package_versions,
	GET_v1_npm_packages_downloads,
	GET_v1_npm_packages_search,
	GET_v1_npm_registry_changes,
	GET_v1_npm_registry_packages,
	GET_v1_npm_registry_recent,
	GET_v1_npm_user,
	GET_v1_npm_user_packages,
} from "../generated/operation-registry.generated.js";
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

export type NpmPackageResponse = GET_v1_npm_package_Response;
export type GetNpmPackageParams = GET_v1_npm_package_Query;

export type NpmPackageDetailsResponse = GET_v1_npm_package_details_Response;
export type GetNpmPackageDetailsParams = GET_v1_npm_package_details_Query;

export type NpmPackageVersionsResponse = GET_v1_npm_package_versions_Response;
export type ListNpmPackageVersionsParams = GET_v1_npm_package_versions_Query;

export type NpmPackageVersionResponse = GET_v1_npm_package_version_Response;
export type GetNpmPackageVersionParams = GET_v1_npm_package_version_Query;

export type NpmPackageDownloadsResponse = GET_v1_npm_package_downloads_Response;
export type GetNpmPackageDownloadsParams = GET_v1_npm_package_downloads_Query;

export type NpmPackageVersionDownloadsResponse =
	GET_v1_npm_package_downloads_versions_Response;
export type GetNpmPackageVersionDownloadsParams =
	GET_v1_npm_package_downloads_versions_Query;

export type NpmPackagesDownloadsResponse =
	GET_v1_npm_packages_downloads_Response;
export type GetNpmPackagesDownloadsParams = GET_v1_npm_packages_downloads_Query;

export type NpmPackageAdvisoriesResponse =
	GET_v1_npm_package_advisories_Response;
export type ListNpmPackageAdvisoriesParams =
	GET_v1_npm_package_advisories_Query;

export type NpmPackageProvenanceResponse =
	GET_v1_npm_package_provenance_Response;
export type GetNpmPackageProvenanceParams = GET_v1_npm_package_provenance_Query;

export type NpmPackageDependentsResponse =
	GET_v1_npm_package_dependents_Response;
export type ListNpmPackageDependentsParams =
	GET_v1_npm_package_dependents_Query;

export type NpmPackagesSearchResponse = GET_v1_npm_packages_search_Response;
export type SearchNpmPackagesParams = GET_v1_npm_packages_search_Query;

export type NpmUserResponse = GET_v1_npm_user_Response;
export type GetNpmUserParams = GET_v1_npm_user_Query;

export type NpmUserPackagesResponse = GET_v1_npm_user_packages_Response;
export type ListNpmUserPackagesParams = GET_v1_npm_user_packages_Query;

export type NpmOrgResponse = GET_v1_npm_org_Response;
export type GetNpmOrgParams = GET_v1_npm_org_Query;

export type NpmOrgPackagesResponse = GET_v1_npm_org_packages_Response;
export type ListNpmOrgPackagesParams = GET_v1_npm_org_packages_Query;

export type NpmRegistryPackagesResponse = GET_v1_npm_registry_packages_Response;
export type ListNpmRegistryPackagesParams = GET_v1_npm_registry_packages_Query;

export type NpmRegistryChangesResponse = GET_v1_npm_registry_changes_Response;
export type ListNpmRegistryChangesParams = GET_v1_npm_registry_changes_Query;

export type NpmRegistryRecentResponse = GET_v1_npm_registry_recent_Response;
export type ListNpmRegistryRecentParams = GET_v1_npm_registry_recent_Query;

/** npm packages, versions, downloads, advisories, provenance, search, users and orgs. */
export class SocialFetchNpmResource {
	constructor(private readonly config: ResolvedSocialFetchConfig) {}

	private request<TResponse>(
		operation: { path: string; method: "GET" },
		params: Record<string, unknown>,
	): Promise<Result<TResponse, SocialFetchSdkError>> {
		return requestJson<TResponse>(this.config, operation.path, {
			method: operation.method,
			query: toQuery(params),
		});
	}

	/** Get a package's latest version, dist-tags and last week's downloads. */
	getPackage(
		params: GetNpmPackageParams,
	): Promise<Result<NpmPackageResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_package, params);
	}

	/** Get a package's full registry document, README, versions and page extras. */
	getPackageDetails(
		params: GetNpmPackageDetailsParams,
	): Promise<Result<NpmPackageDetailsResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_package_details, params);
	}

	/** List a package's versions newest first. */
	listVersions(
		params: ListNpmPackageVersionsParams,
	): Promise<Result<NpmPackageVersionsResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_package_versions, params);
	}

	/** Get one version document by exact version or dist-tag. */
	getVersion(
		params: GetNpmPackageVersionParams,
	): Promise<Result<NpmPackageVersionResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_package_version, params);
	}

	/** Get downloads for a package over a period or a day range, or the registry total. */
	getDownloads(
		params: GetNpmPackageDownloadsParams,
	): Promise<Result<NpmPackageDownloadsResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_package_downloads, params);
	}

	/** Get last week's downloads for every version of a package. */
	getVersionDownloads(
		params: GetNpmPackageVersionDownloadsParams,
	): Promise<Result<NpmPackageVersionDownloadsResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_package_downloads_versions, params);
	}

	/** Get downloads for up to 128 package names in one call. */
	getPackagesDownloads(
		params: GetNpmPackagesDownloadsParams,
	): Promise<Result<NpmPackagesDownloadsResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_packages_downloads, params);
	}

	/** List security advisories for a package version, or every version. */
	listAdvisories(
		params: ListNpmPackageAdvisoriesParams,
	): Promise<Result<NpmPackageAdvisoriesResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_package_advisories, params);
	}

	/** Get the provenance attestations attached to a version. */
	getProvenance(
		params: GetNpmPackageProvenanceParams,
	): Promise<Result<NpmPackageProvenanceResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_package_provenance, params);
	}

	/** List packages that depend on a package, 36 per page. */
	listDependents(
		params: ListNpmPackageDependentsParams,
	): Promise<Result<NpmPackageDependentsResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_package_dependents, params);
	}

	/** Search the registry by words and qualifiers. */
	search(
		params: SearchNpmPackagesParams,
	): Promise<Result<NpmPackagesSearchResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_packages_search, params);
	}

	/** Get a user's profile and package count. */
	getUser(
		params: GetNpmUserParams,
	): Promise<Result<NpmUserResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_user, params);
	}

	/** List the packages a user can publish, 25 per page. */
	listUserPackages(
		params: ListNpmUserPackagesParams,
	): Promise<Result<NpmUserPackagesResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_user_packages, params);
	}

	/** Get an org or scope profile. */
	getOrg(
		params: GetNpmOrgParams,
	): Promise<Result<NpmOrgResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_org, params);
	}

	/** List the packages an org or scope can publish, 25 per page. */
	listOrgPackages(
		params: ListNpmOrgPackagesParams,
	): Promise<Result<NpmOrgPackagesResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_org_packages, params);
	}

	/** List package names in registry key order. */
	listRegistryPackages(
		params: ListNpmRegistryPackagesParams,
	): Promise<Result<NpmRegistryPackagesResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_registry_packages, params);
	}

	/** List registry changes from a sequence or cursor. */
	listRegistryChanges(
		params: ListNpmRegistryChangesParams,
	): Promise<Result<NpmRegistryChangesResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_registry_changes, params);
	}

	/** List the recent-updates feed. */
	listRegistryRecent(
		params: ListNpmRegistryRecentParams = {},
	): Promise<Result<NpmRegistryRecentResponse, SocialFetchSdkError>> {
		return this.request(GET_v1_npm_registry_recent, params);
	}
}

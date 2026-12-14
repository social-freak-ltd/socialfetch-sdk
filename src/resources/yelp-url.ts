/**
 * Extract a Yelp business alias from an alias, canonical business URL, or
 * canonical not-recommended reviews URL.
 * Returns undefined for non-canonical URLs and malformed aliases.
 */
const YELP_BUSINESS_HOSTS = new Set([
	"yelp.com",
	"www.yelp.com",
	"yelp.co.uk",
	"www.yelp.co.uk",
	"yelp.ca",
	"www.yelp.ca",
	"fr.yelp.ca",
	"yelp.de",
	"www.yelp.de",
	"yelp.fr",
	"www.yelp.fr",
	"yelp.es",
	"www.yelp.es",
	"yelp.it",
	"www.yelp.it",
	"yelp.ie",
	"www.yelp.ie",
	"yelp.at",
	"www.yelp.at",
	"yelp.ch",
	"www.yelp.ch",
	"de.yelp.ch",
	"fr.yelp.ch",
	"it.yelp.ch",
	"yelp.cz",
	"www.yelp.cz",
	"yelp.dk",
	"www.yelp.dk",
	"yelp.no",
	"www.yelp.no",
	"yelp.nl",
	"www.yelp.nl",
	"nl.yelp.be",
	"en.yelp.be",
	"fr.yelp.be",
	"yelp.fi",
	"www.yelp.fi",
	"fi.yelp.fi",
	"sv.yelp.fi",
	"yelp.se",
	"www.yelp.se",
	"yelp.pl",
	"www.yelp.pl",
	"yelp.pt",
	"www.yelp.pt",
	"yelp.cl",
	"www.yelp.cl",
	"yelp.com.au",
	"www.yelp.com.au",
	"yelp.co.nz",
	"www.yelp.co.nz",
	"nz.yelp.com",
	"yelp.com.sg",
	"www.yelp.com.sg",
	"yelp.com.ar",
	"www.yelp.com.ar",
	"yelp.com.br",
	"www.yelp.com.br",
	"en.yelp.com.hk",
	"zh.yelp.com.hk",
	"yelp.com.mx",
	"www.yelp.com.mx",
	"yelp.com.tr",
	"www.yelp.com.tr",
	"yelp.co.jp",
	"www.yelp.co.jp",
]);

/** Yelp aliases may contain non-ASCII lowercase letters (e.g. `kioskafé-london-2`). */
const ALIAS = /^[\p{Ll}\p{Lo}\p{Nd}][\p{Ll}\p{Lo}\p{Nd}\p{Mn}-]{1,199}$/u;
const isAlias = (value: string) =>
	ALIAS.test(value) && value === value.normalize("NFC");

export function parseYelpBusinessAlias(value: string): string | undefined {
	const input = value.trim();
	if (isAlias(input)) return input;

	let url: URL;
	try {
		url = new URL(input);
	} catch {
		return undefined;
	}

	if (
		url.protocol !== "https:" ||
		!YELP_BUSINESS_HOSTS.has(url.hostname) ||
		url.port !== "" ||
		url.username !== "" ||
		url.password !== ""
	) {
		return undefined;
	}

	let pathname: string;
	try {
		pathname = decodeURIComponent(url.pathname);
	} catch {
		return undefined;
	}
	const match = /^\/(?:biz|not_recommended_reviews)\/([^/]+)\/?$/.exec(
		pathname,
	);
	return match?.[1] && isAlias(match[1]) ? match[1] : undefined;
}

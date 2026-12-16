// The only place that knows the domain. Changing it takes one variable,
// VITE_SITE_DOMAIN, and a rebuild (see "Changing the domain" in README.md).

// Used for the support address and the legal texts when no domain is set, so
// that they are never empty. It does not create any links to the platform.
const DEFAULT_DOMAIN = 'b2bar.tech';

const SUPPORT_MAILBOX = 'support';
const PLATFORM_SUBDOMAIN = 'app';
const DEMO_SUBDOMAIN = 'demo';

type SiteEnv = Partial<
  Pick<
    ImportMetaEnv,
    | 'VITE_SITE_DOMAIN'
    | 'VITE_PLATFORM_URL'
    | 'VITE_PROD_URL'
    | 'VITE_DEMO_URL'
    | 'VITE_LANDING_URL'
  >
>;

/** Accepts "b2bar.tech", "www.b2bar.tech" and "https://b2bar.tech/". */
const normalizeDomain = (value?: string) =>
  value
    ?.trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, '')
    .split(/[/?#:]/)[0]
    .replace(/^www\./, '')
    .replace(/\.+$/, '') || undefined;

const normalizeUrl = (value?: string) =>
  value?.trim().replace(/\/+$/, '') || undefined;

const buildSiteConfig = (env: SiteEnv) => {
  const domain = normalizeDomain(env.VITE_SITE_DOMAIN);
  const siteDomain = domain ?? DEFAULT_DOMAIN;
  const siteUrl = `https://${siteDomain}`;
  const onSubdomain = (subdomain: string) =>
    domain ? `https://${subdomain}.${domain}` : undefined;

  return {
    SITE_DOMAIN: siteDomain,
    SITE_URL: siteUrl,
    SUPPORT_EMAIL: `${SUPPORT_MAILBOX}@${siteDomain}`,
    PLATFORM_URL:
      normalizeUrl(env.VITE_PLATFORM_URL) ??
      normalizeUrl(env.VITE_PROD_URL) ??
      onSubdomain(PLATFORM_SUBDOMAIN),
    DEMO_URL: normalizeUrl(env.VITE_DEMO_URL) ?? onSubdomain(DEMO_SUBDOMAIN),
    // The landing page lives on the bare domain.
    LANDING_URL:
      normalizeUrl(env.VITE_LANDING_URL) ?? (domain ? siteUrl : undefined),
  };
};

type SiteConfig = ReturnType<typeof buildSiteConfig>;

// Read one by one: passing import.meta.env would put every variable in the bundle.
const siteConfig = buildSiteConfig({
  VITE_SITE_DOMAIN: import.meta.env.VITE_SITE_DOMAIN,
  VITE_PLATFORM_URL: import.meta.env.VITE_PLATFORM_URL,
  VITE_PROD_URL: import.meta.env.VITE_PROD_URL,
  VITE_DEMO_URL: import.meta.env.VITE_DEMO_URL,
  VITE_LANDING_URL: import.meta.env.VITE_LANDING_URL,
});
const {
  SITE_DOMAIN,
  SITE_URL,
  SUPPORT_EMAIL,
  PLATFORM_URL,
  DEMO_URL,
  LANDING_URL,
} = siteConfig;

/**
 * Replaces {{SUPPORT_EMAIL}}, {{SITE_DOMAIN}}, {{SITE_URL}},
 * {{PLATFORM_URL}} and {{DEMO_URL}} in copy. A token that is unknown or has no
 * value stays as written.
 */
const fillSiteTokens = (text: string, config: SiteConfig = siteConfig) =>
  text.replace(/\{\{([A-Z_]+)\}\}/g, (token, name: string) =>
    Object.prototype.hasOwnProperty.call(config, name)
      ? (config[name as keyof SiteConfig] ?? token)
      : token,
  );

export {
  DEMO_URL,
  LANDING_URL,
  PLATFORM_URL,
  SITE_DOMAIN,
  SITE_URL,
  SUPPORT_EMAIL,
  buildSiteConfig,
  fillSiteTokens,
};
export type { SiteConfig };

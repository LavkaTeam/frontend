import { withoutSecrets } from '@/utils/supportPath';

const PAGE_URL_MAX_LENGTH = 300;

// A path of this site, by the rule the backend applies.
const isSitePath = (value: string) =>
  value.startsWith('/') &&
  !value.startsWith('//') &&
  value.length <= PAGE_URL_MAX_LENGTH &&
  !/[\s\\]/.test(value);

/**
 * The page the visitor came from: `?from=` first, else a same-origin
 * referrer, else nothing.
 */
export const resolvePageUrl = (
  search: string,
  referrer: string,
  origin: string,
): string | undefined => {
  const from = new URLSearchParams(search).get('from');
  if (from && isSitePath(from)) return withoutSecrets(from);

  try {
    const url = new URL(referrer);
    const path = `${url.pathname}${url.search}`;

    return url.origin === origin && isSitePath(path)
      ? withoutSecrets(path)
      : undefined;
  } catch {
    return undefined;
  }
};

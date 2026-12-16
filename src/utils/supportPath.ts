// Query parameters that must not end up in a support message, e.g. the token of
// a password reset link.
const SECRET_PARAMETER = /token|code|secret|password|key/i;

export const withoutSecrets = (path: string) => {
  const [pathname, query] = path.split('?', 2);
  if (query === undefined) return path;

  const params = new URLSearchParams(query);
  const secrets = [...params.keys()].filter((key) =>
    SECRET_PARAMETER.test(key),
  );
  if (secrets.length === 0) return path;

  secrets.forEach((key) => params.delete(key));
  const rest = params.toString();

  return rest ? `${pathname}?${rest}` : pathname;
};

// The Support Center link that remembers the page a problem happened on.
export const getSupportPath = (from: string) =>
  `/support?from=${encodeURIComponent(withoutSecrets(from))}`;

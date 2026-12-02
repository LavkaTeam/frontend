import { getAccessToken } from '@/shared/api/client';

// Switching role, resetting and leaving the demo kill the old tokens the
// moment the server answers. Requests still in flight with them get 401, and
// without this the client would take that for a lost session and show
// "Your demo has ended" in the middle of a normal switch.
let depth = 0;

// Access tokens of sandboxes that ended (by a transition or by expiry). Only
// these are ignored when their 401 arrives late. A token replaced by an
// ordinary refresh is not in the set: its late 401 is repeated with the new
// token, exactly as in production.
const MAX_RETIRED = 50;
const retiredTokens = new Set<string>();

export const isDemoTransition = () => depth > 0;

export const retireDemoToken = (token: string | null) => {
  if (!token) return;

  retiredTokens.add(token);

  if (retiredTokens.size > MAX_RETIRED) {
    const oldest = retiredTokens.values().next().value;
    if (oldest) retiredTokens.delete(oldest);
  }
};

export const isRetiredDemoToken = (token: string | null) =>
  token !== null && retiredTokens.has(token);

export const runDemoTransition = async <T>(work: () => Promise<T>) => {
  // The sandbox of the current token is about to be replaced or deleted.
  retireDemoToken(getAccessToken());
  depth += 1;

  try {
    return await work();
  } finally {
    depth -= 1;
  }
};

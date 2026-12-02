import {
  setUnauthorizedInterceptor,
  type UnauthorizedContext,
  type UnauthorizedDecision,
} from '@/shared/api/client';

import { dispatchDemoExpired } from './demoEvents';
import { isDemoTransition, isRetiredDemoToken } from './demoTransition';

/**
 * Decides what a 401 means in the demo:
 * - during our own switch/reset/exit, or for a request sent with the token of
 *   a sandbox that already ended: it died on purpose, ignore;
 * - DEMO_SESSION_EXPIRED: the sandbox is over. Refreshing would return the
 *   same code, so announce it and skip the refresh;
 * - anything else, including a token replaced by an ordinary refresh: the
 *   normal flow (the request is repeated with the new token).
 */
export const judgeDemoUnauthorized = ({
  code,
  sentToken,
}: UnauthorizedContext): UnauthorizedDecision => {
  if (isDemoTransition() || isRetiredDemoToken(sentToken)) return 'handled';

  if (code === 'DEMO_SESSION_EXPIRED') {
    // Not retired here: the listener (a lazy chunk) may not be mounted yet, so
    // the next 401 must announce it again. DemoRuntime retires the token once
    // it has actually handled the event.
    dispatchDemoExpired();
    return 'handled';
  }

  return 'default';
};

export const installDemoAuthInterceptor = () => {
  setUnauthorizedInterceptor(judgeDemoUnauthorized);
};

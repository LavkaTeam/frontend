import type { QueryClient } from '@tanstack/react-query';

import { syncLocalUserData } from '@/hooks/syncLocalUserData';
import { saveAuthTokens } from '@/shared/api/client';

import type { AppDispatch } from '@/store';

import type { DemoSessionResponse } from '../types';
import { clearDemoClientState } from './demoClientState';
import { saveClockOffset } from './demoClock';
import { saveDemoExpiry } from './demoExpiryStorage';
import { setDemoExpired } from './demoExpiryStore';

export type DemoSessionMode = 'create' | 'switch' | 'reset';

interface FinishDemoSessionContext {
  queryClient: QueryClient;
  dispatch: AppDispatch;
  mode: DemoSessionMode;
}

/**
 * Signs the visitor into the sandbox of a session response. The order matters:
 * the new tokens are saved before anything is refetched, then the caches of the
 * previous user are dropped and the user is loaded again.
 *
 * The first session of an anonymous visitor keeps the guest cart (it is merged
 * as after a login); switch and reset start from empty state, so nothing of
 * the previous sandbox leaks into the new one. Never touches localStorage as a
 * whole: the tour and hint flags live there.
 */
export const finishDemoSession = async (
  response: DemoSessionResponse,
  { queryClient, dispatch, mode }: FinishDemoSessionContext,
) => {
  saveAuthTokens(response);
  saveDemoExpiry(response.demo.expiresAt);
  // Only a sandbox that was just created says what time it is now; a role
  // switch returns the creation time of an older one.
  if (mode !== 'switch') saveClockOffset(response.demo.createdAt);
  setDemoExpired(false);

  if (mode !== 'create') {
    // Switch and reset leave the page they were started from. The queries are
    // cleared, not reset: a reset would refetch the old page at once, with the
    // token of the other role (a seller page asking as a buyer gets 403).
    clearDemoClientState(dispatch, queryClient, { keepPageMounted: false });
  } else {
    void queryClient.resetQueries();
  }

  await queryClient.invalidateQueries({ queryKey: ['user'] });

  if (mode === 'create') {
    await syncLocalUserData(queryClient);
  }
};

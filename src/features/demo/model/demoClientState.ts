import type { QueryClient } from '@tanstack/react-query';

import { clearCart } from '@/store/cartSlice';
import { clearFavorites } from '@/store/favoritesSlice';
import { clearHistory } from '@/store/viewingHistorySlice';

import type { AppDispatch } from '@/store';

// Everything a sandbox leaves in the browser besides the tokens: items of the
// last user's cart, wishlist and viewing history point at data of a sandbox
// that is gone, and cached queries belong to the previous user.
//
// By default the queries are reset, not cleared: a page that stays mounted (the
// one behind the "demo ended" dialog, or the page of a role switch) loads
// again, while clear() would leave its loaders spinning for good. Leaving the
// demo passes `keepPageMounted: false`: the page is closed right after, so a
// reset would only refetch for a visitor who has no token any more.
export const clearDemoClientState = (
  dispatch: AppDispatch,
  queryClient: QueryClient,
  { keepPageMounted = true }: { keepPageMounted?: boolean } = {},
) => {
  dispatch(clearCart());
  dispatch(clearFavorites());
  dispatch(clearHistory());

  if (keepPageMounted) {
    void queryClient.resetQueries();
  } else {
    queryClient.clear();
  }
};

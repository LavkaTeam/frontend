import { useMutation, useQuery } from '@tanstack/react-query';

import { getSupportConfig, submitFeedback } from '@/api/support';
import { retryOnServerError } from '@/utils/error';

export const supportKeys = {
  all: ['support'] as const,
  config: () => [...supportKeys.all, 'config'] as const,
};

export const useSupportConfig = () =>
  useQuery({
    queryKey: supportKeys.config(),
    queryFn: getSupportConfig,
    staleTime: 10 * 60 * 1000,
    retry: retryOnServerError,
  });

export const useSubmitFeedback = () =>
  useMutation({
    mutationFn: submitFeedback,
    // Offline must fail with a network error: by default the mutation would
    // pause and the button would spin until the connection returns.
    networkMode: 'always',
  });

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useWatch } from 'react-hook-form';
import { useLocation } from 'react-router-dom';

import { useCountdown } from '@/hooks/useCountdown';
import { useSubmitFeedback } from '@/hooks/useSupport';
import { useUser } from '@/hooks/useUser';
import { useValidatedForm } from '@/hooks/useValidatedForm';
import {
  createSupportSchema,
  type SupportFormValues,
} from '@/schemas/supportSchema';
import { applyServerFieldErrors } from '@/utils/formErrors';

import { getAccountEmail } from '../model/accountEmail';
import { resolvePageUrl } from '../model/pageUrl';
import { formatRateLimitMessage, toSubmitFailure } from '../model/submitError';
import { useAttachments } from './useAttachments';

import type { SubmitFeedbackResponse, SupportConfig } from '@/types/support';

interface UseFeedbackFormOptions {
  config: SupportConfig;
  onSent: (response: SubmitFeedbackResponse) => void;
  onDisabled: () => void;
}

export const useFeedbackForm = ({
  config,
  onSent,
  onDisabled,
}: UseFeedbackFormOptions) => {
  const { search } = useLocation();
  const { data: user } = useUser();
  const accountEmail = getAccountEmail(user);

  const schema = useMemo(() => createSupportSchema(config), [config]);
  const form = useValidatedForm<SupportFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: accountEmail ?? '', message: '', website: '' },
  });
  const { control, getValues, setValue, setError } = form;

  // The account may load after the form: fill the email once, and never over
  // something the visitor has typed.
  const prefilled = useRef(Boolean(accountEmail));
  useEffect(() => {
    if (!accountEmail || prefilled.current) return;

    prefilled.current = true;
    if (!getValues('email')) setValue('email', accountEmail);
  }, [accountEmail, getValues, setValue]);

  const [email, message] = useWatch({ control, name: ['email', 'message'] });
  const attachments = useAttachments(config);
  const submission = useSubmitFeedback();
  const cooldown = useCountdown();
  const [bannerMessage, setBannerMessage] = useState('');

  const usesOtherEmail = Boolean(
    accountEmail &&
    email?.trim() &&
    email.trim().toLowerCase() !== accountEmail.toLowerCase(),
  );

  const banner = cooldown.secondsLeft
    ? formatRateLimitMessage(cooldown.secondsLeft)
    : bannerMessage;

  const handleFailure = (error: unknown) => {
    const failure = toSubmitFailure(error, config);

    switch (failure.kind) {
      case 'fields':
        applyServerFieldErrors(error, setError, {
          email: ['email'],
          message: ['message'],
        });
        break;
      case 'attachments':
        attachments.setError(failure.message);
        break;
      case 'rateLimit':
        cooldown.start(failure.seconds);
        break;
      case 'disabled':
        onDisabled();
        break;
      case 'banner':
        setBannerMessage(failure.message);
        break;
    }
  };

  const onSubmit = form.handleSubmit((values) => {
    if (submission.isPending || cooldown.secondsLeft) return;

    setBannerMessage('');
    attachments.setError('');
    submission.mutate(
      {
        email: values.email,
        message: values.message,
        pageUrl: resolvePageUrl(
          search,
          document.referrer,
          window.location.origin,
        ),
        website: values.website,
        files: attachments.items.map((item) => item.file),
      },
      { onSuccess: onSent, onError: handleFailure },
    );
  });

  return {
    form,
    attachments,
    onSubmit,
    message: message ?? '',
    isSending: submission.isPending,
    isBlocked: cooldown.secondsLeft > 0,
    banner,
    usesOtherEmail,
  };
};

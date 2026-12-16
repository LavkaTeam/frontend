import { z } from 'zod';

import type { SupportConfig } from '@/types/support';

export const EMAIL_MAX_LENGTH = 254;

type MessageLimits = Pick<
  SupportConfig,
  'messageMinLength' | 'messageMaxLength'
>;

// The limits come from the server settings, so the schema is built from them.
export const createSupportSchema = ({
  messageMinLength,
  messageMaxLength,
}: MessageLimits) =>
  z.object({
    email: z
      .string()
      .trim()
      .min(1, 'Email is required')
      .max(EMAIL_MAX_LENGTH, 'Please enter a valid email address')
      .email('Please enter a valid email address'),
    message: z
      .string()
      .trim()
      .min(1, 'Message is required')
      .min(
        messageMinLength,
        `Please describe your question in at least ${messageMinLength} characters`,
      )
      .max(
        messageMaxLength,
        `Message must be at most ${messageMaxLength} characters`,
      ),
    // Honeypot, sent as is; not validated on purpose.
    website: z.string(),
  });

export type SupportFormValues = z.infer<ReturnType<typeof createSupportSchema>>;

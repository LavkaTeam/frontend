import {
  extractErrorMessage,
  getErrorCode,
  getErrorDetails,
  getErrorFieldMessage,
  getErrorStatus,
  getRetryAfterSeconds,
} from '@/utils/error';

import { formatMegabytes, formatTypeList } from './config';

import type { SupportConfig } from '@/types/support';

export const SEND_FAILED_MESSAGE =
  'Message not sent. Check your connection and try again.';
const UPLOAD_FAILED_MESSAGE =
  'We could not save the attachment. Please try again.';

// What the form does with a failed submission.
export type SubmitFailure =
  | { kind: 'fields' }
  | { kind: 'attachments'; message: string }
  | { kind: 'rateLimit'; seconds: number }
  | { kind: 'disabled' }
  | { kind: 'banner'; message: string };

export const formatRateLimitMessage = (seconds: number) => {
  const minutes = Math.ceil(seconds / 60);

  return `Too many messages. Please try again in ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.`;
};

export const toSubmitFailure = (
  error: unknown,
  config: SupportConfig,
): SubmitFailure => {
  const details = getErrorDetails(error);
  const fileName =
    typeof details.fileName === 'string' ? details.fileName : undefined;

  const retryAfter = getRetryAfterSeconds(error);
  if (retryAfter) return { kind: 'rateLimit', seconds: retryAfter };

  switch (getErrorCode(error)) {
    case 'SUPPORT_DISABLED':
      return { kind: 'disabled' };
    case 'TOO_MANY_ATTACHMENTS':
      return {
        kind: 'attachments',
        message: `You can attach up to ${Number(details.max) || config.maxAttachments} images`,
      };
    case 'ATTACHMENT_TOO_LARGE': {
      const limit = formatMegabytes(
        Number(details.maxBytes) || config.maxAttachmentBytes,
      );

      return {
        kind: 'attachments',
        // Without a name the whole request was too big.
        message: fileName
          ? `${fileName} is larger than ${limit}`
          : `The images are too large. Each must be at most ${limit}.`,
      };
    }
    case 'UNSUPPORTED_ATTACHMENT_TYPE':
      return {
        kind: 'attachments',
        message: `${fileName ?? 'A file'}: only ${formatTypeList(config.allowedContentTypes, 'and')} images are supported`,
      };
    case 'ATTACHMENT_UPLOAD_FAILED':
      return { kind: 'banner', message: UPLOAD_FAILED_MESSAGE };
  }

  const status = getErrorStatus(error);
  // A validation failure is a {field: text} map without a code. The field
  // `message` is why the generic getFieldErrors cannot be used here.
  const isFieldMap =
    status === 400 &&
    !getErrorCode(error) &&
    ['email', 'message'].some((field) => getErrorFieldMessage(error, field));
  if (isFieldMap) return { kind: 'fields' };

  if (status === undefined || status >= 500) {
    return { kind: 'banner', message: SEND_FAILED_MESSAGE };
  }

  return {
    kind: 'banner',
    message: extractErrorMessage(error, SEND_FAILED_MESSAGE),
  };
};

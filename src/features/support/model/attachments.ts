import type { SupportConfig } from '@/types/support';

import { formatMegabytes, formatTypeList } from './config';

type AttachmentLimits = Pick<
  SupportConfig,
  'maxAttachments' | 'maxAttachmentBytes' | 'allowedContentTypes'
>;

export interface AttachmentValidation {
  accepted: File[];
  errors: string[];
}

/**
 * Client check before a file is added; the backend checks the content itself.
 * `existing` is the number of files already attached.
 */
export const validateAttachments = (
  files: File[],
  existing: number,
  { maxAttachments, maxAttachmentBytes, allowedContentTypes }: AttachmentLimits,
): AttachmentValidation => {
  const accepted: File[] = [];
  const errors: string[] = [];
  let overLimit = false;

  for (const file of files) {
    if (!allowedContentTypes.includes(file.type)) {
      errors.push(
        `${file.name}: only ${formatTypeList(allowedContentTypes, 'and')} images are supported`,
      );
    } else if (file.size > maxAttachmentBytes) {
      errors.push(
        `${file.name} is larger than ${formatMegabytes(maxAttachmentBytes)}`,
      );
    } else if (existing + accepted.length >= maxAttachments) {
      overLimit = true;
    } else {
      accepted.push(file);
    }
  }

  if (overLimit) {
    errors.push(`You can attach up to ${maxAttachments} images`);
  }

  return { accepted, errors };
};

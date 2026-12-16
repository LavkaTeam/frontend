import type { SupportConfig } from '@/types/support';

// Used until GET /support/config answers, and if it fails. The backend checks
// everything anyway.
export const DEFAULT_SUPPORT_CONFIG: SupportConfig = {
  enabled: true,
  maxAttachments: 3,
  maxAttachmentBytes: 5 * 1024 * 1024,
  allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp'],
  messageMinLength: 10,
  messageMaxLength: 3000,
  demo: false,
  demoRetentionHours: null,
};

const TYPE_LABELS: Record<string, string> = {
  'image/jpeg': 'JPG',
  'image/png': 'PNG',
  'image/webp': 'WebP',
};

export const formatMegabytes = (bytes: number) =>
  `${Math.round((bytes / 1_048_576) * 10) / 10} MB`;

// ['image/jpeg', 'image/png', 'image/webp'] → "JPG, PNG or WebP"
export const formatTypeList = (types: string[], conjunction = 'or') => {
  const labels = types.map((type) => TYPE_LABELS[type] ?? type);
  const last = labels.pop() ?? '';

  return labels.length ? `${labels.join(', ')} ${conjunction} ${last}` : last;
};

export const getAttachmentHint = ({
  maxAttachments,
  maxAttachmentBytes,
  allowedContentTypes,
}: SupportConfig) =>
  `Up to ${maxAttachments} images, ${formatTypeList(allowedContentTypes)}, ${formatMegabytes(maxAttachmentBytes)} each`;

import type { BadgeTone } from '@/components/ui/StatusBadge';
import { formatMegabytes } from '@/features/support/model/config';
import type {
  FeedbackAuthorRole,
  FeedbackAuthorSummary,
  FeedbackStatus,
  NotificationSkipReason,
  NotificationStatus,
} from '@/types/support';

export const FEEDBACK_STATUS: Record<
  FeedbackStatus,
  { label: string; tone: BadgeTone }
> = {
  NEW: { label: 'New', tone: 'amber' },
  IN_PROGRESS: { label: 'In progress', tone: 'orange' },
  DONE: { label: 'Done', tone: 'green' },
};

export const FEEDBACK_STATUSES = Object.keys(
  FEEDBACK_STATUS,
) as FeedbackStatus[];

const AUTHOR_ROLES: Record<FeedbackAuthorRole, string> = {
  BUYER: 'Buyer',
  SELLER: 'Seller',
  ADMIN: 'Admin',
};

export const formatAuthorRole = (role: FeedbackAuthorRole) =>
  AUTHOR_ROLES[role] ?? role;

export const formatAuthorLine = (author: FeedbackAuthorSummary | null) =>
  author
    ? [author.name, author.companyName, formatAuthorRole(author.role)]
        .filter(Boolean)
        .join(' · ')
    : 'Anonymous';

const SKIP_REASONS: Record<NotificationSkipReason, string> = {
  NO_RECIPIENT: 'no recipient configured',
  DAILY_CAP: 'daily limit',
  DEMO: 'demo',
};

export const formatNotification = ({
  status,
  attempts,
  skipReason,
}: {
  status: NotificationStatus;
  attempts: number;
  skipReason: NotificationSkipReason | null;
}) => {
  switch (status) {
    case 'SENT':
      return 'Sent';
    case 'PENDING':
      return 'Pending';
    case 'FAILED':
      return `Failed (${attempts} ${attempts === 1 ? 'attempt' : 'attempts'})`;
    case 'SKIPPED':
      return skipReason
        ? `Skipped (${SKIP_REASONS[skipReason] ?? skipReason})`
        : 'Skipped';
  }
};

// Order matters: Edge and Opera also say "Chrome", Chrome also says "Safari".
const BROWSERS: [RegExp, string][] = [
  [/Edg(?:e|A|iOS)?\/(\d+)/, 'Edge'],
  [/OPR\/(\d+)/, 'Opera'],
  [/(?:Firefox|FxiOS)\/(\d+)/, 'Firefox'],
  [/(?:Chrome|CriOS)\/(\d+)/, 'Chrome'],
  [/Version\/(\d+).*Safari/, 'Safari'],
];

const SYSTEMS: [RegExp, string][] = [
  [/iPhone|iPad|iPod/, 'iOS'],
  [/Android/, 'Android'],
  [/Windows/, 'Windows'],
  [/Mac OS X|Macintosh/, 'macOS'],
  [/Linux/, 'Linux'],
];

export const formatBrowser = (userAgent: string | null) => {
  if (!userAgent) return 'Unknown';

  const system = SYSTEMS.find(([pattern]) => pattern.test(userAgent))?.[1];
  for (const [pattern, name] of BROWSERS) {
    const version = userAgent.match(pattern)?.[1];
    if (version) {
      return `${name} ${version}${system ? ` on ${system}` : ''}`;
    }
  }

  return userAgent.length > 60 ? `${userAgent.slice(0, 60)}…` : userAgent;
};

export const formatFileSize = (bytes: number) =>
  bytes >= 1_048_576
    ? formatMegabytes(bytes)
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export const getReplyHref = (email: string, reference: string) =>
  `mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent(`Re: ${reference}`)}`;

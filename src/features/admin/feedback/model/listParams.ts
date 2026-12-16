import type {
  AdminFeedbackListParams,
  FeedbackAuthorFilter,
  FeedbackStatus,
} from '@/types/support';

import { FEEDBACK_STATUSES } from './feedbackDisplay';

export const FILTER_KEYS = [
  'status',
  'author',
  'photos',
  'from',
  'to',
  'q',
  'sort',
] as const;

export type FeedbackFilters = Record<(typeof FILTER_KEYS)[number], string>;

export const AUTHOR_FILTERS: Record<FeedbackAuthorFilter, string> = {
  ANONYMOUS: 'Anonymous',
  BUYER: 'Buyer',
  SELLER: 'Seller',
};

// YYYY-MM-DD that exists in the calendar.
const toDate = (value: string) => {
  const time = Date.parse(`${value}T00:00:00Z`);

  return /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(time) &&
    new Date(time).toISOString().startsWith(value)
    ? value
    : undefined;
};

const oneOf = <T extends string>(value: string, allowed: T[]) =>
  allowed.includes(value as T) ? (value as T) : undefined;

// URL filters → API parameters. The API answers 400 to unknown values, so a
// hand-edited address falls back to "All".
export const toListParams = (
  filters: FeedbackFilters,
  page: number,
  size: number,
): AdminFeedbackListParams => ({
  status: oneOf<FeedbackStatus>(filters.status, FEEDBACK_STATUSES),
  author: oneOf(
    filters.author,
    Object.keys(AUTHOR_FILTERS) as FeedbackAuthorFilter[],
  ),
  hasAttachments: filters.photos === 'true' ? true : undefined,
  q: filters.q || undefined,
  from: toDate(filters.from),
  to: toDate(filters.to),
  sort: filters.sort === 'oldest' ? 'oldest' : undefined,
  page,
  size,
});

// Contract of the Support Center endpoints
// (backend docs/10-support-feedback.md).

export type FeedbackStatus = 'NEW' | 'IN_PROGRESS' | 'DONE';
export type FeedbackAuthorFilter = 'ANONYMOUS' | 'BUYER' | 'SELLER';
export type FeedbackSort = 'newest' | 'oldest';
export type NotificationStatus = 'PENDING' | 'SENT' | 'FAILED' | 'SKIPPED';
export type NotificationSkipReason = 'NO_RECIPIENT' | 'DAILY_CAP' | 'DEMO';
export type FeedbackAuthorRole = 'BUYER' | 'SELLER' | 'ADMIN';

/* ---------- Public form ---------- */

export interface SupportConfig {
  enabled: boolean;
  maxAttachments: number;
  maxAttachmentBytes: number;
  allowedContentTypes: string[];
  messageMinLength: number;
  messageMaxLength: number;
  demo: boolean;
  demoRetentionHours: number | null;
}

export interface SubmitFeedbackRequest {
  email: string;
  message: string;
  pageUrl?: string;
  // Honeypot: always empty for a person.
  website: string;
  files: File[];
}

export interface SubmitFeedbackResponse {
  id: string;
  reference: string;
  createdAt: string;
  confirmationSent: boolean;
}

/* ---------- Admin ---------- */

export interface AdminFeedbackListParams {
  status?: FeedbackStatus;
  author?: FeedbackAuthorFilter;
  hasAttachments?: boolean;
  q?: string;
  // YYYY-MM-DD, inclusive.
  from?: string;
  to?: string;
  sort?: FeedbackSort;
  page: number;
  size: number;
}

export interface FeedbackAuthorSummary {
  userId: string;
  role: FeedbackAuthorRole;
  name: string;
  companyName: string | null;
}

export interface FeedbackAuthorDetails extends FeedbackAuthorSummary {
  firstName: string | null;
  lastName: string | null;
  accountEmail: string;
  emailVerified: boolean;
}

export interface AdminFeedbackListItem {
  id: string;
  reference: string;
  createdAt: string;
  status: FeedbackStatus;
  email: string;
  messagePreview: string;
  attachmentsCount: number;
  author: FeedbackAuthorSummary | null;
  notificationStatus: NotificationStatus;
}

export interface FeedbackAttachment {
  id: string;
  contentType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  originalName: string;
}

export interface AdminFeedbackDetails extends AdminFeedbackListItem {
  author: FeedbackAuthorDetails | null;
  message: string;
  pageUrl: string | null;
  userAgent: string | null;
  attachments: FeedbackAttachment[];
  notification: {
    status: NotificationStatus;
    attempts: number;
    lastAttemptAt: string | null;
    skipReason: NotificationSkipReason | null;
  };
  confirmationSent: boolean;
  statusChangedAt: string | null;
  statusChangedBy: string | null;
  updatedAt: string;
}

export interface UpdateFeedbackStatusRequest {
  status: FeedbackStatus;
}

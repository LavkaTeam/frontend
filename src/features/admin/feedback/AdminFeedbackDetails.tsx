import { useCallback, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';

import { Button } from '@/components/ui/Button';
import buttonStyles from '@/components/ui/Button/Button.module.css';
import { Loader } from '@/components/ui/Loader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  useAdminFeedbackMessage,
  useUpdateAdminFeedbackStatus,
} from '@/hooks/useAdmin';
import { useToast } from '@/hooks/useToast';
import type {
  AdminFeedbackDetails as FeedbackMessage,
  FeedbackStatus,
} from '@/types/support';
import { extractErrorMessage, getErrorStatus } from '@/utils/error';

import { formatDateTime } from '../model/adminDisplay';
import { useAdminFeedback } from '../model/useAdminFeedback';
import { AdminPageHeader } from '../shared/AdminPageHeader/AdminPageHeader';
import { AttachmentThumbnail } from './components/AttachmentThumbnail';
import { AttachmentViewer } from './components/AttachmentViewer';
import { StatusSwitch } from './components/StatusSwitch';
import {
  FEEDBACK_STATUS,
  formatAuthorRole,
  formatBrowser,
  formatNotification,
  getReplyHref,
} from './model/feedbackDisplay';

import styles from './AdminFeedbackDetails.module.css';

const Author = ({ message }: { message: FeedbackMessage }) => {
  const { author, email, reference } = message;
  const { showToast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied', 'success');
    } catch {
      showToast('Could not copy the email', 'error');
    }
  };

  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>Author</h2>
      <p className={styles.value}>{email}</p>
      <div className={styles.actions}>
        <a
          href={getReplyHref(email, reference)}
          className={`${buttonStyles.button} ${styles.action}`}
        >
          Reply by email
        </a>
        <Button
          type='button'
          variant='secondary'
          className={styles.action}
          onClick={copyEmail}
        >
          Copy
        </Button>
      </div>
      {author ? (
        <dl className={styles.list}>
          <dt>Name</dt>
          <dd>
            <Link to={`/admin/users/${author.userId}`}>{author.name}</Link>
          </dd>
          <dt>Company</dt>
          <dd>{author.companyName || '—'}</dd>
          <dt>Role</dt>
          <dd>{formatAuthorRole(author.role)}</dd>
          <dt>Account email</dt>
          <dd>
            {author.accountEmail}
            {author.emailVerified ? ' (email verified)' : ''}
          </dd>
        </dl>
      ) : (
        <p>Anonymous visitor</p>
      )}
    </section>
  );
};

const Context = ({ message }: { message: FeedbackMessage }) => (
  <section className={styles.card}>
    <h2 className={styles.cardTitle}>Context</h2>
    <dl className={styles.list}>
      {/* Text, not a link: the visitor controls it. */}
      <dt>Page</dt>
      <dd>{message.pageUrl || '—'}</dd>
      <dt>Browser</dt>
      <dd title={message.userAgent ?? undefined}>
        {formatBrowser(message.userAgent)}
      </dd>
      <dt>Status changed</dt>
      <dd>
        {message.statusChangedAt
          ? `${formatDateTime(message.statusChangedAt)} by ${message.statusChangedBy ?? '—'}`
          : '—'}
      </dd>
      <dt>Email notification</dt>
      <dd
        className={
          message.notification.status === 'FAILED' ? styles.warning : undefined
        }
      >
        {formatNotification(message.notification)}
      </dd>
    </dl>
  </section>
);

const Card = ({ message }: { message: FeedbackMessage }) => {
  const updateStatus = useUpdateAdminFeedbackStatus(message.id);
  const notify = useAdminFeedback();
  const { showToast } = useToast();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeViewer = useCallback(() => setOpenIndex(null), []);

  const changeStatus = (status: FeedbackStatus) =>
    updateStatus.mutate(status, {
      onSuccess: () => notify('Status updated'),
      onError: (error) =>
        showToast(
          extractErrorMessage(error, 'Could not update the status.'),
          'error',
        ),
    });

  return (
    <>
      <div className={styles.statusRow}>
        <StatusSwitch
          status={message.status}
          disabled={updateStatus.isPending}
          onChange={changeStatus}
        />
      </div>

      <div className={styles.columns}>
        <div className={styles.column}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Message</h2>
            {/* Plain text only: never rendered as HTML or auto-linked. */}
            <p className={styles.message}>{message.message}</p>
          </section>

          {message.attachments.length > 0 ? (
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>Attachments</h2>
              <div className={styles.attachments}>
                {message.attachments.map((attachment, index) => (
                  <AttachmentThumbnail
                    key={attachment.id}
                    feedbackId={message.id}
                    attachment={attachment}
                    onOpen={() => setOpenIndex(index)}
                  />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <div className={styles.column}>
          <Author message={message} />
          <Context message={message} />
        </div>
      </div>

      {openIndex !== null ? (
        <AttachmentViewer
          feedbackId={message.id}
          attachments={message.attachments}
          index={openIndex}
          onSelect={setOpenIndex}
          onClose={closeViewer}
        />
      ) : null}
    </>
  );
};

const AdminFeedbackDetails = () => {
  const { feedbackId = '' } = useParams();
  const { state } = useLocation();
  const query = useAdminFeedbackMessage(feedbackId);
  const message = query.data;
  const listSearch =
    (state as { listSearch?: string } | null)?.listSearch ?? '';
  const backTo = {
    to: `/admin/feedback${listSearch}`,
    label: 'Back to feedback',
  };

  if (query.isLoading) return <Loader variant='section' />;

  if (!message) {
    return (
      <>
        <AdminPageHeader title='Feedback' backTo={backTo} />
        <p role='alert'>
          {getErrorStatus(query.error) === 404
            ? 'This message does not exist'
            : extractErrorMessage(query.error, 'Could not load the message.')}
        </p>
      </>
    );
  }

  return (
    <>
      <AdminPageHeader
        title={message.reference}
        description={formatDateTime(message.createdAt)}
        backTo={backTo}
        actions={
          <StatusBadge tone={FEEDBACK_STATUS[message.status].tone}>
            {FEEDBACK_STATUS[message.status].label}
          </StatusBadge>
        }
      />
      <Card key={message.id} message={message} />
    </>
  );
};

export default AdminFeedbackDetails;

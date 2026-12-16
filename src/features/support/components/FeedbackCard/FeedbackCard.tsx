import { lazy, Suspense, useState } from 'react';

import { SUPPORT_EMAIL } from '@/config/site';
import { isDemoMode } from '@/features/demo/config';
import { useSupportConfig } from '@/hooks/useSupport';

import { DEFAULT_SUPPORT_CONFIG } from '../../model/config';
import { FeedbackForm } from '../FeedbackForm/FeedbackForm';
import { SuccessPanel } from '../SuccessPanel/SuccessPanel';
import styles from './FeedbackCard.module.css';

import type { SubmitFeedbackResponse } from '@/types/support';

// Demo deployment only; in production the import is dropped from the bundle.
const DemoSupportHint = isDemoMode
  ? lazy(() => import('@/features/demo/components/DemoHint/DemoSupportHint'))
  : null;

const DEFAULT_DEMO_RETENTION_HOURS = 24;

// The card holds one of three states: the form, the success panel, or the
// note that the form is switched off.
const FeedbackCard = () => {
  const { data } = useSupportConfig();
  const config = data ?? DEFAULT_SUPPORT_CONFIG;
  const [sent, setSent] = useState<SubmitFeedbackResponse | null>(null);
  const [isRefused, setIsRefused] = useState(false);
  const isDisabled = !config.enabled || isRefused;
  const [isRepeat, setIsRepeat] = useState(false);

  const demoNote = (moment: 'form' | 'sent') =>
    DemoSupportHint ? (
      <Suspense fallback={null}>
        <DemoSupportHint
          moment={moment}
          hours={config.demoRetentionHours ?? DEFAULT_DEMO_RETENTION_HOURS}
        />
      </Suspense>
    ) : null;

  const renderContent = () => {
    if (sent) {
      return (
        <div className={styles.content}>
          <SuccessPanel
            response={sent}
            note={demoNote('sent')}
            onSendAnother={() => {
              setIsRepeat(true);
              setSent(null);
            }}
          />
        </div>
      );
    }

    if (isDisabled) {
      return (
        <p
          className={`${styles.content} ${styles.unavailable}`}
          // Announced when it replaces the form after a submission.
          role={isRefused ? 'alert' : undefined}
        >
          The form is temporarily unavailable. Write to{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      );
    }

    return (
      <FeedbackForm
        config={config}
        header={
          <>
            <h2 className={styles.title}>Send us a message</h2>
            {demoNote('form')}
          </>
        }
        autoFocus={isRepeat}
        onSent={setSent}
        onDisabled={() => setIsRefused(true)}
      />
    );
  };

  return (
    <section className={styles.card}>
      {renderContent()}
      {/* Stays mounted, so the change to "sent" is announced. */}
      <span className='sr-only' aria-live='polite'>
        {sent ? `Message sent. Reference number ${sent.reference}` : ''}
      </span>
    </section>
  );
};

export { FeedbackCard };

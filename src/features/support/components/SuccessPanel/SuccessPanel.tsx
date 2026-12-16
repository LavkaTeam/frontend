import { CircleCheck, Copy } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/Button';
import buttonStyles from '@/components/ui/Button/Button.module.css';
import { useToast } from '@/hooks/useToast';

import styles from './SuccessPanel.module.css';

import type { SubmitFeedbackResponse } from '@/types/support';

interface SuccessPanelProps {
  response: SubmitFeedbackResponse;
  note?: ReactNode;
  onSendAnother: () => void;
}

const SuccessPanel = ({ response, note, onSendAnother }: SuccessPanelProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(response.reference);
      showToast('Reference number copied', 'success');
    } catch {
      showToast('Could not copy. Select the number and copy it.', 'error');
    }
  };

  return (
    <div className={styles.panel}>
      <CircleCheck size={48} className={styles.icon} aria-hidden='true' />
      <h2 ref={headingRef} tabIndex={-1} className={styles.title}>
        Message sent
      </h2>
      <p>
        Your reference number is <strong>{response.reference}</strong>.{' '}
        <button
          type='button'
          className={styles.copy}
          aria-label='Copy reference number'
          onClick={copyReference}
        >
          <Copy size={16} aria-hidden='true' />
        </button>{' '}
        Mention it if you write to us again.
      </p>
      {response.confirmationSent ? (
        <p>We&apos;ve sent a copy to your email.</p>
      ) : null}
      {note}
      <div className={styles.actions}>
        <Button type='button' className={styles.action} onClick={onSendAnother}>
          Send another message
        </Button>
        <Link
          to='/faq'
          className={`${buttonStyles.buttonSecondary} ${styles.action}`}
        >
          Back to FAQ
        </Link>
      </div>
    </div>
  );
};

export { SuccessPanel };

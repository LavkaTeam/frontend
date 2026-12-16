import { Send } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';

import { InputField } from '@/components/Form/InputField/InputField';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/Label';
import { EMAIL_MAX_LENGTH } from '@/schemas/supportSchema';

import { useFeedbackForm } from '../../hooks/useFeedbackForm';
import { useImageIntake } from '../../hooks/useImageIntake';
import { AttachmentField } from '../AttachmentField/AttachmentField';
import styles from './FeedbackForm.module.css';

import type { SubmitFeedbackResponse, SupportConfig } from '@/types/support';

// The counter appears from this share of the limit.
const COUNTER_THRESHOLD = 0.8;

// Changes once per hundred characters, so a screen reader is not interrupted
// on every key.
const getCounterAnnouncement = (length: number, max: number) => {
  if (length < max * COUNTER_THRESHOLD) return '';
  if (length > max) return 'Message is too long';

  return `Less than ${Math.floor((max - length) / 100) * 100 + 100} characters left`;
};

interface FeedbackFormProps {
  config: SupportConfig;
  // Heading and notes, inside the area that accepts dropped files.
  header: ReactNode;
  // Set when the form comes back after a sent message.
  autoFocus: boolean;
  onSent: (response: SubmitFeedbackResponse) => void;
  onDisabled: () => void;
}

const FeedbackForm = ({
  config,
  header,
  autoFocus,
  onSent,
  onDisabled,
}: FeedbackFormProps) => {
  const {
    form,
    attachments,
    onSubmit,
    message,
    isSending,
    isBlocked,
    banner,
    usesOtherEmail,
  } = useFeedbackForm({ config, onSent, onDisabled });
  const {
    register,
    formState: { errors },
  } = form;
  const { isDragging, handlers } = useImageIntake(attachments.add, isSending);
  const { setFocus } = form;

  useEffect(() => {
    if (autoFocus) setFocus('email');
  }, [autoFocus, setFocus]);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  // Registration order decides which invalid field gets the focus, so it
  // follows the order on screen.
  const emailField = register('email');
  const messageField = register('message');
  const length = message.trim().length;

  // The textarea grows with the text; CSS caps the height.
  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight + 2}px`;
  }, [message]);

  return (
    <form
      className={`${styles.form} ${isDragging ? styles.dragging : ''}`}
      noValidate
      aria-busy={isSending}
      onSubmit={onSubmit}
      {...handlers}
    >
      {header}
      <div>
        <InputField
          id='support-email'
          label='Email'
          type='email'
          autoComplete='email'
          placeholder='you@company.com'
          maxLength={EMAIL_MAX_LENGTH}
          readOnly={isSending}
          aria-describedby={usesOtherEmail ? 'support-email-note' : undefined}
          error={errors.email?.message}
          {...emailField}
        />
        {usesOtherEmail ? (
          <p id='support-email-note' className={styles.note}>
            We&apos;ll reply to this address. A copy of your message is only
            sent to your account email.
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <Label htmlFor='support-message'>Message</Label>
        <textarea
          id='support-message'
          className={`${styles.textarea} ${errors.message ? styles.invalid : ''}`}
          rows={6}
          placeholder='Describe your question or the problem. If it is about an order, add the order number.'
          readOnly={isSending}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? 'support-message-error' : undefined
          }
          {...messageField}
          ref={(element) => {
            messageField.ref(element);
            textareaRef.current = element;
          }}
        />
        <div className={styles.fieldFooter}>
          <p id='support-message-error' className={styles.error}>
            {errors.message?.message}
          </p>
          {length >= config.messageMaxLength * COUNTER_THRESHOLD ? (
            <span className={styles.counter} aria-hidden='true'>
              {length} / {config.messageMaxLength}
            </span>
          ) : null}
        </div>
        <span className='sr-only' aria-live='polite'>
          {getCounterAnnouncement(length, config.messageMaxLength)}
        </span>
      </div>

      {/* Honeypot: off screen rather than hidden, so bots still fill it. */}
      <div className={styles.honeypot} aria-hidden='true'>
        <label htmlFor='support-website'>Leave this field empty</label>
        <input
          id='support-website'
          tabIndex={-1}
          autoComplete='off'
          {...register('website')}
        />
      </div>

      {banner ? (
        <p className={styles.banner} role='alert'>
          {banner}
        </p>
      ) : null}

      <div className={styles.footer}>
        <AttachmentField
          config={config}
          items={attachments.items}
          error={attachments.error}
          disabled={isSending}
          onAdd={attachments.add}
          onRemove={attachments.remove}
        />
        <Button
          type='submit'
          className={styles.send}
          icon={<Send size={18} aria-hidden='true' />}
          isLoading={isSending}
          disabled={isBlocked}
          aria-busy={isSending}
        >
          Send
        </Button>
      </div>

      <span className='sr-only' aria-live='polite'>
        {isSending ? 'Sending your message' : ''}
      </span>
    </form>
  );
};

export { FeedbackForm };

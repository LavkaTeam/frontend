import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';

import buttonStyles from '@/components/ui/Button/Button.module.css';
import { Loader } from '@/components/ui/Loader';
import { useAdminFeedbackAttachment } from '@/hooks/useAdmin';
import { useObjectUrl } from '@/hooks/useObjectUrl';
import type { FeedbackAttachment } from '@/types/support';

import { AdminDialog } from '../../shared/AdminDialog/AdminDialog';
import { formatFileSize } from '../model/feedbackDisplay';

import styles from './Attachments.module.css';

interface AttachmentViewerProps {
  feedbackId: string;
  attachments: FeedbackAttachment[];
  index: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

// Full-size view of one attachment, with arrows between them.
const AttachmentViewer = ({
  feedbackId,
  attachments,
  index,
  onSelect,
  onClose,
}: AttachmentViewerProps) => {
  const attachment = attachments[index];
  const query = useAdminFeedbackAttachment(feedbackId, attachment.id);
  const url = useObjectUrl(query.data);
  const total = attachments.length;

  useEffect(() => {
    if (total < 2) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') onSelect((index - 1 + total) % total);
      if (event.key === 'ArrowRight') onSelect((index + 1) % total);
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [index, onSelect, total]);

  return (
    <AdminDialog
      isOpen
      size='wide'
      title={attachment.originalName}
      description={`${formatFileSize(attachment.sizeBytes)} · ${index + 1} of ${total}`}
      cancelLabel='Close'
      confirmLabel=''
      hideConfirm
      onConfirm={onClose}
      onClose={onClose}
      extraActions={
        url ? (
          <>
            <a
              href={url}
              target='_blank'
              rel='noreferrer'
              className={`${buttonStyles.buttonSecondary} ${styles.action}`}
            >
              Open in new tab
            </a>
            <a
              href={url}
              download={attachment.originalName}
              className={`${buttonStyles.button} ${styles.action}`}
            >
              Download
            </a>
          </>
        ) : null
      }
    >
      <div className={styles.stage}>
        {total > 1 ? (
          <button
            type='button'
            className={styles.arrow}
            aria-label='Previous image'
            onClick={() => onSelect((index - 1 + total) % total)}
          >
            <ChevronLeft aria-hidden='true' />
          </button>
        ) : null}
        <div className={styles.frame}>
          {query.isError ? (
            <p role='alert'>Could not load the image</p>
          ) : url ? (
            <img src={url} alt={attachment.originalName} />
          ) : (
            <Loader variant='section' />
          )}
        </div>
        {total > 1 ? (
          <button
            type='button'
            className={styles.arrow}
            aria-label='Next image'
            onClick={() => onSelect((index + 1) % total)}
          >
            <ChevronRight aria-hidden='true' />
          </button>
        ) : null}
      </div>
    </AdminDialog>
  );
};

export { AttachmentViewer };

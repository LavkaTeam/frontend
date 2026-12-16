import { Skeleton } from '@/components/ui/Skeleton';
import { useAdminFeedbackAttachment } from '@/hooks/useAdmin';
import { useObjectUrl } from '@/hooks/useObjectUrl';
import type { FeedbackAttachment } from '@/types/support';

import styles from './Attachments.module.css';

interface AttachmentThumbnailProps {
  feedbackId: string;
  attachment: FeedbackAttachment;
  onOpen: () => void;
}

const AttachmentThumbnail = ({
  feedbackId,
  attachment,
  onOpen,
}: AttachmentThumbnailProps) => {
  const query = useAdminFeedbackAttachment(feedbackId, attachment.id);
  const url = useObjectUrl(query.data);

  if (query.isError) {
    return (
      <div className={styles.failed} role='alert'>
        <span>Could not load the image</span>
        <button type='button' onClick={() => query.refetch()}>
          Retry
        </button>
      </div>
    );
  }

  if (!url) return <Skeleton width={144} height={144} radius={12} />;

  return (
    <button
      type='button'
      className={styles.thumbnail}
      aria-label={`Open ${attachment.originalName}`}
      onClick={onOpen}
    >
      <img src={url} alt={attachment.originalName} />
    </button>
  );
};

export { AttachmentThumbnail };

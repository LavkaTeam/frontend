import { ImagePlus, X } from 'lucide-react';
import { useEffect, useId, useRef, type ChangeEvent } from 'react';

import { getAttachmentLabels } from '../../model/attachmentLabels';
import { getAttachmentHint } from '../../model/config';
import type { Attachment } from '../../hooks/useAttachments';
import styles from './AttachmentField.module.css';

import type { SupportConfig } from '@/types/support';

interface AttachmentFieldProps {
  config: SupportConfig;
  items: Attachment[];
  error: string;
  disabled: boolean;
  onAdd: (files: File[]) => void;
  onRemove: (id: string) => void;
}

const AttachmentField = ({
  config,
  items,
  error,
  disabled,
  onAdd,
  onRemove,
}: AttachmentFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const labelId = useId();
  const hintId = useId();
  const canAdd = items.length < config.maxAttachments;
  const labels = getAttachmentLabels(items.map((item) => item.file.name));
  const rowRef = useRef<HTMLDivElement>(null);
  // Position to focus after the list changes under the focused button.
  const focusIndex = useRef<number | null>(null);

  useEffect(() => {
    const index = focusIndex.current;
    const row = rowRef.current;
    if (index === null || !row) return;

    focusIndex.current = null;
    const buttons = row.querySelectorAll('button');
    buttons[Math.min(index, buttons.length - 1)]?.focus();
  }, [items]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    // The last button is the tile, or a remove button once the tile is gone.
    focusIndex.current = Number.MAX_SAFE_INTEGER;
    onAdd(Array.from(event.target.files ?? []));
    // The same file can be chosen again after it was removed.
    event.target.value = '';
  };

  return (
    <div className={styles.field} role='group' aria-labelledby={labelId}>
      <span id={labelId} className={styles.label}>
        Photo
      </span>

      <div ref={rowRef} className={styles.row}>
        {items.map((item, index) => (
          <div key={item.id} className={styles.thumbnail}>
            <img src={item.previewUrl} alt={labels[index]} />
            <button
              type='button'
              className={styles.remove}
              aria-label={`Remove ${labels[index]}`}
              disabled={disabled}
              onClick={() => {
                focusIndex.current = index;
                onRemove(item.id);
              }}
            >
              <X size={14} aria-hidden='true' />
            </button>
          </div>
        ))}

        {canAdd ? (
          <button
            type='button'
            className={styles.tile}
            aria-label='Add photos'
            aria-describedby={hintId}
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          >
            <ImagePlus size={24} aria-hidden='true' />
            <span>Photo</span>
          </button>
        ) : null}
      </div>

      <input
        ref={inputRef}
        type='file'
        multiple
        accept={config.allowedContentTypes.join(',')}
        className={styles.input}
        tabIndex={-1}
        aria-hidden='true'
        onChange={handleChange}
      />

      {/* Always rendered, so a change of the count is announced. */}
      <p className={styles.hint} aria-live='polite'>
        {items.length > 0 ? `${items.length} / ${config.maxAttachments}` : ''}
      </p>
      <p id={hintId} className={styles.hint}>
        {getAttachmentHint(config)}
      </p>
      <p className={styles.error} role='alert'>
        {error}
      </p>
    </div>
  );
};

export { AttachmentField };

import { useCallback, useEffect, useRef, useState } from 'react';

import { validateAttachments } from '../model/attachments';

import type { SupportConfig } from '@/types/support';

export interface Attachment {
  id: string;
  file: File;
  previewUrl: string;
}

let nextId = 0;

/**
 * Files chosen for the message, with object URLs for their thumbnails. Every
 * URL is released when its file is removed or the form goes away.
 */
export const useAttachments = (config: SupportConfig) => {
  const [items, setItems] = useState<Attachment[]>([]);
  const [error, setError] = useState('');
  // Mirrors the state, so two quick additions never overshoot the limit.
  const itemsRef = useRef<Attachment[]>([]);

  const update = useCallback((next: Attachment[]) => {
    itemsRef.current = next;
    setItems(next);
  }, []);

  useEffect(
    () => () => {
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    },
    [],
  );

  const add = useCallback(
    (files: File[]) => {
      if (files.length === 0) return;

      const { accepted, errors } = validateAttachments(
        files,
        itemsRef.current.length,
        config,
      );

      update([
        ...itemsRef.current,
        ...accepted.map((file) => ({
          id: `attachment-${(nextId += 1)}`,
          file,
          previewUrl: URL.createObjectURL(file),
        })),
      ]);
      setError(errors.join('. '));
    },
    [config, update],
  );

  const remove = useCallback(
    (id: string) => {
      const removed = itemsRef.current.find((item) => item.id === id);
      if (removed) URL.revokeObjectURL(removed.previewUrl);

      update(itemsRef.current.filter((item) => item.id !== id));
      setError('');
    },
    [update],
  );

  return { items, error, setError, add, remove };
};

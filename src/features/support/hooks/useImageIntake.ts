import { useState, type ClipboardEvent, type DragEvent } from 'react';

import { getPastedImages } from '../model/clipboard';

/** Drop and paste handlers of an element that accepts images. */
export const useImageIntake = (
  onFiles: (files: File[]) => void,
  disabled: boolean,
) => {
  const [isDragging, setIsDragging] = useState(false);

  const onDragOver = (event: DragEvent<HTMLElement>) => {
    if (!event.dataTransfer.types.includes('Files')) return;

    // Without this the browser opens the dropped file instead of the form.
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const onDragLeave = (event: DragEvent<HTMLElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null))
      return;
    setIsDragging(false);
  };

  const onDrop = (event: DragEvent<HTMLElement>) => {
    if (!event.dataTransfer.types.includes('Files')) return;

    event.preventDefault();
    setIsDragging(false);
    if (!disabled) onFiles(Array.from(event.dataTransfer.files));
  };

  const onPaste = (event: ClipboardEvent<HTMLElement>) => {
    const images = getPastedImages(event.clipboardData.files);
    if (images.length === 0 || disabled) return;

    // Copied text is still pasted as usual.
    if (!event.clipboardData.types.includes('text/plain')) {
      event.preventDefault();
    }
    onFiles(images);
  };

  return {
    isDragging,
    handlers: { onDragOver, onDragLeave, onDrop, onPaste },
  };
};

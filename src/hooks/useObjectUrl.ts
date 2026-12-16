import { useEffect, useState } from 'react';

// An object URL for a blob, released when the blob changes or on unmount.
export const useObjectUrl = (blob: Blob | undefined) => {
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    if (!blob) return undefined;

    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
      setUrl(undefined);
    };
  }, [blob]);

  return url;
};

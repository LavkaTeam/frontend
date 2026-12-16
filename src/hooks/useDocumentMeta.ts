import { useEffect } from 'react';

// No head manager in the project: set the title and the description tag
// directly and put the previous values back when the page unmounts.
const useDocumentMeta = (title: string, description: string) => {
  useEffect(() => {
    const previousTitle = document.title;
    let tag = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const createdTag = !tag;
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    const previousDescription = tag.content;

    document.title = title;
    tag.content = description;

    return () => {
      document.title = previousTitle;
      if (createdTag) tag.remove();
      else tag.content = previousDescription;
    };
  }, [title, description]);
};

export { useDocumentMeta };

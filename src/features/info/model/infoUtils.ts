import { SUPPORT_EMAIL, fillSiteTokens } from '@/config/site';

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// The only markup in the page copy: [text](/path), [text](mailto:…) and [text](https://…) links,
// and the support email on its own.
const LINK_PATTERN = new RegExp(
  `\\[([^\\]]+)\\]\\(((?:/|mailto:|https://)[^)\\s]*)\\)|(${escapeRegExp(SUPPORT_EMAIL)})`,
  'g',
);

interface TextPart {
  text: string;
  href?: string;
}

/** Fills the site tokens and cuts a line of copy into plain text and links. */
const splitLinks = (copy: string): TextPart[] => {
  const line = fillSiteTokens(copy);
  const parts: TextPart[] = [];
  let end = 0;
  for (const match of line.matchAll(LINK_PATTERN)) {
    const [found, label, path, email] = match;
    if (match.index > end) parts.push({ text: line.slice(end, match.index) });
    parts.push(
      email
        ? { text: email, href: `mailto:${email}` }
        : { text: label, href: path },
    );
    end = match.index + found.length;
  }
  if (end < line.length) parts.push({ text: line.slice(end) });
  return parts;
};

const toAnchorId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/**
 * The section being read: the last one whose top has passed the offset line.
 * At the bottom of the page the last one wins, as short sections never get
 * that high.
 */
const getActiveIndex = (tops: number[], offset: number, atBottom: boolean) => {
  if (atBottom) return Math.max(tops.length - 1, 0);
  const next = tops.findIndex((top) => top > offset);
  if (next === -1) return Math.max(tops.length - 1, 0);
  return Math.max(next - 1, 0);
};

/** Open question per group (index or null); one at a time in each group. */
type OpenQuestions = (number | null)[];

const initialOpenQuestions = (groupCount: number): OpenQuestions =>
  Array.from({ length: groupCount }, () => null);

const toggleQuestion = (
  open: OpenQuestions,
  group: number,
  item: number,
): OpenQuestions =>
  open.map((current, index) => {
    if (index !== group) return current;
    return current === item ? null : item;
  });

export {
  getActiveIndex,
  initialOpenQuestions,
  splitLinks,
  toAnchorId,
  toggleQuestion,
};
export type { OpenQuestions, TextPart };

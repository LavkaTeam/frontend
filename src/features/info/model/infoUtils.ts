const SUPPORT_EMAIL = 'support@b2bar.tech';

// The only markup in the page copy: [text](/path) links and the support email.
const LINK_PATTERN = new RegExp(
  `\\[([^\\]]+)\\]\\((/[^)\\s]*)\\)|(${SUPPORT_EMAIL.replace(/\./g, '\\.')})`,
  'g',
);

interface TextPart {
  text: string;
  href?: string;
}

/** Cuts a line of copy into plain text and links. */
const splitLinks = (line: string): TextPart[] => {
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
  Array.from({ length: groupCount }, (_, index) => (index === 0 ? 0 : null));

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
  SUPPORT_EMAIL,
  getActiveIndex,
  initialOpenQuestions,
  splitLinks,
  toAnchorId,
  toggleQuestion,
};
export type { OpenQuestions, TextPart };

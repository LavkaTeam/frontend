const SUPPORT_EMAIL = 'support@b2bar.tech';

// Phrases in the page copy that become links.
const LINKS: Record<string, string> = {
  [SUPPORT_EMAIL]: `mailto:${SUPPORT_EMAIL}`,
  'Rules for Sellers': '/seller-rules',
  'How to Become a Seller': '/become-a-seller',
  'Support Center': '/support',
};

const LINK_PATTERN = new RegExp(
  `(${Object.keys(LINKS)
    .map((phrase) => phrase.replace(/\./g, '\\.'))
    .join('|')})`,
);

interface TextPart {
  text: string;
  href?: string;
}

/** Cuts a sentence into plain text and links; a page never links to itself. */
const splitLinks = (text: string, currentPath: string): TextPart[] =>
  text
    .split(LINK_PATTERN)
    .filter(Boolean)
    .map((part) => {
      const href = LINKS[part];
      return href && href !== currentPath
        ? { text: part, href }
        : { text: part };
    });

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

import { describe, expect, it } from 'vitest';

import {
  getActiveIndex,
  initialOpenQuestions,
  splitLinks,
  toAnchorId,
  toggleQuestion,
} from './infoUtils';

describe('info page helpers', () => {
  it('turns markdown links and the support email into links', () => {
    expect(
      splitLinks('See [FAQ](/faq) or write to support@b2bar.tech.'),
    ).toEqual([
      { text: 'See ' },
      { text: 'FAQ', href: '/faq' },
      { text: ' or write to ' },
      { text: 'support@b2bar.tech', href: 'mailto:support@b2bar.tech' },
      { text: '.' },
    ]);
  });

  it('leaves other text as it is', () => {
    expect(splitLinks('Rules for Sellers [1] (new)')).toEqual([
      { text: 'Rules for Sellers [1] (new)' },
    ]);
  });

  it('builds anchors from headings', () => {
    expect(toAnchorId('10. What happens if rules are broken')).toBe(
      '10-what-happens-if-rules-are-broken',
    );
  });

  it('picks the section being read', () => {
    expect(getActiveIndex([200, 600, 900], 120, false)).toBe(0);
    expect(getActiveIndex([-300, 100, 900], 120, false)).toBe(1);
    expect(getActiveIndex([-900, -500, -100], 120, false)).toBe(2);
    expect(getActiveIndex([-300, 100, 500], 120, true)).toBe(2);
  });

  it('keeps one question open per group', () => {
    const open = initialOpenQuestions(3);
    expect(open).toEqual([null, null, null]);
    const first = toggleQuestion(open, 0, 2);
    expect(first).toEqual([2, null, null]);
    expect(toggleQuestion(first, 1, 1)).toEqual([2, 1, null]);
    expect(toggleQuestion(first, 0, 2)).toEqual([null, null, null]);
  });
});

describe('splitLinks with site tokens', () => {
  it('fills tokens before reading the links', () => {
    expect(
      splitLinks('[Write to us](mailto:{{SUPPORT_EMAIL}}) at {{SITE_DOMAIN}}'),
    ).toEqual([
      { text: 'Write to us', href: 'mailto:support@b2bar.tech' },
      { text: ' at b2bar.tech' },
    ]);
  });
});

import { describe, expect, it } from 'vitest';

import {
  getActiveIndex,
  initialOpenQuestions,
  splitLinks,
  toAnchorId,
  toggleQuestion,
} from './infoUtils';

describe('info page helpers', () => {
  it('links emails and page names, but not the current page', () => {
    expect(splitLinks('Write to support@b2bar.tech.', '/terms')).toEqual([
      { text: 'Write to ' },
      { text: 'support@b2bar.tech', href: 'mailto:support@b2bar.tech' },
      { text: '.' },
    ]);
    expect(splitLinks('In Rules for Sellers.', '/faq')[1]).toEqual({
      text: 'Rules for Sellers',
      href: '/seller-rules',
    });
    expect(splitLinks('In Rules for Sellers.', '/seller-rules')[1]).toEqual({
      text: 'Rules for Sellers',
    });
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
    expect(open).toEqual([0, null, null]);
    expect(toggleQuestion(open, 0, 2)).toEqual([2, null, null]);
    expect(toggleQuestion(open, 1, 1)).toEqual([0, 1, null]);
    expect(toggleQuestion(open, 0, 0)).toEqual([null, null, null]);
  });
});

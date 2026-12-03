import { describe, expect, it } from 'vitest';

import { phoneSchema } from '@/schemas/checkoutSchema';

import { normalizePhone } from './checkoutUtils';

describe('normalizePhone', () => {
  it('keeps a Ukrainian number as it is', () => {
    expect(normalizePhone('+380931234567')).toBe('+380931234567');
  });

  it('does not rewrite a number from another country', () => {
    expect(normalizePhone('+442079551072')).toBe('+442079551072');
    expect(normalizePhone('+1 (415) 555-2671')).toBe('+14155552671');
  });

  it('adds the plus sign when it is missing', () => {
    expect(normalizePhone('380931234567')).toBe('+380931234567');
  });

  it('drops formatting and keeps at most 15 digits', () => {
    expect(normalizePhone('+38 (093) 123-45-67')).toBe('+380931234567');
    expect(normalizePhone('+1234567890123456789')).toBe('+123456789012345');
  });

  it('leaves just the plus sign for an empty field', () => {
    expect(normalizePhone('')).toBe('+');
    expect(normalizePhone('abc')).toBe('+');
  });
});

describe('checkout phone schema', () => {
  it.each(['+380931234567', '+442079551072', '+14155552671'])(
    'accepts %s',
    (phone) => {
      expect(phoneSchema.safeParse(phone).success).toBe(true);
    },
  );

  it.each(['+380', '+3809312', '380931234567', '+0931234567', '+1234567890123456'])(
    'rejects %s',
    (phone) => {
      expect(phoneSchema.safeParse(phone).success).toBe(false);
    },
  );

  it('accepts what normalizePhone produces for a real number', () => {
    const typed = '+44 20 7955 1072';

    expect(phoneSchema.safeParse(normalizePhone(typed)).success).toBe(true);
  });
});

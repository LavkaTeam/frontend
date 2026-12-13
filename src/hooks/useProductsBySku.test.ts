import { describe, expect, it } from 'vitest';

import type { Product } from '@/types/productCard';

import { isBuyable } from './useProductsBySku';

const product = (overrides: Partial<Product>) =>
  ({ quantity: 10, status: 'ACTIVE', ...overrides }) as Product;

describe('isBuyable', () => {
  it('skips a missing product', () => {
    expect(isBuyable(null)).toBe(false);
  });

  it('skips out-of-stock and non-active products', () => {
    expect(isBuyable(product({ quantity: 0 }))).toBe(false);
    expect(isBuyable(product({ status: 'HIDDEN' }))).toBe(false);
  });

  it('keeps an active product in stock, and one with no status field', () => {
    expect(isBuyable(product({}))).toBe(true);
    expect(isBuyable(product({ status: undefined }))).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';

import {
  MAX_TAGS,
  PRODUCT_LIMITS,
  createEmptyProductForm,
  validateProductForm,
} from './productSchema';

describe('validateProductForm limits', () => {
  it('rejects what is longer than the backend accepts', () => {
    const errors = validateProductForm({
      ...createEmptyProductForm(),
      name: 'a'.repeat(PRODUCT_LIMITS.name + 1),
      sku: 'a'.repeat(PRODUCT_LIMITS.sku + 1),
      description: 'a'.repeat(PRODUCT_LIMITS.description + 1),
      minimumOrderQuantity: '10001',
      tags: Array.from({ length: MAX_TAGS + 1 }, (_, index) => `t${index}`),
    });

    for (const field of [
      'name',
      'sku',
      'description',
      'minimumOrderQuantity',
      'tags',
    ]) {
      expect(errors[field]).toBeDefined();
    }
  });

  it('accepts values at the limit', () => {
    const errors = validateProductForm({
      ...createEmptyProductForm(),
      name: 'a'.repeat(PRODUCT_LIMITS.name),
      minimumOrderQuantity: '10000',
      tags: ['a'.repeat(50)],
    });

    expect(errors.name).toBeUndefined();
    expect(errors.minimumOrderQuantity).toBeUndefined();
    expect(errors.tags).toBeUndefined();
  });
});

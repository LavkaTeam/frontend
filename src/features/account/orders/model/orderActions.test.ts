import { describe, expect, it } from 'vitest';

import { canOfferNextStep } from './orderActions';

describe('canOfferNextStep', () => {
  it('offers completion of a delivered order paid outside the platform', () => {
    expect(
      canOfferNextStep({
        orderStatus: 'DELIVERED',
        paymentMethod: 'INVOICE',
        paymentStatus: 'AWAITING_PAYMENT',
      }),
    ).toBe(true);
  });

  it('does not offer completion of a refunded order', () => {
    for (const paymentMethod of ['INVOICE', 'CARD_ONLINE'] as const) {
      expect(
        canOfferNextStep({
          orderStatus: 'DELIVERED',
          paymentMethod,
          paymentStatus: 'REFUNDED',
        }),
      ).toBe(false);
    }
  });

  it('does not offer completion of an order already paid', () => {
    expect(
      canOfferNextStep({
        orderStatus: 'DELIVERED',
        paymentMethod: 'CARD_ONLINE',
        paymentStatus: 'PAID',
      }),
    ).toBe(false);
  });
});

import type { OrderResponseDto } from '@/types/order';

type OrderState = Pick<
  OrderResponseDto,
  'orderStatus' | 'paymentMethod' | 'paymentStatus'
>;

/**
 * Whether the seller can move the order forward. A delivered order is completed
 * by hand only when the money is taken outside the platform; a refunded one is
 * never completed (backend: 409 ORDER_ALREADY_REFUNDED).
 */
const canOfferNextStep = ({
  orderStatus,
  paymentMethod,
  paymentStatus,
}: OrderState) => {
  if (orderStatus !== 'DELIVERED') return true;
  if (paymentStatus === 'REFUNDED') return false;

  return paymentMethod !== 'CARD_ONLINE' && paymentStatus !== 'PAID';
};

export { canOfferNextStep };

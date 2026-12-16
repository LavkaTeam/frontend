import { useState } from 'react';
import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/Button';
import { ShoppingCart } from '@/components/ShoppingCart';
import { useCartActions } from '@/hooks/useCartActions';
import { useAuthenticatedUserId } from '@/hooks/useAuthenticatedUserId';
import { useUser } from '@/hooks/useUser';
import { isOwnProduct as isOwnProductForUser } from '@/utils/ownership';
import { resolvePricing } from '@/utils/pricing';
import type { Product } from '@/types/productCard';

import styles from './ArticleProductRow.module.css';

const describeProduct = (product: Product) => {
  const parts: string[] = [];
  if (product.volume) parts.push(`${product.volume} L`);
  if (product.alcohol > 0) parts.push(`${product.alcohol}% ABV`);
  const spec = parts.join(' / ');
  return [spec, product.countryOfOrigin].filter(Boolean).join(' · ');
};

// A compact product row for the article aside. Before the product is in the
// cart it shows "From" the lowest price (wholesale tiers included); in the
// cart it shows the unit price, the quantity stepper and the line total, like
// the product page.
const ArticleProductRow = ({ product }: { product: Product }) => {
  const {
    addItem,
    getCartItemQuantity,
    isAddingItem,
    isRemovingItem,
    updateQuantity,
  } = useCartActions();
  const { data: authenticatedUserId } = useAuthenticatedUserId();
  const { data: currentUser } = useUser();
  // What the buyer is typing. The cart gets it on blur or Enter, so that the
  // first digit of "12" is not clamped to the minimum on its own.
  const [draft, setDraft] = useState<string | null>(null);

  const minOrder = Math.max(1, product.minimumOrderQuantity || 1);
  const quantityInCart = getCartItemQuantity(product.id);
  const {
    discountedPrice,
    fromPrice,
    hasWholesalePriceRange,
    currentUnitPrice,
  } = resolvePricing(product, quantityInCart);
  const maxQuantity = Math.max(product.quantity, minOrder);
  const isBusy = isRemovingItem(product.id);
  // The backend refuses a seller's own products, so the button is not offered.
  const isOwn = isOwnProductForUser(product, currentUser, authenticatedUserId);
  const imageUrl = product.mainImage?.url ?? product.images?.[0]?.url;

  const commitDraft = () => {
    if (draft === null) return;
    setDraft(null);
    const parsed = parseInt(draft, 10);
    if (Number.isNaN(parsed)) return;
    const next = Math.min(Math.max(parsed, minOrder), maxQuantity);
    if (next !== quantityInCart) updateQuantity(product.id, next);
  };

  return (
    <div className={styles.row}>
      <Link
        to={`/product/${product.id}`}
        className={styles.thumb}
        aria-label={product.name}
      >
        {imageUrl ? (
          <img src={imageUrl} alt={product.name} loading='lazy' />
        ) : null}
      </Link>
      <div className={styles.info}>
        <div className={styles.topLine}>
          <span className={styles.inStock}>In stock</span>
          <span className={styles.sku}>SKU. {product.sku}</span>
        </div>
        <Link to={`/product/${product.id}`} className={styles.name}>
          {product.name}
        </Link>
        <span className={styles.spec}>{describeProduct(product)}</span>
      </div>
      <div className={styles.buy}>
        <div className={styles.priceBlock}>
          <div className={styles.priceLine}>
            {hasWholesalePriceRange ? (
              <span className={styles.from}>From</span>
            ) : null}
            <span className={styles.price}>${fromPrice.toFixed(2)}</span>
            {discountedPrice !== null ? (
              <span className={styles.oldPrice}>
                ${product.price.toFixed(2)}
              </span>
            ) : null}
          </div>
          {minOrder > 1 ? (
            <div className={styles.min}>Min. order: {minOrder} pcs</div>
          ) : null}
        </div>
        {isOwn ? null : quantityInCart > 0 ? (
          <div className={styles.cartRow}>
            <span className={styles.unitPrice}>
              ${currentUnitPrice.toFixed(2)}
            </span>
            <div className={styles.stepper}>
              <button
                type='button'
                className={styles.stepperButton}
                aria-label='Decrease quantity'
                disabled={isBusy || quantityInCart <= minOrder}
                onClick={() => updateQuantity(product.id, quantityInCart - 1)}
              >
                -
              </button>
              <input
                type='number'
                className={styles.stepperInput}
                aria-label='Quantity'
                value={draft ?? quantityInCart}
                min={minOrder}
                max={maxQuantity}
                disabled={isBusy}
                onChange={(event) => setDraft(event.target.value)}
                onBlur={commitDraft}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') event.currentTarget.blur();
                }}
              />
              <button
                type='button'
                className={styles.stepperButton}
                aria-label='Increase quantity'
                disabled={isBusy || quantityInCart >= product.quantity}
                onClick={() => updateQuantity(product.id, quantityInCart + 1)}
              >
                +
              </button>
            </div>
            <span className={styles.totalPrice}>
              ${(currentUnitPrice * quantityInCart).toFixed(2)}
            </span>
          </div>
        ) : (
          <div className={styles.addButton}>
            <Button
              icon={<ShoppingCart />}
              isLoading={isAddingItem(product.id)}
              onClick={() => addItem(product, minOrder)}
            >
              Add to cart
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export { ArticleProductRow };

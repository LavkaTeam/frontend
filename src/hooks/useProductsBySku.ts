import { useQueries } from '@tanstack/react-query';

import { searchProducts } from '@/api/Products';
import type { Product } from '@/types/productCard';

const SKU_STALE_TIME = 5 * 60 * 1000;
const SKU_GC_TIME = 30 * 60 * 1000;

// The catalog has no lookup by SKU, but `name` also matches the SKU text, so
// search by it and keep only the exact SKU match.
const findProductBySku = async (
  sku: string,
  signal?: AbortSignal,
): Promise<Product | null> => {
  const page = await searchProducts({ name: sku, size: 10 }, signal);
  return page.content.find((product) => product.sku === sku) ?? null;
};

// The public search normally returns active products only; the status check is
// a guard in case the backend starts sending it.
const isBuyable = (product: Product | null): product is Product =>
  product !== null &&
  product.quantity > 0 &&
  (product.status === undefined || product.status === 'ACTIVE');

/**
 * Resolves SKUs to live products (price and stock come from the API). A SKU
 * that is missing, inactive or out of stock is skipped silently; the order of
 * the given SKUs is kept.
 */
const useProductsBySku = (skus: string[]) => {
  const results = useQueries({
    queries: skus.map((sku) => ({
      queryKey: ['product-by-sku', sku],
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        findProductBySku(sku, signal),
      staleTime: SKU_STALE_TIME,
      gcTime: SKU_GC_TIME,
      refetchOnWindowFocus: false,
      retry: 1,
    })),
  });

  const products = results
    .map((result) => result.data ?? null)
    .filter(isBuyable);

  return {
    products,
    isLoading: results.some((result) => result.isLoading),
  };
};

export { isBuyable, useProductsBySku };

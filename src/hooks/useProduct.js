import { useCallback, useEffect, useState } from 'react';
import { fetchProduct } from '../api/products';

export function useProduct(productId) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ key: null, product: null, error: null });
  const requestKey = `${productId}:${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    fetchProduct(productId, { signal: controller.signal })
      .then((product) => setResult({ key: requestKey, product, error: null }))
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ key: requestKey, product: null, error });
      });

    return () => controller.abort();
  }, [productId, requestKey]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  const isLoading = result.key !== requestKey;

  return {
    product: isLoading ? null : result.product,
    error: isLoading ? null : result.error,
    isLoading,
    retry,
  };
}

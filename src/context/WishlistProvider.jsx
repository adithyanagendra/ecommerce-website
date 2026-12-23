import { useMemo } from 'react';
import { STORAGE_KEYS } from '../constants';
import { useLocalStorageList } from '../hooks/useLocalStorage';
import { toProductSummary } from '../utils/product';
import { WishlistContext } from './WishlistContext';

export default function WishlistProvider({ children }) {
  const [items, setItems] = useLocalStorageList(STORAGE_KEYS.wishlist);

  const value = useMemo(() => {
    const savedIds = new Set(items.map((item) => item.id));

    return {
      items,
      count: items.length,
      isSaved: (id) => savedIds.has(id),
      addItem: (product) =>
        setItems((current) =>
          current.some((item) => item.id === product.id)
            ? current
            : [toProductSummary(product), ...current],
        ),
      removeItem: (id) => setItems((current) => current.filter((item) => item.id !== id)),
    };
  }, [items, setItems]);

  return <WishlistContext value={value}>{children}</WishlistContext>;
}

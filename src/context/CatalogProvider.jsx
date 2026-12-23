import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchCatalog, fetchCategories } from '../api/products';
import { formatCategory } from '../utils/format';
import { CatalogContext } from './CatalogContext';

const INITIAL_STATE = { status: 'loading', products: [], categories: [], error: null };

export default function CatalogProvider({ children }) {
  const [state, setState] = useState(INITIAL_STATE);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };

    Promise.all([fetchCatalog(options), fetchCategories(options)])
      .then(([products, categories]) => {
        setState({ status: 'success', products, categories, error: null });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setState({ ...INITIAL_STATE, status: 'error', error });
      });

    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setState(INITIAL_STATE);
    setAttempt((count) => count + 1);
  }, []);

  const value = useMemo(() => {
    const categoryNames = new Map(state.categories.map((category) => [category.slug, category.name]));

    return {
      ...state,
      isLoading: state.status === 'loading',
      isError: state.status === 'error',
      getCategoryName: (slug) => categoryNames.get(slug) ?? formatCategory(slug),
      retry,
    };
  }, [state, retry]);

  return <CatalogContext value={value}>{children}</CatalogContext>;
}

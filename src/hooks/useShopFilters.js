import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { parseFilters, toSearchParams } from '../utils/catalog';

export function useShopFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  const updateFilters = useCallback(
    (changes) => {
      setSearchParams((current) => toSearchParams({ ...parseFilters(current), page: 1, ...changes }));
    },
    [setSearchParams],
  );

  const resetFilters = useCallback(() => setSearchParams({}), [setSearchParams]);

  return { filters, updateFilters, resetFilters };
}

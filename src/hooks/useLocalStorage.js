import { useEffect, useReducer, useState } from 'react';
import { loadList, saveList } from '../utils/storage';

export function useLocalStorageList(key) {
  const [list, setList] = useState(() => loadList(key));

  useEffect(() => {
    saveList(key, list);
  }, [key, list]);

  return [list, setList];
}

export function useLocalStorageReducer(key, reducer) {
  const [state, dispatch] = useReducer(reducer, key, loadList);

  useEffect(() => {
    saveList(key, state);
  }, [key, state]);

  return [state, dispatch];
}

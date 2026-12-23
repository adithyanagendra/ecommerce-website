import { useEffect } from 'react';
import { STORE_NAME } from '../constants';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${STORE_NAME}` : `${STORE_NAME} | Shop everyday essentials`;
  }, [title]);
}

import { useEffect } from 'react';

export function useClickOutside(ref, isActive, onClickOutside) {
  useEffect(() => {
    if (!isActive) return;

    function handlePointerDown(event) {
      if (ref.current && !ref.current.contains(event.target)) onClickOutside();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [ref, isActive, onClickOutside]);
}

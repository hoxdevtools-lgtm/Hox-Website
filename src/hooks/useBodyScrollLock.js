import { useEffect } from 'react';
import { lockBodyScroll, unlockBodyScroll } from '../utils/scrollLock.js';

/** Freezes page scrolling while `active` is true. */
export function useBodyScrollLock(active) {
    useEffect(() => {
        if (!active) return undefined;

        lockBodyScroll();
        return unlockBodyScroll;
    }, [active]);
}

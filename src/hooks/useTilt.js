import { useMediaQuery } from './useMediaQuery.js';

/** Matches the original `window.innerWidth > 768` desktop check. */
const DESKTOP_QUERY = '(min-width: 769px)';

const RESET_TRANSFORM = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';

/**
 * Card tilt-on-hover. Returns the props to spread onto a card; on touch-sized
 * screens it returns nothing so no transform is ever written.
 */
export function useTilt() {
    const isDesktop = useMediaQuery(DESKTOP_QUERY);

    if (!isDesktop) return {};

    return {
        onMouseMove(event) {
            const card = event.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateX = (y - rect.height / 2) / 10;
            const rotateY = (rect.width / 2 - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        },
        onMouseLeave(event) {
            event.currentTarget.style.transform = RESET_TRANSFORM;
        },
    };
}

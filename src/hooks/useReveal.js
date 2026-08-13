import { useEffect, useRef, useState } from 'react';

const DEFAULT_THRESHOLD = 0.1;
const DEFAULT_ROOT_MARGIN = '0px 0px -50px 0px';

/**
 * Scroll-reveal for a container and, optionally, a staggered reveal of its
 * children — the IntersectionObserver behaviour that used to live in script.js.
 *
 * @param {object}  [options]
 * @param {number}  [options.count]  How many children stagger in after the container appears.
 * @param {number}  [options.step]   Delay between children, in ms.
 * @returns {{ ref: React.RefObject, inView: boolean, isRevealed: (index: number) => boolean }}
 */
export function useReveal({ count = 0, step = 100, threshold, rootMargin } = {}) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    const [revealedCount, setRevealedCount] = useState(0);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;

        // No observer support: show the content rather than leave it at opacity 0.
        if (typeof IntersectionObserver === 'undefined') {
            setInView(true);
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    setInView(true);
                    observer.unobserve(entry.target); // reveals only ever run once
                });
            },
            {
                threshold: threshold ?? DEFAULT_THRESHOLD,
                rootMargin: rootMargin ?? DEFAULT_ROOT_MARGIN,
            },
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [threshold, rootMargin]);

    useEffect(() => {
        if (!inView || count === 0) return undefined;

        const timers = Array.from({ length: count }, (_, index) =>
            setTimeout(() => {
                setRevealedCount((current) => Math.max(current, index + 1));
            }, index * step),
        );

        return () => timers.forEach(clearTimeout);
    }, [inView, count, step]);

    return { ref, inView, isRevealed: (index) => index < revealedCount };
}

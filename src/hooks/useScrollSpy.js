import { useEffect, useRef, useState } from 'react';

/**
 * Highlights the section currently under the header.
 *
 * @param {string[]} sectionIds  Section ids in document order (stable reference).
 * @param {() => number} getOffset  Distance below the viewport top that counts as "current".
 */
export function useScrollSpy(sectionIds, getOffset) {
    const [activeId, setActiveId] = useState(sectionIds[0] ?? null);
    const getOffsetRef = useRef(getOffset);
    getOffsetRef.current = getOffset;

    useEffect(() => {
        let ticking = false;

        const measure = () => {
            ticking = false;
            const scrollPosition = window.scrollY + getOffsetRef.current();

            sectionIds.forEach((id) => {
                const section = document.getElementById(id);
                if (!section) return;

                const top = section.offsetTop;
                if (scrollPosition >= top && scrollPosition < top + section.offsetHeight) {
                    setActiveId(id);
                }
            });
        };

        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(measure);
        };

        measure();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [sectionIds]);

    return [activeId, setActiveId];
}

import { useEffect, useState } from 'react';

const DATE_FORMAT = { year: 'numeric', month: 'long', day: 'numeric' };

/**
 * Tomorrow's date, spelled out. Renders the literal word "Tomorrow" on the
 * server and on the first client render — a build-time date would go stale in
 * the prerendered HTML, and computing it during render would break hydration.
 */
export function useTomorrowLabel() {
    const [label, setLabel] = useState('Tomorrow');

    useEffect(() => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        setLabel(tomorrow.toLocaleDateString('en-US', DATE_FORMAT));
    }, []);

    return label;
}

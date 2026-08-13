/**
 * Resolves a file that lives in public/.
 *
 * With the relative `base: './'` in vite.config.js, Vite reports BASE_URL as
 * './' in the browser bundle but '/' during the prerender pass — so both are
 * normalised to a document-relative URL. That keeps the prerendered markup and
 * the hydrated markup byte-identical, and the page is always served at a
 * directory root ('/' or '/Hox-Infotech/'), so 'assets/…' resolves either way.
 */
export function assetUrl(path) {
    const base = import.meta.env.BASE_URL;
    return base === '/' || base === './' ? path : `${base}${path}`;
}

/** Fades out and relabels images that fail to load (Pexels hotlinks can 404). */
export function handleImageError(event) {
    event.currentTarget.style.opacity = '0.5';
    event.currentTarget.alt = 'Image not available';
}

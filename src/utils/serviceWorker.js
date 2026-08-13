/**
 * Progressive Web App hook-up, carried over from the original script.js.
 *
 * Note: sw.js does not exist in public/ yet, so this currently resolves to a
 * failed registration that is logged and ignored. Drop a service worker at
 * public/sw.js to turn offline support on.
 */
export function registerServiceWorker() {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

    window.addEventListener('load', () => {
        navigator.serviceWorker
            .register(`${import.meta.env.BASE_URL}sw.js`)
            .then((registration) => console.log('SW registered: ', registration))
            .catch((registrationError) => console.log('SW registration failed: ', registrationError));
    });
}

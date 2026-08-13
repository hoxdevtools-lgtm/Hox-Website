/**
 * Reference-counted body scroll lock. The splash screen and the WhatsApp modal
 * can both be open at once, so neither may unlock while the other still needs
 * the page frozen.
 */
let lockCount = 0;

export function lockBodyScroll() {
    lockCount += 1;
    if (lockCount === 1) {
        document.body.style.overflow = 'hidden';
    }
}

export function unlockBodyScroll() {
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
        document.body.style.overflow = '';
    }
}

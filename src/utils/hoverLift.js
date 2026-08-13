/**
 * The extra nudge script.js gave .cta-button / .live-button on hover, on top of
 * whatever the stylesheet already does. Spread onto a button: {...hoverLift}
 */
export const hoverLift = {
    onMouseEnter(event) {
        event.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
    },
    onMouseLeave(event) {
        event.currentTarget.style.transform = 'translateY(0) scale(1)';
    },
};

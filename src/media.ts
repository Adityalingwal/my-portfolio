/** Media queries shared by the page's scripts. */

/** True when the visitor asked the system for less motion. */
export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/** True when the main input can hover (a mouse or trackpad, not a finger). */
export const hoverCapable = window.matchMedia('(hover: hover)');

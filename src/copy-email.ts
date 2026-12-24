/**
 * Email: click to copy.
 *
 * The tooltip shows the hint on hover and focus (CSS). After a copy, script swaps its text to
 * the confirmation and holds it open for a moment, also on touch where nothing hovers.
 */

import { hoverCapable } from './media';

const COPIED_MS = 1600;

/** For browsers or contexts without the async Clipboard API: copy through a temporary text field. */
const copyWithSelection = (text: string): boolean => {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.className = 'clipboard-proxy';
  field.value = text;
  field.readOnly = true;
  field.setAttribute('aria-hidden', 'true');
  document.body.append(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  field.remove();
  /* Selecting the field took focus away from the button. */
  if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  return copied;
};

const copyText = async (text: string): Promise<boolean> => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* Permission denied or insecure context: try the older path. */
    }
  }
  return copyWithSelection(text);
};

/** Wires up one `.copy` block: a button with `data-copy`, its tooltip, and a live status line. */
export const initCopy = (root: HTMLElement): void => {
  const button = root.querySelector<HTMLElement>('[data-copy]');
  const tip = root.querySelector<HTMLElement>('[role="tooltip"]');
  const status = root.querySelector<HTMLElement>('[role="status"]');
  const address = button?.dataset.copy;
  if (!button || !tip || !status || !address) return;

  const hintText = tip.textContent ?? '';
  const copiedText = tip.dataset.copiedText ?? 'Copied';
  let resetTimer = 0;
  let isCopying = false;

  const restoreHint = () => {
    tip.textContent = hintText;
  };

  const isPointedAt = () =>
    button.matches(':focus-visible') || (hoverCapable.matches && root.matches(':hover'));

  const isOpen = () =>
    root.dataset.state === 'copied' || (root.dataset.state !== 'done' && isPointedAt());

  /* Close the tooltip. It never turns back into the hint under the cursor: that would read as
     if the copy had been undone. So while the pointer or focus is still on the button it stays
     closed ("done"); the hint is back on the next visit. */
  const close = () => {
    window.clearTimeout(resetTimer);
    status.textContent = '';
    if (isPointedAt()) root.dataset.state = 'done';
    else delete root.dataset.state;
    /* Its words change back only after it has faded out. */
    tip.addEventListener('transitionend', restoreHint, { once: true });
  };

  const showCopied = () => {
    tip.removeEventListener('transitionend', restoreHint);
    tip.textContent = copiedText;
    status.textContent = copiedText; // announced by screen readers
    root.dataset.state = 'copied';
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(close, COPIED_MS);
  };

  /* A new visit starts with the hint, even when the last confirmation is still fading out. */
  const startVisit = () => {
    if (root.dataset.state === 'copied') return;
    tip.removeEventListener('transitionend', restoreHint);
    restoreHint();
  };

  const rearmIfLeft = () => {
    if (root.dataset.state === 'done' && !isPointedAt()) delete root.dataset.state;
  };

  root.addEventListener('pointerenter', startVisit);
  root.addEventListener('pointerleave', rearmIfLeft);
  button.addEventListener('focus', startVisit);
  button.addEventListener('blur', rearmIfLeft);

  /* Escape dismisses the tooltip without moving the pointer or the focus. */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) close();
  });

  button.addEventListener('click', async () => {
    /* One copy at a time: a second click while the first is still running would race it. */
    if (isCopying) return;
    isCopying = true;
    try {
      if (await copyText(address)) {
        showCopied();
      } else {
        /* Nothing can reach the clipboard here, so hand the address to the mail app instead. */
        window.location.href = `mailto:${address}`;
      }
    } finally {
      isCopying = false;
    }
  });
};

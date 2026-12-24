/**
 * Highlighted names: one shared surface per group that glides between them.
 *
 * Each `.pill-group` gets a single raised surface. It sits behind the hovered (or keyboard
 * focused) `.pill`, glides to the next one on springs, and leans toward the pointer.
 */

import { hoverCapable, reducedMotion } from './media';

interface Spring {
  duration: number;
  omega: number;
  zeta: number;
}

interface Track {
  from: number;
  to: number;
  start: number;
  spring: Spring;
}

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

const BOX_KEYS = ['left', 'top', 'width', 'height'] as const;
const POSE_KEYS = ['x', 'rotateX', 'rotateY'] as const;

type ValueKey = (typeof BOX_KEYS)[number] | (typeof POSE_KEYS)[number];

/** A duration-based spring, described by its physical constants (mass 1). */
const spring = (duration: number, stiffness: number, damping: number): Spring => {
  const omega = Math.sqrt(stiffness);
  return { duration, omega, zeta: damping / (2 * omega) };
};

const SPRING_BOX = spring(0.72, 161.1, 19.8); // position and size
const SPRING_SHIFT = spring(0.6, 209.75, 24.62); // drift toward the pointer
const SPRING_TILT = spring(0.45, 350.68, 35.21); // 3D tilt
const SHIFT_MAX = 12; // px, furthest drift; sideways only (up and down read as wobble)
const LEAVE_WAIT_MS = 150; // grace period, so crossing between names never flickers

const clampUnit = (n: number) => Math.min(1, Math.max(0, n));

/** Progress of an underdamped spring released from rest: 0 to 1, briefly past 1. */
const springProgress = (seconds: number, { duration, omega, zeta }: Spring) => {
  if (seconds >= duration) return 1;
  const t = Math.max(0, seconds);
  const damped = omega * Math.sqrt(1 - zeta * zeta);
  return (
    1 -
    Math.exp(-zeta * omega * t) *
      (Math.cos(damped * t) + ((zeta * omega) / damped) * Math.sin(damped * t))
  );
};

/** Pointer drift grows faster near the edges of a name than around its centre. */
const edgeBias = (n: number) => Math.sign(n) * (1 - Math.sqrt(1 - Math.abs(n)));

/** Mouse, or a pen hovering above the screen. Touch never moves the surface. */
const isHoverPointer = (event: PointerEvent) =>
  event.pointerType === 'mouse' || (event.pointerType === 'pen' && event.buttons === 0);

/** Wires up one `.pill-group`: creates its surface and makes it follow the `.pill` links inside. */
export const initGlide = (container: HTMLElement): void => {
  const pills = [...container.querySelectorAll<HTMLElement>('.pill')];
  if (!pills.length) return;

  const layer = document.createElement('span');
  const surface = document.createElement('span');
  layer.className = 'glide';
  layer.setAttribute('aria-hidden', 'true');
  surface.className = 'glide__surface';
  layer.append(surface);
  container.prepend(layer);

  const values: Record<ValueKey, number> = {
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    x: 0,
    rotateX: 0,
    rotateY: 0,
  };
  const tracks = new Map<ValueKey, Track>();
  let frame = 0;
  let activePill: HTMLElement | null = null;
  let leaveTimer = 0;

  /* The surface is for hovering pointers. With reduced motion it still appears, but stays put. */
  const isEnabled = () => hoverCapable.matches;
  const isStill = () => reducedMotion.matches;

  const sample = (track: Track, now: number) =>
    track.from + (track.to - track.from) * springProgress((now - track.start) / 1000, track.spring);

  const paint = () => {
    const { style } = surface;
    style.left = `${values.left}px`;
    style.top = `${values.top}px`;
    style.width = `${values.width}px`;
    style.height = `${values.height}px`;
    style.transform = `translateX(${values.x}px) rotateX(${values.rotateX}deg) rotateY(${values.rotateY}deg)`;
  };

  /* Runs only while something is moving, then stops. */
  const tick = (now: number) => {
    frame = 0;
    for (const [key, track] of tracks) {
      if (now - track.start >= track.spring.duration * 1000) {
        values[key] = track.to;
        tracks.delete(key);
      } else {
        values[key] = sample(track, now);
      }
    }
    paint();
    if (tracks.size) frame = requestAnimationFrame(tick);
  };

  /* Aim a value at a new target. It restarts from where it is now, at rest: velocity is not
     carried over. */
  const springTo = (key: ValueKey, to: number, config: Spring) => {
    const current = tracks.get(key);
    if ((current ? current.to : values[key]) === to) return;
    const now = performance.now();
    if (current) values[key] = sample(current, now);
    tracks.set(key, { from: values[key], to, start: now, spring: config });
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const setNow = (key: ValueKey, to: number) => {
    tracks.delete(key);
    values[key] = to;
  };

  const drift = (x: number, rotateX: number, rotateY: number) => {
    if (isStill()) return;
    springTo('x', x, SPRING_SHIFT);
    springTo('rotateX', rotateX, SPRING_TILT);
    springTo('rotateY', rotateY, SPRING_TILT);
  };

  /* Ease back to rest: no drift, no tilt. */
  const settle = () => drift(0, 0, 0);

  /* Drop any drift and tilt at once. */
  const centre = () => {
    for (const key of POSE_KEYS) setNow(key, 0);
  };

  /* The padded box around a name, in viewport coordinates. It belongs to the link's ::after,
     which script cannot measure directly, so it is the link's box grown by that element's insets. */
  const paddedBox = (pill: HTMLElement): Box => {
    const box = pill.getBoundingClientRect();
    const inset = getComputedStyle(pill, '::after');
    const [top, right, bottom, left] = [inset.top, inset.right, inset.bottom, inset.left].map(
      (length) => parseFloat(length) || 0,
    );
    return {
      left: box.left + left,
      top: box.top + top,
      width: box.width - left - right,
      height: box.height - top - bottom,
    };
  };

  /* Match the surface to a name. `instantly` places it without travelling. */
  const moveTo = (pill: HTMLElement, instantly: boolean) => {
    const target = paddedBox(pill);
    const origin = layer.getBoundingClientRect();
    target.left -= origin.left;
    target.top -= origin.top;
    for (const key of BOX_KEYS) {
      if (instantly) setNow(key, target[key]);
      else springTo(key, target[key], SPRING_BOX);
    }
    if (instantly) {
      centre();
      paint();
    }
  };

  const show = (pill: HTMLElement) => {
    window.clearTimeout(leaveTimer);
    if (pill === activePill) return;
    /* A fully faded surface is placed straight onto the name; a visible one glides from where it is. */
    const isHidden = Number(getComputedStyle(surface).opacity) < 0.01;
    activePill = pill;
    moveTo(pill, isHidden || isStill());
    surface.classList.add('is-visible');
  };

  const hide = () => {
    activePill = null;
    surface.classList.remove('is-visible');
    settle();
  };

  /* Lean and drift the surface toward the pointer's position inside the active name. */
  const followPointer = (event: PointerEvent) => {
    if (!activePill || isStill()) return;
    const box = paddedBox(activePill);
    const u = clampUnit((event.clientX - box.left) / box.width);
    const v = clampUnit((event.clientY - box.top) / box.height);
    const x = 2 * u - 1;
    const y = 2 * v - 1;
    const maxTilt = Math.min(1.6, 0.7 + 0.18 * Math.max(1, box.width / box.height));
    surface.style.transformOrigin = `${30 + 40 * u}% ${30 + 40 * v}%`;
    drift(SHIFT_MAX * edgeBias(x), -y * maxTilt, 0.8 * x);
  };

  /* A project's GitHub mark is a second trigger for the name beside it. */
  const marks = new Map(
    pills.map((pill) => [
      pill,
      pill.closest('.project')?.querySelector<HTMLElement>('.project__mark') ?? null,
    ]),
  );

  const isWanted = (pill: HTMLElement) =>
    pill.matches(':hover, :focus-visible') || Boolean(marks.get(pill)?.matches(':hover'));

  /* After a short wait, look at where the pointer and the keyboard are by then: stay, move to a
     name that is still wanted, or hide. The check is for the whole group, never for the one name
     that started the wait, so a pointer leaving one name and focus leaving another cannot
     cancel each other and leave the surface behind. */
  const release = () => {
    window.clearTimeout(leaveTimer);
    leaveTimer = window.setTimeout(() => {
      if (!activePill || isWanted(activePill)) return;
      const next = pills.find(isWanted);
      if (next) {
        show(next);
        settle();
      } else {
        hide();
      }
    }, LEAVE_WAIT_MS);
  };

  for (const pill of pills) {
    const mark = marks.get(pill);

    pill.addEventListener('pointerenter', (event) => {
      if (!isEnabled() || !isHoverPointer(event)) return;
      show(pill);
      followPointer(event);
    });
    pill.addEventListener(
      'pointermove',
      (event) => {
        if (pill === activePill && isHoverPointer(event)) followPointer(event);
      },
      { passive: true },
    );
    pill.addEventListener('pointerleave', release);

    /* Keyboard focus gets the same surface, resting centred. */
    pill.addEventListener('focus', () => {
      if (!isEnabled() || !pill.matches(':focus-visible')) return;
      show(pill);
      settle();
    });
    pill.addEventListener('blur', release);

    /* On the mark the pointer is outside the name, so the surface rests centred instead of
       following. */
    mark?.addEventListener('pointerenter', (event) => {
      if (!isEnabled() || !isHoverPointer(event)) return;
      show(pill);
      settle();
    });
    mark?.addEventListener('pointerleave', release);
  }

  const remeasure = () => {
    if (activePill) moveTo(activePill, isStill());
  };

  /* When the pointer type or the motion setting changes, start again from a hidden surface at rest. */
  const reset = () => {
    window.clearTimeout(leaveTimer);
    cancelAnimationFrame(frame);
    frame = 0;
    tracks.clear();
    centre();
    activePill = null;
    surface.classList.remove('is-visible');
  };

  hoverCapable.addEventListener('change', reset);
  reducedMotion.addEventListener('change', reset);
  window.addEventListener('resize', remeasure, { passive: true });
  document.fonts?.ready.then(remeasure);
};

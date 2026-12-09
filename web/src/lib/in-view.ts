/**
 * Calls `callback` once, as soon as `element` reaches the viewport.
 *
 * Uses IntersectionObserver as the source of truth, because the browser fires
 * it on the first frame after observation — after a reload with a restored
 * scroll position, after a hash jump, and on every scroll — without waiting on
 * a timer. A scroll listener stays attached as a backup so a block can never
 * stay hidden because an observer was quiet.
 *
 * Returns a function that cancels the subscription.
 */

interface PendingElement {
  element: Element;
  reveal: () => void;
}

const pending = new Set<PendingElement>();
let listening = false;
let observer: IntersectionObserver | null = null;

/** Distance inside the viewport at which a block counts as reached. */
const ENTRY_OFFSET = 40;

function stopListening() {
  observer?.disconnect();
  observer = null;
  window.removeEventListener("scroll", check);
  window.removeEventListener("resize", check);
  window.removeEventListener("pageshow", check);
  document.removeEventListener("visibilitychange", check);
  listening = false;
}

function check() {
  const viewportHeight = window.innerHeight;

  pending.forEach((entry) => {
    const rect = entry.element.getBoundingClientRect();
    // Anything at or above the entry line counts: a block the reader has
    // already scrolled past (a fast wheel flick, a restored position, a hash
    // jump) must never stay hidden behind them.
    if (rect.top < viewportHeight - ENTRY_OFFSET) {
      entry.reveal();
    }
  });

  if (pending.size === 0) stopListening();
}

function startListening() {
  if (listening) return;
  listening = true;

  observer ??= new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        pending.forEach((candidate) => {
          if (candidate.element === entry.target) candidate.reveal();
        });
      });
      if (pending.size === 0) stopListening();
    },
    { rootMargin: `0px 0px -${ENTRY_OFFSET}px 0px` },
  );

  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("resize", check);
  window.addEventListener("pageshow", check);
  document.addEventListener("visibilitychange", check);
}

export function onEnterView(
  element: Element,
  callback: () => void,
): () => void {
  const entry: PendingElement = {
    element,
    reveal: () => {
      callback();
      cleanup();
    },
  };

  function cleanup() {
    observer?.unobserve(element);
    pending.delete(entry);
    if (pending.size === 0) stopListening();
  }

  pending.add(entry);
  startListening();
  observer?.observe(element);
  check();

  return cleanup;
}

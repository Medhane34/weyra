interface PendingElement {
  element: Element;
  reveal: () => void;
}

const pending = new Set<PendingElement>();
let timer = 0;
let listening = false;

/** Distance inside the viewport at which a block counts as reached. */
const ENTRY_OFFSET = 40;

function stopListening() {
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  document.removeEventListener("visibilitychange", schedule);
  listening = false;
}

function run() {
  timer = 0;
  const viewportHeight = window.innerHeight;

  pending.forEach((entry) => {
    const rect = entry.element.getBoundingClientRect();
    if (rect.top < viewportHeight - ENTRY_OFFSET && rect.bottom > 0) {
      pending.delete(entry);
      entry.reveal();
    }
  });

  if (pending.size === 0) stopListening();
}

function schedule() {
  if (timer) return;
  timer = window.setTimeout(run, 60);
}

function startListening() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  document.addEventListener("visibilitychange", schedule);
}

/**
 * Calls `callback` once, as soon as `element` reaches the viewport.
 *
 * Deliberately not IntersectionObserver: the callback has to land on the first
 * scroll that brings the block into view, including after a tab regains focus,
 * and content must never stay hidden because an observer was quiet.
 *
 * Returns a function that cancels the subscription.
 */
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

  const cleanup = () => {
    pending.delete(entry);
    if (pending.size === 0) stopListening();
  };

  pending.add(entry);
  startListening();
  schedule();

  return cleanup;
}

// "Try again in 42s" after a 429 or 503. A module-level store, so the wait is
// shown on every role button (home, /demo, the expired dialog, the menu), not
// only on the one that was clicked.
const listeners = new Set<() => void>();
let endsAt = 0;
let secondsLeft = 0;
let timerId: ReturnType<typeof setInterval> | null = null;

const update = () => {
  const next = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));

  if (next !== secondsLeft) {
    secondsLeft = next;
    listeners.forEach((listener) => listener());
  }

  if (next === 0 && timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
};

export const startDemoCooldown = (seconds: number) => {
  endsAt = Date.now() + seconds * 1000;
  update();

  if (secondsLeft > 0 && timerId === null) {
    timerId = setInterval(update, 1000);
  }
};

export const getDemoCooldownSeconds = () => secondsLeft;

export const subscribeToDemoCooldown = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

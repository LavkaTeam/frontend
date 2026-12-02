// The expiry of a sandbox is a server time, but the visitor's clock decides
// when "Your demo has ended" opens. A clock that is wrong by hours would end
// the demo early (or never), so the difference to the server is remembered.
//
// The server time comes from `demo.createdAt` of a session that was created a
// moment ago: the `Date` header cannot be read across origins unless the
// backend exposes it. Kept in localStorage: it describes the device, not a
// sandbox, so it also serves a new tab and the next sandbox.
const KEY = 'b2bar:demo:clock-offset';

// Further than a week apart is not a clock problem but a bad value.
const MAX_OFFSET_MS = 7 * 24 * 60 * 60 * 1000;

export const computeClockOffset = (serverTime: string, clientNow: number) => {
  const offset = new Date(serverTime).getTime() - clientNow;

  return Number.isFinite(offset) && Math.abs(offset) <= MAX_OFFSET_MS
    ? offset
    : 0;
};

export const saveClockOffset = (serverTime: string, clientNow = Date.now()) => {
  try {
    localStorage.setItem(KEY, String(computeClockOffset(serverTime, clientNow)));
  } catch {
    // Without it the visitor's own clock is used.
  }
};

export const readClockOffset = () => {
  try {
    const offset = Number(localStorage.getItem(KEY));

    return Number.isFinite(offset) ? offset : 0;
  } catch {
    return 0;
  }
};

// The time of the server, as far as the visitor's clock can tell.
export const serverNow = () => Date.now() + readClockOffset();

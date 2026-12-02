// One lock for every place that can start, switch, reset or end a sandbox (the
// role cards, the expired dialog, the menu, the header). They are separate
// component instances, and the server counts create and reset against one
// per-IP limit, so a second click anywhere must not send a second request.
// It is released when the request settles, not by a render: a double click
// fires both clicks before React shows the busy state.
let locked = false;

export const tryLockDemoSession = () => {
  if (locked) return false;

  locked = true;

  return true;
};

export const releaseDemoSession = () => {
  locked = false;
};

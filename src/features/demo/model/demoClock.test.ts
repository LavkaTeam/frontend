import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  computeClockOffset,
  readClockOffset,
  saveClockOffset,
  serverNow,
} from './demoClock';

const stubStorage = () => {
  const data = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  });
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('computeClockOffset', () => {
  it('is the server time minus the visitor clock', () => {
    const client = Date.parse('2026-12-02T10:00:00Z');

    expect(computeClockOffset('2026-12-02T12:00:00Z', client)).toBe(
      2 * 60 * 60 * 1000,
    );
    expect(computeClockOffset('2026-12-02T09:30:00Z', client)).toBe(
      -30 * 60 * 1000,
    );
  });

  it('ignores a value that is not a time or is absurdly far away', () => {
    const client = Date.parse('2026-12-02T10:00:00Z');

    expect(computeClockOffset('not a date', client)).toBe(0);
    expect(computeClockOffset('2030-01-01T00:00:00Z', client)).toBe(0);
  });
});

describe('server time', () => {
  it('shifts the visitor clock by the saved offset', () => {
    stubStorage();
    vi.useFakeTimers();
    // The visitor's clock runs two hours ahead of the server.
    vi.setSystemTime(new Date('2026-12-02T12:00:00Z'));
    saveClockOffset('2026-12-02T10:00:00Z');

    expect(readClockOffset()).toBe(-2 * 60 * 60 * 1000);
    expect(new Date(serverNow()).toISOString()).toBe('2026-12-02T10:00:00.000Z');
  });

  it('falls back to the visitor clock when nothing is saved or storage fails', () => {
    stubStorage();
    expect(readClockOffset()).toBe(0);

    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked');
      },
    });
    expect(readClockOffset()).toBe(0);
  });
});

import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";
import { debounce } from "./utils";

describe("utils", () => {
  describe("debounce(func, durationMs)", () => {
    beforeAll(() => {
      vi.useFakeTimers();
    });

    afterAll(() => {
      vi.useRealTimers();
    });

    test("executes func", () => {
      const func = vi.fn(() => {});
      const durationMs = 100;

      const debouncedFn = debounce(func, durationMs);
      debouncedFn();

      vi.advanceTimersByTime(1);
      expect(func).not.toHaveBeenCalled();

      vi.advanceTimersByTime(durationMs - 1);
      expect(func).toHaveBeenCalledTimes(1);
    });

    test("executes latest func once when called multiple times for some duration", () => {
      const func = vi.fn((n) => n);
      const durationMs = 100;
      const debouncedFn = debounce(func, durationMs);

      debouncedFn(1);
      vi.advanceTimersByTime(durationMs - 1);
      debouncedFn(2);
      vi.advanceTimersByTime(durationMs - 1);
      debouncedFn(3);
      vi.advanceTimersByTime(durationMs - 1);

      expect(func).not.toHaveBeenCalled();

      vi.advanceTimersByTime(durationMs);
      expect(func).toHaveBeenCalledTimes(1);
      expect(func).toHaveBeenCalledWith(3);
    });

    test("executes latest func once when called multiple times after some duration", () => {
      const func = vi.fn((n) => n);
      const durationMs = 100;
      const debouncedFn = debounce(func, durationMs);

      debouncedFn(1);
      vi.advanceTimersByTime(durationMs + 1);
      debouncedFn(2);
      vi.advanceTimersByTime(durationMs + 1);
      debouncedFn(3);
      vi.advanceTimersByTime(durationMs + 1);

      expect(func).toHaveBeenCalledTimes(3);
      expect(func).toHaveBeenCalledWith(3);
    });
  });
});

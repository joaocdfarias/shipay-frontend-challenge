import { act, renderHook } from "@testing-library/react";
import useDebounce from "../use-debounce";

describe("useDebounce", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("should update the value after the specified delay", () => {
    vi.useFakeTimers();

    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: "pi", delay: 300 } }
    );

    expect(result.current).toBe("pi");

    rerender({ value: "pix", delay: 300 });
    expect(result.current).toBe("pi");

    act(() => {
      vi.advanceTimersByTime(299);
    });
    expect(result.current).toBe("pi");

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current).toBe("pix");
  });
});
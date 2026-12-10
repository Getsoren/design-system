import { fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ScrollFadeRow from "@/components/Layout/ScrollFadeRow/ScrollFadeRow";

describe("Test <ScrollFadeRow/>", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe = vi.fn();
        disconnect = vi.fn();
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders its items on one line", () => {
    const { getByTestId, getByText } = render(
      <ScrollFadeRow data-testid="row">
        <span>First</span>
        <span>Second</span>
      </ScrollFadeRow>,
    );
    const style = getComputedStyle(getByTestId("row"));

    expect(getByText("First")).toBeInTheDocument();
    expect(style.display).toBe("flex");
    expect(style.overflowX).toBe("auto");
  });

  it("scrolls sideways under a vertical wheel", () => {
    const { getByTestId } = render(<ScrollFadeRow data-testid="row" />);
    const row = getByTestId("row");
    const scrollBy = vi.fn();
    row.scrollBy = scrollBy;

    fireEvent.wheel(row, { deltaX: 0, deltaY: 40 });

    expect(scrollBy).toHaveBeenCalledWith({ left: 40 });
  });

  it("leaves a horizontal wheel to the browser", () => {
    const { getByTestId } = render(<ScrollFadeRow data-testid="row" />);
    const row = getByTestId("row");
    const scrollBy = vi.fn();
    row.scrollBy = scrollBy;

    fireEvent.wheel(row, { deltaX: 40, deltaY: 10 });

    expect(scrollBy).not.toHaveBeenCalled();
  });
});

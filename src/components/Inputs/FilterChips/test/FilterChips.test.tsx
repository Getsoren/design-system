import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import FilterChips from "@/components/Inputs/FilterChips/FilterChips";

const OPTIONS = [
  { count: 4, id: "loxam", label: "Loxam" },
  { count: 0, id: "kiloutou", label: "Kiloutou" },
];

describe("Test <FilterChips/>", () => {
  it("renders a chip per value, with its count", () => {
    const { getAllByRole } = render(<FilterChips options={OPTIONS} value={[]} onToggle={vi.fn()} />);
    const chips = getAllByRole("button");

    expect(chips).toHaveLength(2);
    expect(chips[0]).toHaveTextContent("Loxam4");
  });

  it("toggles the value of the chip clicked", () => {
    const onToggle = vi.fn();
    const { getByText } = render(<FilterChips options={OPTIONS} value={[]} onToggle={onToggle} />);

    fireEvent.click(getByText("Loxam"));

    expect(onToggle).toHaveBeenCalledWith("loxam");
  });

  it("disables a value with nothing left, unless chosen", () => {
    const { getByText, rerender } = render(<FilterChips options={OPTIONS} value={[]} onToggle={vi.fn()} />);

    expect(getByText("Kiloutou").closest(".MuiChip-root")).toHaveClass("Mui-disabled");

    rerender(<FilterChips options={OPTIONS} value={["kiloutou"]} onToggle={vi.fn()} />);

    expect(getByText("Kiloutou").closest(".MuiChip-root")).not.toHaveClass("Mui-disabled");
  });

  it("offers a single value only once chosen", () => {
    const { container, getByText, rerender } = render(<FilterChips options={[OPTIONS[0]]} value={[]} onToggle={vi.fn()} />);

    expect(container).toBeEmptyDOMElement();

    rerender(<FilterChips options={[OPTIONS[0]]} value={["loxam"]} onToggle={vi.fn()} />);

    expect(getByText("Loxam")).toBeInTheDocument();
  });

  it("leads the label with its picture", () => {
    const { getByTestId } = render(
      <FilterChips options={[{ ...OPTIONS[0], picture: <img alt="" data-testid="logo" /> }, OPTIONS[1]]} value={[]} onToggle={vi.fn()} />,
    );

    expect(getByTestId("logo")).toBeInTheDocument();
  });
});

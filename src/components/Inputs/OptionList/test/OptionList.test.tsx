import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import OptionList from "../OptionList";

const ITEMS = [
  { id: "a", label: "Alpha" },
  { id: "b", label: "Bravo" },
  { code: "C_01", id: "c", label: "Charlie", trailing: "Yesterday" },
  { id: "d", label: "Delta" },
];

describe("Test <OptionList/>", () => {
  it("reports the tapped row and tells which one is selected", () => {
    const onSelect = vi.fn();
    const { getByRole } = render(<OptionList items={ITEMS} selectedId="b" onSelect={onSelect} />);

    expect(getByRole("button", { name: "Bravo" })).toHaveAttribute("aria-pressed", "true");
    expect(getByRole("button", { name: "Alpha" })).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(getByRole("button", { name: "Alpha" }));

    expect(onSelect).toHaveBeenCalledWith("a");
  });

  it("shows every row without a collapsed count", () => {
    const { getAllByRole } = render(<OptionList items={ITEMS} onSelect={vi.fn()} />);

    expect(getAllByRole("button")).toHaveLength(4);
  });

  it("keeps the rows past the collapsed count behind the more link", () => {
    const { getByRole, queryByRole, queryByText } = render(
      <OptionList
        items={ITEMS}
        collapsedCount={2}
        moreLabel="See more"
        slotProps={{ more: { "data-testid": "more" } }}
        onSelect={vi.fn()}
      />,
    );

    expect(queryByText("Charlie")).not.toBeInTheDocument();
    expect(getByRole("button", { name: "See more" })).toHaveAttribute("data-testid", "more");

    fireEvent.click(getByRole("button", { name: "See more" }));

    expect(queryByText("Charlie")).toBeInTheDocument();
    expect(queryByText("Delta")).toBeInTheDocument();
    expect(queryByRole("button", { name: "See more" })).not.toBeInTheDocument();
  });

  it("offers no more link when every row fits", () => {
    const { queryByRole } = render(<OptionList items={ITEMS} collapsedCount={4} moreLabel="See more" onSelect={vi.fn()} />);

    expect(queryByRole("button", { name: "See more" })).not.toBeInTheDocument();
  });

  it("draws the code, the leading visual and what trails the label", () => {
    const { getByText, getByTestId } = render(
      <OptionList items={[{ ...ITEMS[2], "data-testid": "row", leading: <span data-testid="thumb" /> }]} onSelect={vi.fn()} />,
    );

    expect(getByTestId("row")).toContainElement(getByTestId("thumb"));
    expect(getByText("C_01")).toBeInTheDocument();
    expect(getByText("Yesterday")).toBeInTheDocument();
  });
});

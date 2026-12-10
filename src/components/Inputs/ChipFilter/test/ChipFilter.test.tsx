import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ChipFilter from "@/components/Inputs/ChipFilter/ChipFilter";

describe("Test <ChipFilter/>", () => {
  it("shows its count after the label", () => {
    const { getByRole } = render(<ChipFilter label="Loxam" count={12} checked={false} />);

    expect(getByRole("button")).toHaveTextContent("Loxam12");
  });

  it("shows the label alone without a count", () => {
    const { getByRole } = render(<ChipFilter label="Loxam" checked={false} />);

    expect(getByRole("button")).toHaveTextContent(/^Loxam$/);
  });

  it("toggles on click, its count included", () => {
    const onCheckedChange = vi.fn();
    const { getByText } = render(<ChipFilter label="Loxam" count={12} checked={false} onCheckedChange={onCheckedChange} />);

    fireEvent.click(getByText("12"));

    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
});

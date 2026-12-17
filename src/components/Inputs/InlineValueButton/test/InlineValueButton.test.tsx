import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import InlineValueButton from "@/components/Inputs/InlineValueButton/InlineValueButton";

describe("Test <InlineValueButton/>", () => {
  it("shows its value and opens what changes it on a click", () => {
    const onClick = vi.fn();
    render(<InlineValueButton onClick={onClick}>Mon 7 Dec</InlineValueButton>);

    fireEvent.click(screen.getByRole("button", { name: "Mon 7 Dec" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("says whether what changes it is open", () => {
    const { rerender } = render(<InlineValueButton>Mon 7 Dec</InlineValueButton>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false");

    rerender(<InlineValueButton open>Mon 7 Dec</InlineValueButton>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "true");
  });
});

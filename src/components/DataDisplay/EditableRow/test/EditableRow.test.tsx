import { ThemeProvider } from "@mui/material/styles";
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import EditableRow from "@/components/DataDisplay/EditableRow/EditableRow";
import CalendarIcon from "@/components/DataDisplay/Icons/LineIcons/CalendarIcon";
import { lightTheme } from "@/config/theme";

describe("Test <EditableRow/>", () => {
  it("renders a read-only value without a button", () => {
    const { getByText, queryByRole } = render(<EditableRow icon={CalendarIcon}>12/03/2026</EditableRow>);

    expect(getByText("12/03/2026")).toBeInTheDocument();
    expect(queryByRole("button")).not.toBeInTheDocument();
  });

  it("edits the value from anywhere on the row", () => {
    const onEdit = vi.fn();
    const { getByRole } = render(
      <EditableRow icon={CalendarIcon} label="Date" onEdit={onEdit}>
        12/03/2026
      </EditableRow>,
    );

    fireEvent.click(getByRole("button", { name: /Date/ }));

    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it("keeps the label for screen readers unless shown", () => {
    const { getByText, rerender } = render(<EditableRow label="Rain">Yes</EditableRow>);

    expect(getComputedStyle(getByText("Rain")).position).toBe("absolute");
    // A pixel, not the whole of its container, which would then scroll
    expect(getComputedStyle(getByText("Rain")).width).toBe("1px");

    rerender(
      <EditableRow label="Rain" showLabel>
        Yes
      </EditableRow>,
    );

    expect(getComputedStyle(getByText("Rain")).position).not.toBe("absolute");
  });

  it("says what is missing in the warning colour", () => {
    const probe = document.createElement("div");
    probe.style.color = lightTheme.palette.warning.dark;
    const { getByTestId } = render(
      <ThemeProvider theme={lightTheme}>
        <EditableRow missing onEdit={vi.fn()} data-testid="row">
          Add a date
        </EditableRow>
      </ThemeProvider>,
    );

    expect(getComputedStyle(getByTestId("row")).color).toBe(probe.style.color);
  });

  it("renders its action beside the value", () => {
    const { getByRole } = render(
      <EditableRow
        action={
          <button type="button" onClick={vi.fn()}>
            Save
          </button>
        }
      >
        Typed value
      </EditableRow>,
    );

    expect(getByRole("button", { name: "Save" })).toBeInTheDocument();
  });
});

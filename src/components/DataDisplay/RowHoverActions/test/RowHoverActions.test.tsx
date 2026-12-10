import { Box } from "@mui/material";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RowHoverActions, { SHOW_ROW_HOVER_ACTIONS_SX } from "@/components/DataDisplay/RowHoverActions/RowHoverActions";

describe("Test <RowHoverActions/>", () => {
  it("renders its actions hidden over the row's end", () => {
    const { getByRole } = render(
      <Box sx={{ ...SHOW_ROW_HOVER_ACTIONS_SX, position: "relative" }}>
        Row
        <RowHoverActions>
          <button type="button">Open</button>
        </RowHoverActions>
      </Box>,
    );
    const style = getComputedStyle(getByRole("button", { name: "Open" }).parentElement as HTMLElement);

    expect(style.opacity).toBe("0");
    expect(style.pointerEvents).toBe("none");
    expect(style.position).toBe("absolute");
    expect(style.right).toBe("0px");
  });

  it("shows them under the row's hover and keyboard focus", () => {
    const [selector] = Object.keys(SHOW_ROW_HOVER_ACTIONS_SX);

    expect(selector).toContain("&:hover .RowHoverActions-root");
    expect(selector).toContain("&:focus-visible .RowHoverActions-root");
    expect(selector).toContain("&:has(:focus-visible) .RowHoverActions-root");
  });
});

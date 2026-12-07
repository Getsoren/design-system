import { Dialog, DialogContent } from "@mui/material";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ThemeProvider from "@/context/Theme/ThemeProvider";

const overlayOf = (elevation?: number) => {
  const { baseElement } = render(
    <ThemeProvider theme="dark">
      <Dialog open slotProps={elevation ? { paper: { elevation } } : undefined}>
        <DialogContent>Content</DialogContent>
      </Dialog>
    </ThemeProvider>,
  );
  const content = baseElement.querySelector(".MuiDialogContent-root");

  // What the dialog's content inherits, and hands down to what takes the surface's tint
  return content ? getComputedStyle(content).getPropertyValue("--Paper-overlay") : undefined;
};

describe("Test <Dialog/>", () => {
  it("hands no lightening down to its content when it is flat, in dark mode", () => {
    expect(overlayOf()).toBe("none");
  });

  it("leaves the lightening of the elevation it is given to its content", () => {
    expect(overlayOf(8)).not.toBe("none");
  });
});

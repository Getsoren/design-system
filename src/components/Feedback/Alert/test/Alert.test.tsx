import { Alert, IconButton, Link } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { darkTheme, lightTheme } from "@/config/theme";

/**
 * The colour as the browser serializes it, e.g. "#1E1E1E" → "rgb(30, 30, 30)"
 */
const computed = (color: string) => {
  const probe = document.createElement("div");
  probe.style.color = color;

  return probe.style.color;
};

describe("Test <Alert/>", () => {
  it.each(["info", "success", "warning", "error"] as const)("draws the icon of a light standard %s alert in its dark tone", (severity) => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <Alert severity={severity}>Message</Alert>
      </ThemeProvider>,
    );

    expect(getComputedStyle(container.querySelector(".MuiAlert-icon") as HTMLElement).color).toBe(
      computed(lightTheme.palette[severity].dark),
    );
  });

  it("keeps the main tone on the dark theme", () => {
    const { container } = render(
      <ThemeProvider theme={darkTheme}>
        <Alert severity="info">Message</Alert>
      </ThemeProvider>,
    );

    expect(getComputedStyle(container.querySelector(".MuiAlert-icon") as HTMLElement).color).toBe(computed(darkTheme.palette.info.main));
  });

  it("keeps the icon of a filled alert as MUI draws it", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <Alert severity="info" variant="filled">
          Message
        </Alert>
      </ThemeProvider>,
    );

    expect(getComputedStyle(container.querySelector(".MuiAlert-icon") as HTMLElement).color).not.toBe(
      computed(lightTheme.palette.info.dark),
    );
  });

  it("puts a text action on the message's line, as far from the edge as the icon", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <Alert severity="info" action={<Link component="button">Details</Link>}>
          Message
        </Alert>
      </ThemeProvider>,
    );
    const style = getComputedStyle(container.querySelector(".MuiAlert-action") as HTMLElement);

    expect(style.marginRight).toBe("0px");
    expect(style.paddingTop).toBe("8px");
  });

  it("keeps MUI's offsets around a button action", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <Alert severity="info" action={<IconButton size="small">x</IconButton>}>
          Message
        </Alert>
      </ThemeProvider>,
    );
    const style = getComputedStyle(container.querySelector(".MuiAlert-action") as HTMLElement);

    expect(style.marginRight).toBe("-8px");
    expect(style.paddingTop).toBe("4px");
  });
});

import { Button, ButtonBase, ButtonBaseActions, IconButton, MenuItem } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { act, render } from "@testing-library/react";
import { createRef, ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { lightTheme } from "@/config/theme";

/**
 * Renders the button focused as by the keyboard, and returns its computed style
 */
const focusVisibleStyle = (renderButton: (action: ReturnType<typeof createRef<ButtonBaseActions>>) => ReactElement) => {
  const action = createRef<ButtonBaseActions>();
  const { container } = render(<ThemeProvider theme={lightTheme}>{renderButton(action)}</ThemeProvider>);
  const button = container.querySelector(".MuiButtonBase-root") as HTMLElement;

  act(() => {
    button.focus();
    action.current?.focusVisible();
  });

  expect(button).toHaveClass("Mui-focusVisible");

  return getComputedStyle(button);
};

describe("ButtonBase focus ring", () => {
  it("rings a bare ButtonBase under the keyboard's focus", () => {
    const style = focusVisibleStyle((action) => <ButtonBase action={action}>Open</ButtonBase>);

    expect(style.outline).toBe(`2px solid ${lightTheme.palette.primary.main}`);
    expect(style.outlineOffset).toBe("2px");
  });

  it("leaves a ButtonBase at rest without a ring", () => {
    const { getByRole } = render(
      <ThemeProvider theme={lightTheme}>
        <ButtonBase>Open</ButtonBase>
      </ThemeProvider>,
    );

    expect(getComputedStyle(getByRole("button")).outline).not.toContain("solid");
  });

  it.each([
    ["Button", (action: ReturnType<typeof createRef<ButtonBaseActions>>) => <Button action={action}>Open</Button>],
    [
      "IconButton without its focus ripple",
      (action: ReturnType<typeof createRef<ButtonBaseActions>>) => (
        <IconButton action={action} disableFocusRipple>
          x
        </IconButton>
      ),
    ],
    ["MenuItem", (action: ReturnType<typeof createRef<ButtonBaseActions>>) => <MenuItem action={action}>Open</MenuItem>],
  ])("keeps the focus state of a %s", (_, renderButton) => {
    expect(focusVisibleStyle(renderButton).outline).not.toContain("solid");
  });
});

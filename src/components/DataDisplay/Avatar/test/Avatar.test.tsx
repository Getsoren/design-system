import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Avatar from "@/components/DataDisplay/Avatar/Avatar";
import pxToRem from "@/utils/pxToRem";

describe("Test <Avatar/>", () => {
  it("draws an xSmall disc of 16 px with its initials shrunk to fit", () => {
    const { getByText } = render(<Avatar size="xSmall">A</Avatar>);
    const style = getComputedStyle(getByText("A"));

    expect(style.width).toBe("16px");
    expect(style.height).toBe("16px");
    expect(style.fontSize).toBe(pxToRem(9));
  });

  it("lowers xSmall initials by a pixel, to the disc's centre, but not a picture", () => {
    const { getByText, container } = render(
      <>
        <Avatar size="xSmall">A</Avatar>
        <Avatar size="xSmall" src="logo.png" alt="Logo" />
      </>,
    );
    const [, picture] = container.querySelectorAll(".MuiAvatar-root");

    expect(getComputedStyle(getByText("A")).paddingTop).toBe("1px");
    expect(getComputedStyle(picture).paddingTop).not.toBe("1px");
  });

  it("keeps the theme's initials size on the other sizes", () => {
    const { getByText } = render(<Avatar size="small">A</Avatar>);
    const style = getComputedStyle(getByText("A"));

    expect(style.width).toBe("24px");
    expect(style.fontSize).not.toBe(pxToRem(9));
  });

  it("lets its sx win over the size", () => {
    const { getByText } = render(
      <Avatar size="xSmall" sx={{ fontSize: 12 }}>
        A
      </Avatar>,
    );

    expect(getComputedStyle(getByText("A")).fontSize).toBe("12px");
  });
});

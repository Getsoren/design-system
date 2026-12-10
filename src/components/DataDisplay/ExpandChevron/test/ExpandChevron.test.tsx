import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ExpandChevron from "@/components/DataDisplay/ExpandChevron/ExpandChevron";

describe("Test <ExpandChevron/>", () => {
  it("points down while closed", () => {
    const { container } = render(<ExpandChevron expanded={false} />);

    expect(getComputedStyle(container.querySelector("svg") as SVGElement).transform).toBe("rotate(0deg)");
  });

  it("turns up once open", () => {
    const { container } = render(<ExpandChevron expanded />);

    expect(getComputedStyle(container.querySelector("svg") as SVGElement).transform).toBe("rotate(180deg)");
  });

  it("keeps the styles it is given", () => {
    const { container } = render(<ExpandChevron expanded sx={{ color: "rgb(255, 0, 0)" }} />);

    expect(getComputedStyle(container.querySelector("svg") as SVGElement).color).toBe("rgb(255, 0, 0)");
  });
});

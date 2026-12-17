import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import MobileAppPhone from "@/components/DataDisplay/MobileAppPhone/MobileAppPhone";

describe("<MobileAppPhone />", () => {
  it("draws the code it is given on the phone", () => {
    render(
      <MobileAppPhone>
        <img src="code.png" alt="" data-testid="code" />
      </MobileAppPhone>,
    );

    expect(screen.getByTestId("mobile-app-phone-code")).toContainElement(screen.getByTestId("code"));
  });

  it("draws the phone alone without a code", () => {
    const { container } = render(<MobileAppPhone />);

    expect(screen.queryByTestId("mobile-app-phone-code")).toBeNull();
    expect(container.querySelector("img")).toBeInTheDocument();
  });
});

import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ThemeProvider from "@/context/Theme/ThemeProvider";
import TextFieldSuggestions from "../TextFieldSuggestions";

const SUGGESTIONS = ["Rain", "Snow"];

describe("Test <TextFieldSuggestions/>", () => {
  it("offers its suggestions in the field and tells the one tapped", () => {
    const onSuggestionClick = vi.fn();
    const { getByLabelText, getByText } = render(
      <ThemeProvider theme="light">
        <TextFieldSuggestions label="Comment" suggestions={SUGGESTIONS} onSuggestionClick={onSuggestionClick} />
      </ThemeProvider>,
    );

    fireEvent.click(getByText("Snow"));

    expect(getByLabelText("Comment")).toBeInTheDocument();
    expect(onSuggestionClick).toHaveBeenCalledWith("Snow");
  });

  it("shows the picked suggestion as active, and only that one", () => {
    const { getByText } = render(
      <ThemeProvider theme="light">
        <TextFieldSuggestions label="Comment" suggestions={SUGGESTIONS} pickedSuggestion="Rain" />
      </ThemeProvider>,
    );

    expect(getByText("Rain").closest(".MuiChip-root")).toHaveClass("MuiChip-colorActive");
    expect(getByText("Snow").closest(".MuiChip-root")).not.toHaveClass("MuiChip-colorActive");
  });

  it("is a plain field without suggestions", () => {
    const { container, getByLabelText } = render(
      <ThemeProvider theme="light">
        <TextFieldSuggestions label="Comment" />
      </ThemeProvider>,
    );

    expect(getByLabelText("Comment")).toBeInTheDocument();
    expect(container.querySelector(".MuiChip-root")).toBeNull();
  });
});

import { Autocomplete, TextField } from "@mui/material";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AutocompletePanelList from "@/components/Inputs/AutocompletePanelList/AutocompletePanelList";

describe("Test <AutocompletePanelList/>", () => {
  it("shows the options in the panel around the search, styled as the popper it replaces", () => {
    render(
      <div data-testid="panel">
        <Autocomplete
          open
          options={["Roads", "Port"]}
          renderInput={(params) => <TextField {...params} />}
          slots={{ popper: AutocompletePanelList }}
          slotProps={{ popper: { sx: { marginTop: "7px" } } }}
        />
      </div>,
    );

    const list = screen.getByTestId("panel").querySelector(".MuiAutocomplete-popper");

    expect(list).toContainElement(screen.getByRole("listbox"));
    expect(list).toHaveStyle({ marginTop: "7px" });
  });
});

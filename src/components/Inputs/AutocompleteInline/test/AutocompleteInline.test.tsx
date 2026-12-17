import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AutocompleteInline, { type AutocompleteInlineOption } from "@/components/Inputs/AutocompleteInline/AutocompleteInline";
import ThemeProvider from "@/context/Theme/ThemeProvider";

const ROADS: AutocompleteInlineOption = { caption: "12", label: "Roads", value: "12" };
const PORT: AutocompleteInlineOption = { caption: "34", label: "Port", value: "34" };

const renderSelect = (value: AutocompleteInlineOption | null = ROADS) => {
  const onChange = vi.fn();
  render(<AutocompleteInline options={[ROADS, PORT]} value={value} onChange={onChange} label="Cost centre" />);

  return { button: screen.getByRole("button", { name: /Cost centre/ }), onChange };
};

describe("Test <AutocompleteInline/>", () => {
  it("keeps its value in place while its list is open", () => {
    const { button } = renderSelect();

    fireEvent.click(button);

    expect(button).toHaveTextContent("Roads");
    expect(screen.getAllByRole("option")).toHaveLength(2);
  });

  it("picks an option and closes, the focus back on the value", () => {
    const { button, onChange } = renderSelect();

    fireEvent.click(button);
    fireEvent.click(screen.getByRole("option", { name: /Port/ }));

    expect(onChange).toHaveBeenCalledWith(PORT);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(button).toHaveFocus();
  });

  it("starts the search with what is typed on the value, and picks the only option found on Tab", () => {
    const { button, onChange } = renderSelect();

    fireEvent.keyDown(button, { key: "3" });
    expect(screen.getByRole("combobox")).toHaveValue("3");

    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Tab" });
    expect(onChange).toHaveBeenCalledWith(PORT);
  });

  it("closes on Escape, its value kept", () => {
    const { button, onChange } = renderSelect();

    fireEvent.click(button);
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("takes the value off, from its list or with Delete", () => {
    const { button, onChange } = renderSelect();

    fireEvent.click(button);
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    fireEvent.keyDown(button, { key: "Delete" });

    expect(onChange.mock.calls).toEqual([[null], [null]]);
  });

  it("takes the value off with a click on its own option, where Enter keeps it", () => {
    const { button, onChange } = renderSelect();

    fireEvent.click(button);
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.click(button);
    fireEvent.click(screen.getByRole("option", { name: /Roads/ }));
    expect(onChange.mock.calls).toEqual([[null]]);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(button).toHaveFocus();
  });

  it("shows a server's answer as given, and picks none of it while it loads", () => {
    const onChange = vi.fn();
    const onSearch = vi.fn();
    const selectOf = (loading: boolean) => (
      <AutocompleteInline options={[PORT]} value={null} onChange={onChange} onSearch={onSearch} loading={loading} label="Cost centre" />
    );
    const { rerender } = render(selectOf(true));

    fireEvent.keyDown(screen.getByRole("button"), { key: "x" });
    expect(onSearch).toHaveBeenLastCalledWith("x");
    expect(screen.getByRole("option", { name: /Port/ })).toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    expect(onChange).not.toHaveBeenCalled();

    rerender(selectOf(false));
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith(PORT);
  });

  it("has nothing to take off while empty", () => {
    const { button } = renderSelect(null);

    fireEvent.click(button);

    expect(screen.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument();
  });

  it("keeps a value that can only be replaced", () => {
    const onChange = vi.fn();
    render(<AutocompleteInline options={[ROADS, PORT]} value={ROADS} onChange={onChange} label="Cost centre" disableClearable />);
    const button = screen.getByRole("button", { name: /Cost centre/ });

    fireEvent.keyDown(button, { key: "Delete" });
    fireEvent.click(button);
    expect(screen.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("option", { name: /Roads/ }));
    expect(onChange).not.toHaveBeenCalled();
  });

  describe("its own texts", () => {
    const LOCALE_TEXT = { clear: "Entfernen", loading: "Laden", noResult: "Kein Ergebnis", search: "Suchen" };

    it.each([
      { language: "en", localeText: undefined, texts: { clear: "Clear", loading: "Loading…", noResult: "No result", search: "Search" } },
      {
        language: "fr",
        localeText: undefined,
        texts: { clear: "Effacer", loading: "Chargement…", noResult: "Aucun résultat", search: "Rechercher" },
      },
      { language: "de", localeText: LOCALE_TEXT, texts: LOCALE_TEXT },
      {
        language: "fr",
        localeText: { clear: "Retirer" },
        texts: { clear: "Retirer", loading: "Chargement…", noResult: "Aucun résultat", search: "Rechercher" },
      },
    ])("are in the theme's language ($language) unless replaced by $localeText", ({ language, localeText, texts }) => {
      const selectOf = (loading: boolean) => (
        <ThemeProvider language={language}>
          <AutocompleteInline options={[]} value={ROADS} onChange={vi.fn()} label="Cost centre" loading={loading} localeText={localeText} />
        </ThemeProvider>
      );
      const { rerender } = render(selectOf(false));

      fireEvent.click(screen.getByRole("button", { name: /Cost centre/ }));

      expect(screen.getByRole("combobox", { name: texts.search })).toHaveAttribute("placeholder", texts.search);
      expect(screen.getByText(texts.noResult)).toBeInTheDocument();
      expect(screen.getByRole("button", { name: texts.clear })).toBeInTheDocument();

      rerender(selectOf(true));
      expect(screen.getByText(texts.loading)).toBeInTheDocument();
    });
  });
});

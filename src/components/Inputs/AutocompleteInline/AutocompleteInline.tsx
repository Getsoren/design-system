import {
  Autocomplete,
  Box,
  ButtonBase,
  ClickAwayListener,
  Divider,
  InputAdornment,
  Paper,
  Popper,
  type PopperProps,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { type KeyboardEvent, useRef, useState } from "react";
import CheckIcon from "@/components/DataDisplay/Icons/CheckIcon";
import SearchIcon from "@/components/DataDisplay/Icons/SearchIcon";
import InlineValueButton, { type InlineValueButtonProps } from "@/components/Inputs/InlineValueButton/InlineValueButton";
import useTranslation from "@/hooks/useTranslation/useTranslation";

export interface AutocompleteInlineOption {
  value: string;
  label: string;
  /**
   * A code shown after the label
   */
  caption?: string;
}

export interface AutocompleteInlineProps<Option extends AutocompleteInlineOption>
  extends Omit<
    InlineValueButtonProps,
    "aria-label" | "children" | "isPlaceholder" | "onChange" | "onClick" | "onKeyDown" | "open" | "value"
  > {
  /**
   * What can be picked: searched here, or already the answer to the search with `onSearch`
   */
  options: readonly Option[];
  value: Option | null;
  /**
   * The option picked, or null once the value is taken off: from the panel's foot, or by a click on its own option
   */
  onChange: (option: Option | null) => void;
  /**
   * What the value is, read by screen readers, and shown while there is none
   */
  label: string;
  /**
   * Shown while there is no value, in place of the label
   */
  placeholder?: string;
  /**
   * A value can be replaced, not taken off
   * @default false
   */
  disableClearable?: boolean;
  /**
   * The text searched, for options that come from a server: they are then shown as given
   */
  onSearch?: (text: string) => void;
  onOpenChange?: (isOpen: boolean) => void;
  /**
   * The options still answer the text searched before: none is picked from the keyboard meanwhile
   */
  loading?: boolean;
  /**
   * Replaces the component's own texts, in the theme's language by default
   */
  localeText?: {
    clear?: string;
    loading?: string;
    noResult?: string;
    search?: string;
  };
}

const PANEL_WIDTH = 320;

/**
 * The list's place, under the search in the panel they share, rather than in a popper of its own
 */
const PanelList = ({ className, children }: PopperProps) => (
  <Box className={className} sx={{ borderTop: 1, borderTopColor: "divider" }}>
    {typeof children === "function" ? null : children}
  </Box>
);

/**
 * A select whose value stays text: a click opens a panel under it, a search over the options, while the value keeps its
 * place. For the rows of a list, where a field around each value would weigh more than what it says. From the keyboard,
 * typing on the value starts the search, Tab picks the only option found and goes on to the next field. Enter on the
 * value's own option keeps it, the list opening on it: Backspace on the value takes it off.
 */
const AutocompleteInline = <Option extends AutocompleteInlineOption>({
  options,
  value,
  onChange,
  label,
  placeholder,
  onSearch,
  onOpenChange,
  localeText,
  disableClearable = false,
  loading = false,
  ...props
}: AutocompleteInlineProps<Option>) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const { t } = useTranslation();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchLabel = localeText?.search || t("search");
  const canClear = !disableClearable && !!value;
  const words = search.trim().toLowerCase();
  const found = onSearch ? options : options.filter((option) => `${option.label} ${option.caption ?? ""}`.toLowerCase().includes(words));

  const changeSearch = (text: string) => {
    setSearch(text);
    onSearch?.(text);
  };

  const toggle = (isOpening: boolean) => {
    setIsOpen(isOpening);
    onOpenChange?.(isOpening);
  };

  const open = (typed = "") => {
    changeSearch(typed);
    toggle(true);
  };

  // The focus goes back to the value, where the keyboard goes on from
  const close = () => {
    toggle(false);
    buttonRef.current?.focus();
  };

  const clear = () => {
    onChange(null);
    close();
  };

  const handleValueKeyDown = (event: KeyboardEvent) => {
    const isTyped = event.key.length === 1 && event.key !== " " && !event.ctrlKey && !event.metaKey && !event.altKey;

    if (isTyped || event.key === "ArrowDown") {
      event.preventDefault();
      open(isTyped ? event.key : "");
    } else if (canClear && (event.key === "Backspace" || event.key === "Delete")) {
      onChange(null);
    }
  };

  const handleSearchKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      // The panel alone: left to bubble, it would close the dialog around it
      event.stopPropagation();
      close();
    } else if (event.key === "Tab") {
      if (words && !loading && found.length === 1) {
        onChange(found[0]);
      }

      // Not prevented: from the value, the focus goes on to the field after it
      close();
    } else if (event.key === "Enter" && loading) {
      event.stopPropagation();
    }
  };

  return (
    <>
      <InlineValueButton
        {...props}
        ref={buttonRef}
        open={isOpen}
        isPlaceholder={!value}
        aria-haspopup="listbox"
        aria-label={value ? `${label}: ${value.label}` : label}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleValueKeyDown}
      >
        {value?.label ?? placeholder ?? label}
      </InlineValueButton>
      <Popper
        open={isOpen}
        anchorEl={() => buttonRef.current ?? document.body}
        placement="bottom-start"
        modifiers={[{ name: "preventOverflow", options: { padding: 16 } }]}
        sx={{ zIndex: "modal" }}
      >
        <ClickAwayListener
          onClickAway={({ target }) => {
            // The value closes the panel itself
            if (!(target instanceof Node && buttonRef.current?.contains(target))) {
              toggle(false);
            }
          }}
        >
          <Paper elevation={4} sx={{ borderRadius: 1.5, marginTop: 0.5, overflow: "hidden", width: PANEL_WIDTH }}>
            <Autocomplete<Option>
              open
              autoHighlight
              options={found}
              loading={loading}
              loadingText={localeText?.loading || t("loading")}
              filterOptions={(shown) => shown}
              value={value}
              inputValue={search}
              onInputChange={(_event, text, reason) => {
                // The reset that follows a pick is not the user's typing
                if (reason === "input") {
                  changeSearch(text);
                }
              }}
              onChange={(_event, option) => {
                if (option) {
                  onChange(option);
                }
              }}
              // Picked, the value held already included
              onClose={(_event, reason) => {
                if (reason === "selectOption") {
                  close();
                }
              }}
              getOptionLabel={(option) => option.label}
              getOptionKey={(option) => option.value}
              isOptionEqualToValue={(option, picked) => option.value === picked.value}
              noOptionsText={localeText?.noResult || t("noResult")}
              renderOption={({ key, ...props }, option, { selected }) => (
                // A click on the option held takes it off, as the panel's foot does
                <li key={key} {...props} {...(selected && canClear && { onClick: clear })}>
                  <Typography variant="body2" noWrap sx={{ flex: 1, minWidth: 0 }}>
                    {option.label}
                  </Typography>
                  {/* Before the code: the codes stay against the right edge, on one vertical */}
                  {selected && <CheckIcon sx={{ flexShrink: 0, fontSize: 18, marginLeft: 1.5 }} />}
                  {option.caption && (
                    <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0, marginLeft: 1.5 }}>
                      {option.caption}
                    </Typography>
                  )}
                </li>
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  autoFocus
                  variant="standard"
                  placeholder={searchLabel}
                  onKeyDown={handleSearchKeyDown}
                  slotProps={{
                    htmlInput: { ...params.inputProps, "aria-label": searchLabel },
                    input: {
                      ...params.InputProps,
                      endAdornment: null,
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ fontSize: 18 }} />
                        </InputAdornment>
                      ),
                      sx: { typography: "body2" },
                    },
                  }}
                  sx={{ paddingX: 2, paddingY: 1.25 }}
                />
              )}
              slots={{ popper: PanelList }}
              slotProps={{
                // The panel around it has the frame and the ground
                paper: {
                  elevation: 0,
                  sx: { backgroundColor: "transparent", backgroundImage: "none", border: 0, borderRadius: 0, marginTop: 0 },
                },
              }}
            />
            {canClear && (
              <>
                <Divider />
                <Stack sx={{ padding: 1 }}>
                  <ButtonBase
                    // The search keeps the focus, which the panel gives back to the value
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={clear}
                    sx={{
                      "&:hover, &.Mui-focusVisible": { backgroundColor: "action.hover" },
                      borderRadius: 1,
                      color: "text.secondary",
                      justifyContent: "flex-start",
                      paddingX: 1,
                      paddingY: 0.75,
                      typography: "body2",
                    }}
                  >
                    {localeText?.clear || t("clear")}
                  </ButtonBase>
                </Stack>
              </>
            )}
          </Paper>
        </ClickAwayListener>
      </Popper>
    </>
  );
};

export default AutocompleteInline;

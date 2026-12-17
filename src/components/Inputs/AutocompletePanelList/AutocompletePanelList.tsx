import type { PopperProps } from "@mui/material";

/**
 * The list of an Autocomplete shown in a panel that is open already, as its `popper` slot: under the search in the panel
 * they share, where a popper of its own would float over it.
 */
const AutocompletePanelList = ({ className, children }: PopperProps) => (
  <div className={className}>{typeof children === "function" ? null : children}</div>
);

export default AutocompletePanelList;

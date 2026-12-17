/**
 * Out of sight but still focusable, unlike `hidden`: the keyboard and screen readers reach the element, e.g. a file
 * input drawn by its label. In pixels, for `sx` as for `style`: `sx` reads a bare 1 as 100% of a size and as a spacing
 * step of a margin.
 */
export const VISUALLY_HIDDEN = {
  border: 0,
  clip: "rect(0 0 0 0)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px",
} as const;

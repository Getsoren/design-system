import { Stack } from "@mui/material";
import { ReactNode } from "react";

export interface RowHoverActionsProps {
  children: ReactNode;
}

const ROW_HOVER_ACTIONS_CLASS = "RowHoverActions-root";

/**
 * How far the content under the actions fades out before them, in pixels
 */
const FADE_WIDTH = 32;

/**
 * What a row adds to its `sx` to show its `RowHoverActions`: on hover, and on keyboard focus only. A dialog opened from
 * the row gives it the focus back on closing: a plain focus would leave the actions on a row the pointer has left.
 */
export const SHOW_ROW_HOVER_ACTIONS_SX = {
  [`&:hover .${ROW_HOVER_ACTIONS_CLASS}, &:focus-visible .${ROW_HOVER_ACTIONS_CLASS}, &:has(:focus-visible) .${ROW_HOVER_ACTIONS_CLASS}`]: {
    opacity: 1,
    pointerEvents: "auto",
  },
} as const;

/**
 * The buttons of a row, laid over its end and hidden until the row shows them (`SHOW_ROW_HOVER_ACTIONS_SX`): the rest
 * of the time the row's content keeps the whole width, and fades out under them once shown. They stay shown where
 * nothing hovers (a touch screen). The row is positioned and its background opaque, hover included: the actions take
 * it, so that the content under them does not show through.
 */
const RowHoverActions = ({ children }: RowHoverActionsProps) => (
  <Stack
    className={ROW_HOVER_ACTIONS_CLASS}
    direction="row"
    spacing={1}
    alignItems="center"
    sx={{
      "@media (hover: none)": { opacity: 1, pointerEvents: "auto" },
      backgroundColor: "inherit",
      bottom: 0,
      maskImage: `linear-gradient(to right, transparent, black ${FADE_WIDTH}px)`,
      opacity: 0,
      paddingLeft: ({ spacing }) => `calc(${FADE_WIDTH}px + ${spacing(1)})`,
      paddingRight: 1,
      pointerEvents: "none",
      position: "absolute",
      right: 0,
      top: 0,
    }}
  >
    {children}
  </Stack>
);

export default RowHoverActions;

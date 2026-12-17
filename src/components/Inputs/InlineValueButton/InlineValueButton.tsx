import { ButtonBase, type ButtonBaseProps, Typography } from "@mui/material";
import type { ReactNode } from "react";
import ExpandChevron from "@/components/DataDisplay/ExpandChevron/ExpandChevron";

export interface InlineValueButtonProps extends Omit<ButtonBaseProps, "children"> {
  /**
   * The value, or what to pick while there is none
   */
  children: ReactNode;
  /**
   * What the value is picked in is open under it: it stays greyed, its chevron turned up
   */
  open?: boolean;
  /**
   * Nothing is picked yet: `children` says what to pick, in a lighter colour
   */
  isPlaceholder?: boolean;
  /**
   * To fill in or to correct: in the warning colour
   */
  warned?: boolean;
  /**
   * The value leads its row (a date): in the medium weight
   */
  emphasized?: boolean;
}

/**
 * A value that reads as text and opens what changes it: its chevron right after it, greyed under the pointer. It never
 * turns into a field: the list or the calendar opens under it. Its text stays in line with the plain text around it.
 */
const InlineValueButton = ({
  children,
  sx,
  open = false,
  isPlaceholder = false,
  warned = false,
  emphasized = false,
  ...props
}: InlineValueButtonProps) => (
  <ButtonBase
    {...props}
    aria-expanded={open}
    sx={[
      {
        "&:hover, &.Mui-focusVisible": { backgroundColor: "action.hover" },
        "&.Mui-disabled": { color: "text.disabled" },
        backgroundColor: open ? "action.hover" : undefined,
        borderRadius: 1,
        color: warned ? "warning.dark" : isPlaceholder ? "text.secondary" : "text.primary",
        gap: 0.25,
        height: 32,
        justifyContent: "flex-start",
        // The grey reaches past the text, which stays where plain text would be
        marginX: -1,
        maxWidth: ({ spacing }) => `calc(100% + ${spacing(2)})`,
        minWidth: 0,
        paddingLeft: 1,
        paddingRight: 0.5,
      },
      ...(Array.isArray(sx) ? sx : [sx]),
    ]}
  >
    <Typography component="span" variant="body2" noWrap sx={{ fontWeight: emphasized ? "fontWeightMedium" : undefined, minWidth: 0 }}>
      {children}
    </Typography>
    <ExpandChevron expanded={open} sx={{ color: warned ? "inherit" : "text.disabled", flexShrink: 0, fontSize: 18 }} />
  </ButtonBase>
);

export default InlineValueButton;

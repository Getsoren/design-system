import { Box, ButtonBase, Stack } from "@mui/material";
import { ReactNode } from "react";
import { LineIconComponent, lineIcon } from "@/components/DataDisplay/Icons/LineIcons/lineIcon";
import PenLineIcon from "@/components/DataDisplay/Icons/PenLineIcon";
import { VISUALLY_HIDDEN } from "@/utils/visuallyHidden";

const ICON_SIZE = 18;

/**
 * As tall as one line of the row's text: what it holds (an icon) is centred on the value's first line, whatever the
 * value's height
 */
const FIRST_LINE_SX = { alignItems: "center", display: "flex", flexShrink: 0, height: "1lh" } as const;

const PlusIcon = lineIcon(<path d="M5 12h14M12 5v14" />);

export interface EditableRowProps {
  /**
   * What the value is about, at a glance
   */
  icon?: LineIconComponent;
  /**
   * The value's name: read by screen readers on a row led by its icon alone, shown with `showLabel`. Left out when the
   * value already names it, which would read it twice
   */
  label?: string;
  /**
   * Shows the label before a value that would mean nothing alone (a bare « Yes »)
   */
  showLabel?: boolean;
  children?: ReactNode;
  /**
   * Edits the value: the whole row is then a button, greyed under the pointer or the keyboard's focus, a pencil at its
   * end
   */
  onEdit?: () => void;
  /**
   * The value is required and missing: the row says what to add, in the warning colour, led by a plus when it can be
   * added
   */
  missing?: boolean;
  /**
   * At the end of the row, beside a value that is not a button (what saves a value typed in place)
   */
  action?: ReactNode;
  "data-testid"?: string;
}

/**
 * One value of a recap, on one line: its icon, then the value, which says what it is. A row that can be edited is a
 * button on its whole width, greyed under the pointer a little past its edges, so that its text stays in line with the
 * rows that cannot be edited.
 */
const EditableRow = ({
  icon: Icon,
  label,
  children,
  onEdit,
  action,
  "data-testid": dataTestId,
  showLabel = false,
  missing = false,
}: EditableRowProps) => {
  const rowSx = {
    alignItems: "flex-start",
    color: missing ? "warning.dark" : "text.primary",
    columnGap: 1,
    display: "flex",
    flex: 1,
    minWidth: 0,
    typography: "h6",
  } as const;

  const content = (
    <>
      {Icon && (
        <Box component="span" sx={{ ...FIRST_LINE_SX, color: "text.secondary" }}>
          <Icon sx={{ fontSize: ICON_SIZE }} />
        </Box>
      )}
      {label && (
        <Box
          component="span"
          sx={showLabel ? { color: "text.secondary", flexShrink: 0, fontWeight: "fontWeightRegular" } : VISUALLY_HIDDEN}
        >
          {label}
        </Box>
      )}
      {missing && onEdit && (
        <Box component="span" sx={FIRST_LINE_SX}>
          <PlusIcon sx={{ fontSize: ICON_SIZE }} />
        </Box>
      )}
      <Box sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
      {/* What to add says it all: no pencil after it */}
      {onEdit && !missing && (
        <Box component="span" sx={{ ...FIRST_LINE_SX, color: "text.secondary", marginLeft: 1 }}>
          <PenLineIcon sx={{ fontSize: ICON_SIZE }} />
        </Box>
      )}
    </>
  );

  return (
    <Stack direction="row" alignItems="flex-start" columnGap={2}>
      {onEdit ? (
        // A div: the value may hold blocks (a list, an amount and its computation), which a button cannot
        <ButtonBase
          component="div"
          data-testid={dataTestId}
          onClick={onEdit}
          sx={{
            ...rowSx,
            // Greyed under the pointer and under the keyboard's focus alike, as the cards are
            "&:hover, &.Mui-focusVisible": { backgroundColor: "action.hover" },
            "&.Mui-focusVisible": { outline: 0 },
            borderRadius: 0.5,
            justifyContent: "flex-start",
            // The grey reaches 8 px above and under the text and 12 px on its sides, the text left where it is
            marginX: -1.5,
            marginY: -1,
            paddingX: 1.5,
            paddingY: 1,
            textAlign: "left",
          }}
        >
          {content}
        </ButtonBase>
      ) : (
        <Box data-testid={dataTestId} sx={rowSx}>
          {content}
        </Box>
      )}
      {action && <Box sx={{ ...FIRST_LINE_SX, typography: "h6" }}>{action}</Box>}
    </Stack>
  );
};

export default EditableRow;

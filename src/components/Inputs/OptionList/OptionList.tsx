import { Box, ButtonBase, Link, Stack, Typography } from "@mui/material";
import { type ReactNode, useState } from "react";

export interface OptionListItem {
  id: string;
  label: ReactNode;
  /** Leading visual, such as a thumbnail, sized by the consumer */
  leading?: ReactNode;
  /** A short code told apart from the label, drawn in a tile before it */
  code?: ReactNode;
  /** What trails the label: a date, a tag */
  trailing?: ReactNode;
  "data-testid"?: string;
}

export interface OptionListProps {
  items: OptionListItem[];
  selectedId?: string | null;
  onSelect: (id: string) => void;
  /** Rows shown before the "more" link; every row when left out */
  collapsedCount?: number;
  /** Text of the link that shows the rows past `collapsedCount` */
  moreLabel?: ReactNode;
  /** Frames the selected row and fills its code tile; without it the selection is only told to assistive technologies */
  emphasizeSelected?: boolean;
  /** Lets a long label run over several lines instead of being cut */
  wrapLabels?: boolean;
  slotProps?: {
    more?: { "data-testid"?: string };
  };
}

const CODE_TILE_WIDTH = 64;

/** Options as a compact list of rows to pick one from: a few rows, the others behind a "more" link */
const OptionList = ({
  items,
  selectedId,
  onSelect,
  collapsedCount,
  moreLabel,
  emphasizeSelected,
  wrapLabels,
  slotProps,
}: OptionListProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isCollapsed = collapsedCount !== undefined && !isExpanded && items.length > collapsedCount;
  const shownItems = isCollapsed ? items.slice(0, collapsedCount) : items;

  return (
    <Stack alignItems="flex-start">
      {shownItems.map(({ id, label, leading, code, trailing, "data-testid": testId }) => {
        const isSelected = selectedId === id;
        const isEmphasized = !!emphasizeSelected && isSelected;

        return (
          <ButtonBase
            key={id}
            onClick={() => onSelect(id)}
            aria-pressed={isSelected}
            data-testid={testId}
            sx={{
              "&:hover": { backgroundColor: isEmphasized ? "action.selected" : "action.hover" },
              backgroundColor: isEmphasized ? "action.selected" : undefined,
              borderRadius: 1,
              boxShadow: ({ palette }) => (isEmphasized ? `inset 0 0 0 1.5px ${palette.text.primary}` : undefined),
              gap: 1.5,
              justifyContent: "flex-start",
              px: 1,
              py: 1,
              textAlign: "left",
              width: "100%",
            }}
          >
            {leading}
            {code && (
              <Box
                sx={{
                  backgroundColor: isEmphasized ? "text.primary" : "action.hover",
                  borderRadius: 1,
                  color: isEmphasized ? "background.paper" : "text.secondary",
                  flexShrink: 0,
                  fontSize: 11,
                  fontVariantNumeric: "tabular-nums",
                  fontWeight: 600,
                  lineHeight: 1.2,
                  overflowWrap: "anywhere",
                  px: 0.75,
                  py: 0.75,
                  textAlign: "center",
                  width: CODE_TILE_WIDTH,
                }}
              >
                {code}
              </Box>
            )}
            <Typography
              variant="body2"
              noWrap={!wrapLabels}
              sx={{ flex: 1, minWidth: 0, overflowWrap: wrapLabels ? "anywhere" : undefined }}
            >
              {label}
            </Typography>
            {trailing && <Box sx={{ display: "flex", flexShrink: 0 }}>{trailing}</Box>}
          </ButtonBase>
        );
      })}
      {isCollapsed && (
        <Link
          component="button"
          type="button"
          variant="caption"
          color="text.primary"
          underline="always"
          onClick={() => setIsExpanded(true)}
          sx={{ ml: 1, mt: 0.5 }}
          data-testid={slotProps?.more?.["data-testid"]}
        >
          {moreLabel}
        </Link>
      )}
    </Stack>
  );
};

export default OptionList;

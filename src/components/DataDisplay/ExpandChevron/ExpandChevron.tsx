import { SvgIconProps, SxProps, Theme } from "@mui/material";
import ChevronIcon from "@/components/DataDisplay/Icons/ChevronIcon";

export interface ExpandChevronProps {
  /**
   * Whether what the chevron opens is open: it then points up
   */
  expanded: boolean;
  fontSize?: SvgIconProps["fontSize"];
  sx?: SxProps<Theme>;
}

/**
 * The chevron of what unfolds (a menu, a section, a collapse): pointing down when closed, turned up when open
 */
const ExpandChevron = ({ expanded, fontSize, sx }: ExpandChevronProps) => (
  <ChevronIcon
    fontSize={fontSize}
    sx={[
      {
        transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.2s ease-in-out",
      },
      ...(Array.isArray(sx) ? sx : [sx]),
    ]}
  />
);

export default ExpandChevron;

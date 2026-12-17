import { SvgIcon, type SxProps, type Theme } from "@mui/material";

interface ExcavatorIconProps {
  color?: string;
  sx?: SxProps<Theme>;
}

/**
 * An excavator: a machine, an order's usual article
 */
const ExcavatorIcon = ({ color = "currentColor", sx }: ExcavatorIconProps) => (
  <SvgIcon viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" sx={{ fontSize: 20, ...sx }}>
    <path
      d="M9.5 16h9a2.5 2.5 0 0 1 0 5h-9a2.5 2.5 0 0 1 0-5zM11 16V9a1 1 0 0 1 1-1h3l2.5 4H20a1 1 0 0 1 1 1v3M11 12.5C10 8 9 4.5 7 3.5L3 8.5V11a2.5 2.5 0 0 0 2.5 2.5"
      stroke={color}
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgIcon>
);

export default ExcavatorIcon;

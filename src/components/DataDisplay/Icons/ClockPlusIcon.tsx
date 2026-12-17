import { SvgIcon, type SxProps, type Theme } from "@mui/material";

interface ClockPlusIconProps {
  color?: string;
  sx?: SxProps<Theme>;
}

/**
 * A clock, its corner open on a plus: hours added on top of a day's.
 */
const ClockPlusIcon = ({ color = "currentColor", sx }: ClockPlusIconProps) => (
  <SvgIcon viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" sx={{ fontSize: 20, ...sx }}>
    <path
      d="M12 6v6l3.644 1.822M16 19h6M19 16v6M21.92 13.267a10 10 0 1 0-8.653 8.653"
      stroke={color}
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgIcon>
);

export default ClockPlusIcon;

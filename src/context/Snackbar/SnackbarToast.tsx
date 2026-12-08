import { AlertColor, Button, Paper, Typography } from "@mui/material";
import { forwardRef } from "react";
import CircleCheckIcon from "@/components/DataDisplay/Icons/LineIcons/CircleCheckIcon";
import CircleXIcon from "@/components/DataDisplay/Icons/LineIcons/CircleXIcon";
import { lineIcon } from "@/components/DataDisplay/Icons/LineIcons/lineIcon";
import TriangleAlertIcon from "@/components/DataDisplay/Icons/LineIcons/TriangleAlertIcon";

/** Information: a circle and an « i », drawn as the other line icons */
const CircleInfoIcon = lineIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </>,
);

const SEVERITY_ICONS = {
  error: CircleXIcon,
  info: CircleInfoIcon,
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
};

/** What a snackbar offers to do about what it tells, at its end: « Annuler » after a close */
export interface SnackbarAction {
  label: string;
  onClick: () => void;
}

export interface SnackbarToastProps {
  message: string;
  severity: AlertColor;
  action?: SnackbarAction;
}

/**
 * The snackbar's message: one dark, neutral line at the bottom of the screen, as Gmail's or Linear's, the colour kept
 * for its small icon; its action at its end, in white. The Snackbar hands it its ref and its transition's style.
 */
const SnackbarToast = forwardRef<HTMLDivElement, SnackbarToastProps>(({ message, severity, action, ...transitionProps }, ref) => {
  const Icon = SEVERITY_ICONS[severity];

  return (
    <Paper
      ref={ref}
      role={severity === "error" ? "alert" : "status"}
      elevation={0}
      {...transitionProps}
      sx={({ palette, shape }) => ({
        alignItems: "center",
        backgroundColor: palette.background.dark,
        borderRadius: `${shape.borderRadiusL}px`,
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.18)",
        color: palette.common.white,
        columnGap: 1.5,
        display: "flex",
        maxWidth: 560,
        minHeight: 48,
        minWidth: 288,
        paddingLeft: 2,
        paddingRight: action ? 1 : 2,
        paddingY: 1,
      })}
    >
      <Icon sx={{ color: `${severity}.light`, flexShrink: 0, fontSize: 20 }} />
      <Typography variant="body2" sx={{ color: "inherit", flex: 1 }}>
        {message}
      </Typography>
      {action && (
        <Button
          size="small"
          onClick={action.onClick}
          sx={{
            "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.12)" },
            color: "common.white",
            flexShrink: 0,
            fontWeight: 600,
          }}
        >
          {action.label}
        </Button>
      )}
    </Paper>
  );
});

SnackbarToast.displayName = "SnackbarToast";

export default SnackbarToast;

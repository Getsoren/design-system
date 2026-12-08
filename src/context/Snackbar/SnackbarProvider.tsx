import { AlertColor, AlertProps, Snackbar } from "@mui/material";
import type { SnackbarOrigin } from "@mui/material/Snackbar";
import { createContext, ElementType, PropsWithChildren, SyntheticEvent, useCallback, useMemo, useState } from "react";
import SnackbarToast, { SnackbarAction } from "@/context/Snackbar/SnackbarToast";

interface SnackBarState {
  action?: SnackbarAction;
  message: string;
  isOpen: boolean;
  severity: AlertColor;
  component?: ElementType;
  variant?: AlertProps["variant"];
}

interface openSnackbarParamsWithComponent {
  action?: never;
  component: ElementType;
  severity?: never;
  message?: never;
  variant?: never;
}

interface openSnackbarParamsWithMessage {
  /** A button at the message's end, « Annuler » after a close: its click also closes the snackbar */
  action?: SnackbarAction;
  component?: never;
  severity?: AlertColor;
  /** @deprecated The message is one dark line whatever its variant */
  variant?: AlertProps["variant"];
  message: string;
}

export type openSnackbarParams = openSnackbarParamsWithComponent | openSnackbarParamsWithMessage;

interface SnackbarContextValue {
  closeSnackbar(): void;
  openSnackbar(params?: openSnackbarParams): void;
  isOpen: boolean;
}

export interface SnackbarProviderProps extends PropsWithChildren {
  autoHideDuration?: number;
  anchorOrigin?: SnackbarOrigin;
}

const defaultSnackbarState: SnackBarState = {
  component: undefined,
  isOpen: false,
  message: "",
  severity: "success",
  variant: "standard",
};

export const SnackbarContext = createContext<SnackbarContextValue>({
  closeSnackbar: () => {},
  isOpen: false,
  openSnackbar: () => {},
});

const SnackbarProvider = ({
  children,
  autoHideDuration = 5000,
  anchorOrigin = { horizontal: "center", vertical: "bottom" },
}: SnackbarProviderProps) => {
  const [snackbar, setSnackbar] = useState<SnackBarState>(defaultSnackbarState);

  const openSnackbar = useCallback((params: openSnackbarParams) => {
    setSnackbar({
      action: params?.action,
      component: params?.component,
      isOpen: true,
      message: params?.message || "",
      severity: params?.severity || "success",
      variant: params?.variant || "standard",
    });
  }, []);

  const closeSnackbar = useCallback((_?: SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") {
      return;
    }

    setSnackbar((prevState) => ({ ...prevState, isOpen: false }));
  }, []);

  const value = useMemo(
    () => ({
      closeSnackbar,
      isOpen: snackbar.isOpen,
      openSnackbar,
    }),
    [closeSnackbar, openSnackbar, snackbar.isOpen],
  );

  return (
    <SnackbarContext.Provider value={value}>
      <Snackbar
        open={snackbar.isOpen}
        onClose={closeSnackbar}
        autoHideDuration={autoHideDuration}
        anchorOrigin={anchorOrigin}
        key={snackbar.message}
      >
        {snackbar.component ? (
          <snackbar.component />
        ) : (
          <SnackbarToast
            message={snackbar.message}
            severity={snackbar.severity}
            action={
              snackbar.action && {
                label: snackbar.action.label,
                onClick: () => {
                  snackbar.action?.onClick();
                  closeSnackbar();
                },
              }
            }
          />
        )}
      </Snackbar>
      {children}
    </SnackbarContext.Provider>
  );
};

export default SnackbarProvider;

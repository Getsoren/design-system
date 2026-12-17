import { Autocomplete, Paper, Stack, TextField } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import AutocompletePanelList from "../AutocompletePanelList";

/**
 * A search and its list in one panel.
 */
export const Basic: StoryFn<typeof AutocompletePanelList> = () => (
  <Stack alignItems="center" justifyContent="center" height="100%">
    <Paper elevation={4} sx={{ borderRadius: 1.5, overflow: "hidden", width: 320 }}>
      <Autocomplete
        open
        options={["Haut Bugey Agglo", "Cne Maillat", "Port terminal"]}
        renderInput={(params) => <TextField {...params} size="small" placeholder="Search" sx={{ padding: 1.5 }} />}
        slots={{ popper: AutocompletePanelList }}
        slotProps={{ paper: { elevation: 0, sx: { border: 0, marginTop: 0 } } }}
      />
    </Paper>
  </Stack>
);

export default {
  component: AutocompletePanelList,
  title: "Components/Inputs/AutocompletePanelList",
} as Meta<typeof AutocompletePanelList>;

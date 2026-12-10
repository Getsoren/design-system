import { Button, ButtonBase, Stack, Typography } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import RowHoverActions, { SHOW_ROW_HOVER_ACTIONS_SX } from "@/components/DataDisplay/RowHoverActions/RowHoverActions";

const rows = [
  { id: "1", label: "Excavator 8t", supplier: "Loxam — Lyon Gerland" },
  { id: "2", label: "Telehandler 14m", supplier: "Kiloutou — Villeurbanne" },
  { id: "3", label: "Aerial work platform 12m", supplier: "Boels — Vénissieux" },
];

const Template: StoryFn<typeof RowHoverActions> = () => (
  <Stack alignItems="center" justifyContent="center" height="100%">
    <Stack sx={{ maxWidth: 520, width: "100%" }}>
      {rows.map(({ id, label, supplier }) => (
        <ButtonBase
          key={id}
          component="div"
          sx={{
            ...SHOW_ROW_HOVER_ACTIONS_SX,
            "&:hover": { backgroundColor: "grey.50" },
            backgroundColor: "background.paper",
            borderBottom: 1,
            borderColor: "divider",
            justifyContent: "space-between",
            paddingX: 2,
            paddingY: 1.5,
            position: "relative",
          }}
        >
          <Typography variant="body2">{label}</Typography>
          <Typography variant="body2" color="text.secondary">
            {supplier}
          </Typography>
          <RowHoverActions>
            <Button size="small" variant="outlined" color="inherit" onClick={(event) => event.stopPropagation()}>
              Extend
            </Button>
            <Button size="small" variant="contained" onClick={(event) => event.stopPropagation()}>
              Return
            </Button>
          </RowHoverActions>
        </ButtonBase>
      ))}
    </Stack>
  </Stack>
);

export const Basic = Template.bind({});
Basic.args = {};

const BUTTON_SIZES = ["xSmall", "small", "medium"] as const;

/**
 * One row per button size, on the dashboards' row height: the actions take the row's height and centre their buttons
 */
const SizesTemplate: StoryFn<typeof RowHoverActions> = () => (
  <Stack alignItems="center" justifyContent="center" height="100%">
    <Stack sx={{ maxWidth: 520, width: "100%" }}>
      {BUTTON_SIZES.map((size) => (
        <ButtonBase
          key={size}
          component="div"
          sx={{
            ...SHOW_ROW_HOVER_ACTIONS_SX,
            "&:hover": { backgroundColor: "grey.50" },
            backgroundColor: "background.paper",
            borderBottom: 1,
            borderColor: "divider",
            justifyContent: "space-between",
            minHeight: 52,
            paddingX: 2,
            position: "relative",
          }}
        >
          <Typography variant="body2">Buttons {size}</Typography>
          <Typography variant="body2" color="text.secondary">
            Hover the row
          </Typography>
          <RowHoverActions>
            <Button size={size} variant="outlined" color="inherit" onClick={(event) => event.stopPropagation()}>
              Extend
            </Button>
            <Button size={size} variant="contained" onClick={(event) => event.stopPropagation()}>
              Return
            </Button>
          </RowHoverActions>
        </ButtonBase>
      ))}
    </Stack>
  </Stack>
);

export const Sizes = SizesTemplate.bind({});
Sizes.args = {};

export default {
  component: RowHoverActions,
  title: "Components/Data Display/RowHoverActions",
} as Meta<typeof RowHoverActions>;

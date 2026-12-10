import { ButtonBase, Stack, Typography } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";

const Template: StoryFn<typeof ButtonBase> = (args) => (
  <Stack spacing={2} alignItems="center" justifyContent="center" height="100%">
    <Typography variant="body2" color="text.secondary">
      Reach the buttons with Tab: a bare ButtonBase gets a ring under the keyboard&apos;s focus, none under a click.
    </Typography>
    <Stack direction="row" spacing={2}>
      <ButtonBase {...args} sx={{ borderRadius: 1, paddingX: 1.5, paddingY: 1 }}>
        <Typography variant="h6">See all</Typography>
      </ButtonBase>
      <ButtonBase disableRipple {...args} sx={{ borderRadius: 1, paddingX: 1.5, paddingY: 1 }}>
        <Typography variant="h6">Without ripple</Typography>
      </ButtonBase>
    </Stack>
  </Stack>
);

export const FocusRing = Template.bind({});
FocusRing.args = {};

export default {
  component: ButtonBase,
  title: "Components/Inputs/ButtonBase",
} as Meta<typeof ButtonBase>;

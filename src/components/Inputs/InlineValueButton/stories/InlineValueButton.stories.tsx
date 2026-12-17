import { Stack } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import InlineValueButton from "../InlineValueButton";

const Template: StoryFn<typeof InlineValueButton> = (args) => (
  <Stack direction="row" spacing={2} alignItems="center" justifyContent="center" height="100%">
    <InlineValueButton {...args} />
  </Stack>
);

export const Basic = Template.bind({});
Basic.args = { children: "Mon 7 Dec", emphasized: true };

export const Warned = Template.bind({});
Warned.args = { children: "Mon 7 Dec", emphasized: true, warned: true };

export default {
  component: InlineValueButton,
  title: "Components/Inputs/InlineValueButton",
} as Meta<typeof InlineValueButton>;

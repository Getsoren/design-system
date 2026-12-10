import { Box, Chip, Stack } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import ScrollFadeRow from "@/components/Layout/ScrollFadeRow/ScrollFadeRow";

const labels = ["Excavators", "Telehandlers", "Aerial work platforms", "Dumpers", "Compactors", "Generators", "Site huts", "Cranes"];

const Template: StoryFn<typeof ScrollFadeRow> = (args) => (
  <Stack alignItems="center" justifyContent="center" height="100%">
    <Box sx={{ maxWidth: 420, width: "100%" }}>
      <ScrollFadeRow {...args}>
        {labels.map((label) => (
          <Chip key={label} label={label} />
        ))}
      </ScrollFadeRow>
    </Box>
  </Stack>
);

export const Basic = Template.bind({});
Basic.args = {};

export const WideGap = Template.bind({});
WideGap.args = {
  gap: 2,
};

export default {
  component: ScrollFadeRow,
  title: "Components/Layout/ScrollFadeRow",
} as Meta<typeof ScrollFadeRow>;

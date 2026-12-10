import { Button, Stack } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import { useState } from "react";
import ExpandChevron from "@/components/DataDisplay/ExpandChevron/ExpandChevron";

const Template: StoryFn<typeof ExpandChevron> = (args) => (
  <Stack direction="row" spacing={2} alignItems="center" justifyContent="center" height="100%">
    <ExpandChevron {...args} fontSize="small" />
    <ExpandChevron {...args} />
    <ExpandChevron {...args} fontSize="large" />
  </Stack>
);

const ToggleTemplate: StoryFn<typeof ExpandChevron> = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Stack alignItems="center" justifyContent="center" height="100%">
      <Button variant="link" onClick={() => setExpanded((isExpanded) => !isExpanded)} endIcon={<ExpandChevron expanded={expanded} />}>
        Details
      </Button>
    </Stack>
  );
};

export const Collapsed = Template.bind({});
Collapsed.args = {
  expanded: false,
};

export const Expanded = Template.bind({});
Expanded.args = {
  expanded: true,
};

export const Toggle = ToggleTemplate.bind({});

export default {
  component: ExpandChevron,
  title: "Components/Data Display/ExpandChevron",
} as Meta<typeof ExpandChevron>;

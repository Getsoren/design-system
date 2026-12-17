import { Box, Divider, Stack } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import { useState } from "react";
import AutocompleteInline, { type AutocompleteInlineOption, type AutocompleteInlineProps } from "../AutocompleteInline";

const COST_CENTRES: AutocompleteInlineOption[] = [
  { caption: "01013300", label: "Haut Bugey Agglo", value: "01013300" },
  { caption: "01013301", label: "Cne Maillat", value: "01013301" },
  { caption: "01013302", label: "Cne Saint-Martin-du-Frêne", value: "01013302" },
  { caption: "01013310", label: "Port terminal", value: "01013310" },
];

const ControlledSelect = (args: AutocompleteInlineProps<AutocompleteInlineOption>) => {
  const [value, setValue] = useState(args.value);

  return <AutocompleteInline {...args} value={value} onChange={setValue} warned={args.warned && !value} />;
};

const Template: StoryFn<AutocompleteInlineProps<AutocompleteInlineOption>> = (args) => <ControlledSelect {...args} />;

export const Basic = Template.bind({});
Basic.args = { value: COST_CENTRES[1] };

/**
 * Required and still empty.
 */
export const Missing = Template.bind({});
Missing.args = { value: null, warned: true };

/**
 * One value per row: each reads as text, on the vertical of the others.
 */
export const InRows: StoryFn<AutocompleteInlineProps<AutocompleteInlineOption>> = (args) => (
  <Stack divider={<Divider />} sx={{ width: 240 }}>
    {COST_CENTRES.map((costCentre) => (
      <Box key={costCentre.value} sx={{ display: "flex", paddingY: 1 }}>
        <ControlledSelect {...args} value={costCentre} />
      </Box>
    ))}
  </Stack>
);

export default {
  args: {
    label: "Cost centre",
    options: COST_CENTRES,
  },
  component: AutocompleteInline,
  decorators: [
    (Story) => (
      <Stack direction="row" spacing={2} alignItems="center" justifyContent="center" height="100%">
        <Story />
      </Stack>
    ),
  ],
  title: "Components/Inputs/AutocompleteInline",
} as Meta<typeof AutocompleteInline<AutocompleteInlineOption>>;

import { Box, Stack } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import { useState } from "react";
import LogoAvatar from "@/components/DataDisplay/LogoAvatar/LogoAvatar";
import FilterChips, { FilterChipOption } from "@/components/Inputs/FilterChips/FilterChips";
import ScrollFadeRow from "@/components/Layout/ScrollFadeRow/ScrollFadeRow";

const options: FilterChipOption[] = [
  { count: 12, id: "loxam", label: "Loxam" },
  { count: 7, id: "kiloutou", label: "Kiloutou" },
  { count: 3, id: "boels", label: "Boels" },
  { count: 0, id: "hertz", label: "Hertz Equipment" },
  { count: 1, id: "salti", label: "Salti" },
];

/**
 * A brand colour per company, standing for its logo
 */
const LOGO_COLORS = ["e30613", "f39200", "00843d", "ffd200", "1d4f91"];

// As in the apps' supplier filters: each company's logo, a picture with no letter in it
const withPictures = options.map((option, index) => ({
  ...option,
  picture: (
    <LogoAvatar size={16} src={`https://placehold.co/32x32/${LOGO_COLORS[index]}/${LOGO_COLORS[index]}/png`} alt={String(option.label)} />
  ),
}));

const Template: StoryFn<typeof FilterChips> = (args) => {
  const [value, setValue] = useState<string[]>([]);

  const toggle = (id: string) => setValue((ids) => (ids.includes(id) ? ids.filter((chosen) => chosen !== id) : [...ids, id]));

  return (
    <Stack alignItems="center" justifyContent="center" height="100%">
      <Box sx={{ maxWidth: 480, width: "100%" }}>
        <ScrollFadeRow>
          <FilterChips {...args} value={value} onToggle={toggle} />
        </ScrollFadeRow>
      </Box>
    </Stack>
  );
};

export const Basic = Template.bind({});
Basic.args = {
  options,
};

export const WithPictures = Template.bind({});
WithPictures.args = {
  options: withPictures,
};

export const Medium = Template.bind({});
Medium.args = {
  options,
  size: "medium",
};

export const SingleValue = Template.bind({});
SingleValue.args = {
  options: options.slice(0, 1),
};

export default {
  component: FilterChips,
  title: "Components/Inputs/FilterChips",
} as Meta<typeof FilterChips>;

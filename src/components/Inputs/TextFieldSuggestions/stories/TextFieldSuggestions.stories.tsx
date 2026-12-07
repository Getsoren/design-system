import { Box, Stack } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import { useState } from "react";
import TextFieldSuggestions from "../TextFieldSuggestions";

const SUGGESTIONS = ["Rain", "Snow", "Frost", "Black ice", "Strong wind", "Heatwave", "Flood"];

const Template: StoryFn<typeof TextFieldSuggestions> = (args) => {
  const [value, setValue] = useState("");

  return (
    <Stack alignItems="center" justifyContent="center" height="100%">
      <Box width={480}>
        <TextFieldSuggestions
          {...args}
          fullWidth
          value={value}
          pickedSuggestion={SUGGESTIONS.find((suggestion) => value === suggestion)}
          onChange={({ target }) => setValue(target.value)}
          // A tap writes the suggestion, a second one takes it off
          onSuggestionClick={(suggestion) => setValue(value === suggestion ? "" : suggestion)}
        />
      </Box>
    </Stack>
  );
};

export const Basic = Template.bind({});
Basic.args = {
  label: "Comment",
  minRows: 2,
  multiline: true,
  suggestions: SUGGESTIONS,
};

export const WithoutSuggestions = Template.bind({});
WithoutSuggestions.args = {
  label: "Comment",
  minRows: 2,
  multiline: true,
};

export default {
  component: TextFieldSuggestions,
  title: "Components/Inputs/TextFieldSuggestions",
} as Meta<typeof TextFieldSuggestions>;

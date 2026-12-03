import { Box, Chip, Stack, Typography } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import { useState } from "react";
import OptionList from "@/components/Inputs/OptionList/OptionList";

const ARTICLES = [
  { id: "1", label: "Mini-excavator 2.5 t", trailing: "Today" },
  { id: "2", label: "Articulated boom lift 16 m", trailing: "Yesterday" },
  { id: "3", label: "Compactor plate 90 kg", trailing: "3 days ago" },
  { id: "4", label: "Telehandler 9 m", trailing: "12 days ago" },
  { id: "5", label: "Dumper 6 t", trailing: "20 days ago" },
];

const COST_CENTRES = [
  { code: "4410_A", id: "1", label: "Drinking water plant, northern sector" },
  { code: "4410_B", id: "2", label: "Wastewater network maintenance and emergency interventions on the western sector" },
  { code: "5120", id: "3", label: "Pumping stations" },
];

const Thumbnail = () => <Box sx={{ backgroundColor: "action.hover", borderRadius: 1, flexShrink: 0, height: 40, width: 40 }} />;

/** A few rows, the others behind the "more" link; the selection is only told to assistive technologies */
export const Collapsed: StoryFn<typeof OptionList> = () => {
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <Stack width={420} marginX="auto" justifyContent="center" height="100%">
      <OptionList
        collapsedCount={3}
        moreLabel="See more"
        selectedId={selectedId}
        onSelect={setSelectedId}
        items={ARTICLES.map(({ trailing, ...article }) => ({
          ...article,
          leading: <Thumbnail />,
          trailing: (
            <Typography variant="body2" color="text.secondary">
              {trailing}
            </Typography>
          ),
        }))}
      />
    </Stack>
  );
};

/** Codes in a tile before long labels that wrap; the selected row is framed */
export const WithCodes: StoryFn<typeof OptionList> = () => {
  const [selectedId, setSelectedId] = useState<string>("2");

  return (
    <Stack width={420} marginX="auto" justifyContent="center" height="100%">
      <OptionList emphasizeSelected wrapLabels selectedId={selectedId} onSelect={setSelectedId} items={COST_CENTRES} />
    </Stack>
  );
};

/** A tag trails the label */
export const WithTags: StoryFn<typeof OptionList> = () => {
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <Stack width={420} marginX="auto" justifyContent="center" height="100%">
      <OptionList
        emphasizeSelected
        wrapLabels
        selectedId={selectedId}
        onSelect={setSelectedId}
        items={COST_CENTRES.map(({ code: _code, ...costCentre }) => ({
          ...costCentre,
          trailing: <Chip size="small" label="Used recently" />,
        }))}
      />
    </Stack>
  );
};

export default {
  component: OptionList,
  title: "Components/Inputs/OptionList",
} satisfies Meta<typeof OptionList>;

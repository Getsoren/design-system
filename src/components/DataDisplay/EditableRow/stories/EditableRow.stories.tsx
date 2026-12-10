import { Button, Stack } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import EditableRow from "@/components/DataDisplay/EditableRow/EditableRow";
import CalendarIcon from "@/components/DataDisplay/Icons/LineIcons/CalendarIcon";
import CloudRainIcon from "@/components/DataDisplay/Icons/LineIcons/CloudRainIcon";
import EuroIcon from "@/components/DataDisplay/Icons/LineIcons/EuroIcon";
import FileTextIcon from "@/components/DataDisplay/Icons/LineIcons/FileTextIcon";

const noop = () => {};

const Template: StoryFn<typeof EditableRow> = () => (
  <Stack alignItems="center" justifyContent="center" height="100%">
    <Stack spacing={2} sx={{ maxWidth: 480, width: "100%" }}>
      <EditableRow icon={CalendarIcon} label="Date" onEdit={noop}>
        From 12/03/2026 to 18/03/2026
      </EditableRow>
      <EditableRow icon={CloudRainIcon} label="Rain" showLabel onEdit={noop}>
        Yes
      </EditableRow>
      <EditableRow icon={EuroIcon} label="Amount">
        1 240,00 €
      </EditableRow>
      <EditableRow icon={FileTextIcon} label="Comment" missing onEdit={noop}>
        Add a comment
      </EditableRow>
      <EditableRow
        icon={FileTextIcon}
        label="Reference"
        action={
          <Button variant="link" size="small" onClick={noop}>
            Save
          </Button>
        }
      >
        PO-2026-0042
      </EditableRow>
    </Stack>
  </Stack>
);

export const Basic = Template.bind({});
Basic.args = {};

export default {
  component: EditableRow,
  title: "Components/Data Display/EditableRow",
} as Meta<typeof EditableRow>;

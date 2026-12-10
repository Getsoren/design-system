import { AlertTitle, Button, IconButton, Link, Stack } from "@mui/material";
import type { Meta, StoryFn } from "@storybook/react-vite";
import CloseIcon from "@/components/DataDisplay/Icons/CloseIcon";
import Alert from "./Alert";

const Template: StoryFn<typeof Alert> = (args) => (
  <Stack spacing={2} alignItems="stretch" justifyContent="center" sx={{ height: "100%", width: "100%" }}>
    <Alert {...args}>
      This is an <strong>default</strong> severity alert — check it out!
    </Alert>
    <Alert severity="error" {...args}>
      This is an <strong>error</strong> severity alert — check it out!
    </Alert>
    <Alert severity="warning" {...args}>
      This is a <strong>warning</strong> severity alert — check it out!
    </Alert>
    <Alert severity="info" {...args}>
      This is an <strong>info</strong> severity alert — check it out!
    </Alert>
    <Alert severity="success" {...args}>
      This is a <strong>success</strong> severity alert — check it out!
    </Alert>
    <Alert severity="primary" {...args}>
      This is a <strong>primary</strong> severity alert — check it out!
    </Alert>
    <Alert severity="secondary" {...args}>
      This is a <strong>secondary</strong> severity alert — check it out!
    </Alert>
  </Stack>
);

const TemplateWithTitle: StoryFn<typeof Alert> = (args) => (
  <Stack spacing={2} alignItems="stretch" justifyContent="center" sx={{ height: "100%", width: "100%" }}>
    <Alert {...args}>
      <AlertTitle>Default</AlertTitle>
      This is an error alert — <strong>check it out!</strong>
    </Alert>
    <Alert severity="error" {...args}>
      <AlertTitle>Error</AlertTitle>
      This is an error alert — <strong>check it out!</strong>
    </Alert>
    <Alert severity="warning" {...args}>
      <AlertTitle>Warning</AlertTitle>
      This is a warning alert — <strong>check it out!</strong>
    </Alert>
    <Alert severity="info" {...args}>
      <AlertTitle>Info</AlertTitle>
      This is an info alert — <strong>check it out!</strong>
    </Alert>
    <Alert severity="success" {...args}>
      <AlertTitle>Success</AlertTitle>
      This is a success alert — <strong>check it out!</strong>
    </Alert>
    <Alert severity="primary" {...args}>
      <AlertTitle>Primary</AlertTitle>
      This is a primary alert — <strong>check it out!</strong>
    </Alert>
    <Alert severity="secondary" {...args}>
      <AlertTitle>Primary</AlertTitle>
      This is a secondary alert — <strong>check it out!</strong>
    </Alert>
  </Stack>
);

const TemplateWithAction: StoryFn<typeof Alert> = (args) => (
  <Stack spacing={2} alignItems="stretch" justifyContent="center" sx={{ height: "100%", width: "100%" }}>
    <Alert
      severity="info"
      action={
        <Link component="button" variant="body2" color="inherit" underline="always">
          Details
        </Link>
      }
      {...args}
    >
      A text action sits on the message's line, as far from the edge as the icon.
    </Alert>
    <Alert
      severity="warning"
      action={
        <Button color="inherit" size="xSmall">
          Undo
        </Button>
      }
      {...args}
    >
      A button action keeps MUI's offsets.
    </Alert>
    <Alert
      severity="success"
      action={
        <IconButton color="inherit" size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      }
      {...args}
    >
      An icon button too.
    </Alert>
    <Alert severity="error" onClose={() => {}} {...args}>
      As the close button.
    </Alert>
  </Stack>
);

export const Standard = Template.bind({});
Standard.args = {
  variant: "standard",
};

export const Filled = Template.bind({});
Filled.args = {
  variant: "filled",
};

export const Outlined = Template.bind({});
Outlined.args = {
  variant: "outlined",
};

export const Square = Template.bind({});
Square.args = {
  square: true,
};

export const WithTitle = TemplateWithTitle.bind({});
WithTitle.args = {};

export const WithAction = TemplateWithAction.bind({});
WithAction.args = {};

export default {
  component: Alert,
  title: "Components/Feedback/Alert",
} as Meta<typeof Alert>;

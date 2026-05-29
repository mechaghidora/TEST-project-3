import type { Meta, StoryObj } from "@storybook/react";

import { TabsNav } from "@/components/tabs";

const meta: Meta = {
  title: "MUI/Tabs",
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => <TabsNav />,
};

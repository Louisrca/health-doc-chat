import type { Meta, StoryObj } from "@storybook/react-vite";

import EmptyMessagesPlaceholder from "./EmptyMessagesPlaceholder";

const meta = {
  component: EmptyMessagesPlaceholder,
} satisfies Meta<typeof EmptyMessagesPlaceholder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

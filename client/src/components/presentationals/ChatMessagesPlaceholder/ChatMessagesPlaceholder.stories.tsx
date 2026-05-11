import type { Meta, StoryObj } from "@storybook/react-vite";

import ChatMessagesPlaceholder from "./ChatMessagesPlaceholder";

const meta = {
  component: ChatMessagesPlaceholder,
} satisfies Meta<typeof ChatMessagesPlaceholder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

import type { Meta, StoryObj } from "@storybook/react-vite";

import Chat from "./Chat";

const meta = {
  component: Chat,
} satisfies Meta<typeof Chat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

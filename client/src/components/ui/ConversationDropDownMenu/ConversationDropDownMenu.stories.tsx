import type { Meta, StoryObj } from "@storybook/react-vite";

import ConversationDropDownMenu from "./ConversationDropDownMenu";

const meta = {
  component: ConversationDropDownMenu,
} satisfies Meta<typeof ConversationDropDownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

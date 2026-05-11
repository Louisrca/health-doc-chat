import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import InputChat from "./InputChat";

const meta = {
  component: InputChat,
} satisfies Meta<typeof InputChat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    isPending: false,
    handleSubmit: () => fn(),
    onSubmit: (data) => {
      alert(`Message submitted: ${data.message}`);
    },
    register: fn(),
  },
};

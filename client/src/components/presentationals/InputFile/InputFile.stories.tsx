import type { Meta, StoryObj } from "@storybook/react-vite";

import InputFile from "./InputFile";

const meta = {
  component: InputFile,
} satisfies Meta<typeof InputFile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

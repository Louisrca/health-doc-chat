import type { Meta, StoryObj } from "@storybook/react-vite";

import Card from "./Card";

const meta = {
  title: "UI/Card",
  component: Card,
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

const content =
  "This is a card component. It can be used to display content in a styled container.";

export const Primary: Story = {
  args: {
    children: content,
  },
};

export const Question: Story = {
  args: {
    children: content,
    variant: "question",
  },
};

export const Answer: Story = {
  args: {
    children: content,
    variant: "answer",
  },
};

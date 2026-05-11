import type { Meta, StoryObj } from "@storybook/react-vite";

import Button from "./Button";
import { HiArrowSmUp } from "react-icons/hi";

const meta = {
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const buttonIcon = <HiArrowSmUp className="h-4 w-4" />;

const handleButtonClick = () => {
  alert("Button clicked!");
};

const childrenContent = "Click me";

export const Primary: Story = {
  args: {
    children: childrenContent,
    onClick: handleButtonClick,
  },
};

export const Secondary: Story = {
  args: {
    children: childrenContent,
    onClick: handleButtonClick,
    variant: "secondary",
  },
};

export const WithIcon: Story = {
  args: {
    children: childrenContent,
    onClick: handleButtonClick,
    icon: <span>🚀</span>,
  },
};

export const SendVariant: Story = {
  args: {
    children: buttonIcon,
    onClick: handleButtonClick,
    variant: "send",
    buttonLabel: "send message",
  },
};

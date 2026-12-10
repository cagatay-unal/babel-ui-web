import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { Icon } from "../Icon";
import { VARIANTS, SIZES } from "@/shared/constants";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "A production-ready button component supporting semantic variants, sizes, loading states, icons, outlines, and accessible interactions.",
      },
    },
  },
  args: {
    variant: "primary",
    size: "md",
    outline: false,
    isLoading: false,
    disabled: false,
    children: "Button",
    type: "button",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "link", "success", "info", "warning", "danger"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "icon"],
    },
    outline: {
      control: "boolean",
    },
    isLoading: {
      control: "boolean",
    },
    loadingText: {
      control: "text",
    },
    leftIcon: {
      control: "select",
      options: [undefined, "save", "search", "arrow-left", "plus"],
    },
    rightIcon: {
      control: "select",
      options: [undefined, "save", "search", "arrow-right", "plus"],
    },
    disabled: {
      control: "boolean",
    },
    children: {
      control: "text",
    },
    type: {
      control: "select",
      options: ["button", "submit", "reset"],
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "primary",
    size: "md",
    outline: false,
    isLoading: false,
    disabled: false,
    children: "Button",
    type: "button",
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {VARIANTS.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant.charAt(0).toUpperCase() + variant.slice(1)}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      {SIZES.map((size) => (
        <Button key={size} variant="primary" size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
};

export const Outlined: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {VARIANTS.map((variant) => (
        <Button key={variant} variant={variant} outline>
          {variant.charAt(0).toUpperCase() + variant.slice(1)}
        </Button>
      ))}
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {VARIANTS.map((variant) => (
        <Button key={variant} variant={variant} leftIcon="plus">
          {variant.charAt(0).toUpperCase() + variant.slice(1)}
        </Button>
      ))}
    </div>
  ),
};
export const OutlineWithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {VARIANTS.map((variant) => (
        <Button key={variant} variant={variant} leftIcon="plus" outline>
          {variant.charAt(0).toUpperCase() + variant.slice(1)}
        </Button>
      ))}
    </div>
  ),
};

export const IconOnly: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      {SIZES.map((size) => (
        <Button key={size} variant="secondary" size={size}>
          <Icon name="badge-check" />
        </Button>
      ))}
    </div>
  ),
};
export const Loading: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button isLoading>Save</Button>
      <Button isLoading loadingText="Loading..." />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Primary</Button>
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div className="w-[320px]">
      <Button className="w-full">Continue</Button>
    </div>
  ),
};

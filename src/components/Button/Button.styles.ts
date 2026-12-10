import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 shrink-0",
    "rounded-sm",
    "text-sm font-medium whitespace-nowrap",
    "cursor-pointer",
    "transition-colors",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-ring",
    "disabled:opacity-50",
    "disabled:cursor-not-allowed",
    "aria-disabled:opacity-50",
    "aria-disabled:cursor-not-allowed",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-on-primary hover:bg-primary-dark",
        secondary: "bg-secondary text-on-secondary hover:bg-secondary-dark",
        success: "bg-success text-on-success hover:bg-success-dark",
        info: "bg-info text-on-info hover:bg-info-dark",
        warning: "bg-warning text-on-warning hover:bg-warning-dark",
        danger: "bg-danger text-on-danger hover:bg-danger-dark",
      },

      size: {
        xs: "h-6 gap-1 px-2",
        sm: "h-8 gap-1.5 px-3",
        md: "h-9 px-4 py-2",
        lg: "h-10 px-6",
        xl: "h-12 px-8",
        icon: "size-9",
      },
      outline: {
        true: "border bg-transparent",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "primary",
        outline: true,
        className: "border-primary text-primary hover:bg-primary hover:text-primary-foreground",
      },
      {
        variant: "secondary",
        outline: true,
        className: "border-secondary text-secondary hover:bg-secondary hover:text-on-secondary",
      },
      {
        variant: "success",
        outline: true,
        className: "border-success text-success hover:bg-success hover:text-on-success",
      },
      {
        variant: "info",
        outline: true,
        className: "border-info text-info hover:bg-info hover:text-on-info",
      },
      {
        variant: "warning",
        outline: true,
        className: "border-warning text-warning hover:bg-warning hover:text-on-warning",
      },
      {
        variant: "danger",
        outline: true,
        className: "border-danger text-danger hover:bg-danger hover:text-on-danger",
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
      outline: false,
    },
  },
);

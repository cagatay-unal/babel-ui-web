import type { ButtonHTMLAttributes } from "react";
import type { VariantProps } from "class-variance-authority";
import type { ChildrenProps, IsLoadingProps, LoadingTextProps, DisabledProps } from "@types";
import type { IconName } from "@components/Icon/types";
import { buttonVariants } from "./Button.styles";

export interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants>,
    ChildrenProps,
    IsLoadingProps,
    LoadingTextProps,
    DisabledProps {
  leftIcon?: IconName;
  rightIcon?: IconName;
}

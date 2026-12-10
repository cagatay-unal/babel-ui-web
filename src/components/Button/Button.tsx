import { forwardRef, type MouseEvent } from "react";
import { cn } from "@utils";
import { buttonVariants } from "./Button.styles";
import type { ButtonProps } from "./Button.types";
import { Icon } from "@components";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      children,
      variant,
      size,
      outline,
      isLoading,
      loadingText,
      leftIcon,
      rightIcon,
      disabled,
      type = "button",
      onClick,
      ...props
    },
    ref,
  ) => {
    const isDisabled = Boolean(disabled) || isLoading;
    const resolvedSize = size || "md";
    const iconSizeByButtonSize = {
      xs: "xs",
      sm: "sm",
      md: "md",
      lg: "lg",
      xl: "xl",
      icon: "md",
    } as const;

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      if (isDisabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || undefined}
        aria-disabled={isDisabled || undefined}
        aria-busy={isLoading || undefined}
        onClick={handleClick}
        className={cn(buttonVariants({ variant, size, outline }), className)}
        {...props}
      >
        {isLoading && (
          <Icon
            name="loader"
            size={iconSizeByButtonSize[resolvedSize]}
            aria-hidden="true"
            className="animate-spin"
          />
        )}
        {!isLoading && leftIcon && (
          <Icon name={leftIcon} size={iconSizeByButtonSize[resolvedSize]} aria-hidden="true" />
        )}
        {loadingText ? (
          <span role="status" aria-live="polite">
            {isLoading ? loadingText : children}
          </span>
        ) : (
          <>
            <span>{children}</span>
            {isLoading && (
              <span className="sr-only" role="status" aria-live="polite">
                Loading
              </span>
            )}
          </>
        )}
        {!isLoading && rightIcon && (
          <Icon name={rightIcon} size={iconSizeByButtonSize[resolvedSize]} aria-hidden="true" />
        )}
      </button>
    );
  },
);

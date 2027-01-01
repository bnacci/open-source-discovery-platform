import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonVariants, Button as ShadcnButton } from "@/components/ui/button";

export type ButtonVariant = "primary" | "outline" | "link";

/** Sizes adjust spacing or icon artwork whilst retaining a 44px touch target. */
export type ButtonSize =
  "xs" | "sm" | "default" | "lg" | "icon-xs" | "icon-sm" | "icon" | "icon-lg";

type BaseButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type NativeButtonProps = BaseButtonProps &
  Omit<
    ComponentProps<typeof ShadcnButton>,
    "variant" | "size" | "className"
  > & {
    isLink?: false;
    href?: never;
  };

type LinkButtonProps = BaseButtonProps &
  ComponentProps<typeof Link> & {
    isLink: true;
    disabled?: never;
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

const shadcnVariants = {
  primary: "default",
  outline: "outline",
  link: "link",
} as const satisfies Record<ButtonVariant, string>;

/**
 * Use a button primitive for actions and a Next.js link for navigation.
 * Buttons only submit forms when given `type="submit"`.
 * Give icon-only controls an accessible name, e.g. `aria-label="Search"`.
 */
export function Button({
  variant = "primary",
  size = "default",
  className,
  ...props
}: ButtonProps) {
  if (props.isLink) {
    const linkProps: Omit<typeof props, "isLink"> & { isLink?: true } = {
      ...props,
    };
    delete linkProps.isLink;

    return (
      <Link
        {...linkProps}
        className={buttonVariants({
          variant: shadcnVariants[variant],
          size,
          className,
        })}
        data-size={size}
      />
    );
  }

  const buttonProps = { ...props };
  delete buttonProps.isLink;
  const { type = "button", ...nativeButtonProps } = buttonProps;

  return (
    <ShadcnButton
      {...nativeButtonProps}
      type={type}
      variant={shadcnVariants[variant]}
      size={size}
      className={className}
      data-size={size}
    />
  );
}

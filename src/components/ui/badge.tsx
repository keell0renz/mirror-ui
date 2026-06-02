// AlignUI Badge v0.0.0

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import type { PolymorphicComponentProps } from "@/components/ui/utils/polymorphic";
import { recursiveCloneChildren } from "@/components/ui/utils/recursive-clone-children";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

const BADGE_ROOT_NAME = "BadgeRoot";
const BADGE_ICON_NAME = "BadgeIcon";
const BADGE_DOT_NAME = "BadgeDot";

export const badgeVariants = tv({
  slots: {
    root: "inline-flex items-center justify-center rounded-full leading-none transition duration-200 ease-out",
    icon: "shrink-0",
    dot: [
      // base
      "dot",
      "flex items-center justify-center",
      // before
      "before:size-1 before:rounded-full before:bg-current",
    ],
  },
  variants: {
    size: {
      small: {
        root: "h-4 gap-1.5 px-2 text-subheading-2xs uppercase has-[>.dot]:gap-2",
        icon: "-mx-1 size-3",
        dot: "-mx-2 size-4",
      },
      medium: {
        root: "h-5 gap-1.5 px-2 text-label-xs",
        icon: "-mx-1 size-4",
        dot: "-mx-1.5 size-4",
      },
    },
    variant: {
      filled: {
        root: "text-static-white",
      },
      light: {},
      lighter: {},
      stroke: {
        root: "ring-1 ring-inset ring-current",
      },
    },
    color: {
      gray: {},
      blue: {},
      orange: {},
      red: {},
      green: {},
      yellow: {},
      purple: {},
      sky: {},
      pink: {},
      teal: {},
    },
    disabled: {
      true: {
        root: "pointer-events-none",
      },
    },
    square: {
      true: {},
    },
  },
  compoundVariants: [
    //#region variant=filled
    {
      variant: "filled",
      color: "gray",
      class: {
        root: "bg-faded-base",
      },
    },
    {
      variant: "filled",
      color: "blue",
      class: {
        root: "bg-information-base",
      },
    },
    {
      variant: "filled",
      color: "orange",
      class: {
        root: "bg-warning-base",
      },
    },
    {
      variant: "filled",
      color: "red",
      class: {
        root: "bg-error-base",
      },
    },
    {
      variant: "filled",
      color: "green",
      class: {
        root: "bg-success-base",
      },
    },
    {
      variant: "filled",
      color: "yellow",
      class: {
        root: "bg-away-base",
      },
    },
    {
      variant: "filled",
      color: "purple",
      class: {
        root: "bg-feature-base",
      },
    },
    {
      variant: "filled",
      color: "sky",
      class: {
        root: "bg-verified-base",
      },
    },
    {
      variant: "filled",
      color: "pink",
      class: {
        root: "bg-highlighted-base",
      },
    },
    {
      variant: "filled",
      color: "teal",
      class: {
        root: "bg-stable-base",
      },
    },
    // #endregion

    //#region variant=light
    // Soft semantic fills: *-light tints don't flip in dark, so each color gets a
    // dark-aware translucent base fill + light text (mirror-ui accent convention).
    {
      variant: "light",
      color: "gray",
      class: {
        root: "bg-faded-light text-faded-dark mirror-dark:bg-faded-base/10 mirror-dark:text-faded-light",
      },
    },
    {
      variant: "light",
      color: "blue",
      class: {
        root: "bg-information-light text-information-dark mirror-dark:bg-information-base/10 mirror-dark:text-information-light",
      },
    },
    {
      variant: "light",
      color: "orange",
      class: {
        root: "bg-warning-light text-warning-dark mirror-dark:bg-warning-base/10 mirror-dark:text-warning-light",
      },
    },
    {
      variant: "light",
      color: "red",
      class: {
        root: "bg-error-light text-error-dark mirror-dark:bg-error-base/10 mirror-dark:text-error-light",
      },
    },
    {
      variant: "light",
      color: "green",
      class: {
        root: "bg-success-light text-success-dark mirror-dark:bg-success-base/10 mirror-dark:text-success-light",
      },
    },
    {
      variant: "light",
      color: "yellow",
      class: {
        root: "bg-away-light text-away-dark mirror-dark:bg-away-base/10 mirror-dark:text-away-light",
      },
    },
    {
      variant: "light",
      color: "purple",
      class: {
        root: "bg-feature-light text-feature-dark mirror-dark:bg-feature-base/10 mirror-dark:text-feature-light",
      },
    },
    {
      variant: "light",
      color: "sky",
      class: {
        root: "bg-verified-light text-verified-dark mirror-dark:bg-verified-base/10 mirror-dark:text-verified-light",
      },
    },
    {
      variant: "light",
      color: "pink",
      class: {
        root: "bg-highlighted-light text-highlighted-dark mirror-dark:bg-highlighted-base/10 mirror-dark:text-highlighted-light",
      },
    },
    {
      variant: "light",
      color: "teal",
      class: {
        root: "bg-stable-light text-stable-dark mirror-dark:bg-stable-base/10 mirror-dark:text-stable-light",
      },
    },
    //#endregion

    //#region variant=lighter
    // *-lighter fills don't flip in dark either — give each a dark-aware base/10 fill.
    {
      variant: "lighter",
      color: "gray",
      class: {
        root: "bg-faded-lighter text-faded-base mirror-dark:bg-faded-base/10 mirror-dark:text-faded-light",
      },
    },
    {
      variant: "lighter",
      color: "blue",
      class: {
        root: "bg-information-lighter text-information-base mirror-dark:bg-information-base/10 mirror-dark:text-information-light",
      },
    },
    {
      variant: "lighter",
      color: "orange",
      class: {
        root: "bg-warning-lighter text-warning-base mirror-dark:bg-warning-base/10 mirror-dark:text-warning-light",
      },
    },
    {
      variant: "lighter",
      color: "red",
      class: {
        root: "bg-error-lighter text-error-base mirror-dark:bg-error-base/10 mirror-dark:text-error-light",
      },
    },
    {
      variant: "lighter",
      color: "green",
      class: {
        root: "bg-success-lighter text-success-base mirror-dark:bg-success-base/10 mirror-dark:text-success-light",
      },
    },
    {
      variant: "lighter",
      color: "yellow",
      class: {
        root: "bg-away-lighter text-away-base mirror-dark:bg-away-base/10 mirror-dark:text-away-light",
      },
    },
    {
      variant: "lighter",
      color: "purple",
      class: {
        root: "bg-feature-lighter text-feature-base mirror-dark:bg-feature-base/10 mirror-dark:text-feature-light",
      },
    },
    {
      variant: "lighter",
      color: "sky",
      class: {
        root: "bg-verified-lighter text-verified-base mirror-dark:bg-verified-base/10 mirror-dark:text-verified-light",
      },
    },
    {
      variant: "lighter",
      color: "pink",
      class: {
        root: "bg-highlighted-lighter text-highlighted-base mirror-dark:bg-highlighted-base/10 mirror-dark:text-highlighted-light",
      },
    },
    {
      variant: "lighter",
      color: "teal",
      class: {
        root: "bg-stable-lighter text-stable-base mirror-dark:bg-stable-base/10 mirror-dark:text-stable-light",
      },
    },
    //#endregion

    //#region variant=stroke
    {
      variant: "stroke",
      color: "gray",
      class: {
        root: "text-faded-base",
      },
    },
    {
      variant: "stroke",
      color: "blue",
      class: {
        root: "text-information-base",
      },
    },
    {
      variant: "stroke",
      color: "orange",
      class: {
        root: "text-warning-base",
      },
    },
    {
      variant: "stroke",
      color: "red",
      class: {
        root: "text-error-base",
      },
    },
    {
      variant: "stroke",
      color: "green",
      class: {
        root: "text-success-base",
      },
    },
    {
      variant: "stroke",
      color: "yellow",
      class: {
        root: "text-away-base",
      },
    },
    {
      variant: "stroke",
      color: "purple",
      class: {
        root: "text-feature-base",
      },
    },
    {
      variant: "stroke",
      color: "sky",
      class: {
        root: "text-verified-base",
      },
    },
    {
      variant: "stroke",
      color: "pink",
      class: {
        root: "text-highlighted-base",
      },
    },
    {
      variant: "stroke",
      color: "teal",
      class: {
        root: "text-stable-base",
      },
    },
    //#endregion

    //#region square
    {
      size: "small",
      square: true,
      class: {
        root: "min-w-4 px-1",
      },
    },
    {
      size: "medium",
      square: true,
      class: {
        root: "min-w-5 px-1",
      },
    },
    //#endregion

    //#region disabled
    {
      disabled: true,
      variant: ["stroke", "filled", "light", "lighter"],
      color: ["red", "gray", "blue", "orange", "green", "yellow", "purple", "sky", "pink", "teal"],
      class: {
        root: ["ring-1 ring-inset ring-border", "bg-transparent text-foreground-disabled"],
      },
    },
    //#endregion
  ],
  defaultVariants: {
    variant: "filled",
    size: "small",
    color: "gray",
  },
});

type BadgeSharedProps = VariantProps<typeof badgeVariants>;

type BadgeRootProps = VariantProps<typeof badgeVariants> &
  React.HTMLAttributes<HTMLDivElement> & {
    asChild?: boolean;
  };

const BadgeRoot = React.forwardRef<HTMLDivElement, BadgeRootProps>(
  ({ asChild, size, variant, color, disabled, square, children, className, ...rest }, forwardedRef) => {
    const uniqueId = React.useId();
    const Component = asChild ? Slot : "div";
    const { root } = badgeVariants({ size, variant, color, disabled, square });

    const sharedProps: BadgeSharedProps = {
      size,
      variant,
      color,
    };

    const extendedChildren = recursiveCloneChildren(children as React.ReactElement[], sharedProps, [BADGE_ICON_NAME, BADGE_DOT_NAME], uniqueId, asChild);

    return (
      <Component ref={forwardedRef} className={root({ class: className })} {...rest}>
        {extendedChildren}
      </Component>
    );
  },
);
BadgeRoot.displayName = BADGE_ROOT_NAME;

function BadgeIcon<T extends React.ElementType>({ className, size, variant, color, as, ...rest }: PolymorphicComponentProps<T, BadgeSharedProps>) {
  const Component = as || "div";
  const { icon } = badgeVariants({ size, variant, color });

  return <Component className={icon({ class: className })} {...rest} />;
}
BadgeIcon.displayName = BADGE_ICON_NAME;

type BadgeDotProps = BadgeSharedProps & Omit<React.HTMLAttributes<HTMLDivElement>, "color">;

function BadgeDot({ size, variant, color, className, ...rest }: BadgeDotProps) {
  const { dot } = badgeVariants({ size, variant, color });

  return <div className={dot({ class: className })} {...rest} />;
}
BadgeDot.displayName = BADGE_DOT_NAME;

export { BadgeRoot as Root, BadgeIcon as Icon, BadgeDot as Dot };

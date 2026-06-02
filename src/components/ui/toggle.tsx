// mirror-ui — Toggle
// A two-state pressable button (distinct from Switch — this is a toolbar-style
// press, e.g. bold/italic). On state fills with `bg-accent`. Uses the `radix-ui`
// umbrella. Shares its variants with ToggleGroup.

"use client";

import * as React from "react";
import { Toggle as TogglePrimitive } from "radix-ui";

import { tv, type VariantProps } from "@/components/ui/utils/tv";

export const toggleVariants = tv({
  base: [
    "text-muted-foreground inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg outline-none",
    "cursor-pointer transition duration-200 ease-out",
    "hover:bg-muted hover:text-foreground",
    "focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring",
    "data-[state=on]:bg-accent data-[state=on]:text-foreground",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-foreground-disabled",
    "[&>svg]:size-5 [&>svg]:shrink-0",
  ],
  variants: {
    variant: {
      default: "bg-transparent",
      outline: "ring-border bg-card ring-1 ring-inset hover:ring-stroke-sub-300",
    },
    size: {
      medium: "h-9 min-w-9 px-2.5 text-label-sm",
      small: "h-8 min-w-8 px-2 text-label-sm",
      large: "h-10 min-w-10 px-3 text-label-sm",
    },
  },
  defaultVariants: { variant: "default", size: "medium" },
});

export interface ToggleProps extends React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root>, VariantProps<typeof toggleVariants> {}

const Toggle = React.forwardRef<React.ComponentRef<typeof TogglePrimitive.Root>, ToggleProps>(({ className, variant, size, ...rest }, forwardedRef) => (
  <TogglePrimitive.Root ref={forwardedRef} className={toggleVariants({ variant, size, class: className })} {...rest} />
));
Toggle.displayName = "Toggle";

export { Toggle as Root };

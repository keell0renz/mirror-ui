// mirror-ui — ToggleGroup
// A set of Toggles sharing one selection (single or multiple). Reuses toggleVariants
// so items match standalone Toggles; the group context propagates variant/size.
// Dot-namespace: Root / Item.

"use client";

import * as React from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";

import { toggleVariants } from "@/components/ui/toggle";
import { cn } from "@/lib/utils/cn";
import type { VariantProps } from "@/components/ui/utils/tv";

type ToggleVariantProps = VariantProps<typeof toggleVariants>;

const ToggleGroupContext = React.createContext<ToggleVariantProps>({ variant: "default", size: "medium" });

export type ToggleGroupRootProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> & ToggleVariantProps;

const ToggleGroupRoot = React.forwardRef<React.ComponentRef<typeof ToggleGroupPrimitive.Root>, ToggleGroupRootProps>(
  ({ className, variant = "default", size = "medium", children, ...rest }, forwardedRef) => {
    const ctx = React.useMemo<ToggleVariantProps>(() => ({ variant, size }), [variant, size]);
    return (
      <ToggleGroupPrimitive.Root ref={forwardedRef} className={cn("flex items-center gap-1", className)} {...rest}>
        <ToggleGroupContext.Provider value={ctx}>{children}</ToggleGroupContext.Provider>
      </ToggleGroupPrimitive.Root>
    );
  },
);
ToggleGroupRoot.displayName = "ToggleGroupRoot";

export type ToggleGroupItemProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> & ToggleVariantProps;

const ToggleGroupItem = React.forwardRef<React.ComponentRef<typeof ToggleGroupPrimitive.Item>, ToggleGroupItemProps>(
  ({ className, variant, size, ...rest }, forwardedRef) => {
    const ctx = React.useContext(ToggleGroupContext);
    return (
      <ToggleGroupPrimitive.Item
        ref={forwardedRef}
        className={toggleVariants({ variant: variant ?? ctx.variant, size: size ?? ctx.size, class: className })}
        {...rest}
      />
    );
  },
);
ToggleGroupItem.displayName = "ToggleGroupItem";

export { ToggleGroupRoot as Root, ToggleGroupItem as Item };

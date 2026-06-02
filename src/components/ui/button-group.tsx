// mirror-ui — ButtonGroup
// A horizontal cluster of segmented actions that share one ring and collapse their
// inner radii so they read as a single control. Dot-namespace: Root / Item / Icon.

"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { tv, type VariantProps } from "@/components/ui/utils/tv";

const buttonGroupVariants = tv({
  slots: {
    root: [
      "isolate inline-flex items-center",
      // collapse inner edges into one shared ring
      "[&>*]:relative [&>*]:ring-1 [&>*]:ring-inset [&>*]:ring-border",
      "[&>*:not(:first-child)]:-ml-px",
      "[&>*:not(:first-child):not(:last-child)]:rounded-none",
      "[&>*:first-child]:rounded-r-none [&>*:last-child]:rounded-l-none",
      // active/hover item rises above its neighbours so its ring isn't clipped
      "[&>*:hover]:z-10 [&>*:focus-visible]:z-10 [&>*[data-active=true]]:z-10",
    ],
    item: [
      "text-label-sm text-muted-foreground bg-card inline-flex items-center justify-center gap-2 whitespace-nowrap outline-none",
      "cursor-pointer transition duration-200 ease-out",
      "hover:bg-muted hover:text-foreground",
      "focus-visible:ring-ring",
      "data-[active=true]:bg-muted data-[active=true]:text-foreground",
      "disabled:cursor-not-allowed disabled:text-foreground-disabled disabled:hover:bg-card",
    ],
    icon: "size-4 shrink-0",
  },
  variants: {
    size: {
      medium: { item: "h-9 rounded-lg px-3" },
      small: { item: "h-8 rounded-lg px-2.5" },
      xsmall: { item: "h-7 rounded-md px-2" },
    },
  },
  defaultVariants: { size: "medium" },
});

type ButtonGroupSharedProps = VariantProps<typeof buttonGroupVariants>;

const ButtonGroupContext = React.createContext<ButtonGroupSharedProps>({});

export interface ButtonGroupRootProps extends React.HTMLAttributes<HTMLDivElement>, ButtonGroupSharedProps {}

function ButtonGroupRoot({ className, size = "medium", ...rest }: ButtonGroupRootProps) {
  const { root } = buttonGroupVariants({ size });
  const ctx = React.useMemo<ButtonGroupSharedProps>(() => ({ size }), [size]);
  return (
    <ButtonGroupContext.Provider value={ctx}>
      <div role="group" className={root({ class: className })} {...rest} />
    </ButtonGroupContext.Provider>
  );
}
ButtonGroupRoot.displayName = "ButtonGroup.Root";

export interface ButtonGroupItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  /** Marks the item as the current selection (segmented-control style). */
  active?: boolean;
}

function ButtonGroupItem({ asChild, active, className, ...rest }: ButtonGroupItemProps) {
  const ctx = React.useContext(ButtonGroupContext);
  const { item } = buttonGroupVariants(ctx);
  const Component = asChild ? Slot : "button";
  return <Component type={asChild ? undefined : "button"} data-active={active ? "true" : undefined} className={item({ class: className })} {...rest} />;
}
ButtonGroupItem.displayName = "ButtonGroup.Item";

function ButtonGroupIcon({ as: Icon, className }: { as: React.ComponentType<{ className?: string }>; className?: string }) {
  const ctx = React.useContext(ButtonGroupContext);
  const { icon } = buttonGroupVariants(ctx);
  return <Icon className={icon({ class: className })} />;
}
ButtonGroupIcon.displayName = "ButtonGroup.Icon";

export { ButtonGroupRoot as Root, ButtonGroupItem as Item, ButtonGroupIcon as Icon, buttonGroupVariants };

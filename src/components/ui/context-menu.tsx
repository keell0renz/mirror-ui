// mirror-ui — ContextMenu
// Right-click menu. Visually identical to Dropdown (same card/item treatment) but
// triggered by contextmenu. Uses the `radix-ui` umbrella. Portal carries `mirror-ui`.

"use client";

import * as React from "react";
import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import { RiArrowRightSLine } from "@remixicon/react";

import { cn } from "@/lib/utils/cn";
import { type PolymorphicComponentProps } from "@/components/ui/utils/polymorphic";

const ContextMenuRoot = ContextMenuPrimitive.Root;
const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
const ContextMenuGroupPrimitive = ContextMenuPrimitive.Group;
const ContextMenuSub = ContextMenuPrimitive.Sub;
const ContextMenuCheckboxItem = ContextMenuPrimitive.CheckboxItem;
const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;
const ContextMenuRadioItem = ContextMenuPrimitive.RadioItem;
const ContextMenuSeparator = ContextMenuPrimitive.Separator;

const ContextMenuContent = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content>
>(({ className, ...rest }, forwardedRef) => (
  <ContextMenuPrimitive.Portal>
    <ContextMenuPrimitive.Content
      ref={forwardedRef}
      className={cn(
        "mirror-ui",
        "bg-card shadow-regular-md z-50 min-w-52 overflow-hidden rounded-2xl p-2",
        "flex flex-col gap-1",
        "scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-out data-[state=open]:scale-100 data-[state=open]:opacity-100",
        className,
      )}
      {...rest}
    />
  </ContextMenuPrimitive.Portal>
));
ContextMenuContent.displayName = "ContextMenuContent";

const ContextMenuItem = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> & { inset?: boolean }
>(({ className, inset, ...rest }, forwardedRef) => (
  <ContextMenuPrimitive.Item
    ref={forwardedRef}
    className={cn(
      "group/item text-paragraph-sm text-foreground relative cursor-pointer rounded-lg p-2 outline-none select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      "data-[highlighted]:bg-muted",
      "focus:outline-none",
      "data-[disabled]:text-foreground-disabled data-[disabled]:cursor-not-allowed",
      inset && "pl-9",
      className,
    )}
    {...rest}
  />
));
ContextMenuItem.displayName = "ContextMenuItem";

function ContextItemIcon<T extends React.ElementType>({ className, as, ...rest }: PolymorphicComponentProps<T>) {
  const Component = as || "div";
  return <Component className={cn("text-muted-foreground size-5", "group-has-[[data-disabled]]:text-foreground-disabled", className)} {...rest} />;
}
ContextItemIcon.displayName = "ContextItemIcon";

const ContextMenuLabel = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label>
>(({ className, ...rest }, forwardedRef) => (
  <ContextMenuPrimitive.Label ref={forwardedRef} className={cn("text-subheading-xs text-foreground-soft px-2 py-1 uppercase", className)} {...rest} />
));
ContextMenuLabel.displayName = "ContextMenuLabel";

const ContextMenuSubTrigger = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger> & { inset?: boolean }
>(({ className, inset, children, ...rest }, forwardedRef) => (
  <ContextMenuPrimitive.SubTrigger
    ref={forwardedRef}
    className={cn(
      "group/item text-paragraph-sm text-foreground relative cursor-pointer rounded-lg p-2 outline-0 select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      "data-[highlighted]:bg-muted data-[state=open]:bg-muted",
      "data-[disabled]:text-foreground-disabled data-[disabled]:cursor-not-allowed",
      inset && "pl-9",
      className,
    )}
    {...rest}
  >
    {children}
    <span className="flex-1" />
    <ContextItemIcon as={RiArrowRightSLine} />
  </ContextMenuPrimitive.SubTrigger>
));
ContextMenuSubTrigger.displayName = "ContextMenuSubTrigger";

const ContextMenuSubContent = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent>
>(({ className, ...rest }, forwardedRef) => (
  <ContextMenuPrimitive.SubContent
    ref={forwardedRef}
    className={cn(
      "mirror-ui",
      "bg-card shadow-regular-md z-50 w-max overflow-hidden rounded-2xl p-2",
      "flex flex-col gap-1",
      "scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-out data-[state=open]:scale-100 data-[state=open]:opacity-100",
      className,
    )}
    {...rest}
  />
));
ContextMenuSubContent.displayName = "ContextMenuSubContent";

export {
  ContextMenuRoot as Root,
  ContextMenuTrigger as Trigger,
  ContextMenuContent as Content,
  ContextMenuItem as Item,
  ContextItemIcon as ItemIcon,
  ContextMenuGroupPrimitive as Group,
  ContextMenuLabel as Label,
  ContextMenuSub as MenuSub,
  ContextMenuSubTrigger as MenuSubTrigger,
  ContextMenuSubContent as MenuSubContent,
  ContextMenuCheckboxItem as CheckboxItem,
  ContextMenuRadioGroup as RadioGroup,
  ContextMenuRadioItem as RadioItem,
  ContextMenuSeparator as Separator,
};

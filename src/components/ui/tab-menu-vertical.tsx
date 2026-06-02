// mirror-ui — TabMenuVertical
// Vertical counterpart to TabMenuHorizontal (settings-style side nav). Active item
// gets a filled muted surface + a left accent bar. Dot-namespace mirrors the
// horizontal API: Root / List / Trigger / Icon / ArrowIcon / Content.

"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/lib/utils/cn";
import type { PolymorphicComponentProps } from "@/components/ui/utils/polymorphic";

const TabMenuVerticalContent = TabsPrimitive.Content;
TabMenuVerticalContent.displayName = "TabMenuVerticalContent";

const TabMenuVerticalRoot = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Root>,
  Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>, "orientation">
>(({ className, ...rest }, forwardedRef) => {
  return <TabsPrimitive.Root ref={forwardedRef} orientation="vertical" className={cn("w-full", className)} {...rest} />;
});
TabMenuVerticalRoot.displayName = "TabMenuVerticalRoot";

const TabMenuVerticalList = React.forwardRef<React.ComponentRef<typeof TabsPrimitive.List>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>>(
  ({ className, ...rest }, forwardedRef) => {
    return <TabsPrimitive.List ref={forwardedRef} className={cn("flex flex-col gap-1", className)} {...rest} />;
  },
);
TabMenuVerticalList.displayName = "TabMenuVerticalList";

const TabMenuVerticalTrigger = React.forwardRef<React.ComponentRef<typeof TabsPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>>(
  ({ className, ...rest }, forwardedRef) => {
    return (
      <TabsPrimitive.Trigger
        ref={forwardedRef}
        className={cn(
          // base
          "group/tab-item text-label-sm text-muted-foreground relative w-full rounded-lg px-3 py-2 text-left outline-none",
          "flex items-center gap-2.5",
          "disabled:text-foreground-disabled cursor-pointer transition duration-200 ease-out disabled:cursor-not-allowed",
          // hover
          "hover:bg-muted hover:text-foreground",
          // focus
          "focus:outline-none",
          // active — filled surface + left accent bar
          "data-[state=active]:bg-muted data-[state=active]:text-foreground",
          "data-[state=active]:before:bg-primary-base data-[state=active]:before:absolute data-[state=active]:before:top-1.5 data-[state=active]:before:bottom-1.5 data-[state=active]:before:-left-0.5 data-[state=active]:before:w-0.5 data-[state=active]:before:rounded-full",
          className,
        )}
        {...rest}
      />
    );
  },
);
TabMenuVerticalTrigger.displayName = "TabMenuVerticalTrigger";

function TabMenuVerticalIcon<T extends React.ElementType>({ className, as, ...rest }: PolymorphicComponentProps<T>) {
  const Component = as || "div";
  return (
    <Component
      className={cn("text-muted-foreground size-5 transition duration-200 ease-out", "group-data-[state=active]/tab-item:text-primary-base", className)}
      {...rest}
    />
  );
}
TabMenuVerticalIcon.displayName = "TabMenuVerticalIcon";

function TabMenuVerticalArrowIcon<T extends React.ElementType>({ className, as, ...rest }: PolymorphicComponentProps<T, React.HTMLAttributes<HTMLDivElement>>) {
  const Component = as || "div";
  return <Component className={cn("text-foreground-soft ml-auto size-5", className)} {...rest} />;
}
TabMenuVerticalArrowIcon.displayName = "TabMenuVerticalArrowIcon";

export {
  TabMenuVerticalRoot as Root,
  TabMenuVerticalList as List,
  TabMenuVerticalTrigger as Trigger,
  TabMenuVerticalIcon as Icon,
  TabMenuVerticalArrowIcon as ArrowIcon,
  TabMenuVerticalContent as Content,
};

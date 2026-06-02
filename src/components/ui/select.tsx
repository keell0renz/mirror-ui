// AlignUI Select v0.0.0

"use client";

import * as React from "react";
import * as ScrollAreaPrimitives from "@radix-ui/react-scroll-area";
import * as SelectPrimitives from "@radix-ui/react-select";
import { Slottable } from "@radix-ui/react-slot";
import { RiArrowDownSLine, RiCheckLine } from "@remixicon/react";

import { cn } from "@/lib/utils/cn";
import type { PolymorphicComponentProps } from "@/components/ui/utils/polymorphic";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

export const selectVariants = tv({
  slots: {
    triggerRoot: [
      // base
      "group/trigger min-w-0 shrink-0 bg-card shadow-regular-xs outline-none ring-1 ring-inset ring-border",
      "text-paragraph-sm text-foreground",
      "flex items-center text-left",
      "transition duration-200 ease-out",
      // hover
      "hover:bg-muted hover:ring-transparent",
      // focus
      "focus:shadow-button-important-focus focus:outline-none focus:ring-ring",
      "focus:text-foreground data-[placeholder]:focus:text-foreground",
      // disabled
      "cursor-pointer disabled:cursor-not-allowed disabled:bg-muted disabled:text-foreground-disabled disabled:shadow-none disabled:ring-transparent data-[placeholder]:disabled:text-foreground-disabled",
      // placeholder state
      "data-[placeholder]:text-muted-foreground",
    ],
    triggerArrow: [
      // base
      "ml-auto size-5 shrink-0",
      "transition duration-200 ease-out",
      // placeholder state
      "group-data-[placeholder]/trigger:text-foreground-soft",
      // filled state
      "text-muted-foreground",
      // hover
      "group-hover/trigger:text-muted-foreground group-data-[placeholder]/trigger:group-hover:text-muted-foreground",
      // focus
      "group-focus/trigger:text-foreground group-data-[placeholder]/trigger:group-focus/trigger:text-foreground",
      // disabled
      "group-disabled/trigger:text-foreground-disabled group-data-[placeholder]/trigger:group-disabled/trigger:text-foreground-disabled",
      // open
      "group-data-[state=open]/trigger:rotate-180",
    ],
    triggerIcon: [
      // base
      "h-5 w-auto min-w-0 shrink-0 object-contain text-muted-foreground",
      "transition duration-200 ease-out",
      // placeholder state
      "group-data-[placeholder]/trigger:text-foreground-soft",
      // hover
      "group-hover/trigger:text-muted-foreground group-data-[placeholder]/trigger:group-hover:text-muted-foreground",
      // disabled
      "group-disabled/trigger:text-foreground-disabled group-data-[placeholder]/trigger:group-disabled/trigger:text-foreground-disabled",
      "group-disabled/trigger:[&:not(.remixicon)]:opacity-[.48]",
    ],
    selectItemIcon: [
      "size-5 shrink-0 bg-[length:1.25rem] text-muted-foreground",
      // 'group-has-[&]-ml-0.5',
      // disabled
      "[[data-disabled]_&:not(.remixicon)]:opacity-[.48] [[data-disabled]_&]:text-foreground-disabled",
    ],
  },
  variants: {
    size: {
      medium: {},
      small: {},
      xsmall: {},
    },
    variant: {
      default: {
        triggerRoot: "w-full",
      },
      compact: {
        triggerRoot: "w-auto",
      },
      compactForInput: {
        triggerRoot: [
          // base
          "w-auto rounded-none shadow-none ring-0",
          // focus
          "focus:bg-muted focus:shadow-none focus:ring-0 focus:ring-transparent",
        ],
      },
      inline: {
        triggerRoot: [
          // base
          "h-5 min-h-5 w-auto gap-0 rounded-none bg-transparent p-0 text-muted-foreground shadow-none ring-0",
          // hover
          "hover:bg-transparent hover:text-foreground",
          // focus
          "focus:shadow-none",
          // open
          "data-[state=open]:text-foreground",
        ],
        triggerIcon: [
          // base
          "mr-1.5 text-foreground-soft",
          // hover
          "group-hover/trigger:text-muted-foreground",
          // open
          "group-data-[state=open]/trigger:text-muted-foreground",
        ],
        triggerArrow: [
          // base
          "ml-0.5",
          // hover
          "group-hover/trigger:text-foreground",
          // open
          "group-data-[state=open]/trigger:text-foreground",
        ],
        selectItemIcon: "text-foreground-soft group-hover/trigger:text-muted-foreground",
      },
    },
    hasError: {
      true: {
        triggerRoot: [
          // base
          "ring-error-base",
          // focus
          "focus:shadow-button-error-focus focus:ring-error-base",
        ],
      },
    },
  },
  compoundVariants: [
    //#region default
    {
      size: "medium",
      variant: "default",
      class: {
        triggerRoot: "h-10 min-h-10 gap-2 rounded-10 pl-3 pr-2.5",
      },
    },
    {
      size: "small",
      variant: "default",
      class: {
        triggerRoot: "h-9 min-h-9 gap-2 rounded-lg pl-2.5 pr-2",
      },
    },
    {
      size: "xsmall",
      variant: "default",
      class: {
        triggerRoot: "h-8 min-h-8 gap-1.5 rounded-lg pl-2 pr-1.5",
      },
    },
    //#endregion

    //#region compact
    {
      size: "medium",
      variant: "compact",
      class: {
        triggerRoot: "h-10 gap-1 rounded-10 pl-3 pr-2.5",
        triggerIcon: "-ml-0.5",
        selectItemIcon: "group-has-[&]/trigger:-ml-0.5",
      },
    },
    {
      size: "small",
      variant: "compact",
      class: {
        triggerRoot: "h-9 gap-1 rounded-lg pl-3 pr-2",
        triggerIcon: "-ml-0.5",
        selectItemIcon: "group-has-[&]/trigger:-ml-0.5",
      },
    },
    {
      size: "xsmall",
      variant: "compact",
      class: {
        triggerRoot: "h-8 gap-0.5 rounded-lg pl-2.5 pr-1.5",
        triggerIcon: "-ml-0.5 size-4",
        selectItemIcon: "size-4 bg-[length:1rem] group-has-[&]/trigger:-ml-0.5",
      },
    },
    //#endregion

    //#region compactForInput
    {
      size: "medium",
      variant: "compactForInput",
      class: {
        triggerRoot: "pl-2.5 pr-2",
        triggerIcon: "mr-2",
        triggerArrow: "ml-0.5",
      },
    },
    {
      size: "small",
      variant: "compactForInput",
      class: {
        triggerRoot: "px-2",
        triggerIcon: "mr-2",
        triggerArrow: "ml-0.5",
      },
    },
    {
      size: "xsmall",
      variant: "compactForInput",
      class: {
        triggerRoot: "pl-2 pr-1.5",
        triggerIcon: "mr-1.5 size-4",
        triggerArrow: "ml-0.5",
        selectItemIcon: "size-4 bg-[length:1rem]",
      },
    },
    //#endregion
  ],
  defaultVariants: {
    variant: "default",
    size: "medium",
  },
});

type SelectContextType = Pick<VariantProps<typeof selectVariants>, "variant" | "size" | "hasError">;

const SelectContext = React.createContext<SelectContextType>({
  size: "medium",
  variant: "default",
  hasError: false,
});

const useSelectContext = () => React.useContext(SelectContext);

const SelectRoot = ({ size = "medium", variant = "default", hasError, ...rest }: React.ComponentProps<typeof SelectPrimitives.Root> & SelectContextType) => {
  return (
    <SelectContext.Provider value={{ size, variant, hasError }}>
      <SelectPrimitives.Root {...rest} />
    </SelectContext.Provider>
  );
};
SelectRoot.displayName = "SelectRoot";

const SelectGroup = SelectPrimitives.Group;
SelectGroup.displayName = "SelectGroup";

const SelectValue = SelectPrimitives.Value;
SelectValue.displayName = "SelectValue";

const SelectSeparator = SelectPrimitives.Separator;
SelectSeparator.displayName = "SelectSeparator";

const SelectGroupLabel = SelectPrimitives.Label;
SelectGroupLabel.displayName = "SelectGroupLabel";

const SELECT_TRIGGER_ICON_NAME = "SelectTriggerIcon";

const SelectTrigger = React.forwardRef<React.ComponentRef<typeof SelectPrimitives.Trigger>, React.ComponentPropsWithoutRef<typeof SelectPrimitives.Trigger>>(
  ({ className, children, ...rest }, forwardedRef) => {
    const { size, variant, hasError } = useSelectContext();

    const { triggerRoot, triggerArrow } = selectVariants({
      size,
      variant,
      hasError,
    });

    return (
      <SelectPrimitives.Trigger ref={forwardedRef} className={triggerRoot({ class: className })} {...rest}>
        <Slottable>{children}</Slottable>
        <SelectPrimitives.Icon asChild>
          <RiArrowDownSLine className={triggerArrow()} />
        </SelectPrimitives.Icon>
      </SelectPrimitives.Trigger>
    );
  },
);

SelectTrigger.displayName = "SelectTrigger";

function TriggerIcon<T extends React.ElementType = "div">({ as, className, ...rest }: PolymorphicComponentProps<T>) {
  const Component = as || "div";

  const { size, variant, hasError } = useSelectContext();
  const { triggerIcon } = selectVariants({ size, variant, hasError });

  return <Component className={triggerIcon({ class: className })} {...rest} />;
}
TriggerIcon.displayName = SELECT_TRIGGER_ICON_NAME;

const SelectContent = React.forwardRef<React.ComponentRef<typeof SelectPrimitives.Content>, React.ComponentPropsWithoutRef<typeof SelectPrimitives.Content>>(
  ({ className, position = "popper", children, sideOffset = 8, collisionPadding = 8, ...rest }, forwardedRef) => (
    <SelectPrimitives.Portal>
      <SelectPrimitives.Content
        ref={forwardedRef}
        className={cn(
          "mirror-ui",
          // base
          "bg-card shadow-regular-md relative z-50 overflow-hidden rounded-2xl",
          // widths
          "max-w-[max(var(--radix-select-trigger-width),320px)] min-w-[--radix-select-trigger-width]",
          // heights
          "max-h-[--radix-select-content-available-height]",
          // animation
          "scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-out data-[state=open]:scale-100 data-[state=open]:opacity-100",
          className,
        )}
        sideOffset={sideOffset}
        position={position}
        collisionPadding={collisionPadding}
        {...rest}
      >
        <ScrollAreaPrimitives.Root type="auto">
          <SelectPrimitives.Viewport asChild>
            <ScrollAreaPrimitives.Viewport style={{ overflowY: undefined }} className="max-h-[196px] w-full scroll-py-2 overflow-auto p-2">
              {children}
            </ScrollAreaPrimitives.Viewport>
          </SelectPrimitives.Viewport>
          <ScrollAreaPrimitives.Scrollbar orientation="vertical">
            <ScrollAreaPrimitives.Thumb className="bg-accent !w-1 rounded" />
          </ScrollAreaPrimitives.Scrollbar>
        </ScrollAreaPrimitives.Root>
      </SelectPrimitives.Content>
    </SelectPrimitives.Portal>
  ),
);

SelectContent.displayName = "SelectContent";

const SelectItem = React.forwardRef<React.ComponentRef<typeof SelectPrimitives.Item>, React.ComponentPropsWithoutRef<typeof SelectPrimitives.Item>>(
  ({ className, children, ...rest }, forwardedRef) => {
    const { size } = useSelectContext();

    return (
      <SelectPrimitives.Item
        ref={forwardedRef}
        className={cn(
          // base
          "group text-paragraph-sm text-foreground relative cursor-pointer rounded-lg p-2 pr-9 select-none",
          "flex items-center gap-2 transition duration-200 ease-out",
          // disabled
          "data-[disabled]:text-foreground-disabled data-[disabled]:pointer-events-none",
          // hover, focus
          "data-[highlighted]:bg-muted data-[highlighted]:outline-0",
          {
            "gap-1.5 pr-[34px]": size === "xsmall",
          },
          className,
        )}
        {...rest}
      >
        <SelectPrimitives.ItemText asChild>
          <span
            className={cn(
              // base
              "flex flex-1 items-center gap-2",
              // disabled
              "group-disabled:text-foreground-disabled",
              {
                "gap-1.5": size === "xsmall",
              },
            )}
          >
            {typeof children === "string" ? <span className="line-clamp-1">{children}</span> : children}
          </span>
        </SelectPrimitives.ItemText>
        <SelectPrimitives.ItemIndicator asChild>
          <RiCheckLine className="text-muted-foreground absolute top-1/2 right-2 size-5 shrink-0 -translate-y-1/2" />
        </SelectPrimitives.ItemIndicator>
      </SelectPrimitives.Item>
    );
  },
);

SelectItem.displayName = "SelectItem";

function SelectItemIcon<T extends React.ElementType>({ as, className, ...rest }: PolymorphicComponentProps<T>) {
  const { size, variant } = useSelectContext();
  const { selectItemIcon } = selectVariants({ size, variant });

  const Component = as || "div";

  return <Component className={selectItemIcon({ class: className })} {...rest} />;
}

export {
  SelectRoot as Root,
  SelectContent as Content,
  SelectGroup as Group,
  SelectGroupLabel as GroupLabel,
  SelectItem as Item,
  SelectItemIcon as ItemIcon,
  SelectSeparator as Separator,
  SelectTrigger as Trigger,
  TriggerIcon,
  SelectValue as Value,
};

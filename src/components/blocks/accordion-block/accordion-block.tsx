// mirror-ui — AccordionBlock
// Per BLOCKS-PLAN §5.8 + Block Authoring Contract §4.
// Compound dot-namespace API, tv() variants, headless useAccordion hook, presets.

"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { RiAddLine, RiArrowDownSLine, RiCheckboxCircleFill, RiErrorWarningFill, RiLoader4Line, RiSubtractLine } from "@remixicon/react";

import * as Badge from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

// ─── Types ───────────────────────────────────────────────────────────────────

export type AccordionVariant = "card" | "bordered" | "separated";
export type AccordionArrowVariant = "chevron" | "plusminus";
export type AccordionIconPosition = "left" | "none";
export type AccordionStatusIconState = "idle" | "loading" | "complete" | "error";
export type AccordionType = "single" | "multiple";

// ─── tv() Variants ───────────────────────────────────────────────────────────

const accordionBlockVariants = tv({
  slots: {
    root: "w-full",
    group: "flex w-full flex-col",
    groupLabel: ["text-label-xs text-foreground-soft flex items-center gap-2", "mb-1.5 px-1 uppercase tracking-wider"],
    groupLabelDivider: "bg-stroke-soft-200 ml-2 h-px flex-1",
    item: ["group/accordion-item", "transition duration-200 ease-out"],
    trigger: ["group/trigger", "flex w-full items-center gap-2.5 text-left", "outline-none focus:outline-none", "transition duration-200 ease-out"],
    triggerInner: "flex min-w-0 flex-1 items-center gap-2.5",
    statusIcon: "size-5 shrink-0",
    label: ["text-label-sm text-muted-foreground min-w-0 flex-1 truncate", "group-data-[state=open]/accordion-item:text-foreground", "transition duration-200"],
    meta: "text-label-sm text-foreground-soft shrink-0 truncate",
    badge: "ml-auto shrink-0",
    arrow: "text-foreground-soft size-5 shrink-0 transition duration-200 ease-out",
    content: "overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
    body: "text-paragraph-sm text-muted-foreground",
  },
  variants: {
    variant: {
      // Card: the classic bordered container, items share a rounded box
      card: {
        root: "bg-card ring-border rounded-xl ring-1 ring-inset",
        item: [
          "border-border border-b last:border-b-0",
          "hover:bg-muted data-[state=open]:bg-muted",
          "data-[state=open]:hover:bg-muted",
          "first:rounded-t-xl last:rounded-b-xl",
        ],
        trigger: "px-4 py-3.5",
        body: "px-4 pb-4 pt-1",
      },
      // Bordered: each item is its own ring-1 card
      bordered: {
        root: "flex flex-col gap-2",
        item: [
          "bg-card ring-border rounded-xl ring-1 ring-inset",
          "hover:bg-muted hover:ring-transparent",
          "data-[state=open]:bg-muted data-[state=open]:ring-transparent",
        ],
        trigger: "p-3.5",
        body: "px-3.5 pb-3.5 pt-1",
      },
      // Separated: borderless, spaced items; divider only between items
      separated: {
        root: "flex flex-col divide-y divide-stroke-soft-200",
        item: ["hover:bg-muted data-[state=open]:bg-muted", "data-[state=open]:hover:bg-muted"],
        trigger: "px-4 py-3.5",
        body: "px-4 pb-4 pt-1",
      },
    },
    disabled: {
      true: {
        item: "pointer-events-none opacity-50",
      },
    },
  },
  defaultVariants: {
    variant: "card",
    disabled: false,
  },
});

type AccordionBlockVariantProps = VariantProps<typeof accordionBlockVariants>;

// ─── Context ─────────────────────────────────────────────────────────────────

interface AccordionBlockContextValue {
  variants: AccordionBlockVariantProps;
  arrowVariant: AccordionArrowVariant;
  iconPosition: AccordionIconPosition;
}

const AccordionBlockContext = React.createContext<AccordionBlockContextValue>({
  variants: {},
  arrowVariant: "chevron",
  iconPosition: "left",
});

// ─── Headless Hook ────────────────────────────────────────────────────────────

export interface UseAccordionOptions {
  /** Externally controlled value (controlled mode). */
  value?: string | string[];
  /** Default value for uncontrolled mode. */
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
}

export interface UseAccordionReturn {
  value: string | string[] | undefined;
  onValueChange: (value: string | string[]) => void;
}

/**
 * Manages controlled/uncontrolled open state for AccordionBlock.
 * Pass the returned { value, onValueChange } straight into AccordionBlock.Root.
 */
function useAccordion(opts: UseAccordionOptions = {}): UseAccordionReturn {
  const [internalValue, setInternalValue] = React.useState<string | string[] | undefined>(opts.defaultValue);

  const isControlled = opts.value !== undefined;
  const value = isControlled ? opts.value : internalValue;

  const onValueChange = React.useCallback(
    (v: string | string[]) => {
      if (!isControlled) setInternalValue(v);
      opts.onValueChange?.(v);
    },
    [isControlled, opts],
  );

  return { value, onValueChange };
}

// ─── Part: Root ───────────────────────────────────────────────────────────────

export type AccordionRootSingleProps = {
  type: "single";
  collapsible?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export type AccordionRootMultipleProps = {
  type: "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
};

export type AccordionRootBaseProps = {
  variant?: AccordionVariant;
  arrowVariant?: AccordionArrowVariant;
  iconPosition?: AccordionIconPosition;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export type AccordionRootProps = AccordionRootBaseProps & (AccordionRootSingleProps | AccordionRootMultipleProps);

function AccordionRoot({
  variant = "card",
  arrowVariant = "chevron",
  iconPosition = "left",
  disabled = false,
  className,
  children,
  ...radixProps
}: AccordionRootProps) {
  const variantProps: AccordionBlockVariantProps = { variant, disabled };
  const { root } = accordionBlockVariants(variantProps);

  return (
    <AccordionBlockContext.Provider value={{ variants: variantProps, arrowVariant, iconPosition }}>
      <AccordionPrimitive.Root className={root({ class: className })} {...radixProps}>
        {children}
      </AccordionPrimitive.Root>
    </AccordionBlockContext.Provider>
  );
}
AccordionRoot.displayName = "Accordion.Root";

// ─── Part: Group ─────────────────────────────────────────────────────────────

export interface AccordionGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  showDivider?: boolean;
}

function AccordionGroup({ label, showDivider = true, className, children, ...rest }: AccordionGroupProps) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { group, groupLabel, groupLabelDivider } = accordionBlockVariants(variants);

  return (
    <div className={group({ class: className })} {...rest}>
      {label && (
        <div className={groupLabel()}>
          <span>{label}</span>
          {showDivider && <span className={groupLabelDivider()} />}
        </div>
      )}
      {children}
    </div>
  );
}
AccordionGroup.displayName = "Accordion.Group";

// ─── Part: Item ───────────────────────────────────────────────────────────────

export interface AccordionItemProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> {
  disabled?: boolean;
}

function AccordionItem({ className, disabled, children, ...rest }: AccordionItemProps) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { item } = accordionBlockVariants({ ...variants, disabled });

  return (
    <AccordionPrimitive.Item className={item({ class: className })} disabled={disabled} {...rest}>
      {children}
    </AccordionPrimitive.Item>
  );
}
AccordionItem.displayName = "Accordion.Item";

// ─── Part: Trigger ────────────────────────────────────────────────────────────

export interface AccordionTriggerProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  /** Override iconPosition for this trigger only */
  iconPosition?: AccordionIconPosition;
  /** Override arrowVariant for this trigger only */
  arrowVariant?: AccordionArrowVariant;
}

function AccordionTrigger({ className, children, iconPosition: iconPositionProp, arrowVariant: arrowVariantProp, ...rest }: AccordionTriggerProps) {
  const ctx = React.useContext(AccordionBlockContext);
  const { variants } = ctx;
  const finalArrowVariant = arrowVariantProp ?? ctx.arrowVariant;
  const finalIconPosition = iconPositionProp ?? ctx.iconPosition;
  const { trigger } = accordionBlockVariants(variants);

  return (
    <AccordionPrimitive.Header className="contents">
      <AccordionPrimitive.Trigger className={trigger({ class: className })} {...rest}>
        {/* If iconPosition === "left", children should include StatusIcon + Label; Arrow goes after */}
        {finalIconPosition === "none" ? (
          <>
            <span className="min-w-0 flex-1">{children}</span>
            <AccordionArrowIcon arrowVariant={finalArrowVariant} />
          </>
        ) : (
          <>
            {children}
            <AccordionArrowIcon arrowVariant={finalArrowVariant} />
          </>
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}
AccordionTrigger.displayName = "Accordion.Trigger";

// ─── Internal: ArrowIcon (used by Trigger) ────────────────────────────────────

function AccordionArrowIcon({ arrowVariant }: { arrowVariant: AccordionArrowVariant }) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { arrow } = accordionBlockVariants(variants);

  if (arrowVariant === "plusminus") {
    return (
      <>
        <RiAddLine className={cn(arrow(), "group-data-[state=open]/accordion-item:hidden")} />
        <RiSubtractLine className={cn(arrow(), "hidden group-data-[state=open]/accordion-item:block")} />
      </>
    );
  }

  // chevron
  return <RiArrowDownSLine className={cn(arrow(), "group-data-[state=open]/accordion-item:rotate-180")} />;
}

// ─── Part: StatusIcon ─────────────────────────────────────────────────────────

export interface AccordionStatusIconProps {
  state?: AccordionStatusIconState;
  className?: string;
}

function AccordionStatusIcon({ state = "idle", className }: AccordionStatusIconProps) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { statusIcon } = accordionBlockVariants(variants);

  if (state === "idle") {
    // Render nothing by default for idle; caller can pass a custom icon as children
    return null;
  }

  if (state === "loading") {
    return (
      <RiLoader4Line
        className={cn(
          statusIcon(),
          "text-warning-base group-data-[state=open]/accordion-item:animate-spin",
          "text-foreground-soft group-data-[state=closed]/accordion-item:animate-none",
          className,
        )}
      />
    );
  }

  if (state === "complete") {
    return <RiCheckboxCircleFill className={cn(statusIcon(), "text-success-base", className)} />;
  }

  // error
  return <RiErrorWarningFill className={cn(statusIcon(), "text-error-base", className)} />;
}
AccordionStatusIcon.displayName = "Accordion.StatusIcon";

// ─── Part: Label ──────────────────────────────────────────────────────────────

export type AccordionLabelProps = React.HTMLAttributes<HTMLSpanElement>;

function AccordionLabel({ className, children, ...rest }: AccordionLabelProps) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { label } = accordionBlockVariants(variants);

  return (
    <span className={label({ class: className })} {...rest}>
      {children}
    </span>
  );
}
AccordionLabel.displayName = "Accordion.Label";

// ─── Part: Meta ───────────────────────────────────────────────────────────────

export type AccordionMetaProps = React.HTMLAttributes<HTMLSpanElement>;

function AccordionMeta({ className, children, ...rest }: AccordionMetaProps) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { meta } = accordionBlockVariants(variants);

  return (
    <span className={meta({ class: className })} {...rest}>
      {children}
    </span>
  );
}
AccordionMeta.displayName = "Accordion.Meta";

// ─── Part: Badge ─────────────────────────────────────────────────────────────

export type AccordionBadgeProps = React.ComponentPropsWithoutRef<typeof Badge.Root>;

function AccordionBadge({ className, children, ...rest }: AccordionBadgeProps) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { badge } = accordionBlockVariants(variants);

  return (
    <Badge.Root size="medium" variant="lighter" color="gray" className={badge({ class: className })} {...rest}>
      {children}
    </Badge.Root>
  );
}
AccordionBadge.displayName = "Accordion.Badge";

// ─── Part: Arrow ─────────────────────────────────────────────────────────────
// Exposed so callers can place the arrow manually if composing Trigger manually.

export interface AccordionArrowProps {
  arrowVariant?: AccordionArrowVariant;
  className?: string;
}

function AccordionArrow({ arrowVariant: arrowVariantProp, className }: AccordionArrowProps) {
  const ctx = React.useContext(AccordionBlockContext);
  const finalArrowVariant = arrowVariantProp ?? ctx.arrowVariant;
  const { arrow } = accordionBlockVariants(ctx.variants);

  if (finalArrowVariant === "plusminus") {
    return (
      <>
        <RiAddLine className={cn(arrow(), "group-data-[state=open]/accordion-item:hidden", className)} />
        <RiSubtractLine className={cn(arrow(), "hidden group-data-[state=open]/accordion-item:block", className)} />
      </>
    );
  }

  return <RiArrowDownSLine className={cn(arrow(), "group-data-[state=open]/accordion-item:rotate-180", className)} />;
}
AccordionArrow.displayName = "Accordion.Arrow";

// ─── Part: Content ────────────────────────────────────────────────────────────

export type AccordionContentProps = React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>;

function AccordionContent({ className, children, ...rest }: AccordionContentProps) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { content } = accordionBlockVariants(variants);

  return (
    <AccordionPrimitive.Content className={content({ class: className })} {...rest}>
      {children}
    </AccordionPrimitive.Content>
  );
}
AccordionContent.displayName = "Accordion.Content";

// ─── Part: Body ───────────────────────────────────────────────────────────────

export type AccordionBodyProps = React.HTMLAttributes<HTMLDivElement>;

function AccordionBody({ className, children, ...rest }: AccordionBodyProps) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { body } = accordionBlockVariants(variants);

  return (
    <div className={body({ class: className })} {...rest}>
      {children}
    </div>
  );
}
AccordionBody.displayName = "Accordion.Body";

// ─── Part: TriggerInner ───────────────────────────────────────────────────────
// Convenience wrapper for the flex row that holds StatusIcon + Label + Meta + Badge.

export type AccordionTriggerInnerProps = React.HTMLAttributes<HTMLDivElement>;

function AccordionTriggerInner({ className, children, ...rest }: AccordionTriggerInnerProps) {
  const { variants } = React.useContext(AccordionBlockContext);
  const { triggerInner } = accordionBlockVariants(variants);

  return (
    <div className={triggerInner({ class: className })} {...rest}>
      {children}
    </div>
  );
}
AccordionTriggerInner.displayName = "Accordion.TriggerInner";

// ─── Composed Accordion ───────────────────────────────────────────────────────

export interface AccordionItemDef {
  value: string;
  label: string;
  body: React.ReactNode;
  statusState?: AccordionStatusIconState;
  meta?: string;
  badge?: string;
  badgeColor?: React.ComponentPropsWithoutRef<typeof Badge.Root>["color"];
  disabled?: boolean;
}

export interface AccordionGroupDef {
  label?: string;
  items: AccordionItemDef[];
}

export interface AccordionProps {
  type?: AccordionType;
  variant?: AccordionVariant;
  arrowVariant?: AccordionArrowVariant;
  iconPosition?: AccordionIconPosition;
  collapsible?: boolean;
  defaultValue?: string | string[];
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  groups?: AccordionGroupDef[];
  items?: AccordionItemDef[];
  disabled?: boolean;
  className?: string;
}

function AccordionComposed({
  type = "single",
  variant = "card",
  arrowVariant = "chevron",
  iconPosition = "left",
  collapsible = true,
  defaultValue,
  value,
  onValueChange,
  groups,
  items,
  disabled = false,
  className,
}: AccordionProps) {
  const renderItem = (item: AccordionItemDef) => (
    <AccordionItem key={item.value} value={item.value} disabled={item.disabled ?? disabled}>
      <AccordionTrigger>
        <AccordionTriggerInner>
          {item.statusState !== undefined && item.statusState !== "idle" && <AccordionStatusIcon state={item.statusState} />}
          <AccordionLabel>{item.label}</AccordionLabel>
          {item.meta && <AccordionMeta>{item.meta}</AccordionMeta>}
          {item.badge && <AccordionBadge color={item.badgeColor ?? "gray"}>{item.badge}</AccordionBadge>}
        </AccordionTriggerInner>
      </AccordionTrigger>
      <AccordionContent>
        <AccordionBody>{item.body}</AccordionBody>
      </AccordionContent>
    </AccordionItem>
  );

  const content =
    groups && groups.length > 0
      ? groups.map((group, i) => (
          <AccordionGroup key={i} label={group.label}>
            {group.items.map(renderItem)}
          </AccordionGroup>
        ))
      : (items ?? []).map(renderItem);

  if (type === "multiple") {
    return (
      <AccordionRoot
        type="multiple"
        defaultValue={defaultValue as string[] | undefined}
        value={value as string[] | undefined}
        onValueChange={onValueChange as ((v: string[]) => void) | undefined}
        variant={variant}
        arrowVariant={arrowVariant}
        iconPosition={iconPosition}
        disabled={disabled}
        className={className}
      >
        {content}
      </AccordionRoot>
    );
  }

  return (
    <AccordionRoot
      type="single"
      collapsible={collapsible}
      defaultValue={defaultValue as string | undefined}
      value={value as string | undefined}
      onValueChange={onValueChange as ((v: string) => void) | undefined}
      variant={variant}
      arrowVariant={arrowVariant}
      iconPosition={iconPosition}
      disabled={disabled}
      className={className}
    >
      {content}
    </AccordionRoot>
  );
}
AccordionComposed.displayName = "Accordion";

// ─── Presets ──────────────────────────────────────────────────────────────────

/** FAQ: card variant, chevron arrow, no statusIcons — classic Q&A accordion */
function PresetFaq(props: Omit<AccordionProps, "variant" | "arrowVariant" | "iconPosition">) {
  return <AccordionComposed variant="card" arrowVariant="plusminus" iconPosition="none" {...props} />;
}
PresetFaq.displayName = "Accordion.Presets.Faq";

/** SettingsChecklist: card variant with status icons showing completion state */
function PresetSettingsChecklist(props: Omit<AccordionProps, "variant" | "arrowVariant">) {
  return <AccordionComposed variant="card" arrowVariant="chevron" iconPosition="left" {...props} />;
}
PresetSettingsChecklist.displayName = "Accordion.Presets.SettingsChecklist";

/** EntityGroup: bordered variant, multiple, groups with labels */
function PresetEntityGroup(props: Omit<AccordionProps, "variant" | "type" | "arrowVariant">) {
  return <AccordionComposed type="multiple" variant="bordered" arrowVariant="plusminus" {...props} />;
}
PresetEntityGroup.displayName = "Accordion.Presets.EntityGroup";

/** SeparatedSteps: separated variant, single with chevron, step-by-step flows */
function PresetSeparatedSteps(props: Omit<AccordionProps, "variant" | "arrowVariant">) {
  return <AccordionComposed variant="separated" arrowVariant="chevron" iconPosition="left" {...props} />;
}
PresetSeparatedSteps.displayName = "Accordion.Presets.SeparatedSteps";

const Presets = {
  Faq: PresetFaq,
  SettingsChecklist: PresetSettingsChecklist,
  EntityGroup: PresetEntityGroup,
  SeparatedSteps: PresetSeparatedSteps,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  AccordionRoot as Root,
  AccordionGroup as Group,
  AccordionItem as Item,
  AccordionTrigger as Trigger,
  AccordionTriggerInner as TriggerInner,
  AccordionStatusIcon as StatusIcon,
  AccordionLabel as Label,
  AccordionMeta as Meta,
  AccordionBadge as Badge,
  AccordionArrow as Arrow,
  AccordionContent as Content,
  AccordionBody as Body,
  AccordionComposed as Accordion,
  Presets,
  useAccordion,
};

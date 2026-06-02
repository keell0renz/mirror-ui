// mirror-ui — ActionMenu
// Block §5.3 — General-purpose contextual "more actions" menu: flat/grouped actions,
// icons, shortcuts, checkable items, submenus. No identity/plan/footer.
// Compound dot-namespace API, tv() variants, headless useActionMenu hook, presets.

"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { RiArrowRightSLine, RiCheckLine, RiSubtractLine } from "@remixicon/react";

import * as Button from "@/components/ui/button";
import * as Dropdown from "@/components/ui/dropdown";
import * as Kbd from "@/components/ui/kbd";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

// ─── Types ───────────────────────────────────────────────────────────────────

export type ActionMenuAlign = "start" | "center" | "end";
export type ActionMenuSide = "top" | "right" | "bottom" | "left";

export type ActionMenuItemDef = {
  id: string;
  label: string;
  description?: string;
  icon?: React.ElementType;
  disabled?: boolean;
  destructive?: boolean;
  shortcut?: string[];
  onSelect?: () => void;
};

export type ActionMenuGroupDef = {
  id: string;
  label?: string;
  items: ActionMenuItemDef[];
};

// ─── tv() Variants ───────────────────────────────────────────────────────────

const actionMenuVariants = tv({
  slots: {
    content: [
      "mirror-ui",
      "bg-card shadow-regular-md ring-border z-50 overflow-hidden rounded-2xl p-2 ring-1 ring-inset",
      "flex flex-col gap-1",
      "data-[side=bottom]:origin-top data-[side=left]:origin-right data-[side=right]:origin-left data-[side=top]:origin-bottom",
      "scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-out data-[state=open]:scale-100 data-[state=open]:opacity-100",
    ],
    subContent: [
      "mirror-ui",
      "bg-card shadow-regular-md ring-border z-50 w-max overflow-hidden rounded-2xl p-2 ring-1 ring-inset",
      "flex flex-col gap-1",
      "scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-out data-[state=open]:scale-100 data-[state=open]:opacity-100",
    ],
    label: "text-subheading-xs text-foreground-soft px-2 py-1 uppercase",
    item: [
      "group/item text-paragraph-sm text-foreground relative cursor-pointer rounded-lg p-2 outline-none select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      "data-[highlighted]:bg-muted",
      "focus:outline-none",
      "data-[disabled]:pointer-events-none data-[disabled]:text-foreground-disabled",
    ],
    itemDestructive: [
      "group/item text-paragraph-sm text-error-base relative cursor-pointer rounded-lg p-2 outline-none select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      "data-[highlighted]:bg-error-lighter",
      "focus:outline-none",
      "data-[disabled]:pointer-events-none data-[disabled]:text-foreground-disabled",
    ],
    itemIcon: ["text-muted-foreground size-5 shrink-0", "group-has-[[data-disabled]]:text-foreground-disabled"],
    itemIconDestructive: ["text-error-base size-5 shrink-0", "group-has-[[data-disabled]]:text-foreground-disabled"],
    itemDescription: "text-paragraph-xs text-foreground-soft mt-0.5",
    itemShortcut: "ml-auto flex items-center gap-0.5",
    subTrigger: [
      "group/item text-paragraph-sm text-foreground relative cursor-pointer rounded-lg p-2 outline-0 select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      "data-[highlighted]:bg-muted",
      "data-[disabled]:pointer-events-none data-[disabled]:text-foreground-disabled",
    ],
    checkboxItem: [
      "group/item text-paragraph-sm text-foreground relative cursor-pointer rounded-lg p-2 outline-none select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      "data-[highlighted]:bg-muted",
      "focus:outline-none",
      "data-[disabled]:pointer-events-none data-[disabled]:text-foreground-disabled",
    ],
    checkboxIndicator: "size-4 shrink-0 text-foreground",
    radioItem: [
      "group/item text-paragraph-sm text-foreground relative cursor-pointer rounded-lg p-2 outline-none select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      "data-[highlighted]:bg-muted",
      "focus:outline-none",
      "data-[disabled]:pointer-events-none data-[disabled]:text-foreground-disabled",
    ],
    radioIndicator: "size-4 shrink-0 text-foreground",
  },
  variants: {
    width: {
      default: { content: "w-[220px]" },
      wide: { content: "w-[280px]" },
      narrow: { content: "w-[180px]" },
      auto: { content: "w-auto min-w-[160px]" },
    },
  },
  defaultVariants: {
    width: "default",
  },
});

type ActionMenuVariantProps = VariantProps<typeof actionMenuVariants>;

// ─── Context ──────────────────────────────────────────────────────────────────

interface ActionMenuContextValue {
  variants: ActionMenuVariantProps;
}
const ActionMenuContext = React.createContext<ActionMenuContextValue>({ variants: {} });

// ─── Headless Hook ────────────────────────────────────────────────────────────

export interface UseActionMenuOptions {
  defaultOpen?: boolean;
}

export interface UseActionMenuReturn {
  open: boolean;
  setOpen: (v: boolean) => void;
  toggle: () => void;
}

function useActionMenu(opts: UseActionMenuOptions = {}): UseActionMenuReturn {
  const [open, setOpen] = React.useState(opts.defaultOpen ?? false);
  const toggle = React.useCallback(() => setOpen((v) => !v), []);
  return { open, setOpen, toggle };
}

// ─── Part: Root ───────────────────────────────────────────────────────────────

export interface ActionMenuRootProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
  width?: ActionMenuVariantProps["width"];
  /** Radix modal mode traps the page (blocks outside clicks). Off by default so the menu never freezes the page. */
  modal?: boolean;
}

function ActionMenuRoot({ open, onOpenChange, children, width = "default", modal = false }: ActionMenuRootProps) {
  const ctx = React.useMemo<ActionMenuContextValue>(() => ({ variants: { width } }), [width]);
  return (
    <ActionMenuContext.Provider value={ctx}>
      <Dropdown.Root open={open} onOpenChange={onOpenChange} modal={modal}>
        {children}
      </Dropdown.Root>
    </ActionMenuContext.Provider>
  );
}
ActionMenuRoot.displayName = "ActionMenu.Root";

// ─── Part: Trigger ────────────────────────────────────────────────────────────

export interface ActionMenuTriggerProps {
  children?: React.ReactNode;
  asChild?: boolean;
}

function ActionMenuTrigger({ children, asChild }: ActionMenuTriggerProps) {
  return <Dropdown.Trigger asChild={asChild}>{children}</Dropdown.Trigger>;
}
ActionMenuTrigger.displayName = "ActionMenu.Trigger";

// ─── Part: Content ────────────────────────────────────────────────────────────

export interface ActionMenuContentProps extends Omit<React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>, "align" | "side"> {
  align?: ActionMenuAlign;
  side?: ActionMenuSide;
  sideOffset?: number;
}

const ActionMenuContent = React.forwardRef<React.ComponentRef<typeof DropdownMenuPrimitive.Content>, ActionMenuContentProps>(
  ({ className, align = "start", side = "bottom", sideOffset = 8, children, ...rest }, ref) => {
    const { variants } = React.useContext(ActionMenuContext);
    const { content } = actionMenuVariants(variants);

    return (
      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content ref={ref} align={align} side={side} sideOffset={sideOffset} className={content({ class: className })} {...rest}>
          {children}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    );
  },
);
ActionMenuContent.displayName = "ActionMenu.Content";

// ─── Part: Group ──────────────────────────────────────────────────────────────

const ActionMenuGroup = React.forwardRef<React.ComponentRef<typeof DropdownMenuPrimitive.Group>, React.ComponentPropsWithoutRef<typeof Dropdown.Group>>(
  ({ className, ...rest }, ref) => <Dropdown.Group ref={ref} className={cn("flex flex-col gap-1", className)} {...rest} />,
);
ActionMenuGroup.displayName = "ActionMenu.Group";

// ─── Part: Label ──────────────────────────────────────────────────────────────

const ActionMenuLabel = React.forwardRef<React.ComponentRef<typeof DropdownMenuPrimitive.Label>, React.ComponentPropsWithoutRef<typeof Dropdown.Label>>(
  ({ className, ...rest }, ref) => {
    const { variants } = React.useContext(ActionMenuContext);
    const { label } = actionMenuVariants(variants);
    return <Dropdown.Label ref={ref} className={label({ class: className })} {...rest} />;
  },
);
ActionMenuLabel.displayName = "ActionMenu.Label";

// ─── Part: ItemIcon ───────────────────────────────────────────────────────────

export interface ActionMenuItemIconProps {
  as?: React.ElementType;
  className?: string;
  destructive?: boolean;
  [key: string]: unknown;
}

function ActionMenuItemIcon({ as, className, destructive = false, ...rest }: ActionMenuItemIconProps) {
  const { variants } = React.useContext(ActionMenuContext);
  const { itemIcon, itemIconDestructive } = actionMenuVariants(variants);
  const IconComp = as ?? "div";
  return <IconComp className={cn(destructive ? itemIconDestructive() : itemIcon(), className)} {...rest} />;
}
ActionMenuItemIcon.displayName = "ActionMenu.ItemIcon";

// ─── Part: Item ───────────────────────────────────────────────────────────────

export interface ActionMenuItemProps extends Omit<React.ComponentPropsWithoutRef<typeof Dropdown.Item>, "children"> {
  icon?: React.ElementType;
  disabled?: boolean;
  destructive?: boolean;
  shortcut?: string[];
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

const ActionMenuItem = React.forwardRef<React.ComponentRef<typeof Dropdown.Item>, ActionMenuItemProps>(
  ({ icon, disabled, destructive = false, shortcut, description, children, className, ...rest }, ref) => {
    const { variants } = React.useContext(ActionMenuContext);
    const { item, itemDestructive, itemShortcut, itemDescription } = actionMenuVariants(variants);

    const classes = destructive ? itemDestructive({ class: className }) : item({ class: className });

    return (
      <Dropdown.Item ref={ref} disabled={disabled} className={classes} {...rest}>
        {icon && <ActionMenuItemIcon as={icon} destructive={destructive} />}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className={description ? "leading-tight" : undefined}>{children}</span>
          {description && <span className={itemDescription()}>{description}</span>}
        </span>
        {shortcut && shortcut.length > 0 && (
          <span className={itemShortcut()}>
            {shortcut.map((k, i) => (
              <Kbd.Root key={i}>{k}</Kbd.Root>
            ))}
          </span>
        )}
      </Dropdown.Item>
    );
  },
);
ActionMenuItem.displayName = "ActionMenu.Item";

// Attach ItemIcon as a sub-property for dot-namespace access
(
  ActionMenuItem as React.ForwardRefExoticComponent<ActionMenuItemProps> & {
    ItemIcon: typeof ActionMenuItemIcon;
  }
).ItemIcon = ActionMenuItemIcon;

// ─── Part: Separator ──────────────────────────────────────────────────────────

const ActionMenuSeparator = React.forwardRef<React.ComponentRef<typeof Dropdown.Separator>, React.ComponentPropsWithoutRef<typeof Dropdown.Separator>>(
  ({ className, ...rest }, ref) => <Dropdown.Separator ref={ref} className={cn("bg-stroke-soft-200 -mx-2 my-1 h-px", className)} {...rest} />,
);
ActionMenuSeparator.displayName = "ActionMenu.Separator";

// ─── Part: Sub ────────────────────────────────────────────────────────────────

const ActionMenuSub = Dropdown.MenuSub;
ActionMenuSub.displayName = "ActionMenu.Sub";

// ─── Part: SubTrigger ─────────────────────────────────────────────────────────

export interface ActionMenuSubTriggerProps extends Omit<React.ComponentPropsWithoutRef<typeof Dropdown.MenuSubTrigger>, "children"> {
  icon?: React.ElementType;
  children?: React.ReactNode;
  className?: string;
  inset?: boolean;
}

const ActionMenuSubTrigger = React.forwardRef<React.ComponentRef<typeof Dropdown.MenuSubTrigger>, ActionMenuSubTriggerProps>(
  ({ icon, children, className, inset, ...rest }, ref) => {
    const { variants } = React.useContext(ActionMenuContext);
    const { subTrigger } = actionMenuVariants(variants);

    return (
      <Dropdown.MenuSubTrigger ref={ref} inset={inset} className={subTrigger({ class: className })} {...rest}>
        {icon && <ActionMenuItemIcon as={icon} />}
        <span className="flex-1">{children}</span>
        <ActionMenuItemIcon as={RiArrowRightSLine} />
      </Dropdown.MenuSubTrigger>
    );
  },
);
ActionMenuSubTrigger.displayName = "ActionMenu.SubTrigger";

// ─── Part: SubContent ─────────────────────────────────────────────────────────

const ActionMenuSubContent = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...rest }, ref) => {
  const { variants } = React.useContext(ActionMenuContext);
  const { subContent } = actionMenuVariants(variants);

  return <DropdownMenuPrimitive.SubContent ref={ref} className={subContent({ class: className })} {...rest} />;
});
ActionMenuSubContent.displayName = "ActionMenu.SubContent";

// ─── Part: CheckboxItem ───────────────────────────────────────────────────────

export interface ActionMenuCheckboxItemProps extends Omit<React.ComponentPropsWithoutRef<typeof Dropdown.CheckboxItem>, "children"> {
  icon?: React.ElementType;
  shortcut?: string[];
  children?: React.ReactNode;
  className?: string;
}

const ActionMenuCheckboxItem = React.forwardRef<React.ComponentRef<typeof Dropdown.CheckboxItem>, ActionMenuCheckboxItemProps>(
  ({ icon, shortcut, children, className, checked, ...rest }, ref) => {
    const { variants } = React.useContext(ActionMenuContext);
    const { checkboxItem, checkboxIndicator, itemShortcut } = actionMenuVariants(variants);

    return (
      <Dropdown.CheckboxItem ref={ref} checked={checked} className={checkboxItem({ class: className })} {...rest}>
        {/* Custom checked/indeterminate indicator in place of Radix ItemIndicator */}
        <span className={checkboxIndicator()}>
          {checked === "indeterminate" ? (
            <RiSubtractLine className="size-4" />
          ) : checked ? (
            <RiCheckLine className="size-4" />
          ) : (
            <span className="ring-border block size-4 rounded ring-1 ring-inset" />
          )}
        </span>
        {icon && <ActionMenuItemIcon as={icon} />}
        <span className="flex-1">{children}</span>
        {shortcut && shortcut.length > 0 && (
          <span className={itemShortcut()}>
            {shortcut.map((k, i) => (
              <Kbd.Root key={i}>{k}</Kbd.Root>
            ))}
          </span>
        )}
      </Dropdown.CheckboxItem>
    );
  },
);
ActionMenuCheckboxItem.displayName = "ActionMenu.CheckboxItem";

// ─── Part: RadioGroup ─────────────────────────────────────────────────────────

const ActionMenuRadioGroup = React.forwardRef<React.ComponentRef<typeof Dropdown.RadioGroup>, React.ComponentPropsWithoutRef<typeof Dropdown.RadioGroup>>(
  ({ className, ...rest }, ref) => <Dropdown.RadioGroup ref={ref} className={cn("flex flex-col gap-1", className)} {...rest} />,
);
ActionMenuRadioGroup.displayName = "ActionMenu.RadioGroup";

// ─── Part: RadioItem ──────────────────────────────────────────────────────────

export interface ActionMenuRadioItemProps extends Omit<React.ComponentPropsWithoutRef<typeof Dropdown.RadioItem>, "children"> {
  icon?: React.ElementType;
  shortcut?: string[];
  children?: React.ReactNode;
  className?: string;
}

const ActionMenuRadioItem = React.forwardRef<React.ComponentRef<typeof Dropdown.RadioItem>, ActionMenuRadioItemProps>(
  ({ icon, shortcut, children, className, ...rest }, ref) => {
    const { variants } = React.useContext(ActionMenuContext);
    const { radioItem, radioIndicator, itemShortcut } = actionMenuVariants(variants);

    return (
      <Dropdown.RadioItem ref={ref} className={radioItem({ class: className })} {...rest}>
        <span className={radioIndicator()}>
          <DropdownMenuPrimitive.ItemIndicator>
            <RiCheckLine className="size-4" />
          </DropdownMenuPrimitive.ItemIndicator>
        </span>
        {icon && <ActionMenuItemIcon as={icon} />}
        <span className="flex-1">{children}</span>
        {shortcut && shortcut.length > 0 && (
          <span className={itemShortcut()}>
            {shortcut.map((k, i) => (
              <Kbd.Root key={i}>{k}</Kbd.Root>
            ))}
          </span>
        )}
      </Dropdown.RadioItem>
    );
  },
);
ActionMenuRadioItem.displayName = "ActionMenu.RadioItem";

// ─── Composed ActionMenu ──────────────────────────────────────────────────────

export interface ActionMenuProps {
  // Trigger
  trigger?: React.ReactNode;
  // Open state (controlled)
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  // Content positioning
  align?: ActionMenuAlign;
  side?: ActionMenuSide;
  sideOffset?: number;
  width?: ActionMenuVariantProps["width"];
  // Groups of items
  groups?: ActionMenuGroupDef[];
  className?: string;
}

function ActionMenuComposed({
  trigger,
  open,
  onOpenChange,
  align = "start",
  side = "bottom",
  sideOffset = 8,
  width = "default",
  groups = [],
  className,
}: ActionMenuProps) {
  return (
    <ActionMenuRoot open={open} onOpenChange={onOpenChange} width={width}>
      <ActionMenuTrigger asChild>
        {trigger ?? (
          <Button.Root variant="neutral" mode="stroke" size="small">
            Actions
          </Button.Root>
        )}
      </ActionMenuTrigger>
      <ActionMenuContent align={align} side={side} sideOffset={sideOffset} className={className}>
        {groups.map((group, gi) => (
          <React.Fragment key={group.id}>
            {gi > 0 && <ActionMenuSeparator />}
            {group.label && <ActionMenuLabel>{group.label}</ActionMenuLabel>}
            <ActionMenuGroup>
              {group.items.map((item) => (
                <ActionMenuItem
                  key={item.id}
                  icon={item.icon}
                  disabled={item.disabled}
                  destructive={item.destructive}
                  shortcut={item.shortcut}
                  description={item.description}
                  onSelect={item.onSelect}
                >
                  {item.label}
                </ActionMenuItem>
              ))}
            </ActionMenuGroup>
          </React.Fragment>
        ))}
      </ActionMenuContent>
    </ActionMenuRoot>
  );
}
ActionMenuComposed.displayName = "ActionMenu";

// ─── Presets ──────────────────────────────────────────────────────────────────

/** Flat: single group, no label (dropdown-04 look) */
function PresetFlat(props: ActionMenuProps) {
  return <ActionMenuComposed width="default" align="start" {...props} />;
}
PresetFlat.displayName = "ActionMenu.Presets.Flat";

/** Grouped: multiple groups with labels (dropdown-04 look with support group) */
function PresetGrouped(props: ActionMenuProps) {
  return <ActionMenuComposed width="default" align="start" {...props} />;
}
PresetGrouped.displayName = "ActionMenu.Presets.Grouped";

/** WithCheckboxes: items include CheckboxItem rows (dropdown-05 look) */
function PresetWithCheckboxes(props: ActionMenuProps) {
  return <ActionMenuComposed width="wide" align="start" {...props} />;
}
PresetWithCheckboxes.displayName = "ActionMenu.Presets.WithCheckboxes";

const Presets = {
  Flat: PresetFlat,
  Grouped: PresetGrouped,
  WithCheckboxes: PresetWithCheckboxes,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  ActionMenuRoot as Root,
  ActionMenuTrigger as Trigger,
  ActionMenuContent as Content,
  ActionMenuGroup as Group,
  ActionMenuLabel as Label,
  ActionMenuItem as Item,
  ActionMenuItemIcon as ItemIcon,
  ActionMenuSeparator as Separator,
  ActionMenuSub as Sub,
  ActionMenuSubTrigger as SubTrigger,
  ActionMenuSubContent as SubContent,
  ActionMenuCheckboxItem as CheckboxItem,
  ActionMenuRadioGroup as RadioGroup,
  ActionMenuRadioItem as RadioItem,
  ActionMenuComposed as ActionMenu,
  Presets,
  useActionMenu,
};

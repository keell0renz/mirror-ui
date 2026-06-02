// mirror-ui — CommandBrowser
// Per BLOCKS-PLAN §5.2 + §4 (Block Authoring Contract).
// Compound dot-namespace API, tv() variants, headless useCommandBrowser hook, presets.
// Absorbs command-menu-04, 05, 08.

"use client";

import * as React from "react";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { RiArrowRightSLine, RiSearch2Line } from "@remixicon/react";

import * as Avatar from "@/components/ui/avatar";
import * as Badge from "@/components/ui/badge";
import * as Button from "@/components/ui/button";
import * as CommandMenuPrimitive from "@/components/ui/command-menu";
import * as CompactButton from "@/components/ui/compact-button";
import * as Kbd from "@/components/ui/kbd";
import * as Skeleton from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

// ─── Types ──────────────────────────────────────────────────────────────────

export type CommandBrowserLayout = "sidebar-list" | "sidebar-detail" | "bento";

export type SidebarItemData = {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  avatarSrc?: string;
  avatarColor?: "gray" | "red" | "green" | "blue" | "orange" | "yellow" | "purple" | "sky" | "pink" | "teal";
  badge?: string;
  badgeColor?: "gray" | "red" | "green" | "blue" | "orange" | "yellow" | "purple" | "sky" | "pink" | "teal";
  count?: number;
  disabled?: boolean;
};

export type BrowserListItem = {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  avatarSrc?: string;
  avatarColor?: SidebarItemData["avatarColor"];
  badge?: string;
  badgeColor?: SidebarItemData["badgeColor"];
  count?: number;
  disabled?: boolean;
  groupId?: string;
};

export type BrowserListGroup = {
  id: string;
  label: string;
  items: BrowserListItem[];
};

export type DetailField = {
  key: string;
  label: string;
  value?: string;
  icon?: React.ReactNode;
};

export type BentoColumn = {
  id: string;
  label?: string;
  items: BrowserListItem[];
};

// ─── tv() Variants ──────────────────────────────────────────────────────────

const commandBrowserVariants = tv({
  slots: {
    root: ["mirror-ui bg-card rounded-2xl shadow-regular-md overflow-hidden", "flex flex-col"],
    inputWrapper: ["group/cmd-input border-b border-border", "flex h-14 items-center gap-3 px-5"],
    inputSearchIcon: ["text-foreground-soft size-5 shrink-0", "transition duration-200 ease-out", "group-focus-within/cmd-input:text-primary-base"],
    body: "flex flex-1 flex-col overflow-auto",
    contentRow: "flex flex-1 flex-col md:flex-row",
    sidebar: ["border-b border-border w-full", "md:border-r md:border-b-0"],
    sidebarScroll: "w-full",
    sidebarList: "flex gap-1 overflow-x-auto p-2.5 md:flex-col",
    sidebarItem: [
      "flex cursor-pointer items-center justify-between gap-2.5 rounded-lg px-2.5 py-2",
      "group/sidebar-item relative",
      "transition-all duration-200 ease-out",
      "focus:outline-none",
    ],
    sidebarItemInner: "flex items-center gap-2.5 min-w-0",
    sidebarItemLabel: "text-label-sm truncate",
    sidebarItemDesc: "text-paragraph-xs text-muted-foreground truncate",
    sidebarItemIcon: ["size-5 shrink-0 transition-colors duration-200 ease-out"],
    sidebarChevron: "text-muted-foreground ml-auto size-[18px] shrink-0",
    sidebarFooter: "mt-auto hidden p-5 md:block",
    content: "flex w-full flex-1 flex-col",
    // Detail layout
    detailHeader: ["border-b border-border flex items-center justify-between p-5"],
    detailHeroInner: "flex items-center gap-4",
    detailHeroName: "text-label-md text-foreground",
    detailHeroRole: "text-paragraph-sm text-muted-foreground",
    detailBody: "flex flex-col gap-5 p-5",
    detailField: "flex items-center gap-3",
    detailFieldIcon: ["bg-card shadow-regular-xs ring-border", "flex size-10 shrink-0 items-center justify-center rounded-full ring-1 ring-inset"],
    detailFieldLabel: "text-label-sm text-foreground-soft",
    detailFieldValue: "text-label-sm text-muted-foreground",
    // List layout items
    listItem: ["group/cmd-item flex w-full items-center gap-3 px-2.5 py-2", "cursor-pointer transition-all duration-200 ease-out", "outline-none"],
    listItemIcon: [
      "bg-muted text-muted-foreground flex size-9 shrink-0 items-center justify-center rounded-full",
      "group-hover/cmd-item:bg-card group-hover/cmd-item:shadow-regular-xs",
      "group-data-[selected=true]/cmd-item:bg-card group-data-[selected=true]/cmd-item:shadow-regular-xs",
      "transition-all duration-200 ease-in-out",
    ],
    listItemLabel: "text-label-sm text-foreground",
    listItemCount: "text-label-sm text-foreground-soft",
    listItemDesc: "text-paragraph-xs text-muted-foreground",
    // Bento layout
    bentoWrapper: "grid flex-1 gap-0",
    bentoColumn: "flex flex-col",
    bentoColumnHeader: "flex items-center justify-between px-2.5 py-2",
    bentoColumnLabel: "text-label-sm text-foreground-soft",
    // Loading skeleton container (items use the Skeleton primitive)
    skeletonList: "flex flex-col gap-2 p-3",
    // Footer
    footer: ["flex h-12 items-center justify-between gap-3 px-5", "border-t border-border", "text-paragraph-xs text-muted-foreground"],
    scrollbarV: ["border-border bg-card relative z-30 flex w-5 touch-none justify-center border-l py-1.5 select-none"],
    // chevron on hover
    chevronHover: [
      "opacity-0 shrink-0",
      "group-hover/sidebar-item:opacity-100",
      "group-hover/cmd-item:opacity-100",
      "group-data-[selected=true]/cmd-item:opacity-100",
      "transition-opacity duration-200 ease-out",
    ],
  },
  variants: {
    layout: {
      "sidebar-list": {},
      "sidebar-detail": {},
      bento: {},
    },
    sidebarWidth: {
      sm: { sidebar: "md:min-w-[180px] md:w-[180px]" },
      md: { sidebar: "md:min-w-[220px] md:w-[220px]" },
      lg: { sidebar: "md:min-w-[260px] md:w-[260px]" },
    },
    height: {
      auto: { root: "h-auto" },
      sm: { root: "md:h-[400px]" },
      md: { root: "md:h-[500px]" },
      lg: { root: "md:h-[640px]" },
    },
    disabled: {
      true: { root: "pointer-events-none opacity-50" },
    },
  },
  defaultVariants: {
    layout: "sidebar-list",
    sidebarWidth: "md",
    height: "md",
    disabled: false,
  },
});

type CommandBrowserVariantProps = VariantProps<typeof commandBrowserVariants>;

// ─── Context ────────────────────────────────────────────────────────────────

interface CommandBrowserContextValue {
  variants: CommandBrowserVariantProps;
  open: boolean;
  setOpen: (v: boolean) => void;
  activeSidebarValue: string | null;
  setActiveSidebarValue: (v: string) => void;
}
const CommandBrowserContext = React.createContext<CommandBrowserContextValue>({
  variants: {},
  open: false,
  setOpen: () => undefined,
  activeSidebarValue: null,
  setActiveSidebarValue: () => undefined,
});

// ─── Headless Hook ──────────────────────────────────────────────────────────

export interface UseCommandBrowserOptions {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  sidebarItems?: SidebarItemData[];
  defaultActiveSidebar?: string;
  items?: BrowserListItem[];
  groups?: BrowserListGroup[];
  loadDetail?: (sidebarValue: string) => Promise<void> | void;
  bentoColumns?: BentoColumn[];
  shortcut?: string;
}

export interface UseCommandBrowserReturn {
  open: boolean;
  setOpen: (v: boolean) => void;
  query: string;
  setQuery: (q: string) => void;
  activeSidebarValue: string | null;
  setActiveSidebarValue: (v: string) => void;
  detailLoading: boolean;
  rosterLoading: boolean;
}

function useCommandBrowser(opts: UseCommandBrowserOptions = {}): UseCommandBrowserReturn {
  const [internalOpen, setInternalOpen] = React.useState(opts.defaultOpen ?? false);
  const open = opts.open !== undefined ? opts.open : internalOpen;
  const setOpen = (v: boolean) => {
    setInternalOpen(v);
    opts.onOpenChange?.(v);
  };

  const [query, setQuery] = React.useState("");
  const [activeSidebarValue, setActiveSidebarValueState] = React.useState<string | null>(opts.defaultActiveSidebar ?? opts.sidebarItems?.[0]?.value ?? null);
  const [detailLoading, setDetailLoading] = React.useState(false);
  const [rosterLoading] = React.useState(false);

  const setActiveSidebarValue = React.useCallback(
    (v: string) => {
      setActiveSidebarValueState(v);
      if (opts.loadDetail) {
        const result = opts.loadDetail(v);
        if (result instanceof Promise) {
          setDetailLoading(true);
          result.finally(() => setDetailLoading(false));
        }
      }
    },
    [opts],
  );

  // Keyboard shortcut
  React.useEffect(() => {
    if (!opts.shortcut) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === opts.shortcut && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [opts.shortcut, open]);

  return {
    open,
    setOpen,
    query,
    setQuery,
    activeSidebarValue,
    setActiveSidebarValue,
    detailLoading,
    rosterLoading,
  };
}

// ─── Parts ──────────────────────────────────────────────────────────────────

export interface CommandBrowserRootProps extends CommandBrowserVariantProps, Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  activeSidebarValue?: string | null;
  onSidebarChange?: (v: string) => void;
  children?: React.ReactNode;
}

function CommandBrowserRoot({
  open,
  onOpenChange,
  activeSidebarValue: externalActiveSidebar,
  onSidebarChange,
  layout,
  sidebarWidth,
  height,
  disabled,
  className,
  children,
  ...rest
}: CommandBrowserRootProps) {
  const [internalActive, setInternalActive] = React.useState<string | null>(null);
  const activeSidebarValue = externalActiveSidebar !== undefined ? externalActiveSidebar : internalActive;
  const setActiveSidebarValue = (v: string) => {
    setInternalActive(v);
    onSidebarChange?.(v);
  };

  const variants = { layout, sidebarWidth, height, disabled };
  const { root } = commandBrowserVariants(variants);

  return (
    <CommandBrowserContext.Provider value={{ variants, open, setOpen: onOpenChange, activeSidebarValue, setActiveSidebarValue }}>
      <CommandMenuPrimitive.Dialog open={open} onOpenChange={onOpenChange} overlayClassName="justify-start pt-20">
        <div className={root({ class: cn("w-full max-w-[600px]", className) })} {...rest}>
          {children}
        </div>
      </CommandMenuPrimitive.Dialog>
    </CommandBrowserContext.Provider>
  );
}
CommandBrowserRoot.displayName = "CommandBrowser.Root";

// ─── Input ──────────────────────────────────────────────────────────────────

export type CommandBrowserInputProps = React.ComponentPropsWithoutRef<typeof CommandMenuPrimitive.Input>;

function CommandBrowserInput({ className, ...rest }: CommandBrowserInputProps) {
  const { variants } = React.useContext(CommandBrowserContext);
  const { inputWrapper, inputSearchIcon } = commandBrowserVariants(variants);

  return (
    <div className={inputWrapper()}>
      <RiSearch2Line className={inputSearchIcon()} />
      <CommandMenuPrimitive.Input className={cn("flex-1", className)} {...rest} />
      <Kbd.Root className="text-foreground-soft hidden items-center justify-center md:flex">⌘K</Kbd.Root>
    </div>
  );
}
CommandBrowserInput.displayName = "CommandBrowser.Input";

// ─── Sidebar ─────────────────────────────────────────────────────────────────

export interface CommandBrowserSidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  scrollable?: boolean;
  footer?: React.ReactNode;
}

function CommandBrowserSidebar({ scrollable = true, footer, className, children, ...rest }: CommandBrowserSidebarProps) {
  const { variants } = React.useContext(CommandBrowserContext);
  const { sidebar, sidebarScroll, sidebarFooter } = commandBrowserVariants(variants);

  return (
    <div className={sidebar({ class: className })} {...rest}>
      <ScrollArea.Root className={cn(sidebarScroll(), "md:h-full")} type="scroll">
        <ScrollArea.Viewport className="h-full w-full">{children}</ScrollArea.Viewport>
        {scrollable && (
          <ScrollArea.Scrollbar
            className="border-border bg-card relative z-30 hidden w-5 touch-none justify-center border-l py-1.5 select-none md:flex"
            orientation="vertical"
          >
            <ScrollArea.Thumb className="bg-stroke-soft-200 !w-1 shrink-0 rounded-full" />
          </ScrollArea.Scrollbar>
        )}
      </ScrollArea.Root>
      {footer && <div className={sidebarFooter()}>{footer}</div>}
    </div>
  );
}
CommandBrowserSidebar.displayName = "CommandBrowser.Sidebar";

// ─── Sidebar.Item ─────────────────────────────────────────────────────────────

export interface CommandBrowserSidebarItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  avatarSrc?: string;
  avatarColor?: SidebarItemData["avatarColor"];
  badge?: string;
  badgeColor?: SidebarItemData["badgeColor"];
  count?: number;
  showChevron?: boolean;
  disabled?: boolean;
}

function CommandBrowserSidebarItem({
  value,
  label,
  description,
  icon,
  avatarSrc,
  avatarColor,
  badge,
  badgeColor = "gray",
  count,
  showChevron = true,
  disabled,
  className,
  onClick,
  ...rest
}: CommandBrowserSidebarItemProps) {
  const { activeSidebarValue, setActiveSidebarValue } = React.useContext(CommandBrowserContext);
  const { variants } = React.useContext(CommandBrowserContext);
  const { sidebarItem, sidebarItemInner, sidebarItemLabel, sidebarItemDesc, sidebarItemIcon, sidebarChevron, chevronHover } = commandBrowserVariants(variants);

  const isActive = activeSidebarValue === value;

  return (
    <div
      role="option"
      aria-selected={isActive}
      data-disabled={disabled || undefined}
      onClick={(e) => {
        if (!disabled) {
          setActiveSidebarValue(value);
          onClick?.(e);
        }
      }}
      className={sidebarItem({
        class: cn(isActive ? "bg-muted" : "hover:bg-muted", disabled && "pointer-events-none opacity-50", className),
      })}
      {...rest}
    >
      <div className={sidebarItemInner()}>
        {(avatarSrc || avatarColor) && (
          <Avatar.Root size="20" color={avatarColor as React.ComponentProps<typeof Avatar.Root>["color"]}>
            {avatarSrc && <Avatar.Image src={avatarSrc} alt={label} />}
            <Avatar.Indicator>
              <Avatar.Status status="online" />
            </Avatar.Indicator>
          </Avatar.Root>
        )}
        {icon && !avatarSrc && <span className={sidebarItemIcon({ class: isActive ? "text-primary-base" : "text-foreground-soft" })}>{icon}</span>}
        <div className="flex min-w-0 flex-col">
          <span className={sidebarItemLabel({ class: isActive ? "text-foreground" : "text-muted-foreground" })}>{label}</span>
          {description && <span className={sidebarItemDesc()}>{description}</span>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {count !== undefined && <span className="text-label-xs text-foreground-soft">{count}</span>}
        {badge && (
          <Badge.Root variant="lighter" color={badgeColor} size="medium" className="text-label-xs">
            {badge}
          </Badge.Root>
        )}
        {showChevron && isActive && <RiArrowRightSLine className={sidebarChevron()} />}
        {!isActive && (
          <CompactButton.Root variant="white" size="medium" className={chevronHover()}>
            <RiArrowRightSLine className="text-muted-foreground size-4" />
          </CompactButton.Root>
        )}
      </div>
    </div>
  );
}
CommandBrowserSidebarItem.displayName = "CommandBrowser.Sidebar.Item";

// ─── Sidebar.Footer ───────────────────────────────────────────────────────────

function CommandBrowserSidebarFooter({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("text-foreground-soft flex items-center gap-2", className)} {...rest}>
      {children}
    </div>
  );
}
CommandBrowserSidebarFooter.displayName = "CommandBrowser.Sidebar.Footer";

// ─── Content ─────────────────────────────────────────────────────────────────

function CommandBrowserContent({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  const { variants } = React.useContext(CommandBrowserContext);
  const { content } = commandBrowserVariants(variants);
  return (
    <div className={content({ class: className })} {...rest}>
      {children}
    </div>
  );
}
CommandBrowserContent.displayName = "CommandBrowser.Content";

// ─── List ─────────────────────────────────────────────────────────────────────

export interface CommandBrowserListProps {
  groups?: BrowserListGroup[];
  items?: BrowserListItem[];
  loading?: boolean;
  skeletonRows?: number;
  scrollable?: boolean;
  maxHeight?: string;
  onSelect?: (item: BrowserListItem) => void;
  className?: string;
}

function CommandBrowserList({ groups, items, loading, skeletonRows = 6, scrollable = true, maxHeight, onSelect, className }: CommandBrowserListProps) {
  const { variants } = React.useContext(CommandBrowserContext);
  const { skeletonList } = commandBrowserVariants(variants);

  if (loading) {
    return (
      <div className={skeletonList({ class: className })}>
        {Array.from({ length: skeletonRows }).map((_, i) => (
          <Skeleton.Root key={i} className="h-12 rounded-xl" />
        ))}
      </div>
    );
  }

  const flatItems = items ?? groups?.flatMap((g) => g.items) ?? [];

  const inner = (
    <CommandMenuPrimitive.List className={cn("flex w-full flex-1 flex-col", className)}>
      {groups
        ? groups.map((group) => (
            <CommandMenuPrimitive.Group key={group.id} heading={group.label} className="flex flex-col p-0">
              <div className="flex flex-col gap-2 py-2 pr-[30px] pl-2">
                {group.items.map((item) => (
                  <CommandBrowserListItem key={item.id} item={item} onSelect={onSelect} />
                ))}
              </div>
            </CommandMenuPrimitive.Group>
          ))
        : flatItems.map((item) => <CommandBrowserListItem key={item.id} item={item} onSelect={onSelect} />)}
    </CommandMenuPrimitive.List>
  );

  if (scrollable) {
    return (
      <div className="w-full pr-px pb-px">
        <ScrollArea.Root type="auto" style={{ maxHeight: maxHeight ?? "400px" }} className="overflow-hidden">
          <ScrollArea.Viewport className="h-full w-full">{inner}</ScrollArea.Viewport>
          <ScrollArea.Scrollbar
            className="border-border bg-card relative z-30 flex w-5 touch-none justify-center border-l py-1.5 select-none"
            orientation="vertical"
          >
            <ScrollArea.Thumb className="bg-stroke-soft-200 !w-1 shrink-0 rounded-full" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </div>
    );
  }

  return inner;
}
CommandBrowserList.displayName = "CommandBrowser.List";

// ─── List.Item ────────────────────────────────────────────────────────────────

interface CommandBrowserListItemProps {
  item: BrowserListItem;
  onSelect?: (item: BrowserListItem) => void;
}

function CommandBrowserListItem({ item, onSelect }: CommandBrowserListItemProps) {
  const { variants } = React.useContext(CommandBrowserContext);
  const { listItem, listItemIcon, listItemLabel, listItemCount, listItemDesc, chevronHover } = commandBrowserVariants(variants);

  return (
    <CommandMenuPrimitive.Item value={item.id} disabled={item.disabled} onSelect={() => onSelect?.(item)} className={cn(listItem(), "group/cmd-item")}>
      {(item.icon || item.avatarSrc) && (
        <div className={listItemIcon()}>
          {item.avatarSrc ? (
            <Avatar.Root size="20" color={item.avatarColor as React.ComponentProps<typeof Avatar.Root>["color"]}>
              <Avatar.Image src={item.avatarSrc} alt={item.label} />
            </Avatar.Root>
          ) : (
            <span className="text-muted-foreground flex size-5 items-center justify-center">{item.icon}</span>
          )}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className={listItemLabel()}>{item.label}</span>
          {item.count !== undefined && <span className={listItemCount()}>({item.count})</span>}
          {item.badge && (
            <Badge.Root variant="lighter" color={item.badgeColor ?? "gray"} size="medium" className="text-label-xs shrink-0">
              {item.badge}
            </Badge.Root>
          )}
        </div>
        {item.description && <span className={listItemDesc()}>{item.description}</span>}
      </div>
      <CompactButton.Root variant="ghost" size="medium" className={chevronHover()}>
        <RiArrowRightSLine className="text-muted-foreground size-5" />
      </CompactButton.Root>
    </CommandMenuPrimitive.Item>
  );
}
CommandBrowserListItem.displayName = "CommandBrowser.List.Item";

// ─── List.Group ───────────────────────────────────────────────────────────────

export type CommandBrowserListGroupProps = React.ComponentPropsWithoutRef<typeof CommandMenuPrimitive.Group>;

function CommandBrowserListGroup({ className, ...rest }: CommandBrowserListGroupProps) {
  return <CommandMenuPrimitive.Group className={cn("p-0", className)} {...rest} />;
}
CommandBrowserListGroup.displayName = "CommandBrowser.List.Group";

// ─── Bento ────────────────────────────────────────────────────────────────────

export interface CommandBrowserBentoProps {
  columns: BentoColumn[];
  onSelect?: (item: BrowserListItem) => void;
  className?: string;
}

function CommandBrowserBento({ columns, onSelect, className }: CommandBrowserBentoProps) {
  const { variants } = React.useContext(CommandBrowserContext);
  const { bentoWrapper, bentoColumn, bentoColumnHeader, bentoColumnLabel } = commandBrowserVariants(variants);

  return (
    <div className={bentoWrapper({ class: className })} style={{ gridTemplateColumns: `repeat(${columns.length}, 1fr)` }}>
      {columns.map((col, colIndex) => (
        <div key={col.id} className={cn(bentoColumn(), colIndex < columns.length - 1 && "border-border border-r")}>
          {col.label && (
            <div className={bentoColumnHeader()}>
              <span className={bentoColumnLabel()}>{col.label}</span>
            </div>
          )}
          <CommandMenuPrimitive.Group className="p-0">
            {col.items.map((item) => (
              <CommandBrowserListItem key={item.id} item={item} onSelect={onSelect} />
            ))}
          </CommandMenuPrimitive.Group>
        </div>
      ))}
    </div>
  );
}
CommandBrowserBento.displayName = "CommandBrowser.Bento";

// ─── Bento.Column ─────────────────────────────────────────────────────────────

export interface CommandBrowserBentoColumnProps {
  label?: string;
  children?: React.ReactNode;
  className?: string;
}

function CommandBrowserBentoColumn({ label, children, className }: CommandBrowserBentoColumnProps) {
  const { variants } = React.useContext(CommandBrowserContext);
  const { bentoColumn, bentoColumnHeader, bentoColumnLabel } = commandBrowserVariants(variants);

  return (
    <div className={bentoColumn({ class: className })}>
      {label && (
        <div className={bentoColumnHeader()}>
          <span className={bentoColumnLabel()}>{label}</span>
        </div>
      )}
      {children}
    </div>
  );
}
CommandBrowserBentoColumn.displayName = "CommandBrowser.Bento.Column";

// ─── Detail ───────────────────────────────────────────────────────────────────

export interface CommandBrowserDetailProps {
  name?: string;
  role?: string;
  avatarSrc?: string;
  avatarColor?: SidebarItemData["avatarColor"];
  avatarSize?: "40" | "48" | "56";
  fields?: DetailField[];
  action?: React.ReactNode;
  loading?: boolean;
  className?: string;
}

function CommandBrowserDetail({ name, role, avatarSrc, avatarColor, avatarSize = "48", fields = [], action, loading, className }: CommandBrowserDetailProps) {
  const { variants } = React.useContext(CommandBrowserContext);
  const {
    detailHeader,
    detailHeroInner,
    detailHeroName,
    detailHeroRole,
    detailBody,
    detailField,
    detailFieldIcon,
    detailFieldLabel,
    detailFieldValue,
    skeletonList,
  } = commandBrowserVariants(variants);

  if (loading) {
    return (
      <div className={skeletonList({ class: className })}>
        <div className="flex items-center gap-3 p-5">
          <div className="bg-muted size-12 shrink-0 animate-pulse rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <div className="bg-muted h-4 w-32 animate-pulse rounded" />
            <div className="bg-muted h-3 w-24 animate-pulse rounded" />
          </div>
        </div>
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton.Root key={i} className="h-12 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className={className}>
      {(name || avatarSrc) && (
        <div className={detailHeader()}>
          <div className={detailHeroInner()}>
            <Avatar.Root size={avatarSize} color={avatarColor as React.ComponentProps<typeof Avatar.Root>["color"]}>
              {avatarSrc && <Avatar.Image src={avatarSrc} alt={name} />}
              <Avatar.Indicator>
                <Avatar.Status status="online" />
              </Avatar.Indicator>
            </Avatar.Root>
            <div className="flex flex-col">
              {name && <span className={detailHeroName()}>{name}</span>}
              {role && <span className={detailHeroRole()}>{role}</span>}
            </div>
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      {fields.length > 0 && (
        <div className={detailBody()}>
          {fields.map((field) => (
            <div key={field.key} className={detailField()}>
              {field.icon && <div className={detailFieldIcon()}>{field.icon}</div>}
              <div className="flex flex-col gap-0.5">
                <span className={detailFieldLabel()}>{field.label}</span>
                {field.value && <span className={detailFieldValue()}>{field.value}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
CommandBrowserDetail.displayName = "CommandBrowser.Detail";

// ─── Detail.Field ─────────────────────────────────────────────────────────────

function CommandBrowserDetailField({ icon, label, value, className }: { icon?: React.ReactNode; label: string; value?: string; className?: string }) {
  const { variants } = React.useContext(CommandBrowserContext);
  const { detailField, detailFieldIcon, detailFieldLabel, detailFieldValue } = commandBrowserVariants(variants);

  return (
    <div className={detailField({ class: className })}>
      {icon && <div className={detailFieldIcon()}>{icon}</div>}
      <div className="flex flex-col gap-0.5">
        <span className={detailFieldLabel()}>{label}</span>
        {value && <span className={detailFieldValue()}>{value}</span>}
      </div>
    </div>
  );
}
CommandBrowserDetailField.displayName = "CommandBrowser.Detail.Field";

// ─── Footer ───────────────────────────────────────────────────────────────────

function CommandBrowserFooter({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  const { variants } = React.useContext(CommandBrowserContext);
  const { footer } = commandBrowserVariants(variants);
  return (
    <div className={footer({ class: className })} {...rest}>
      {children}
    </div>
  );
}
CommandBrowserFooter.displayName = "CommandBrowser.Footer";

// ─── Composed convenience component ──────────────────────────────────────────

export interface CommandBrowserProps extends CommandBrowserRootProps {
  // Data
  sidebarItems?: SidebarItemData[];
  groups?: BrowserListGroup[];
  bentoColumns?: BentoColumn[];
  // Detail
  getDetailForSidebar?: (value: string) => Partial<CommandBrowserDetailProps> | undefined;
  // Query
  query?: string;
  onQueryChange?: (q: string) => void;
  placeholder?: string;
  // Loading
  detailLoading?: boolean;
  rosterLoading?: boolean;
  // Callbacks
  onSelect?: (item: BrowserListItem) => void;
  // Footer
  footer?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
  // Layout
  layout?: CommandBrowserLayout;
  sidebarWidth?: "sm" | "md" | "lg";
  height?: "auto" | "sm" | "md" | "lg";
}

function CommandBrowserComposed({
  sidebarItems = [],
  groups,
  bentoColumns,
  getDetailForSidebar,
  query,
  onQueryChange,
  placeholder = "Search or press…",
  detailLoading,
  rosterLoading,
  onSelect,
  footer,
  sidebarFooter,
  layout = "sidebar-list",
  sidebarWidth = "md",
  height = "md",
  open,
  onOpenChange,
  activeSidebarValue: externalActive,
  onSidebarChange,
  disabled,
  className,
}: CommandBrowserProps) {
  const [internalActive, setInternalActive] = React.useState<string>(sidebarItems[0]?.value ?? "");
  const activeSidebarValue = externalActive ?? internalActive;
  const setActiveSidebarValue = (v: string) => {
    setInternalActive(v);
    onSidebarChange?.(v);
  };

  const activeDetail = getDetailForSidebar?.(activeSidebarValue ?? "");

  return (
    <CommandBrowserRoot
      open={open}
      onOpenChange={onOpenChange}
      activeSidebarValue={activeSidebarValue}
      onSidebarChange={setActiveSidebarValue}
      layout={layout}
      sidebarWidth={sidebarWidth}
      height={height}
      disabled={disabled}
      className={className}
    >
      <CommandBrowserInput value={query} onValueChange={onQueryChange} placeholder={placeholder} />

      <div className="flex flex-1 flex-col overflow-auto">
        <div className="flex flex-1 flex-col md:flex-row">
          {/* Sidebar */}
          <CommandBrowserSidebar footer={sidebarFooter ? <CommandBrowserSidebarFooter>{sidebarFooter}</CommandBrowserSidebarFooter> : undefined}>
            <div className="flex gap-1 overflow-x-auto p-2.5 md:flex-col">
              {sidebarItems.map((item) => (
                <CommandBrowserSidebarItem key={item.value} {...item} className="w-[180px] flex-shrink-0 md:w-auto" />
              ))}
            </div>
          </CommandBrowserSidebar>

          {/* Main content area */}
          <CommandBrowserContent>
            {layout === "sidebar-detail" && activeDetail !== undefined && (
              <CommandBrowserDetail
                loading={detailLoading}
                {...activeDetail}
                action={
                  activeDetail.action ?? (
                    <Button.Root variant="primary" mode="lighter" size="xsmall">
                      View
                    </Button.Root>
                  )
                }
              />
            )}
            {layout === "sidebar-list" && <CommandBrowserList groups={groups} loading={rosterLoading} onSelect={onSelect} />}
            {layout === "bento" && bentoColumns && (
              <div className="flex flex-1 flex-col md:flex-row">
                <CommandBrowserBento columns={bentoColumns} onSelect={onSelect} />
              </div>
            )}
          </CommandBrowserContent>
        </div>
      </div>

      {footer && <CommandBrowserFooter>{footer}</CommandBrowserFooter>}
    </CommandBrowserRoot>
  );
}
CommandBrowserComposed.displayName = "CommandBrowser";

// ─── Presets ─────────────────────────────────────────────────────────────────

/** Directory: sidebar-list layout, h-md (command-menu-05 look) */
function PresetDirectory(props: Omit<CommandBrowserProps, "layout">) {
  return <CommandBrowserComposed layout="sidebar-list" {...props} />;
}
PresetDirectory.displayName = "CommandBrowser.Presets.Directory";

/** ProfileDetail: sidebar-detail layout — sidebar drives identity panel (command-menu-08 look) */
function PresetProfileDetail(props: Omit<CommandBrowserProps, "layout">) {
  return <CommandBrowserComposed layout="sidebar-detail" {...props} />;
}
PresetProfileDetail.displayName = "CommandBrowser.Presets.ProfileDetail";

/** BentoGrid: sidebar-bento layout — multi-column content grid (command-menu-04 look) */
function PresetBentoGrid(props: Omit<CommandBrowserProps, "layout">) {
  return <CommandBrowserComposed layout="bento" {...props} />;
}
PresetBentoGrid.displayName = "CommandBrowser.Presets.BentoGrid";

const Presets = {
  Directory: PresetDirectory,
  ProfileDetail: PresetProfileDetail,
  BentoGrid: PresetBentoGrid,
} as const;

// ─── Namespace objects for dot-access on parts ──────────────────────────────

const Sidebar = Object.assign(CommandBrowserSidebar, {
  Item: CommandBrowserSidebarItem,
  Footer: CommandBrowserSidebarFooter,
});

const List = Object.assign(CommandBrowserList, {
  Item: CommandBrowserListItem,
  Group: CommandBrowserListGroup,
});

const Bento = Object.assign(CommandBrowserBento, {
  Column: CommandBrowserBentoColumn,
});

const Detail = Object.assign(CommandBrowserDetail, {
  Field: CommandBrowserDetailField,
});

// ─── Exports ─────────────────────────────────────────────────────────────────

export {
  CommandBrowserRoot as Root,
  CommandBrowserInput as Input,
  Sidebar,
  CommandBrowserContent as Content,
  List,
  Bento,
  Detail,
  CommandBrowserFooter as Footer,
  CommandBrowserComposed as CommandBrowser,
  Presets,
  useCommandBrowser,
};

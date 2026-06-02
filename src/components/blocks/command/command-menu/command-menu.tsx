// mirror-ui — CommandMenu
// Per BLOCKS-PLAN §5.2 + §4 (Block Authoring Contract).
// Compound dot-namespace API, tv() variants, headless useCommandMenu hook, presets.
// Absorbs command-menu-01, 02, 03, 06, 07, 09.

"use client";

import * as React from "react";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { RiArrowDownLine, RiArrowRightSLine, RiArrowUpLine, RiCloseLine, RiCornerDownLeftLine, RiSearch2Line } from "@remixicon/react";

import * as Badge from "@/components/ui/badge";
import * as CommandMenuPrimitive from "@/components/ui/command-menu";
import * as CompactButton from "@/components/ui/compact-button";
import * as Kbd from "@/components/ui/kbd";
import * as Skeleton from "@/components/ui/skeleton";
import * as Tag from "@/components/ui/tag";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

// ─── Types ──────────────────────────────────────────────────────────────────

export type CommandItemSize = "small" | "medium";

export type CommandScope = {
  value: string;
  label: string;
  icon?: React.ReactNode;
  count?: number;
};

export type CommandFilter = {
  value: string;
  label: string;
};

export type CommandItemData = {
  id: string;
  label: string;
  description?: string;
  /** When true, description renders inline next to the label (for "@handle" person items). */
  inlineHandle?: boolean;
  icon?: React.ReactNode;
  /** "avatar" renders the icon directly (for Avatar components); "app" wraps it in a ring container. Default: "app". */
  iconVariant?: "app" | "avatar";
  badge?: string;
  badgeColor?: "gray" | "red" | "green" | "blue" | "orange" | "yellow" | "purple" | "sky" | "pink" | "teal";
  keywords?: string[];
  groupId?: string;
  disabled?: boolean;
};

export type CommandGroupData = {
  id: string;
  label: string;
  items: CommandItemData[];
};

export type CommandQuickAction = {
  id: string;
  title: string;
  description?: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg?: string;
  iconColor?: string;
};

export type CommandFooterHint = {
  label: string;
  keys: React.ReactNode[];
};

// ─── tv() Variants ──────────────────────────────────────────────────────────

const commandMenuVariants = tv({
  slots: {
    root: "flex flex-col overflow-hidden",
    inputWrapper: ["group/cmd-input flex items-center gap-2 px-5", "transition-colors duration-200"],
    inputSearchIcon: ["text-foreground-soft size-5 shrink-0", "transition duration-200 ease-out", "group-focus-within/cmd-input:text-primary-base"],
    inputActions: "flex items-center gap-2 shrink-0",
    scopeBar: "flex flex-wrap gap-2 px-5 py-4",
    scopeBarLabel: "text-label-xs text-muted-foreground mb-3",
    filterBar: "flex items-center gap-2 px-5 pb-3 pt-1 overflow-x-auto",
    quickActions: ["grid border-b", "border-border"],
    quickActionCell: ["hover:bg-muted flex cursor-pointer flex-col items-center gap-3 p-4", "transition-colors duration-200"],
    quickActionIcon: "flex size-8 items-center justify-center rounded-full",
    quickActionTitle: "text-label-sm text-foreground",
    quickActionDesc: "text-paragraph-xs text-muted-foreground",
    list: "flex flex-col",
    skeletonGroup: "px-2 py-3 flex flex-col gap-2",
    emptyState: "flex flex-col items-center justify-center gap-5 px-5 py-12",
    emptyTitle: "text-label-md text-muted-foreground",
    emptySubtext: "text-paragraph-sm text-foreground-soft text-center",
    footer: ["flex h-12 items-center justify-between gap-3 px-5", "border-t border-border"],
    footerKeyBox: ["bg-muted text-muted-foreground ring-border flex size-5 shrink-0 items-center justify-center rounded ring-1 ring-inset"],
    footerHintGroup: "hidden items-center gap-2 md:flex",
    footerHintLabel: "text-label-sm text-muted-foreground",
    footerHelpText: "text-paragraph-xs text-muted-foreground text-right",
    scrollbarV: ["border-border bg-card relative z-30 flex w-5 touch-none justify-center border-l py-1.5 select-none"],
  },
  variants: {
    maxWidth: {
      sm: { root: "max-w-[520px]" },
      md: { root: "max-w-[632px]" },
      lg: { root: "max-w-[720px]" },
    },
    inputSize: {
      compact: { inputWrapper: "h-12" },
      comfortable: { inputWrapper: "h-14 border-b border-border" },
    },
    footerTinted: {
      true: { footer: "bg-muted" },
      false: { footer: "bg-card" },
    },
  },
  defaultVariants: {
    maxWidth: "md",
    inputSize: "comfortable",
    footerTinted: false,
  },
});

type CommandMenuVariantProps = VariantProps<typeof commandMenuVariants>;

// ─── Context ────────────────────────────────────────────────────────────────

interface CommandMenuContextValue {
  variants: CommandMenuVariantProps;
  open: boolean;
  setOpen: (v: boolean) => void;
}
const CommandMenuContext = React.createContext<CommandMenuContextValue>({
  variants: {},
  open: false,
  setOpen: () => undefined,
});

// ─── Headless Hook ──────────────────────────────────────────────────────────

export interface UseCommandMenuOptions {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  shortcut?: string; // e.g. "k" for Cmd+K
  defaultQuery?: string;
  onSearch?: (query: string) => Promise<void> | void;
  onSelect?: (item: CommandItemData) => void;
  scopes?: CommandScope[];
  filters?: CommandFilter[];
}

export interface UseCommandMenuReturn {
  open: boolean;
  setOpen: (v: boolean) => void;
  query: string;
  setQuery: (q: string) => void;
  loading: boolean;
  activeScope: string | null;
  setActiveScope: (s: string | null) => void;
  activeFilter: string | null;
  setActiveFilter: (f: string | null) => void;
}

function useCommandMenu(opts: UseCommandMenuOptions = {}): UseCommandMenuReturn {
  const [internalOpen, setInternalOpen] = React.useState(opts.defaultOpen ?? false);
  const open = opts.open !== undefined ? opts.open : internalOpen;
  const setOpen = (v: boolean) => {
    setInternalOpen(v);
    opts.onOpenChange?.(v);
  };

  const [query, setQueryState] = React.useState(opts.defaultQuery ?? "");
  const [loading, setLoading] = React.useState(false);
  const [activeScope, setActiveScope] = React.useState<string | null>(null);
  const [activeFilter, setActiveFilter] = React.useState<string | null>(null);

  const setQuery = React.useCallback(
    (q: string) => {
      setQueryState(q);
      if (opts.onSearch) {
        const result = opts.onSearch(q);
        if (result instanceof Promise) {
          setLoading(true);
          result.finally(() => setLoading(false));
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

  return { open, setOpen, query, setQuery, loading, activeScope, setActiveScope, activeFilter, setActiveFilter };
}

// ─── Parts ──────────────────────────────────────────────────────────────────

export interface CommandMenuRootProps extends CommandMenuVariantProps, Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  children?: React.ReactNode;
  overlayAlign?: string;
}

function CommandMenuRoot({ open, onOpenChange, maxWidth, inputSize, footerTinted, overlayAlign, className, children, ...rest }: CommandMenuRootProps) {
  const variants = { maxWidth, inputSize, footerTinted };
  const { root } = commandMenuVariants(variants);

  return (
    <CommandMenuContext.Provider value={{ variants, open, setOpen: onOpenChange }}>
      <CommandMenuPrimitive.Dialog open={open} onOpenChange={onOpenChange} overlayClassName={cn("justify-start pt-20", overlayAlign)}>
        <div className={root({ class: cn("bg-card shadow-regular-md rounded-2xl", className) })} {...rest}>
          {children}
        </div>
      </CommandMenuPrimitive.Dialog>
    </CommandMenuContext.Provider>
  );
}
CommandMenuRoot.displayName = "CommandMenu.Root";

// ─── Input ──────────────────────────────────────────────────────────────────

export interface CommandMenuInputProps extends React.ComponentPropsWithoutRef<typeof CommandMenuPrimitive.Input> {
  showKbd?: boolean;
  showClose?: boolean;
  onClose?: () => void;
}

function CommandMenuInput({ showKbd = true, showClose = false, onClose, className, ...rest }: CommandMenuInputProps) {
  const { variants } = React.useContext(CommandMenuContext);
  const { inputWrapper, inputSearchIcon, inputActions } = commandMenuVariants(variants);

  return (
    <div className={inputWrapper()}>
      <RiSearch2Line className={inputSearchIcon()} />
      <CommandMenuPrimitive.Input className={cn("flex-1", className)} {...rest} />
      <div className={inputActions()}>
        {showKbd && <Kbd.Root className="text-foreground-soft hidden items-center justify-center md:flex">⌘K</Kbd.Root>}
        {showClose && (
          <CompactButton.Root size="medium" variant="ghost" onClick={onClose} type="button">
            <CompactButton.Icon as={RiCloseLine} />
          </CompactButton.Root>
        )}
      </div>
    </div>
  );
}
CommandMenuInput.displayName = "CommandMenu.Input";

// ─── ScopeBar ───────────────────────────────────────────────────────────────

export interface CommandMenuScopeBarProps {
  label?: string;
  scopes: CommandScope[];
  activeScope: string | null;
  onScopeRemove?: (value: string) => void;
  className?: string;
}

function CommandMenuScopeBar({ label = "What are you looking for?", scopes, activeScope, onScopeRemove, className }: CommandMenuScopeBarProps) {
  const { variants } = React.useContext(CommandMenuContext);
  const { scopeBar, scopeBarLabel } = commandMenuVariants(variants);

  return (
    <div className={scopeBar({ class: className })}>
      {label && <div className={scopeBarLabel()}>{label}</div>}
      <div className="flex flex-wrap gap-2">
        {scopes.map((scope) => (
          <Tag.Root key={scope.value} variant={activeScope === scope.value ? "stroke" : "gray"}>
            {scope.icon && <Tag.Icon as={() => <>{scope.icon}</>} />}
            {scope.label}
            {scope.count !== undefined && <span className="text-foreground-soft"> ({scope.count})</span>}
            {onScopeRemove && <Tag.DismissButton type="button" onClick={() => onScopeRemove(scope.value)} />}
          </Tag.Root>
        ))}
      </div>
    </div>
  );
}
CommandMenuScopeBar.displayName = "CommandMenu.ScopeBar";

// ─── FilterBar ──────────────────────────────────────────────────────────────

export interface CommandMenuFilterBarProps {
  filters: CommandFilter[];
  activeFilter: string | null;
  onFilterChange: (value: string | null) => void;
  className?: string;
}

function CommandMenuFilterBar({ filters, activeFilter, onFilterChange, className }: CommandMenuFilterBarProps) {
  const { variants } = React.useContext(CommandMenuContext);
  const { filterBar } = commandMenuVariants(variants);

  return (
    <div className={filterBar({ class: className })}>
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(activeFilter === f.value ? null : f.value)}
          className={cn(
            "text-label-sm rounded-lg px-3 py-1.5 transition-colors duration-200",
            activeFilter === f.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent",
          )}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
CommandMenuFilterBar.displayName = "CommandMenu.FilterBar";

// ─── QuickActions ────────────────────────────────────────────────────────────

export interface CommandMenuQuickActionsProps {
  actions: CommandQuickAction[];
  onAction?: (id: string) => void;
  className?: string;
}

function CommandMenuQuickActions({ actions, onAction, className }: CommandMenuQuickActionsProps) {
  const { variants } = React.useContext(CommandMenuContext);
  const { quickActions, quickActionCell, quickActionIcon, quickActionTitle, quickActionDesc } = commandMenuVariants(variants);

  return (
    <div className={quickActions({ class: className })} style={{ gridTemplateColumns: `repeat(${Math.min(actions.length, 4)}, 1fr)` }}>
      {actions.map((action, index) => (
        <button
          key={action.id}
          type="button"
          onClick={() => onAction?.(action.id)}
          className={cn(quickActionCell(), index < actions.length - 1 && "border-border border-r")}
        >
          <div className={cn(quickActionIcon(), action.iconBg ?? "bg-muted")}>
            <action.icon className={cn("size-5", action.iconColor ?? "text-muted-foreground")} />
          </div>
          <div className="flex flex-col items-center gap-0.5 text-center">
            <div className={quickActionTitle()}>{action.title}</div>
            {action.description && <div className={quickActionDesc()}>{action.description}</div>}
          </div>
        </button>
      ))}
    </div>
  );
}
CommandMenuQuickActions.displayName = "CommandMenu.QuickActions";

// ─── List ────────────────────────────────────────────────────────────────────

export interface CommandMenuListProps extends React.ComponentPropsWithoutRef<typeof CommandMenuPrimitive.List> {
  scrollable?: boolean;
  maxHeight?: string;
}

function CommandMenuList({ scrollable = true, maxHeight = "360px", className, children, ...rest }: CommandMenuListProps) {
  if (scrollable) {
    return (
      <ScrollArea.Root type="auto" style={{ maxHeight }} className={cn("overflow-hidden", className)}>
        <ScrollArea.Viewport className="h-full w-full">
          <CommandMenuPrimitive.List {...rest}>{children}</CommandMenuPrimitive.List>
        </ScrollArea.Viewport>
        <CommandMenuScrollbar />
      </ScrollArea.Root>
    );
  }
  return (
    <CommandMenuPrimitive.List className={className} {...rest}>
      {children}
    </CommandMenuPrimitive.List>
  );
}
CommandMenuList.displayName = "CommandMenu.List";

// ─── Scrollbar (internal) ────────────────────────────────────────────────────

function CommandMenuScrollbar({ className }: { className?: string }) {
  const { variants } = React.useContext(CommandMenuContext);
  const { scrollbarV } = commandMenuVariants(variants);
  return (
    <ScrollArea.Scrollbar className={scrollbarV({ class: className })} orientation="vertical">
      <ScrollArea.Thumb className="bg-stroke-soft-200 !w-1 shrink-0 rounded-full" />
    </ScrollArea.Scrollbar>
  );
}
CommandMenuScrollbar.displayName = "CommandMenu.Scrollbar";

// ─── Group ───────────────────────────────────────────────────────────────────

export type CommandMenuGroupProps = React.ComponentPropsWithoutRef<typeof CommandMenuPrimitive.Group>;

function CommandMenuGroup({ className, ...rest }: CommandMenuGroupProps) {
  return <CommandMenuPrimitive.Group className={cn("px-2 py-3", className)} {...rest} />;
}
CommandMenuGroup.displayName = "CommandMenu.Group";

// ─── Item ────────────────────────────────────────────────────────────────────

export interface CommandMenuItemProps extends React.ComponentPropsWithoutRef<typeof CommandMenuPrimitive.Item> {
  size?: CommandItemSize;
  icon?: React.ReactNode;
  /** "app" wraps the icon in a ring container (for logos/remix icons). "avatar" renders the icon directly (for Avatar components). Default: "app". */
  iconVariant?: "app" | "avatar";
  description?: string;
  /** When true, renders description inline next to the label (for "@handle" style person items) instead of on a second line. */
  inlineHandle?: boolean;
  badge?: string;
  badgeColor?: CommandItemData["badgeColor"];
  showChevron?: boolean;
}

function CommandMenuItem({
  size = "small",
  icon,
  iconVariant = "app",
  description,
  inlineHandle = false,
  badge,
  badgeColor = "gray",
  showChevron = false,
  className,
  children,
  ...rest
}: CommandMenuItemProps) {
  return (
    <CommandMenuPrimitive.Item size={size} className={cn("group/cmd-item", className)} {...rest}>
      {icon &&
        (iconVariant === "avatar" ? (
          <div className="shrink-0">{icon}</div>
        ) : (
          <div className="bg-card shadow-regular-xs ring-border flex size-10 shrink-0 items-center justify-center rounded-full ring-1 ring-inset">{icon}</div>
        ))}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-center gap-1.5">
          <span className={cn("text-foreground truncate", size === "medium" ? "text-label-sm" : "text-paragraph-sm")}>{children}</span>
          {inlineHandle && description && <span className="text-paragraph-xs text-foreground-soft shrink-0">{description}</span>}
          {badge && (
            <Badge.Root variant="lighter" color={badgeColor} size="medium" className="text-label-xs ml-0.5 shrink-0">
              {badge}
            </Badge.Root>
          )}
        </div>
        {!inlineHandle && description && <span className="text-paragraph-xs text-muted-foreground truncate">{description}</span>}
      </div>
      {showChevron && (
        <CompactButton.Root
          variant="white"
          size="medium"
          className={cn(
            "shrink-0 opacity-0",
            "group-hover/cmd-item:opacity-100",
            "group-data-[selected=true]/cmd-item:opacity-100",
            "group-data-[highlighted=true]/cmd-item:opacity-100",
            "transition-opacity duration-200 ease-out",
          )}
        >
          <RiArrowRightSLine className="text-muted-foreground size-4" />
        </CompactButton.Root>
      )}
    </CommandMenuPrimitive.Item>
  );
}
CommandMenuItem.displayName = "CommandMenu.Item";

// ─── EmptyState ──────────────────────────────────────────────────────────────

export interface CommandMenuEmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  subtext?: string;
  className?: string;
}

function CommandMenuEmptyState({
  icon,
  title = "Nothing to see here yet",
  subtext = "Get started by searching or type a command",
  className,
}: CommandMenuEmptyStateProps) {
  const { variants } = React.useContext(CommandMenuContext);
  const { emptyState, emptyTitle, emptySubtext } = commandMenuVariants(variants);

  return (
    <div className={emptyState({ class: className })}>
      {icon && <div className="text-foreground-soft">{icon}</div>}
      <div className="flex flex-col items-center gap-1">
        <p className={emptyTitle()}>{title}</p>
        <p className={emptySubtext()}>{subtext}</p>
      </div>
    </div>
  );
}
CommandMenuEmptyState.displayName = "CommandMenu.EmptyState";

// ─── Loading (skeleton rows) ──────────────────────────────────────────────────

export interface CommandMenuLoadingProps {
  rows?: number;
  className?: string;
}

function CommandMenuLoading({ rows = 5, className }: CommandMenuLoadingProps) {
  const { variants } = React.useContext(CommandMenuContext);
  const { skeletonGroup } = commandMenuVariants(variants);

  // h-10 matches a real command item row → seamless swap.
  return (
    <div className={skeletonGroup({ class: className })}>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton.Root key={i} className="h-10 rounded-xl" />
      ))}
    </div>
  );
}
CommandMenuLoading.displayName = "CommandMenu.Loading";

// ─── Footer ──────────────────────────────────────────────────────────────────

export interface CommandMenuFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  showNavHints?: boolean;
  showCommandHint?: boolean;
  helpText?: React.ReactNode;
}

function CommandMenuFooter({ showNavHints = true, showCommandHint = false, helpText, className, children, ...rest }: CommandMenuFooterProps) {
  const { variants } = React.useContext(CommandMenuContext);
  const { footer, footerHintGroup, footerHintLabel } = commandMenuVariants(variants);

  return (
    <div className={footer({ class: className })} {...rest}>
      {(showNavHints || showCommandHint) && (
        <div className="hidden items-center gap-3 md:flex">
          {showNavHints && (
            <div className={footerHintGroup()}>
              <CommandMenuFooterKeyBox>
                <RiArrowUpLine className="size-[14px]" />
              </CommandMenuFooterKeyBox>
              <CommandMenuFooterKeyBox>
                <RiArrowDownLine className="size-[14px]" />
              </CommandMenuFooterKeyBox>
              <span className={footerHintLabel()}>Navigate</span>
            </div>
          )}
          {showNavHints && (
            <div className={footerHintGroup()}>
              <CommandMenuFooterKeyBox>
                <RiCornerDownLeftLine className="size-[14px]" />
              </CommandMenuFooterKeyBox>
              <span className={footerHintLabel()}>Select</span>
            </div>
          )}
          {showCommandHint && (
            <div className={footerHintGroup()}>
              <CommandMenuFooterKeyBox>
                <span className="text-label-xs text-muted-foreground flex size-4 shrink-0 items-center justify-center">/</span>
              </CommandMenuFooterKeyBox>
              <span className={footerHintLabel()}>Commands</span>
            </div>
          )}
        </div>
      )}
      {helpText && <div className="text-paragraph-xs text-muted-foreground w-full text-right md:w-auto">{helpText}</div>}
      {children}
    </div>
  );
}
CommandMenuFooter.displayName = "CommandMenu.Footer";

// ─── FooterKeyBox ─────────────────────────────────────────────────────────────

function CommandMenuFooterKeyBox({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  const { variants } = React.useContext(CommandMenuContext);
  const { footerKeyBox } = commandMenuVariants(variants);
  return (
    <div className={footerKeyBox({ class: className })} {...rest}>
      {children}
    </div>
  );
}
CommandMenuFooterKeyBox.displayName = "CommandMenu.FooterKeyBox";

// ─── Composed convenience component ──────────────────────────────────────────

export interface CommandMenuProps extends CommandMenuRootProps {
  query?: string;
  onQueryChange?: (q: string) => void;
  loading?: boolean;
  groups?: CommandGroupData[];
  scopes?: CommandScope[];
  filters?: CommandFilter[];
  activeScope?: string | null;
  onScopeRemove?: (value: string) => void;
  activeFilter?: string | null;
  onFilterChange?: (value: string | null) => void;
  quickActions?: CommandQuickAction[];
  onQuickAction?: (id: string) => void;
  onSelect?: (item: CommandItemData) => void;
  emptyState?: React.ReactNode;
  emptyTitle?: string;
  emptySubtext?: string;
  placeholder?: string;
  showKbd?: boolean;
  showClose?: boolean;
  showNavHints?: boolean;
  showCommandHint?: boolean;
  helpText?: React.ReactNode;
  itemSize?: CommandItemSize;
}

function CommandMenuComposed({
  query,
  onQueryChange,
  loading,
  groups = [],
  scopes,
  filters,
  activeScope,
  onScopeRemove,
  activeFilter,
  onFilterChange,
  quickActions,
  onQuickAction,
  onSelect,
  emptyState,
  emptyTitle,
  emptySubtext,
  placeholder = "Search or jump to…",
  showKbd = true,
  showClose = false,
  showNavHints = true,
  showCommandHint = false,
  helpText,
  itemSize = "small",
  maxWidth,
  inputSize,
  footerTinted,
  overlayAlign,
  open,
  onOpenChange,
  className,
}: CommandMenuProps) {
  const hasItems = groups.some((g) => g.items.length > 0);

  return (
    <CommandMenuRoot
      open={open}
      onOpenChange={onOpenChange}
      maxWidth={maxWidth}
      inputSize={inputSize}
      footerTinted={footerTinted}
      overlayAlign={overlayAlign}
      className={className}
    >
      <CommandMenuInput
        value={query}
        onValueChange={onQueryChange}
        placeholder={placeholder}
        showKbd={showKbd}
        showClose={showClose}
        onClose={() => onOpenChange(false)}
      />

      {/* ScopeBar xor FilterBar */}
      {scopes && scopes.length > 0 && !filters && <CommandMenuScopeBar scopes={scopes} activeScope={activeScope ?? null} onScopeRemove={onScopeRemove} />}
      {filters && filters.length > 0 && !scopes && (
        <CommandMenuFilterBar filters={filters} activeFilter={activeFilter ?? null} onFilterChange={onFilterChange ?? (() => undefined)} />
      )}

      {/* QuickActions */}
      {quickActions && quickActions.length > 0 && <CommandMenuQuickActions actions={quickActions} onAction={onQuickAction} />}

      {/* List / loading / empty */}
      {loading ? (
        <CommandMenuLoading />
      ) : !hasItems && query ? (
        (emptyState ?? <CommandMenuEmptyState title={emptyTitle} subtext={emptySubtext} />)
      ) : (
        <CommandMenuList>
          {groups.map((group) => (
            <CommandMenuGroup key={group.id} heading={group.label}>
              {group.items.map((item) => (
                <CommandMenuItem
                  key={item.id}
                  value={item.id}
                  keywords={item.keywords}
                  disabled={item.disabled}
                  size={itemSize}
                  icon={item.icon}
                  iconVariant={item.iconVariant}
                  description={item.description}
                  inlineHandle={item.inlineHandle}
                  badge={item.badge}
                  badgeColor={item.badgeColor}
                  showChevron
                  onSelect={() => onSelect?.(item)}
                >
                  {item.label}
                </CommandMenuItem>
              ))}
            </CommandMenuGroup>
          ))}
        </CommandMenuList>
      )}

      {/* Footer */}
      <CommandMenuFooter showNavHints={showNavHints} showCommandHint={showCommandHint} helpText={helpText} />
    </CommandMenuRoot>
  );
}
CommandMenuComposed.displayName = "CommandMenu";

// ─── Presets ─────────────────────────────────────────────────────────────────

/** Classic: compact input + scope tags + nav hints (command-menu-01/02/03 look) */
function PresetClassic(props: Omit<CommandMenuProps, "inputSize" | "footerTinted">) {
  return <CommandMenuComposed inputSize="compact" footerTinted={false} showClose {...props} />;
}
PresetClassic.displayName = "CommandMenu.Presets.Classic";

/** Comfortable: h-14 input + filter pills + tinted footer (command-menu-07 look) */
function PresetComfortable(props: Omit<CommandMenuProps, "inputSize" | "footerTinted">) {
  return <CommandMenuComposed inputSize="comfortable" footerTinted showNavHints showCommandHint {...props} />;
}
PresetComfortable.displayName = "CommandMenu.Presets.Comfortable";

/** Finance: h-14 input + quick actions grid + tinted footer (command-menu-06 look) */
function PresetFinance(props: Omit<CommandMenuProps, "inputSize" | "footerTinted">) {
  return <CommandMenuComposed inputSize="comfortable" footerTinted={false} showNavHints={false} showCommandHint={false} {...props} />;
}
PresetFinance.displayName = "CommandMenu.Presets.Finance";

const Presets = {
  Classic: PresetClassic,
  Comfortable: PresetComfortable,
  Finance: PresetFinance,
} as const;

// ─── Exports ─────────────────────────────────────────────────────────────────

export {
  CommandMenuRoot as Root,
  CommandMenuInput as Input,
  CommandMenuScopeBar as ScopeBar,
  CommandMenuFilterBar as FilterBar,
  CommandMenuQuickActions as QuickActions,
  CommandMenuList as List,
  CommandMenuGroup as Group,
  CommandMenuItem as Item,
  CommandMenuEmptyState as EmptyState,
  CommandMenuLoading as Loading,
  CommandMenuFooter as Footer,
  CommandMenuFooterKeyBox as FooterKeyBox,
  CommandMenuScrollbar as Scrollbar,
  CommandMenuComposed as CommandMenu,
  Presets,
  useCommandMenu,
};

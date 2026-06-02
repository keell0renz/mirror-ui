// mirror-ui — NotificationCenter
// Compound dot-namespace API per BLOCKS-PLAN §5.8 + §4 (Block Authoring Contract).
// Popover bell + scrollable activity panel. NOT a toast (sonner handles toasts).
// Radix Popover used directly (no mirror-ui popover primitive exists).

"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { RiBellLine, RiCheckboxCircleLine, RiCloseLine, RiLoaderLine, RiMore2Line, RiSettings2Line } from "@remixicon/react";

import * as Button from "@/components/ui/button";
import * as CompactButton from "@/components/ui/compact-button";
import * as Divider from "@/components/ui/divider";
import * as LinkButton from "@/components/ui/link-button";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

// ─── Types ───────────────────────────────────────────────────────────────────

export type NotificationTone = "primary" | "information" | "success" | "warning" | "error" | "away" | "feature" | "verified" | "stable" | "faded";

export type NotificationTab = "all" | "unread";

export type NotificationPanelSize = "compact" | "standard" | "tall";

export type NotificationTimestampPosition = "meta-row" | "below";

export type NotificationFooterVariant = "button" | "link" | "empty-state";

export type NotificationIconVariant = "ring" | "flat";

export type NotificationTitleSize = "sm" | "md";

export type NotificationUnreadDotPosition = "title-inline" | "trailing";

// ─── tv() Variants ───────────────────────────────────────────────────────────

const notificationCenterVariants = tv({
  slots: {
    root: "relative inline-block",
    trigger: "relative",
    unreadDot: ["absolute rounded-full", "bg-primary-base border-bg-white-0", "pointer-events-none"],
    panel: [
      // DESIGN §8 rule: portaled content MUST include "mirror-ui"
      "mirror-ui",
      "bg-card shadow-regular-md",
      "rounded-3xl p-0 will-change-transform",
      "flex flex-col overflow-hidden",
      "w-[calc(100vw-32px)]",
      // never overflow the viewport — cap to Radix's available height; inner list scrolls
      "max-h-[var(--radix-popover-content-available-height)]",
      "outline-none",
    ],
    panelArrow: "fill-bg-white-0",
    header: "flex items-center justify-between px-5 py-4 shrink-0",
    headerTitle: "text-label-md text-muted-foreground",
    headerActions: "flex items-center gap-2",
    toolbar: ["flex items-center justify-between gap-5 px-5 py-2.5 shrink-0"],
    toolbarTabs: "flex items-center gap-5",
    divider: "",
    list: "min-h-0 overflow-y-auto flex-1",
    listInner: "",
    item: ["group relative px-4 py-3.5", "hover:bg-muted transition-colors duration-150", "cursor-default"],
    itemInner: "flex items-start gap-3",
    itemIconWrap: "shrink-0 flex items-center justify-center",
    itemBody: "flex flex-col flex-1 min-w-0",
    itemMeta: "flex items-center gap-1.5",
    itemTitle: "text-foreground font-medium",
    itemDescription: "text-paragraph-sm text-muted-foreground mt-0.5",
    itemTimestamp: "text-label-xs text-foreground-soft",
    itemDismiss: ["absolute top-3 right-3", "opacity-0 group-hover:opacity-100 transition-opacity duration-150"],
    itemUnreadDot: "shrink-0 size-1.5 rounded-full bg-primary-base",
    emptyState: ["flex flex-col items-center justify-center gap-2 p-8", "text-center"],
    emptyStateIcon: "size-8 text-foreground-soft",
    emptyStateTitle: "text-label-sm text-foreground",
    emptyStateDescription: "text-paragraph-sm text-muted-foreground",
    footer: "px-5 py-4 shrink-0",
  },
  variants: {
    size: {
      compact: {
        panel: "min-[480px]:max-w-[320px]",
        list: "max-h-[280px]",
      },
      standard: {
        panel: "min-[480px]:max-w-[420px]",
        list: "max-h-[380px]",
      },
      tall: {
        panel: "min-[480px]:max-w-[440px] min-[480px]:h-[520px]",
        list: "flex-1",
      },
    },
    // UnreadDot position on the trigger bell
    unreadDotPosition: {
      "title-inline": {},
      trailing: {},
    },
  },
  defaultVariants: {
    size: "standard",
    unreadDotPosition: "trailing",
  },
});

type NotificationCenterVariantProps = VariantProps<typeof notificationCenterVariants>;

// ─── Context ─────────────────────────────────────────────────────────────────

interface NotificationCenterContextValue {
  variants: NotificationCenterVariantProps;
}
const NotificationCenterContext = React.createContext<NotificationCenterContextValue>({
  variants: {},
});

// ─── Tone color helper ────────────────────────────────────────────────────────

const TONE_ICON_CLASS: Record<NotificationTone, string> = {
  primary: "text-primary-base",
  information: "text-information-base",
  success: "text-success-base",
  warning: "text-warning-base",
  error: "text-error-base",
  away: "text-away-base",
  feature: "text-feature-base",
  verified: "text-verified-base",
  stable: "text-stable-base",
  faded: "text-faded-base",
};

// ─── Part: Root ───────────────────────────────────────────────────────────────

export interface NotificationCenterRootProps {
  /** Controlled open state */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  size?: NotificationPanelSize;
  children?: React.ReactNode;
  className?: string;
}

function NotificationCenterRoot({ open, onOpenChange, size = "standard", children, className }: NotificationCenterRootProps) {
  const { root } = notificationCenterVariants({ size });
  const ctx = React.useMemo<NotificationCenterContextValue>(() => ({ variants: { size } }), [size]);

  return (
    <NotificationCenterContext.Provider value={ctx}>
      <PopoverPrimitive.Root open={open} onOpenChange={onOpenChange}>
        <div className={root({ class: className })}>{children}</div>
      </PopoverPrimitive.Root>
    </NotificationCenterContext.Provider>
  );
}
NotificationCenterRoot.displayName = "NotificationCenter.Root";

// ─── Part: Trigger ────────────────────────────────────────────────────────────

export interface NotificationCenterTriggerProps {
  /** Number of unread notifications (shows dot when > 0) */
  unreadCount?: number;
  /** Icon element to render (default: bell) */
  icon?: React.ReactNode;
  className?: string;
}

function NotificationCenterTrigger({ unreadCount = 0, icon, className }: NotificationCenterTriggerProps) {
  const { variants } = React.useContext(NotificationCenterContext);
  const { trigger } = notificationCenterVariants(variants);

  return (
    <PopoverPrimitive.Trigger asChild>
      <Button.Root variant="neutral" mode="stroke" className={trigger({ class: className })} aria-label="Notifications">
        {icon ?? <Button.Icon as={RiBellLine} />}
        {unreadCount > 0 && <NotificationCenterUnreadDot position="title-inline" />}
      </Button.Root>
    </PopoverPrimitive.Trigger>
  );
}
NotificationCenterTrigger.displayName = "NotificationCenter.Trigger";

// ─── Part: UnreadDot ─────────────────────────────────────────────────────────

export interface NotificationCenterUnreadDotProps {
  /** "title-inline" = inline in title row; "trailing" = absolute positioned on trigger */
  position?: NotificationUnreadDotPosition;
  className?: string;
}

function NotificationCenterUnreadDot({ position = "trailing", className }: NotificationCenterUnreadDotProps) {
  const { unreadDot } = notificationCenterVariants({});

  if (position === "trailing") {
    return (
      <span
        aria-hidden
        className={unreadDot({
          class: cn("absolute top-2.5 right-2.5 size-2 border-2", className),
        })}
      />
    );
  }

  // title-inline: rendered inline beside title text
  return <span aria-hidden className={cn("bg-primary-base inline-block size-1.5 shrink-0 rounded-full", className)} />;
}
NotificationCenterUnreadDot.displayName = "NotificationCenter.UnreadDot";

// ─── Part: Panel ─────────────────────────────────────────────────────────────

export interface NotificationCenterPanelProps {
  /** Whether to show the Popover arrow pointing at the trigger */
  showArrow?: boolean;
  align?: "start" | "center" | "end";
  side?: "bottom" | "top" | "left" | "right";
  sideOffset?: number;
  alignOffset?: number;
  children?: React.ReactNode;
  className?: string;
}

function NotificationCenterPanel({
  showArrow = false,
  align = "end",
  side = "bottom",
  sideOffset = 5,
  alignOffset,
  children,
  className,
}: NotificationCenterPanelProps) {
  const { variants } = React.useContext(NotificationCenterContext);
  const { panel } = notificationCenterVariants(variants);

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content align={align} side={side} sideOffset={sideOffset} alignOffset={alignOffset} className={panel({ class: cn("mx-4", className) })}>
        {showArrow && (
          <PopoverPrimitive.Arrow asChild>
            <svg width="16" height="7" viewBox="0 0 16 7" style={{ transform: "rotate(180deg)" }}>
              <path d="M5.17158 1.82842C6.73367 0.266327 9.26633 0.266331 10.8284 1.82843L16 7L-1.39876e-06 7L5.17158 1.82842Z" className="fill-bg-white-0" />
            </svg>
          </PopoverPrimitive.Arrow>
        )}
        {children}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  );
}
NotificationCenterPanel.displayName = "NotificationCenter.Panel";

// ─── Part: PanelArrow ────────────────────────────────────────────────────────

// Exported as standalone for flexibility — Panel.showArrow is the primary API.
export interface NotificationCenterPanelArrowProps {
  className?: string;
}

function NotificationCenterPanelArrow({ className }: NotificationCenterPanelArrowProps) {
  const { panelArrow } = notificationCenterVariants({});
  return (
    <PopoverPrimitive.Arrow asChild>
      <svg width="16" height="7" viewBox="0 0 16 7" style={{ transform: "rotate(180deg)" }}>
        <path
          d="M5.17158 1.82842C6.73367 0.266327 9.26633 0.266331 10.8284 1.82843L16 7L-1.39876e-06 7L5.17158 1.82842Z"
          className={panelArrow({ class: className })}
        />
      </svg>
    </PopoverPrimitive.Arrow>
  );
}
NotificationCenterPanelArrow.displayName = "NotificationCenter.PanelArrow";

// ─── Part: Header ────────────────────────────────────────────────────────────

export interface NotificationCenterHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
}

function NotificationCenterHeader({ title = "Notifications", className, children, ...rest }: NotificationCenterHeaderProps) {
  const { variants } = React.useContext(NotificationCenterContext);
  const { header, headerTitle } = notificationCenterVariants(variants);

  return (
    <div className={header({ class: className })} {...rest}>
      {children ?? <h5 className={headerTitle()}>{title}</h5>}
    </div>
  );
}
NotificationCenterHeader.displayName = "NotificationCenter.Header";

// ─── Part: HeaderActions ─────────────────────────────────────────────────────

export interface NotificationCenterHeaderActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  showSettings?: boolean;
  showMarkAllRead?: boolean;
  onSettings?: () => void;
  onMarkAllRead?: () => void;
}

function NotificationCenterHeaderActions({
  showSettings = true,
  showMarkAllRead = false,
  onSettings,
  onMarkAllRead,
  className,
  children,
  ...rest
}: NotificationCenterHeaderActionsProps) {
  const { variants } = React.useContext(NotificationCenterContext);
  const { headerActions } = notificationCenterVariants(variants);

  return (
    <div className={headerActions({ class: className })} {...rest}>
      {children ?? (
        <>
          {showMarkAllRead && (
            <CompactButton.Root
              size="large"
              variant="ghost"
              className="text-foreground-soft"
              tabIndex={-1}
              onClick={onMarkAllRead}
              aria-label="Mark all as read"
            >
              <CompactButton.Icon as={RiCheckboxCircleLine} />
            </CompactButton.Root>
          )}
          {showSettings && (
            <CompactButton.Root
              size="large"
              variant="ghost"
              className="text-foreground-soft"
              tabIndex={-1}
              onClick={onSettings}
              aria-label="Notification settings"
            >
              <CompactButton.Icon as={RiSettings2Line} />
            </CompactButton.Root>
          )}
        </>
      )}
    </div>
  );
}
NotificationCenterHeaderActions.displayName = "NotificationCenter.HeaderActions";

// ─── Part: Toolbar ────────────────────────────────────────────────────────────

export interface NotificationCenterToolbarProps {
  activeTab?: NotificationTab;
  onTabChange?: (tab: NotificationTab) => void;
  onMarkAllRead?: () => void;
  markAllReadLabel?: string;
  className?: string;
}

function NotificationCenterToolbar({
  activeTab = "all",
  onTabChange,
  onMarkAllRead,
  markAllReadLabel = "Mark all as read",
  className,
}: NotificationCenterToolbarProps) {
  const { variants } = React.useContext(NotificationCenterContext);
  const { toolbar, toolbarTabs } = notificationCenterVariants(variants);

  return (
    <div className={toolbar({ class: className })}>
      <div className={toolbarTabs()}>
        <LinkButton.Root variant={activeTab === "all" ? "primary" : "gray"} size="medium" onClick={() => onTabChange?.("all")}>
          All
        </LinkButton.Root>
        <LinkButton.Root variant={activeTab === "unread" ? "primary" : "gray"} size="medium" onClick={() => onTabChange?.("unread")}>
          Unread
        </LinkButton.Root>
      </div>
      {onMarkAllRead && (
        <LinkButton.Root variant="gray" size="medium" onClick={onMarkAllRead}>
          {markAllReadLabel}
        </LinkButton.Root>
      )}
    </div>
  );
}
NotificationCenterToolbar.displayName = "NotificationCenter.Toolbar";

// ─── Part: Divider ────────────────────────────────────────────────────────────

export interface NotificationCenterDividerProps {
  className?: string;
}

function NotificationCenterDivider({ className }: NotificationCenterDividerProps) {
  const { divider } = notificationCenterVariants({});
  return <Divider.Root variant="line" className={divider({ class: className })} />;
}
NotificationCenterDivider.displayName = "NotificationCenter.Divider";

// ─── Part: List ───────────────────────────────────────────────────────────────

export type NotificationCenterListProps = React.HTMLAttributes<HTMLDivElement>;

function NotificationCenterList({ className, children, ...rest }: NotificationCenterListProps) {
  const { variants } = React.useContext(NotificationCenterContext);
  const { list, listInner } = notificationCenterVariants(variants);

  return (
    <div className={list({ class: className })} {...rest}>
      <div className={listInner()}>{children}</div>
    </div>
  );
}
NotificationCenterList.displayName = "NotificationCenter.List";

// ─── Part: Item ───────────────────────────────────────────────────────────────

export interface NotificationCenterItemProps extends React.HTMLAttributes<HTMLDivElement> {
  read?: boolean;
  dismissible?: boolean;
  onDismiss?: () => void;
  loading?: boolean;
}

function NotificationCenterItem({ read = false, dismissible = false, onDismiss, loading = false, className, children, ...rest }: NotificationCenterItemProps) {
  const { variants } = React.useContext(NotificationCenterContext);
  const { item } = notificationCenterVariants(variants);

  return (
    <div
      className={item({
        class: cn(!read && "bg-card", className),
      })}
      {...rest}
    >
      {loading ? (
        <div className="flex items-center justify-center py-4">
          <RiLoaderLine className="text-foreground-soft size-5 animate-spin" />
        </div>
      ) : (
        <>
          {children}
          {dismissible && onDismiss && <NotificationCenterItemDismiss onClick={onDismiss} />}
        </>
      )}
    </div>
  );
}
NotificationCenterItem.displayName = "NotificationCenter.Item";

// ─── Part: ItemIcon ───────────────────────────────────────────────────────────

export interface NotificationCenterItemIconProps {
  icon: React.ComponentType<{ className?: string }>;
  variant?: NotificationIconVariant;
  tone?: NotificationTone;
  className?: string;
}

function NotificationCenterItemIcon({ icon: Icon, variant = "ring", tone = "information", className }: NotificationCenterItemIconProps) {
  const { itemIconWrap } = notificationCenterVariants({});
  const toneClass = TONE_ICON_CLASS[tone];

  if (variant === "ring") {
    return (
      <div
        className={itemIconWrap({
          class: cn("bg-card shadow-regular-xs ring-border size-9 rounded-full ring-1 ring-inset", className),
        })}
      >
        <Icon className={cn("size-5", toneClass)} />
      </div>
    );
  }

  // flat — icon directly with tone color, no ring container
  return (
    <div
      className={itemIconWrap({
        class: cn("text-foreground-soft size-6", className),
      })}
    >
      <Icon className={cn("size-5", toneClass)} />
    </div>
  );
}
NotificationCenterItemIcon.displayName = "NotificationCenter.ItemIcon";

// ─── Part: ItemUnreadDot ──────────────────────────────────────────────────────

export interface NotificationCenterItemUnreadDotProps {
  className?: string;
}

function NotificationCenterItemUnreadDot({ className }: NotificationCenterItemUnreadDotProps) {
  const { itemUnreadDot } = notificationCenterVariants({});
  return <span aria-hidden className={itemUnreadDot({ class: className })} />;
}
NotificationCenterItemUnreadDot.displayName = "NotificationCenter.ItemUnreadDot";

// ─── Part: ItemBody ───────────────────────────────────────────────────────────

export type NotificationCenterItemBodyProps = React.HTMLAttributes<HTMLDivElement>;

function NotificationCenterItemBody({ className, children, ...rest }: NotificationCenterItemBodyProps) {
  const { itemBody } = notificationCenterVariants({});
  return (
    <div className={itemBody({ class: className })} {...rest}>
      {children}
    </div>
  );
}
NotificationCenterItemBody.displayName = "NotificationCenter.ItemBody";

// ─── Part: ItemMeta ───────────────────────────────────────────────────────────

export interface NotificationCenterItemMetaProps extends React.HTMLAttributes<HTMLDivElement> {
  timestampPosition?: NotificationTimestampPosition;
}

function NotificationCenterItemMeta({ timestampPosition = "meta-row", className, children, ...rest }: NotificationCenterItemMetaProps) {
  const { itemMeta } = notificationCenterVariants({});
  return (
    <div
      className={itemMeta({
        class: cn(timestampPosition === "below" && "flex-col items-start gap-0.5", className),
      })}
      {...rest}
    >
      {children}
    </div>
  );
}
NotificationCenterItemMeta.displayName = "NotificationCenter.ItemMeta";

// ─── Part: ItemTitle ─────────────────────────────────────────────────────────

export interface NotificationCenterItemTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  size?: NotificationTitleSize;
}

function NotificationCenterItemTitle({ size = "sm", className, children, ...rest }: NotificationCenterItemTitleProps) {
  const { itemTitle } = notificationCenterVariants({});
  return (
    <h5
      className={itemTitle({
        class: cn(size === "sm" ? "text-label-sm" : "text-label-md", className),
      })}
      {...rest}
    >
      {children}
    </h5>
  );
}
NotificationCenterItemTitle.displayName = "NotificationCenter.ItemTitle";

// ─── Part: ItemDescription ───────────────────────────────────────────────────

export type NotificationCenterItemDescriptionProps = React.HTMLAttributes<HTMLSpanElement>;

function NotificationCenterItemDescription({ className, children, ...rest }: NotificationCenterItemDescriptionProps) {
  const { itemDescription } = notificationCenterVariants({});
  return (
    <span className={itemDescription({ class: className })} {...rest}>
      {children}
    </span>
  );
}
NotificationCenterItemDescription.displayName = "NotificationCenter.ItemDescription";

// ─── Part: ItemTimestamp ─────────────────────────────────────────────────────

export type NotificationCenterItemTimestampProps = React.HTMLAttributes<HTMLSpanElement>;

function NotificationCenterItemTimestamp({ className, children, ...rest }: NotificationCenterItemTimestampProps) {
  const { itemTimestamp } = notificationCenterVariants({});
  return (
    <span className={itemTimestamp({ class: className })} {...rest}>
      {children}
    </span>
  );
}
NotificationCenterItemTimestamp.displayName = "NotificationCenter.ItemTimestamp";

// ─── Part: ItemDismiss ────────────────────────────────────────────────────────

export type NotificationCenterItemDismissProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

function NotificationCenterItemDismiss({ className, ...rest }: NotificationCenterItemDismissProps) {
  const { itemDismiss } = notificationCenterVariants({});
  return (
    <CompactButton.Root size="medium" variant="ghost" className={itemDismiss({ class: className })} aria-label="Dismiss notification" {...rest}>
      <CompactButton.Icon as={RiCloseLine} />
    </CompactButton.Root>
  );
}
NotificationCenterItemDismiss.displayName = "NotificationCenter.ItemDismiss";

// ─── Part: EmptyState ────────────────────────────────────────────────────────

export interface NotificationCenterEmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
}

function NotificationCenterEmptyState({
  title = "No notifications",
  description = "You're all caught up!",
  icon: Icon,
  className,
}: NotificationCenterEmptyStateProps) {
  const { emptyState, emptyStateIcon, emptyStateTitle, emptyStateDescription } = notificationCenterVariants({});

  return (
    <div className={emptyState({ class: className })}>
      {Icon ? <Icon className={emptyStateIcon()} /> : <RiBellLine className={emptyStateIcon()} />}
      <div>
        <p className={emptyStateTitle()}>{title}</p>
        <p className={emptyStateDescription()}>{description}</p>
      </div>
    </div>
  );
}
NotificationCenterEmptyState.displayName = "NotificationCenter.EmptyState";

// ─── Part: Footer ─────────────────────────────────────────────────────────────

export interface NotificationCenterFooterProps {
  variant?: NotificationFooterVariant;
  buttonLabel?: string;
  linkLabel?: string;
  onAction?: () => void;
  emptyStateContent?: React.ReactNode;
  className?: string;
}

function NotificationCenterFooter({
  variant = "button",
  buttonLabel = "Archive All",
  linkLabel = "See all notifications",
  onAction,
  emptyStateContent,
  className,
}: NotificationCenterFooterProps) {
  const { footer } = notificationCenterVariants({});

  if (variant === "empty-state") {
    return (
      <div className={footer({ class: cn("flex items-center justify-center", className) })}>
        {emptyStateContent ?? <span className="text-label-sm text-muted-foreground">No more notifications</span>}
      </div>
    );
  }

  if (variant === "link") {
    return (
      <div className={footer({ class: cn("flex items-center justify-center", className) })}>
        <LinkButton.Root variant="gray" size="medium" onClick={onAction}>
          {linkLabel}
        </LinkButton.Root>
      </div>
    );
  }

  // button
  return (
    <div className={footer({ class: className })}>
      <Button.Root variant="neutral" mode="stroke" size="xsmall" className="w-full" onClick={onAction}>
        {buttonLabel}
      </Button.Root>
    </div>
  );
}
NotificationCenterFooter.displayName = "NotificationCenter.Footer";

// ─── Headless Hook ────────────────────────────────────────────────────────────

export interface UseNotificationCenterOptions {
  defaultOpen?: boolean;
}

export interface UseNotificationCenterReturn {
  open: boolean;
  setOpen: (v: boolean) => void;
  toggle: () => void;
  activeTab: NotificationTab;
  setActiveTab: (tab: NotificationTab) => void;
}

/**
 * Manages uncontrolled local state for NotificationCenter:
 * - popover open/close toggle
 * - active tab ("all" | "unread")
 */
function useNotificationCenter(opts: UseNotificationCenterOptions = {}): UseNotificationCenterReturn {
  const [open, setOpen] = React.useState(opts.defaultOpen ?? false);
  const [activeTab, setActiveTab] = React.useState<NotificationTab>("all");
  const toggle = React.useCallback(() => setOpen((v) => !v), []);

  return { open, setOpen, toggle, activeTab, setActiveTab };
}

// ─── Item data shape (for composed usage) ────────────────────────────────────

export interface NotificationItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  iconVariant?: NotificationIconVariant;
  tone?: NotificationTone;
  title: string;
  description?: string;
  timestamp: string;
  read?: boolean;
  dismissible?: boolean;
  timestampPosition?: NotificationTimestampPosition;
  tag?: string;
}

// ─── Composed NotificationCenter ─────────────────────────────────────────────

export interface NotificationCenterProps {
  // Layout
  size?: NotificationPanelSize;
  showArrow?: boolean;
  align?: "start" | "center" | "end";
  side?: "bottom" | "top" | "left" | "right";
  // Trigger
  unreadCount?: number;
  triggerIcon?: React.ReactNode;
  // Header
  headerTitle?: string;
  showSettings?: boolean;
  showMarkAllRead?: boolean;
  // Toolbar
  showToolbar?: boolean;
  // Items
  items?: NotificationItem[];
  activeTab?: NotificationTab;
  onTabChange?: (tab: NotificationTab) => void;
  onMarkAllRead?: () => void;
  onDismiss?: (id: string) => void;
  onSettings?: () => void;
  // Footer
  footerVariant?: NotificationFooterVariant;
  footerLabel?: string;
  onFooterAction?: () => void;
  // Empty state
  emptyTitle?: string;
  emptyDescription?: string;
  // Controlled
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

function NotificationCenterComposed({
  size = "standard",
  showArrow = false,
  align = "end",
  side = "bottom",
  unreadCount = 0,
  triggerIcon,
  headerTitle = "Notifications",
  showSettings = true,
  showMarkAllRead = false,
  showToolbar = false,
  items = [],
  activeTab = "all",
  onTabChange,
  onMarkAllRead,
  onDismiss,
  onSettings,
  footerVariant = "button",
  footerLabel,
  onFooterAction,
  emptyTitle = "No notifications",
  emptyDescription = "You're all caught up!",
  open,
  onOpenChange,
  className,
}: NotificationCenterProps) {
  const visibleItems = activeTab === "unread" ? items.filter((n) => !n.read) : items;
  const isEmpty = visibleItems.length === 0;

  return (
    <NotificationCenterRoot size={size} open={open} onOpenChange={onOpenChange}>
      <NotificationCenterTrigger unreadCount={unreadCount} icon={triggerIcon} className={className} />

      <NotificationCenterPanel showArrow={showArrow} align={align} side={side}>
        {/* Header */}
        <NotificationCenterHeader title={headerTitle}>
          <h5 className="text-label-md text-muted-foreground">{headerTitle}</h5>
          <NotificationCenterHeaderActions
            showSettings={showSettings}
            showMarkAllRead={showMarkAllRead}
            onSettings={onSettings}
            onMarkAllRead={onMarkAllRead}
          />
        </NotificationCenterHeader>

        <NotificationCenterDivider />

        {/* Toolbar (tabs + mark all read) */}
        {showToolbar && (
          <>
            <NotificationCenterToolbar activeTab={activeTab} onTabChange={onTabChange} onMarkAllRead={onMarkAllRead ? onMarkAllRead : undefined} />
            <NotificationCenterDivider />
          </>
        )}

        {/* List */}
        <NotificationCenterList>
          {isEmpty ? (
            <NotificationCenterEmptyState
              title={activeTab === "unread" ? "No unread notifications" : emptyTitle}
              description={activeTab === "unread" ? "All notifications have been read." : emptyDescription}
            />
          ) : (
            visibleItems.map((item, index) => (
              <React.Fragment key={item.id}>
                {index > 0 && <NotificationCenterDivider />}
                <NotificationCenterItem read={item.read} dismissible={item.dismissible} onDismiss={onDismiss ? () => onDismiss(item.id) : undefined}>
                  <div className="flex items-start gap-3">
                    <NotificationCenterItemIcon icon={item.icon} variant={item.iconVariant ?? "ring"} tone={item.tone ?? "information"} />
                    <NotificationCenterItemBody>
                      {item.tag && (
                        <NotificationCenterItemMeta timestampPosition={item.timestampPosition ?? "meta-row"}>
                          <span className="text-label-sm text-foreground-soft">{item.tag}</span>
                          <span className="text-label-sm text-foreground-soft">·</span>
                          <NotificationCenterItemTimestamp>{item.timestamp}</NotificationCenterItemTimestamp>
                        </NotificationCenterItemMeta>
                      )}
                      <div className="flex items-center gap-2">
                        <NotificationCenterItemTitle size="sm">{item.title}</NotificationCenterItemTitle>
                        {!item.read && <NotificationCenterItemUnreadDot />}
                      </div>
                      {item.description && <NotificationCenterItemDescription>{item.description}</NotificationCenterItemDescription>}
                      {!item.tag && <NotificationCenterItemTimestamp className="mt-1.5 block">{item.timestamp}</NotificationCenterItemTimestamp>}
                    </NotificationCenterItemBody>
                    {/* Trailing unread dot (no ring icon variant) */}
                    {item.iconVariant === "flat" && !item.read && (
                      <div className="ml-auto flex size-4 shrink-0 items-center justify-center">
                        <NotificationCenterItemUnreadDot />
                      </div>
                    )}
                  </div>
                </NotificationCenterItem>
              </React.Fragment>
            ))
          )}
        </NotificationCenterList>

        {/* Footer */}
        {!isEmpty && (
          <>
            <NotificationCenterDivider />
            <NotificationCenterFooter
              variant={footerVariant}
              buttonLabel={footerLabel ?? "Archive All"}
              linkLabel={footerLabel ?? "See all notifications"}
              onAction={onFooterAction}
            />
          </>
        )}
      </NotificationCenterPanel>
    </NotificationCenterRoot>
  );
}
NotificationCenterComposed.displayName = "NotificationCenter";

// ─── Presets ──────────────────────────────────────────────────────────────────

/** Classic: standard size, ring icons, settings action, button footer — mirrors notification-01 */
function PresetClassic(props: Omit<NotificationCenterProps, "size" | "footerVariant">) {
  return <NotificationCenterComposed size="standard" footerVariant="button" showSettings {...props} />;
}
PresetClassic.displayName = "NotificationCenter.Presets.Classic";

/** WithToolbar: standard size, tabs toolbar, mark-all-read — mirrors notification-04 */
function PresetWithToolbar(props: Omit<NotificationCenterProps, "size" | "showToolbar">) {
  return <NotificationCenterComposed size="standard" showToolbar showSettings={false} footerVariant="link" {...props} />;
}
PresetWithToolbar.displayName = "NotificationCenter.Presets.WithToolbar";

/** Compact: smaller panel, arrow, flat icons, link footer — mirrors notification-03 */
function PresetCompact(props: Omit<NotificationCenterProps, "size" | "showArrow" | "footerVariant">) {
  return (
    <NotificationCenterComposed
      size="compact"
      showArrow
      align="start"
      showSettings={false}
      footerVariant="link"
      footerLabel="See all notifications"
      {...props}
    />
  );
}
PresetCompact.displayName = "NotificationCenter.Presets.Compact";

/** Tall: tall panel with filter header, no footer — mirrors notification-04 tall */
function PresetTall(props: Omit<NotificationCenterProps, "size" | "showToolbar">) {
  return <NotificationCenterComposed size="tall" showToolbar showSettings={false} {...props} />;
}
PresetTall.displayName = "NotificationCenter.Presets.Tall";

const Presets = {
  Classic: PresetClassic,
  WithToolbar: PresetWithToolbar,
  Compact: PresetCompact,
  Tall: PresetTall,
};

// ─── More2 dismiss helper re-export ─────────────────────────────────────────
// The dismiss button is also accessible as a standalone compact button with
// RiMore2Line, matching notification-01's "..." pattern.

export type NotificationCenterItemMoreProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

function NotificationCenterItemMore({ className, ...rest }: NotificationCenterItemMoreProps) {
  return (
    <CompactButton.Root
      size="medium"
      variant="ghost"
      className={cn("absolute top-3 right-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100", className)}
      aria-label="More options"
      {...rest}
    >
      <CompactButton.Icon as={RiMore2Line} />
    </CompactButton.Root>
  );
}
NotificationCenterItemMore.displayName = "NotificationCenter.ItemMore";

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  NotificationCenterRoot as Root,
  NotificationCenterTrigger as Trigger,
  NotificationCenterUnreadDot as UnreadDot,
  NotificationCenterPanel as Panel,
  NotificationCenterPanelArrow as PanelArrow,
  NotificationCenterHeader as Header,
  NotificationCenterHeaderActions as HeaderActions,
  NotificationCenterToolbar as Toolbar,
  NotificationCenterDivider as Divider,
  NotificationCenterList as List,
  NotificationCenterItem as Item,
  NotificationCenterItemIcon as ItemIcon,
  NotificationCenterItemUnreadDot as ItemUnreadDot,
  NotificationCenterItemBody as ItemBody,
  NotificationCenterItemMeta as ItemMeta,
  NotificationCenterItemTitle as ItemTitle,
  NotificationCenterItemDescription as ItemDescription,
  NotificationCenterItemTimestamp as ItemTimestamp,
  NotificationCenterItemDismiss as ItemDismiss,
  NotificationCenterItemMore as ItemMore,
  NotificationCenterEmptyState as EmptyState,
  NotificationCenterFooter as Footer,
  NotificationCenterComposed as NotificationCenter,
  Presets,
  useNotificationCenter,
};

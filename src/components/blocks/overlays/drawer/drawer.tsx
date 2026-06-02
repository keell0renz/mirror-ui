// mirror-ui — Drawer
// ONE composable right/left panel that replaces the former FormDrawer / DetailDrawer /
// NavigationDrawer trio. The structural shell (overlay, side/size positioning, sticky
// header/footer scroll-shadow) plus every content widget (Search, Section, HeroBlock,
// InfoRow, MetricRow, ListItem, StepList, SuggestionItem, ActionCard) live here under a
// single dot-namespace. The three old "models" are now thin Presets (Form / Detail /
// Navigation) over the same primitive.
//
// Compound API:
//   Root / Trigger / Close / Content / Header / Title / Search / Body / Section / Footer
//   HeroBlock / InfoRow / MetricRow / ListItem            (read / detail widgets)
//   StepList / SuggestionItem / ActionCard / Skeleton     (wayfinding / loading widgets)
//   Drawer (composed) + Presets.{Form,Detail,Navigation}

"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { RiArrowRightSLine, RiCloseLine, RiLoaderLine, RiAlertLine, RiSearch2Line } from "@remixicon/react";

import * as DrawerPrimitive from "@/components/ui/drawer";
import * as Avatar from "@/components/ui/avatar";
import * as Badge from "@/components/ui/badge";
import * as CompactButton from "@/components/ui/compact-button";
import * as Divider from "@/components/ui/divider";
import * as Input from "@/components/ui/input";
import * as Kbd from "@/components/ui/kbd";
import * as ProgressCircle from "@/components/ui/progress-circle";
import * as Skeleton from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

// ─── Types ──────────────────────────────────────────────────────────────────

export type DrawerSide = "right" | "left";
export type DrawerSize = "sm" | "md" | "lg";
export type DrawerLoadingVariant = "spinner" | "detail" | "list";
export type MetricTrend = "up" | "down" | "neutral";
export type ActionCardTone = "success" | "warning" | "error" | "away" | "feature" | "highlighted" | "verified" | "primary" | "information" | "stable" | "faded";

// ─── useScrollShadow ──────────────────────────────────────────────────────────
// Ref to attach to the scrollable body + a `scrolled` flag that flips true past
// `threshold` px, driving the sticky header/footer shadow.

export function useScrollShadow(threshold = 4) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = () => setScrolled(el.scrollTop > threshold);
    el.addEventListener("scroll", handler, { passive: true });
    handler(); // run once on mount
    return () => el.removeEventListener("scroll", handler);
  }, [threshold]);

  return { scrollRef: ref, scrolled };
}

// ─── Shell variants (overlay + positioning) ────────────────────────────────────

const shellVariants = tv({
  slots: {
    content: [
      "mirror-ui",
      "bg-card fixed top-2 bottom-2",
      "flex flex-col",
      "mx-2 max-h-[calc(100vh-16px)]",
      "rounded-2xl shadow-regular-lg",
      "overflow-hidden",
      "z-50",
    ],
    overlay: ["bg-overlay fixed inset-0 z-50 overflow-hidden backdrop-blur-[10px]", "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"],
    header: ["flex shrink-0 items-center gap-3 px-5 py-4", "border-border border-b", "bg-card transition-shadow duration-200"],
    headerScrolled: "shadow-regular-xs",
    body: "flex-1 overflow-y-auto",
    footer: ["flex shrink-0 items-center gap-3 px-5 py-4", "border-border border-t", "bg-card transition-shadow duration-200"],
    footerScrolled: "shadow-regular-xs",
  },
  variants: {
    side: {
      right: { content: ["right-0", "data-[state=open]:slide-in-from-right-full", "data-[state=closed]:slide-out-to-right-full"] },
      left: { content: ["left-0", "data-[state=open]:slide-in-from-left-full", "data-[state=closed]:slide-out-to-left-full"] },
    },
    size: {
      sm: { content: "w-[min(320px,calc(100vw-16px))]" },
      md: { content: "w-[min(400px,calc(100vw-16px))]" },
      lg: { content: "w-[min(520px,calc(100vw-16px))]" },
    },
  },
  defaultVariants: { side: "right", size: "md" },
});

export type DrawerShellVariantProps = VariantProps<typeof shellVariants>;

// ─── Content-widget variants ────────────────────────────────────────────────

const drawerVariants = tv({
  slots: {
    // header / title
    headerTitle: "flex-1",
    title: "text-label-lg text-foreground",
    subtitle: "text-paragraph-sm text-muted-foreground mt-0.5",
    // search
    search: ["shrink-0 px-5 py-3", "border-border border-b", "transition-shadow duration-200"],
    searchScrolled: "shadow-regular-xs",
    // section
    section: "px-5 py-4",
    sectionTitle: "text-subheading-xs text-foreground-soft mb-3 uppercase",
    sectionEmpty: "text-paragraph-sm text-foreground-soft py-2 text-center",
    // footer
    footerInner: "flex w-full items-center gap-3",
    // loading / error / guard
    loadingOverlay: ["absolute inset-0 z-10 flex items-center justify-center", "bg-card/80"],
    loadingSpinner: "text-foreground-soft size-5 animate-spin",
    skeletonOverlay: "bg-card absolute inset-0 z-10 flex flex-col gap-4 p-5",
    errorBanner: [
      "mx-5 mt-4 flex items-start gap-2.5 rounded-xl",
      "bg-error-lighter ring-error-light ring-1 ring-inset px-4 py-3",
      "mirror-dark:bg-error-base/10 mirror-dark:ring-error-base/25",
    ],
    errorIcon: "mt-0.5 size-4 shrink-0 text-error-base",
    errorText: "text-paragraph-sm text-error-dark mirror-dark:text-error-light flex-1",
    guardOverlay: ["absolute inset-0 z-20 flex items-end justify-center", "bg-overlay/50 p-5"],
    guardCard: ["bg-card ring-border ring-1 ring-inset", "w-full max-w-sm space-y-4 rounded-2xl p-5 shadow-regular-lg"],
    guardTitle: "text-label-md text-foreground",
    guardSubtitle: "text-paragraph-sm text-muted-foreground",
    guardActions: "flex gap-3",
    // hero (detail)
    heroBlock: ["flex flex-col items-center gap-3 px-5 pt-2 pb-6", "border-border border-b"],
    heroName: "text-label-lg text-foreground text-center",
    heroMeta: "text-paragraph-sm text-muted-foreground text-center",
    heroBadges: "flex flex-wrap items-center justify-center gap-2",
    // info row (detail)
    infoRow: "space-y-1",
    infoLabel: "text-subheading-xs text-foreground-soft uppercase",
    infoValue: "text-label-sm text-foreground",
    // metric row (detail)
    metricRow: "flex items-center gap-4",
    metricBody: "flex flex-1 flex-col gap-1",
    metricLabel: "text-label-sm text-muted-foreground",
    metricValue: "text-title-h6 text-foreground",
    metricDelta: "text-label-sm",
    metricVsLabel: "text-label-sm text-muted-foreground",
    metricActions: "shrink-0",
    // list item (detail)
    listItem: ["flex w-full items-center gap-3 rounded-xl py-2 text-left", "transition-all duration-200 ease-out"],
    listItemClickable: "hover:bg-muted cursor-pointer hover:px-3",
    listItemIcon: ["bg-card shadow-regular-xs ring-border", "flex size-10 shrink-0 items-center justify-center rounded-full", "ring-1 ring-inset"],
    listItemBody: "min-w-0 flex-1 space-y-0.5",
    listItemTitle: "text-label-sm text-foreground",
    listItemMeta: "text-paragraph-xs text-muted-foreground truncate",
    listItemTrailing: "shrink-0 space-y-0.5 text-right",
    listItemTrailingPrimary: "text-label-sm text-foreground",
    listItemTrailingSecondary: "text-paragraph-xs text-muted-foreground",
    listItemChevron: "shrink-0",
    // step list (nav)
    stepList: "flex flex-col gap-4",
    step: "flex items-center gap-2",
    stepBadge: ["bg-faded-lighter text-faded-base text-label-sm", "flex size-[22px] shrink-0 items-center justify-center rounded-full select-none"],
    stepLabel: "text-label-sm text-foreground",
    stepAction: "mt-2",
    // suggestion (nav)
    suggestionItem: "flex items-center gap-2.5",
    suggestionIcon: "text-foreground-soft size-5 shrink-0",
    suggestionLabel: "text-label-sm text-foreground",
    // action card (nav)
    actionCard: ["cursor-pointer space-y-1 rounded-xl p-2", "transition-colors duration-150 ease-out", "hover:bg-muted"],
    actionCardInner: "flex items-center gap-3",
    actionCardIconWrap: "flex size-9 shrink-0 items-center justify-center rounded-full",
    actionCardIcon: "size-5",
    actionCardBody: "flex flex-1 flex-col gap-1",
    actionCardTitle: "text-label-sm text-foreground",
    actionCardMeta: "text-paragraph-xs text-muted-foreground",
    actionCardChevron: "text-foreground-soft size-5 shrink-0",
  },
});

export type DrawerVariantProps = VariantProps<typeof drawerVariants>;

// ─── Scroll context (one for the whole drawer) ────────────────────────────────

interface DrawerScrollContextValue {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  scrolled: boolean;
}

const DrawerScrollContext = React.createContext<DrawerScrollContextValue>({
  scrollRef: { current: null },
  scrolled: false,
});

// ─── Root ───────────────────────────────────────────────────────────────────

export interface DrawerRootProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** When false, outside-click / Escape do not close (use with `dirty` for the unsaved guard). */
  dismissible?: boolean;
  children: React.ReactNode;
}

function DrawerRoot({ open, onOpenChange, dismissible = true, children }: DrawerRootProps) {
  return (
    <DrawerPrimitive.Root open={open} onOpenChange={onOpenChange} modal={!dismissible ? false : undefined}>
      {children}
    </DrawerPrimitive.Root>
  );
}
DrawerRoot.displayName = "Drawer.Root";

// ─── Trigger / Close ───────────────────────────────────────────────────────

const DrawerTrigger = DrawerPrimitive.Trigger;
const DrawerClose = DrawerPrimitive.Close;

// ─── Content ──────────────────────────────────────────────────────────────────

export interface DrawerContentProps extends Omit<React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, "title"> {
  side?: DrawerSide;
  size?: DrawerSize;
  /** Accessible title (visually hidden) — Radix Dialog requires a Title for screen readers. */
  a11yTitle?: string;
  isLoading?: boolean;
  loadingVariant?: DrawerLoadingVariant;
  /** Custom loading content; overrides the built-in spinner/skeleton. */
  loadingContent?: React.ReactNode;
  /** Disables the footer (submitting). */
  isPending?: boolean;
  /** Inline error banner shown above the body. */
  formError?: string;
  /** When true + dismissible=false, blocked closes raise the unsaved-changes guard. */
  dirty?: boolean;
  dismissible?: boolean;
  children: React.ReactNode;
}

function DrawerContent({
  side = "right",
  size = "md",
  a11yTitle = "Panel",
  isLoading = false,
  loadingVariant = "spinner",
  loadingContent,
  isPending = false,
  formError,
  dirty = false,
  dismissible = true,
  className,
  children,
  ...rest
}: DrawerContentProps) {
  const { scrollRef, scrolled } = useScrollShadow();
  const [showGuard, setShowGuard] = React.useState(false);
  const { content, overlay } = shellVariants({ side, size });
  const v = drawerVariants();

  const blockClose = (e: Event) => {
    if (!dismissible) {
      e.preventDefault();
      if (dirty) setShowGuard(true);
    }
  };

  return (
    <DrawerScrollContext.Provider value={{ scrollRef, scrolled }}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className={overlay()} />
        <DialogPrimitive.Content
          className={cn(content(), className)}
          aria-describedby={undefined}
          onInteractOutside={blockClose}
          onEscapeKeyDown={blockClose}
          {...rest}
        >
          <DialogPrimitive.Title className="sr-only">{a11yTitle}</DialogPrimitive.Title>

          {/* Loading */}
          {isLoading && (loadingContent ?? (loadingVariant === "spinner" ? <DrawerSpinnerOverlay /> : <DrawerSkeleton variant={loadingVariant} />))}

          {/* Unsaved-changes guard */}
          {showGuard && (
            <div className={v.guardOverlay()}>
              <div className={v.guardCard()}>
                <div>
                  <div className={v.guardTitle()}>Unsaved changes</div>
                  <div className={v.guardSubtitle()}>You have unsaved changes. Discard them and close the drawer?</div>
                </div>
                <div className={v.guardActions()}>
                  <DrawerPrimitive.Close asChild>
                    <button
                      type="button"
                      className={cn(
                        "flex-1 rounded-lg px-4 py-2",
                        "bg-error-base text-static-white text-label-sm",
                        "hover:bg-error-dark transition-colors duration-150",
                      )}
                      onClick={() => setShowGuard(false)}
                    >
                      Discard
                    </button>
                  </DrawerPrimitive.Close>
                  <button
                    type="button"
                    className={cn(
                      "flex-1 rounded-lg px-4 py-2",
                      "ring-border text-label-sm text-foreground ring-1 ring-inset",
                      "hover:bg-muted transition-colors duration-150",
                    )}
                    onClick={() => setShowGuard(false)}
                  >
                    Keep editing
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Error banner */}
          {formError && (
            <div className={v.errorBanner()}>
              <RiAlertLine className={v.errorIcon()} />
              <span className={v.errorText()}>{formError}</span>
            </div>
          )}

          <DrawerPendingContext.Provider value={isPending}>{children}</DrawerPendingContext.Provider>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DrawerScrollContext.Provider>
  );
}
DrawerContent.displayName = "Drawer.Content";

const DrawerPendingContext = React.createContext(false);

// ─── Spinner / Skeleton ────────────────────────────────────────────────────

function DrawerSpinnerOverlay() {
  const { loadingOverlay, loadingSpinner } = drawerVariants();
  return (
    <div className={loadingOverlay()}>
      <RiLoaderLine className={loadingSpinner()} />
    </div>
  );
}

export interface DrawerSkeletonProps {
  variant?: "detail" | "list";
}

function DrawerSkeleton({ variant = "detail" }: DrawerSkeletonProps) {
  const { skeletonOverlay } = drawerVariants();
  // Sizes mirror the real widgets so the loading→loaded swap is seamless:
  // list → SearchBar (h-9) + StepList/list rows (h-10); detail → HeroBlock
  // (size-16 avatar + title/meta lines) + ListItem rows (h-12).
  if (variant === "list") {
    return (
      <div className={skeletonOverlay()}>
        <Skeleton.Root className="h-9 w-full rounded-xl" />
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton.Root key={i} className="h-10 w-full rounded-xl" />
        ))}
      </div>
    );
  }
  return (
    <div className={skeletonOverlay()}>
      <div className="border-border flex flex-col items-center gap-3 border-b pb-6">
        <Skeleton.Root className="size-16 rounded-full" />
        <Skeleton.Root className="h-5 w-32 rounded-lg" />
        <Skeleton.Root className="h-4 w-24 rounded-lg" />
      </div>
      {[1, 2, 3, 4].map((i) => (
        <Skeleton.Root key={i} className="h-12 w-full rounded-xl" />
      ))}
    </div>
  );
}
DrawerSkeleton.displayName = "Drawer.Skeleton";

// ─── Header ─────────────────────────────────────────────────────────────────

export interface DrawerHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  showClose?: boolean;
}

function DrawerHeader({ className, children, showClose = true, ...rest }: DrawerHeaderProps) {
  const { scrolled } = React.useContext(DrawerScrollContext);
  const { header, headerScrolled } = shellVariants();
  return (
    <div className={cn(header(), scrolled && headerScrolled(), className)} {...rest}>
      {children}
      {showClose && (
        <DrawerPrimitive.Close asChild>
          <CompactButton.Root variant="ghost" size="large" className="shrink-0">
            <CompactButton.Icon as={RiCloseLine} />
          </CompactButton.Root>
        </DrawerPrimitive.Close>
      )}
    </div>
  );
}
DrawerHeader.displayName = "Drawer.Header";

// ─── Title ──────────────────────────────────────────────────────────────────

export interface DrawerTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

function DrawerTitle({ title, subtitle, className }: DrawerTitleProps) {
  const { headerTitle, title: titleCls, subtitle: subtitleCls } = drawerVariants();
  return (
    <div className={cn(headerTitle(), className)}>
      <DialogPrimitive.Title className={titleCls()}>{title}</DialogPrimitive.Title>
      {subtitle && <p className={subtitleCls()}>{subtitle}</p>}
    </div>
  );
}
DrawerTitle.displayName = "Drawer.Title";

// ─── Search ───────────────────────────────────────────────────────────────────

export interface DrawerSearchProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  /** Show the leading search icon (default true). */
  showIcon?: boolean;
  /** Optional trailing keyboard-shortcut hint. */
  shortcut?: string;
  className?: string;
}

function DrawerSearch({ value, onChange, placeholder = "Search...", showIcon = true, shortcut, className }: DrawerSearchProps) {
  const { scrolled } = React.useContext(DrawerScrollContext);
  const { search, searchScrolled } = drawerVariants();
  return (
    <div className={cn(search(), scrolled && searchScrolled(), className)}>
      <Input.Root size="small">
        <Input.Wrapper>
          {showIcon && <Input.Icon as={RiSearch2Line} />}
          <Input.Input placeholder={placeholder} value={value} onChange={(e) => onChange?.(e.target.value)} />
          {shortcut && (
            <Kbd.Root>
              <span className="text-subheading-xs text-foreground-soft">{shortcut}</span>
            </Kbd.Root>
          )}
        </Input.Wrapper>
      </Input.Root>
    </div>
  );
}
DrawerSearch.displayName = "Drawer.Search";

// ─── Body ───────────────────────────────────────────────────────────────────

function DrawerBody({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  const { scrollRef } = React.useContext(DrawerScrollContext);
  const { body } = shellVariants();
  return (
    <div ref={scrollRef} className={cn(body(), className)} {...rest}>
      {children}
    </div>
  );
}
DrawerBody.displayName = "Drawer.Body";

// ─── Section ────────────────────────────────────────────────────────────────

export interface DrawerSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  /** Render the title as a solid divider (true) or an inline uppercase caption (false). */
  divider?: boolean;
  empty?: boolean;
  emptyText?: string;
}

function DrawerSection({ className, children, title, divider = true, empty = false, emptyText = "No items", ...rest }: DrawerSectionProps) {
  const { section, sectionTitle, sectionEmpty } = drawerVariants();
  return (
    <>
      {divider && title && <Divider.Root variant="solid-text">{title}</Divider.Root>}
      {divider && !title && <Divider.Root />}
      <div className={cn(section(), className)} {...rest}>
        {!divider && title && <p className={sectionTitle()}>{title}</p>}
        {empty ? <div className={sectionEmpty()}>{emptyText}</div> : children}
      </div>
    </>
  );
}
DrawerSection.displayName = "Drawer.Section";

// ─── Footer ─────────────────────────────────────────────────────────────────

export interface DrawerFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Wrap children in a flex row (form-style commit/cancel). */
  inline?: boolean;
}

function DrawerFooter({ className, children, inline = false, ...rest }: DrawerFooterProps) {
  const { scrolled } = React.useContext(DrawerScrollContext);
  const isPending = React.useContext(DrawerPendingContext);
  const { footer, footerScrolled } = shellVariants();
  const { footerInner } = drawerVariants();
  return (
    <div className={cn(footer(), scrolled && footerScrolled(), isPending && "pointer-events-none opacity-60", className)} {...rest}>
      {inline ? <div className={footerInner()}>{children}</div> : children}
    </div>
  );
}
DrawerFooter.displayName = "Drawer.Footer";

// ─── HeroBlock (detail) ────────────────────────────────────────────────────

export interface DrawerHeroBlockProps {
  avatarSrc?: string;
  avatarFallback?: string;
  avatarColor?: string;
  avatarSize?: "48" | "64" | "80";
  verified?: boolean;
  name: string;
  meta?: string;
  badges?: Array<{ label: string; color?: "primary" | "success" | "warning" | "error" | "away" | "feature" }>;
  className?: string;
}

function DrawerHeroBlock({ avatarSrc, avatarColor = "blue", avatarSize = "64", verified = false, name, meta, badges, className }: DrawerHeroBlockProps) {
  const { heroBlock, heroName, heroMeta, heroBadges } = drawerVariants();
  return (
    <div className={cn(heroBlock(), className)}>
      <Avatar.Root size={avatarSize} color={avatarColor as Parameters<typeof Avatar.Root>[0]["color"]}>
        {avatarSrc && <Avatar.Image src={avatarSrc} />}
        {verified && (
          <Avatar.Indicator position="top">
            <span className="bg-verified-base text-static-white flex size-4 items-center justify-center rounded-full text-[8px]">✓</span>
          </Avatar.Indicator>
        )}
      </Avatar.Root>
      <div className="space-y-1 text-center">
        <div className={heroName()}>{name}</div>
        {meta && <div className={heroMeta()}>{meta}</div>}
      </div>
      {badges && badges.length > 0 && (
        <div className={heroBadges()}>
          {badges.map((b) => (
            <Badge.Root
              key={b.label}
              color={({ primary: "blue", success: "green", warning: "orange", error: "red", away: "yellow", feature: "purple" } as const)[b.color ?? "primary"]}
              size="medium"
            >
              {b.label}
            </Badge.Root>
          ))}
        </div>
      )}
    </div>
  );
}
DrawerHeroBlock.displayName = "Drawer.HeroBlock";

// ─── InfoRow (detail) ──────────────────────────────────────────────────────

export interface DrawerInfoRowProps {
  label: string;
  value: React.ReactNode;
  className?: string;
}

function DrawerInfoRow({ label, value, className }: DrawerInfoRowProps) {
  const { infoRow, infoLabel, infoValue } = drawerVariants();
  return (
    <div className={cn(infoRow(), className)}>
      <div className={infoLabel()}>{label}</div>
      <div className={infoValue()}>{value}</div>
    </div>
  );
}
DrawerInfoRow.displayName = "Drawer.InfoRow";

// ─── MetricRow (detail) ────────────────────────────────────────────────────

export interface DrawerMetricRowProps {
  label: string;
  value: string;
  delta?: string;
  deltaLabel?: string;
  trend?: MetricTrend;
  progress?: number;
  progressColor?: string;
  isLoading?: boolean;
  className?: string;
  onAction?: () => void;
}

function DrawerMetricRow({
  label,
  value,
  delta,
  deltaLabel,
  trend = "neutral",
  progress,
  progressColor = "stroke-primary-base",
  isLoading = false,
  className,
  onAction,
}: DrawerMetricRowProps) {
  const { metricRow, metricBody, metricLabel, metricValue, metricDelta, metricVsLabel, metricActions } = drawerVariants();
  const trendColor = trend === "up" ? "text-success-base" : trend === "down" ? "text-error-base" : "text-muted-foreground";

  if (isLoading) {
    // matches the real row: size-12 progress circle + label/value lines
    return (
      <div className={cn(metricRow(), className)}>
        <Skeleton.Root className="size-12 rounded-full" />
        <div className="flex flex-1 flex-col gap-1">
          <Skeleton.Root className="h-4 w-24 rounded-lg" />
          <Skeleton.Root className="h-5 w-16 rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className={cn(metricRow(), className)}>
      {progress !== undefined && <ProgressCircle.Root value={progress} max={100} size="48" color={progressColor} />}
      <div className={metricBody()}>
        <div className={metricLabel()}>{label}</div>
        <div className="flex items-center gap-1.5">
          <span className={metricValue()}>{value}</span>
          {delta && (
            <span>
              <span className={cn(metricDelta(), trendColor)}>{delta}</span>
              {deltaLabel && <span className={metricVsLabel()}> {deltaLabel}</span>}
            </span>
          )}
        </div>
      </div>
      {onAction && (
        <div className={metricActions()}>
          <CompactButton.Root variant="ghost" size="medium" onClick={onAction}>
            <CompactButton.Icon as={RiArrowRightSLine} />
          </CompactButton.Root>
        </div>
      )}
    </div>
  );
}
DrawerMetricRow.displayName = "Drawer.MetricRow";

// ─── ListItem (detail) ─────────────────────────────────────────────────────

export interface DrawerListItemProps {
  icon?: React.ReactNode;
  iconBgColor?: string;
  title: string;
  meta?: string;
  trailingPrimary?: string;
  trailingSecondary?: string;
  clickable?: boolean;
  onClick?: () => void;
  className?: string;
}

function DrawerListItem({ icon, iconBgColor, title, meta, trailingPrimary, trailingSecondary, clickable = false, onClick, className }: DrawerListItemProps) {
  const {
    listItem,
    listItemClickable,
    listItemIcon,
    listItemBody,
    listItemTitle,
    listItemMeta,
    listItemTrailing,
    listItemTrailingPrimary,
    listItemTrailingSecondary,
    listItemChevron,
  } = drawerVariants();

  const interactive = clickable || !!onClick;
  const Tag = interactive ? "button" : "div";

  return (
    <Tag type={interactive ? "button" : undefined} className={cn(listItem(), interactive && listItemClickable(), className)} onClick={onClick}>
      {icon && <div className={cn(listItemIcon(), iconBgColor)}>{icon}</div>}
      <div className={listItemBody()}>
        <div className={listItemTitle()}>{title}</div>
        {meta && <div className={listItemMeta()}>{meta}</div>}
      </div>
      {(trailingPrimary ?? trailingSecondary) && (
        <div className={listItemTrailing()}>
          {trailingPrimary && <div className={listItemTrailingPrimary()}>{trailingPrimary}</div>}
          {trailingSecondary && <div className={listItemTrailingSecondary()}>{trailingSecondary}</div>}
        </div>
      )}
      {interactive && (
        <CompactButton.Root variant="ghost" size="medium" className={listItemChevron()} asChild>
          <span>
            <CompactButton.Icon as={RiArrowRightSLine} />
          </span>
        </CompactButton.Root>
      )}
    </Tag>
  );
}
DrawerListItem.displayName = "Drawer.ListItem";

// ─── StepList (nav) ────────────────────────────────────────────────────────

export interface StepItem {
  label: string;
}

export interface DrawerStepListProps {
  steps: StepItem[];
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

function DrawerStepList({ steps, actionLabel, onAction, className }: DrawerStepListProps) {
  const { stepList, step, stepBadge, stepLabel, stepAction } = drawerVariants();
  return (
    <div className={cn(stepList(), className)}>
      {steps.map((s, i) => (
        <div key={i} className={step()}>
          <CompactButton.Root asChild fullRadius variant="ghost" className={stepBadge()}>
            <div>{i + 1}</div>
          </CompactButton.Root>
          <span className={stepLabel()}>{s.label}</span>
        </div>
      ))}
      {actionLabel && onAction && (
        <div className={stepAction()}>
          <button
            type="button"
            className={cn(
              "w-full rounded-lg px-4 py-2",
              "ring-border ring-1 ring-inset",
              "text-label-sm text-foreground",
              "hover:bg-muted transition-colors duration-150",
            )}
            onClick={onAction}
          >
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}
DrawerStepList.displayName = "Drawer.StepList";

// ─── SuggestionItem (nav) ──────────────────────────────────────────────────

export interface DrawerSuggestionItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  className?: string;
}

function DrawerSuggestionItem({ icon: Icon, label, className }: DrawerSuggestionItemProps) {
  const { suggestionItem, suggestionIcon, suggestionLabel } = drawerVariants();
  return (
    <div className={cn(suggestionItem(), className)}>
      <Icon className={suggestionIcon()} />
      <span className={suggestionLabel()}>{label}</span>
    </div>
  );
}
DrawerSuggestionItem.displayName = "Drawer.SuggestionItem";

// ─── ActionCard (nav) ──────────────────────────────────────────────────────

const toneConfig: Record<ActionCardTone, { bg: string; text: string }> = {
  success: { bg: "bg-success-lighter", text: "text-success-dark" },
  warning: { bg: "bg-warning-lighter", text: "text-warning-dark" },
  error: { bg: "bg-error-lighter", text: "text-error-dark" },
  away: { bg: "bg-away-lighter", text: "text-away-dark" },
  feature: { bg: "bg-feature-lighter", text: "text-feature-dark" },
  highlighted: { bg: "bg-highlighted-lighter", text: "text-highlighted-dark" },
  verified: { bg: "bg-verified-lighter", text: "text-verified-dark" },
  primary: { bg: "bg-primary-lighter", text: "text-primary-dark" },
  information: { bg: "bg-information-lighter", text: "text-information-dark" },
  stable: { bg: "bg-stable-lighter", text: "text-stable-dark" },
  faded: { bg: "bg-faded-lighter", text: "text-faded-dark" },
};

export interface DrawerActionCardProps {
  icon: React.ComponentType<{ className?: string }>;
  tone?: ActionCardTone;
  title: string;
  meta?: string;
  onClick?: () => void;
  className?: string;
}

function DrawerActionCard({ icon: Icon, tone = "primary", title, meta, onClick, className }: DrawerActionCardProps) {
  const { actionCard, actionCardInner, actionCardIconWrap, actionCardIcon, actionCardBody, actionCardTitle, actionCardMeta, actionCardChevron } =
    drawerVariants();
  const { bg, text } = toneConfig[tone];

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={cn(actionCard(), className)}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
    >
      <div className={actionCardInner()}>
        <div className={cn(actionCardIconWrap(), bg)}>
          <Icon className={cn(actionCardIcon(), text)} />
        </div>
        <div className={actionCardBody()}>
          <div className={actionCardTitle()}>{title}</div>
          {meta && <div className={actionCardMeta()}>{meta}</div>}
        </div>
        <RiArrowRightSLine className={actionCardChevron()} />
      </div>
    </div>
  );
}
DrawerActionCard.displayName = "Drawer.ActionCard";

// ─── Composed Drawer ───────────────────────────────────────────────────────

export interface DrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: DrawerSide;
  size?: DrawerSize;
  dismissible?: boolean;
  dirty?: boolean;
  isLoading?: boolean;
  loadingVariant?: DrawerLoadingVariant;
  isPending?: boolean;
  formError?: string;
  title: string;
  subtitle?: string;
  showClose?: boolean;
  showSearch?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  searchShortcut?: string;
  searchShowIcon?: boolean;
  trigger?: React.ReactNode;
  /** Optional block rendered between header/search and the scrollable body (e.g. a HeroBlock). */
  hero?: React.ReactNode;
  children?: React.ReactNode;
  /** Footer content; rendered inline (flex row) when `footerInline` is true. */
  footer?: React.ReactNode;
  footerInline?: boolean;
  className?: string;
}

function DrawerComposed({
  open,
  onOpenChange,
  side = "right",
  size = "md",
  dismissible = true,
  dirty = false,
  isLoading = false,
  loadingVariant = "spinner",
  isPending = false,
  formError,
  title,
  subtitle,
  showClose = true,
  showSearch = false,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  searchShortcut,
  searchShowIcon,
  trigger,
  hero,
  children,
  footer,
  footerInline = false,
  className,
}: DrawerProps) {
  return (
    <DrawerRoot open={open} onOpenChange={onOpenChange} dismissible={dismissible}>
      {trigger && <DrawerTrigger asChild>{trigger}</DrawerTrigger>}
      <DrawerContent
        side={side}
        size={size}
        a11yTitle={title}
        isLoading={isLoading}
        loadingVariant={loadingVariant}
        isPending={isPending}
        formError={formError}
        dirty={dirty}
        dismissible={dismissible}
        className={className}
      >
        <DrawerHeader showClose={showClose}>
          <DrawerTitle title={title} subtitle={subtitle} />
        </DrawerHeader>
        {showSearch && (
          <DrawerSearch value={searchValue} onChange={onSearchChange} placeholder={searchPlaceholder} shortcut={searchShortcut} showIcon={searchShowIcon} />
        )}
        {hero}
        <DrawerBody>{children}</DrawerBody>
        {footer && <DrawerFooter inline={footerInline}>{footer}</DrawerFooter>}
      </DrawerContent>
    </DrawerRoot>
  );
}
DrawerComposed.displayName = "Drawer";

// ─── Presets ────────────────────────────────────────────────────────────────
// The three former drawer "models" are now thin compositions over one primitive.

/** Form: create / edit / settings / filter — commit/cancel footer rendered inline. */
function PresetForm(props: DrawerProps) {
  return <DrawerComposed footerInline {...props} />;
}
PresetForm.displayName = "Drawer.Presets.Form";

/** Detail: read-primary entity panel — hero + metric/info sections; skeleton loading. */
function PresetDetail(props: DrawerProps) {
  return <DrawerComposed loadingVariant="detail" {...props} />;
}
PresetDetail.displayName = "Drawer.Presets.Detail";

/** Navigation: searchable help / wayfinding — search bar on, list skeleton. */
function PresetNavigation(props: DrawerProps) {
  return <DrawerComposed showSearch loadingVariant="list" {...props} />;
}
PresetNavigation.displayName = "Drawer.Presets.Navigation";

const Presets = {
  Form: PresetForm,
  Detail: PresetDetail,
  Navigation: PresetNavigation,
};

// ─── Exports ────────────────────────────────────────────────────────────────

export {
  DrawerRoot as Root,
  DrawerTrigger as Trigger,
  DrawerClose as Close,
  DrawerContent as Content,
  DrawerHeader as Header,
  DrawerTitle as Title,
  DrawerSearch as Search,
  DrawerBody as Body,
  DrawerSection as Section,
  DrawerFooter as Footer,
  DrawerSkeleton as Skeleton,
  DrawerHeroBlock as HeroBlock,
  DrawerInfoRow as InfoRow,
  DrawerMetricRow as MetricRow,
  DrawerListItem as ListItem,
  DrawerStepList as StepList,
  DrawerSuggestionItem as SuggestionItem,
  DrawerActionCard as ActionCard,
  DrawerComposed as Drawer,
  Presets,
};

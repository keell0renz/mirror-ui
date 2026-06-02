// mirror-ui — InlineAlert
// GAP class per BLOCKS-PLAN §5.9: generalises LoginCard.Error / .Success banners into a
// standalone, tone-aware, dismissible inline status banner.
// Compound dot-namespace API, tv() variants, uncontrolled dismiss hook, presets.

"use client";

import * as React from "react";
import { RiCheckboxCircleLine, RiCloseLine, RiErrorWarningLine, RiInformationLine, RiSparklingLine, RiAlertLine } from "@remixicon/react";

import * as LinkButton from "@/components/ui/link-button";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

// ─── Types ────────────────────────────────────────────────────────────────────

/** Semantic tone for the alert — maps to the §1d semantic palette. */
export type InlineAlertTone = "info" | "success" | "warning" | "error" | "feature";

// ─── tv() Variants ────────────────────────────────────────────────────────────

const inlineAlertVariants = tv({
  slots: {
    root: [
      "relative flex w-full items-start",
      "transition-all duration-200 ease-out",
      // ring-inset so adding/removing ring never shifts layout
      "ring-inset",
    ],
    // The size-* utilities below size the slot; force the (24px-default) Remix svg to fill it
    // so the icon actually renders at 14/16px and aligns with the first line of text.
    icon: "mt-0.5 block shrink-0 [&>svg]:size-full",
    body: "flex min-w-0 flex-1 flex-col",
    title: "font-medium leading-snug",
    description: "leading-relaxed",
    actions: "mt-2 flex flex-wrap items-center gap-2",
    dismiss: [
      "ml-2 shrink-0 self-start",
      "opacity-0 transition-opacity duration-150",
      // show on group hover — surfaced via group/alert
      "group-hover/alert:opacity-100",
      "focus-visible:opacity-100",
    ],
    dismissIcon: "block",
  },
  variants: {
    // ── tone ──────────────────────────────────────────────────────────────────
    // The semantic accent ramps (-lighter / -light / -dark) are intentionally NOT
    // flipped in dark mode (see mirror-ui.css), so the pale `-lighter` fill reads as
    // a whitish patch on a black surface. The `mirror-dark:` overrides swap in a dark
    // translucent tone wash + a light tone text so the alert feels native in dark mode.
    tone: {
      info: {
        root: "bg-information-lighter ring-information-light mirror-dark:bg-information-base/10 mirror-dark:ring-information-base/25",
        icon: "text-information-base",
        title: "text-information-dark mirror-dark:text-information-light",
        description: "text-information-dark mirror-dark:text-information-light",
        dismiss: "text-information-base hover:text-information-dark mirror-dark:hover:text-information-light",
      },
      success: {
        root: "bg-success-lighter ring-success-light mirror-dark:bg-success-base/10 mirror-dark:ring-success-base/25",
        icon: "text-success-base",
        title: "text-success-dark mirror-dark:text-success-light",
        description: "text-success-dark mirror-dark:text-success-light",
        dismiss: "text-success-base hover:text-success-dark mirror-dark:hover:text-success-light",
      },
      warning: {
        root: "bg-warning-lighter ring-warning-light mirror-dark:bg-warning-base/10 mirror-dark:ring-warning-base/25",
        icon: "text-warning-base",
        title: "text-warning-dark mirror-dark:text-warning-light",
        description: "text-warning-dark mirror-dark:text-warning-light",
        dismiss: "text-warning-base hover:text-warning-dark mirror-dark:hover:text-warning-light",
      },
      error: {
        root: "bg-error-lighter ring-error-light mirror-dark:bg-error-base/10 mirror-dark:ring-error-base/25",
        icon: "text-error-base",
        title: "text-error-dark mirror-dark:text-error-light",
        description: "text-error-dark mirror-dark:text-error-light",
        dismiss: "text-error-base hover:text-error-dark mirror-dark:hover:text-error-light",
      },
      feature: {
        root: "bg-feature-lighter ring-feature-light mirror-dark:bg-feature-base/10 mirror-dark:ring-feature-base/25",
        icon: "text-feature-base",
        title: "text-feature-dark mirror-dark:text-feature-light",
        description: "text-feature-dark mirror-dark:text-feature-light",
        dismiss: "text-feature-base hover:text-feature-dark mirror-dark:hover:text-feature-light",
      },
    },
    // ── variant ───────────────────────────────────────────────────────────────
    variant: {
      filled: {
        root: "",
      },
      lighter: {
        root: "ring-1",
      },
      stroke: {
        root: "ring-1 bg-card",
      },
    },
    // ── size ──────────────────────────────────────────────────────────────────
    size: {
      sm: {
        root: "gap-2 rounded-lg px-3 py-2",
        icon: "size-[14px]",
        title: "text-label-xs",
        description: "text-paragraph-xs",
        actions: "mt-1.5",
      },
      md: {
        root: "gap-2.5 rounded-xl px-4 py-3",
        icon: "size-4",
        title: "text-label-sm",
        description: "text-paragraph-sm",
        actions: "mt-2",
      },
    },
  },
  // ── compound variants ──────────────────────────────────────────────────────
  // "stroke" variant: swap the subtle fill for a white card surface; keep the ring colour from tone.
  // "filled" variant: full opaque surface using the -lighter ramp (default, no ring needed).
  compoundVariants: [
    // filled: no ring border
    {
      variant: "filled",
      class: { root: "ring-0" },
    },
    // stroke: white/near-black card surface in both modes (re-assert bg over the tone
    // wash that the tone variant applies in dark), tone-tinted ring.
    { variant: "stroke", tone: "info", class: { root: "ring-information-base/30 mirror-dark:bg-card" } },
    { variant: "stroke", tone: "success", class: { root: "ring-success-base/30 mirror-dark:bg-card" } },
    { variant: "stroke", tone: "warning", class: { root: "ring-warning-base/30 mirror-dark:bg-card" } },
    { variant: "stroke", tone: "error", class: { root: "ring-error-base/30 mirror-dark:bg-card" } },
    { variant: "stroke", tone: "feature", class: { root: "ring-feature-base/30 mirror-dark:bg-card" } },
  ],
  defaultVariants: {
    tone: "info",
    variant: "lighter",
    size: "md",
  },
});

type InlineAlertVariantProps = VariantProps<typeof inlineAlertVariants>;

// ─── Context ──────────────────────────────────────────────────────────────────

interface InlineAlertContextValue {
  variants: InlineAlertVariantProps;
}

const InlineAlertContext = React.createContext<InlineAlertContextValue>({ variants: {} });

// ─── Headless Hook ────────────────────────────────────────────────────────────

export interface UseInlineAlertOptions {
  /** Controlled visibility (undefined = uncontrolled) */
  visible?: boolean;
  /** Callback when the dismiss button is clicked (controlled mode) */
  onDismiss?: () => void;
  /** Default visibility in uncontrolled mode — defaults to true */
  defaultVisible?: boolean;
}

export interface UseInlineAlertReturn {
  isVisible: boolean;
  dismiss: () => void;
}

/**
 * Manages visibility state for InlineAlert.
 *
 * - Uncontrolled: maintains internal `visible` state starting at `defaultVisible` (default true).
 * - Controlled: reads from `visible` prop; calls `onDismiss` when dismiss is triggered.
 */
function useInlineAlert(opts: UseInlineAlertOptions = {}): UseInlineAlertReturn {
  const { visible: controlledVisible, onDismiss, defaultVisible = true } = opts;
  const isControlled = controlledVisible !== undefined;

  const [internalVisible, setInternalVisible] = React.useState(defaultVisible);

  const isVisible = isControlled ? controlledVisible : internalVisible;

  const dismiss = React.useCallback(() => {
    if (isControlled) {
      onDismiss?.();
    } else {
      setInternalVisible(false);
    }
  }, [isControlled, onDismiss]);

  return { isVisible, dismiss };
}

// ─── Default tone icons ───────────────────────────────────────────────────────

const DEFAULT_TONE_ICONS: Record<InlineAlertTone, React.ReactNode> = {
  info: <RiInformationLine />,
  success: <RiCheckboxCircleLine />,
  warning: <RiAlertLine />,
  error: <RiErrorWarningLine />,
  feature: <RiSparklingLine />,
};

// ─── Part: Root ───────────────────────────────────────────────────────────────

export interface InlineAlertRootProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role">, InlineAlertVariantProps {
  /** When false the root renders nothing (use with controlled dismiss) */
  visible?: boolean;
}

function InlineAlertRoot({ tone = "info", variant = "lighter", size = "md", visible = true, className, children, ...rest }: InlineAlertRootProps) {
  const { root } = inlineAlertVariants({ tone, variant, size });
  const ctx = React.useMemo<InlineAlertContextValue>(() => ({ variants: { tone, variant, size } }), [tone, variant, size]);

  if (!visible) return null;

  return (
    <InlineAlertContext.Provider value={ctx}>
      <div role="alert" className={cn("group/alert", root({ class: className }))} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </InlineAlertContext.Provider>
  );
}
InlineAlertRoot.displayName = "InlineAlert.Root";

// ─── Part: Icon ───────────────────────────────────────────────────────────────

export interface InlineAlertIconProps {
  /** Override the default tone icon. Pass null to hide the icon slot. */
  as?: React.ReactNode;
  className?: string;
}

function InlineAlertIcon({ as: iconOverride, className }: InlineAlertIconProps) {
  const { variants } = React.useContext(InlineAlertContext);
  const { icon } = inlineAlertVariants(variants);
  const tone = (variants.tone ?? "info") as InlineAlertTone;

  const content = iconOverride === undefined ? DEFAULT_TONE_ICONS[tone] : iconOverride;

  if (content === null) return null;

  return (
    <span aria-hidden="true" className={icon({ class: className })}>
      {content}
    </span>
  );
}
InlineAlertIcon.displayName = "InlineAlert.Icon";

// ─── Part: Body ───────────────────────────────────────────────────────────────

export type InlineAlertBodyProps = React.HTMLAttributes<HTMLDivElement>;

function InlineAlertBody({ className, children, ...rest }: InlineAlertBodyProps) {
  const { variants } = React.useContext(InlineAlertContext);
  const { body } = inlineAlertVariants(variants);
  return (
    <div className={body({ class: className })} {...rest}>
      {children}
    </div>
  );
}
InlineAlertBody.displayName = "InlineAlert.Body";

// ─── Part: Title ──────────────────────────────────────────────────────────────

export type InlineAlertTitleProps = React.HTMLAttributes<HTMLParagraphElement>;

function InlineAlertTitle({ className, children, ...rest }: InlineAlertTitleProps) {
  const { variants } = React.useContext(InlineAlertContext);
  const { title } = inlineAlertVariants(variants);
  return (
    <p className={title({ class: className })} {...rest}>
      {children}
    </p>
  );
}
InlineAlertTitle.displayName = "InlineAlert.Title";

// ─── Part: Description ────────────────────────────────────────────────────────

export type InlineAlertDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

function InlineAlertDescription({ className, children, ...rest }: InlineAlertDescriptionProps) {
  const { variants } = React.useContext(InlineAlertContext);
  const { description } = inlineAlertVariants(variants);
  return (
    <p className={description({ class: className })} {...rest}>
      {children}
    </p>
  );
}
InlineAlertDescription.displayName = "InlineAlert.Description";

// ─── Part: Actions ────────────────────────────────────────────────────────────

export type InlineAlertActionsProps = React.HTMLAttributes<HTMLDivElement>;

function InlineAlertActions({ className, children, ...rest }: InlineAlertActionsProps) {
  const { variants } = React.useContext(InlineAlertContext);
  const { actions } = inlineAlertVariants(variants);
  return (
    <div className={actions({ class: className })} {...rest}>
      {children}
    </div>
  );
}
InlineAlertActions.displayName = "InlineAlert.Actions";

// ─── Part: Dismiss ────────────────────────────────────────────────────────────

export interface InlineAlertDismissProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  "aria-label"?: string;
}

function InlineAlertDismiss({ className, "aria-label": ariaLabel = "Dismiss", ...rest }: InlineAlertDismissProps) {
  const { variants } = React.useContext(InlineAlertContext);
  const { dismiss, dismissIcon } = inlineAlertVariants(variants);
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={cn(dismiss({ class: className }), "rounded focus-visible:ring-1 focus-visible:outline-none")}
      {...rest}
    >
      <RiCloseLine className={dismissIcon()} />
    </button>
  );
}
InlineAlertDismiss.displayName = "InlineAlert.Dismiss";

// ─── Controlled/Composed InlineAlert ──────────────────────────────────────────

export interface InlineAlertProps extends InlineAlertVariantProps {
  /** Primary one-liner message (if no children, this renders as the Body) */
  message?: string;
  /** Optional title above the message body */
  title?: string;
  /** Override or hide the tone icon (null = no icon) */
  icon?: React.ReactNode;
  /** Whether the dismiss button is shown */
  dismissible?: boolean;
  /**
   * Controlled visibility.
   * - Provide both `visible` + `onDismiss` for controlled mode.
   * - Omit both for uncontrolled (self-manages dismiss state).
   */
  visible?: boolean;
  onDismiss?: () => void;
  /** Actions slot — buttons/links rendered beneath the message */
  actions?: React.ReactNode;
  /** Replace the entire inner content */
  children?: React.ReactNode;
  className?: string;
}

function InlineAlertComposed({
  tone = "info",
  variant = "lighter",
  size = "md",
  message,
  title,
  icon,
  dismissible = false,
  visible: controlledVisible,
  onDismiss,
  actions,
  children,
  className,
}: InlineAlertProps) {
  const { isVisible, dismiss } = useInlineAlert({
    visible: controlledVisible,
    onDismiss,
    defaultVisible: true,
  });

  return (
    <InlineAlertRoot tone={tone} variant={variant} size={size} visible={isVisible} className={className}>
      <InlineAlertIcon as={icon} />

      <InlineAlertBody>
        {children ?? (
          <>
            {title && <InlineAlertTitle>{title}</InlineAlertTitle>}
            {message && <InlineAlertDescription>{message}</InlineAlertDescription>}
          </>
        )}
        {actions && <InlineAlertActions>{actions}</InlineAlertActions>}
      </InlineAlertBody>

      {dismissible && <InlineAlertDismiss onClick={dismiss} />}
    </InlineAlertRoot>
  );
}
InlineAlertComposed.displayName = "InlineAlert";

// ─── Presets ──────────────────────────────────────────────────────────────────

type PresetBaseProps = Omit<InlineAlertProps, "tone">;

/** Info (blue) — informational message, lighter variant */
function PresetInfo(props: PresetBaseProps) {
  return <InlineAlertComposed tone="info" variant="lighter" {...props} />;
}
PresetInfo.displayName = "InlineAlert.Presets.Info";

/** Success (green) — positive confirmation */
function PresetSuccess(props: PresetBaseProps) {
  return <InlineAlertComposed tone="success" variant="lighter" {...props} />;
}
PresetSuccess.displayName = "InlineAlert.Presets.Success";

/** Warning (orange) — cautionary notice */
function PresetWarning(props: PresetBaseProps) {
  return <InlineAlertComposed tone="warning" variant="lighter" {...props} />;
}
PresetWarning.displayName = "InlineAlert.Presets.Warning";

/** Error (red) — blocking error or destructive outcome */
function PresetError(props: PresetBaseProps) {
  return <InlineAlertComposed tone="error" variant="lighter" {...props} />;
}
PresetError.displayName = "InlineAlert.Presets.Error";

/** Feature (purple) — experimental / "new" feature flag */
function PresetFeature(props: PresetBaseProps) {
  return <InlineAlertComposed tone="feature" variant="lighter" {...props} />;
}
PresetFeature.displayName = "InlineAlert.Presets.Feature";

/** WithActions — info alert with an inline action link slot */
function PresetWithActions(props: PresetBaseProps & { actionLabel?: string; onAction?: () => void }) {
  const { actionLabel = "Learn more", onAction, ...rest } = props;
  return (
    <InlineAlertComposed
      tone="info"
      variant="lighter"
      {...rest}
      actions={
        <LinkButton.Root variant="primary" size="small" underline onClick={onAction}>
          {actionLabel}
        </LinkButton.Root>
      }
    />
  );
}
PresetWithActions.displayName = "InlineAlert.Presets.WithActions";

/** TitleDescription — info alert showing title + description layout */
function PresetTitleDescription(props: Omit<PresetBaseProps, "message"> & { title?: string; description?: string }) {
  const { title = "Heads up", description = "Something worth knowing about your current action.", ...rest } = props;
  return <InlineAlertComposed tone="info" variant="lighter" title={title} message={description} {...rest} />;
}
PresetTitleDescription.displayName = "InlineAlert.Presets.TitleDescription";

const Presets = {
  Info: PresetInfo,
  Success: PresetSuccess,
  Warning: PresetWarning,
  Error: PresetError,
  Feature: PresetFeature,
  WithActions: PresetWithActions,
  TitleDescription: PresetTitleDescription,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  InlineAlertRoot as Root,
  InlineAlertIcon as Icon,
  InlineAlertBody as Body,
  InlineAlertTitle as Title,
  InlineAlertDescription as Description,
  InlineAlertActions as Actions,
  InlineAlertDismiss as Dismiss,
  InlineAlertComposed as InlineAlert,
  Presets,
  useInlineAlert,
};

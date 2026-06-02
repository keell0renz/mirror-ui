// mirror-ui — Banner
// Full-width page-level announcement strip (top-of-app notices, promos, status).
// Distinct from InlineAlert (which sits inside content): Banner spans the viewport
// width and is visually quieter per row. Tone-aware, dark-mode-native, dismissible.
// Dot-namespace: Root / Icon / Content / Action / Close.

"use client";

import * as React from "react";
import { RiCheckboxCircleLine, RiCloseLine, RiErrorWarningLine, RiInformationLine, RiSparklingLine, RiAlertLine } from "@remixicon/react";

import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

export type BannerTone = "info" | "success" | "warning" | "error" | "feature";

const bannerVariants = tv({
  slots: {
    root: "flex w-full items-center gap-3 px-4 py-2.5",
    icon: "size-5 shrink-0",
    content: "text-paragraph-sm min-w-0 flex-1",
    actions: "flex shrink-0 items-center gap-3",
    close: "shrink-0 cursor-pointer rounded transition-colors duration-150 focus-visible:outline-none [&>svg]:size-5",
  },
  variants: {
    tone: {
      info: {
        root: "bg-information-lighter mirror-dark:bg-information-base/10",
        icon: "text-information-base",
        content: "text-information-dark mirror-dark:text-information-light",
        close: "text-information-base hover:text-information-dark mirror-dark:hover:text-information-light",
      },
      success: {
        root: "bg-success-lighter mirror-dark:bg-success-base/10",
        icon: "text-success-base",
        content: "text-success-dark mirror-dark:text-success-light",
        close: "text-success-base hover:text-success-dark mirror-dark:hover:text-success-light",
      },
      warning: {
        root: "bg-warning-lighter mirror-dark:bg-warning-base/10",
        icon: "text-warning-base",
        content: "text-warning-dark mirror-dark:text-warning-light",
        close: "text-warning-base hover:text-warning-dark mirror-dark:hover:text-warning-light",
      },
      error: {
        root: "bg-error-lighter mirror-dark:bg-error-base/10",
        icon: "text-error-base",
        content: "text-error-dark mirror-dark:text-error-light",
        close: "text-error-base hover:text-error-dark mirror-dark:hover:text-error-light",
      },
      feature: {
        root: "bg-feature-lighter mirror-dark:bg-feature-base/10",
        icon: "text-feature-base",
        content: "text-feature-dark mirror-dark:text-feature-light",
        close: "text-feature-base hover:text-feature-dark mirror-dark:hover:text-feature-light",
      },
    },
    align: {
      start: { root: "justify-start" },
      center: { root: "justify-center text-center" },
    },
  },
  defaultVariants: { tone: "info", align: "start" },
});

type BannerVariantProps = VariantProps<typeof bannerVariants>;

const BannerContext = React.createContext<BannerVariantProps>({});

const DEFAULT_TONE_ICONS: Record<BannerTone, React.ReactNode> = {
  info: <RiInformationLine />,
  success: <RiCheckboxCircleLine />,
  warning: <RiAlertLine />,
  error: <RiErrorWarningLine />,
  feature: <RiSparklingLine />,
};

export interface BannerRootProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role">, BannerVariantProps {
  visible?: boolean;
}

function BannerRoot({ tone = "info", align = "start", visible = true, className, children, ...rest }: BannerRootProps) {
  const { root } = bannerVariants({ tone, align });
  const ctx = React.useMemo<BannerVariantProps>(() => ({ tone, align }), [tone, align]);
  if (!visible) return null;
  return (
    <BannerContext.Provider value={ctx}>
      <div role="status" className={root({ class: className })} {...rest}>
        {children}
      </div>
    </BannerContext.Provider>
  );
}
BannerRoot.displayName = "Banner.Root";

function BannerIcon({ as: iconOverride, className }: { as?: React.ReactNode; className?: string }) {
  const ctx = React.useContext(BannerContext);
  const { icon } = bannerVariants(ctx);
  const tone = (ctx.tone ?? "info") as BannerTone;
  const content = iconOverride === undefined ? DEFAULT_TONE_ICONS[tone] : iconOverride;
  if (content === null) return null;
  return (
    <span aria-hidden className={cn(icon(), "[&>svg]:size-full", className)}>
      {content}
    </span>
  );
}
BannerIcon.displayName = "Banner.Icon";

function BannerContent({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(BannerContext);
  const { content } = bannerVariants(ctx);
  return <div className={content({ class: className })} {...rest} />;
}
BannerContent.displayName = "Banner.Content";

function BannerActions({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(BannerContext);
  const { actions } = bannerVariants(ctx);
  return <div className={actions({ class: className })} {...rest} />;
}
BannerActions.displayName = "Banner.Actions";

function BannerClose({ className, "aria-label": ariaLabel = "Dismiss", ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext(BannerContext);
  const { close } = bannerVariants(ctx);
  return (
    <button type="button" aria-label={ariaLabel} className={close({ class: className })} {...rest}>
      <RiCloseLine />
    </button>
  );
}
BannerClose.displayName = "Banner.Close";

export { BannerRoot as Root, BannerIcon as Icon, BannerContent as Content, BannerActions as Actions, BannerClose as Close, bannerVariants };

// mirror-ui — ChatLayout
// Full chrome shell: header + scrollable body (thread or empty) + sticky footer + disclaimer.
// ChatComposer is independently importable; ChatLayout forwards composerProps.

"use client";

import * as React from "react";
import { RiMoreLine, RiArrowDownSLine } from "@remixicon/react";

import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";
import type { ChatThreadMessage } from "../_shared/types";
import { ChatComposer, type ChatComposerProps } from "../chat-composer/chat-composer";
import { ChatThread } from "../chat-thread/chat-thread";

// ─── tv() Variants ──────────────────────────────────────────────────────────

const chatLayoutVariants = tv({
  slots: {
    root: ["bg-card relative flex flex-col", "ring-1 ring-inset ring-border", "transition-opacity duration-200"],
    header: ["flex items-center justify-between shrink-0", "border-b border-border px-5 py-4"],
    breadcrumb: "flex items-center gap-1",
    breadcrumbCategory: "text-foreground-soft tracking-spacing-tiny-2 text-sm",
    breadcrumbSep: "text-foreground-soft tracking-spacing-tiny-2 text-sm",
    breadcrumbTitle: "text-muted-foreground tracking-spacing-tiny-2 text-sm font-medium",
    breadcrumbChevron: [
      "bg-card hover:bg-muted",
      "inline-flex size-5 cursor-pointer items-center justify-center rounded-md p-0",
      "transition-all duration-200 outline-none",
    ],
    headerActions: "flex items-center gap-2",
    headerActionButton: [
      "bg-card hover:bg-muted",
      "inline-flex size-7 cursor-pointer items-center justify-center rounded-md p-0",
      "transition-all duration-200 outline-none",
    ],
    body: "relative flex flex-1 flex-col overflow-hidden",
    emptyState: "flex flex-1 flex-col items-center justify-center px-4 py-16",
    emptyIcon: "text-foreground-disabled mb-5",
    emptyHeading: "text-foreground text-title-h5 lg:text-title-h4 mb-1",
    emptySubtext: "text-muted-foreground text-paragraph-sm lg:text-paragraph-md",
    footer: "shrink-0 flex flex-col items-center gap-2 px-5 pb-4 pt-2",
    disclaimer: "text-foreground-soft text-center text-xs",
    rateLimitBanner: [
      "flex w-full items-center gap-2 rounded-xl px-3 py-2",
      "bg-warning-lighter ring-warning-light mirror-dark:bg-warning-base/10 mirror-dark:ring-warning-base/25 ring-1 ring-inset",
    ],
    rateLimitText: "text-paragraph-xs text-warning-dark mirror-dark:text-warning-light flex-1",
  },
  variants: {
    mode: {
      empty: {
        body: "items-center justify-center",
      },
      thread: {
        body: "items-stretch",
      },
    },
    size: {
      default: {
        root: "h-[760px] w-full rounded-3xl",
      },
      fullscreen: {
        root: "h-full w-full",
      },
      fixed: {
        root: "w-full rounded-3xl",
      },
    },
    disabled: {
      true: {
        root: "pointer-events-none opacity-50",
      },
    },
  },
  defaultVariants: {
    mode: "thread",
    size: "default",
    disabled: false,
  },
});

type ChatLayoutVariantProps = VariantProps<typeof chatLayoutVariants>;

// ─── Context ─────────────────────────────────────────────────────────────────

interface ChatLayoutContextValue {
  variants: ChatLayoutVariantProps;
}

const ChatLayoutContext = React.createContext<ChatLayoutContextValue>({
  variants: {},
});

// ─── Default empty-state icon (the AlignUI mark from the reference blocks) ──

function DefaultEmptyIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M17.92 0.00800058C30.784 0.147208 32 1.9985 32 15.9992L31.9904 17.9193C31.8512 30.7839 30 32 16 32L14.08 31.9904C1.8272 31.8576 0.1424 30.1727 0.00960007 17.9177L0 15.5048L0.00960007 14.0807C0.1456 1.52007 1.9136 0.0640032 15.0208 0L17.9184 0.00800058H17.92ZM10 7.9988H9.0672C8.8115 7.99865 8.56425 8.09032 8.37044 8.25712C8.17663 8.42392 8.04915 8.65477 8.0112 8.90765L8 9.06605V14.9319C8 15.468 8.3952 15.9112 8.9088 15.988L9.0672 15.9992H10C11.536 15.9991 13.0136 16.588 14.1283 17.6448C15.243 18.7015 15.9101 20.1456 15.992 21.6795L16 21.9995V22.9323C16 23.4684 16.3952 23.9116 16.9088 23.9884L17.0672 23.9996H22.9328C23.1885 23.9998 23.4358 23.9081 23.6296 23.7413C23.8234 23.5745 23.9508 23.3436 23.9888 23.0908L24 22.9323V21.9995C23.9999 18.3578 22.581 14.8595 20.0443 12.2468C17.5076 9.63404 14.0527 8.11258 10.4128 8.0052L10 7.9988Z"
        fill="currentColor"
      />
    </svg>
  );
}

// ─── Rate-limit countdown hook ───────────────────────────────────────────────

function useRateLimitCountdown(expiresAt: Date | undefined): number {
  const [remaining, setRemaining] = React.useState(0);
  React.useEffect(() => {
    if (!expiresAt) {
      setRemaining(0);
      return;
    }
    const tick = () => {
      const diff = Math.max(0, Math.ceil((expiresAt.getTime() - Date.now()) / 1000));
      setRemaining(diff);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [expiresAt]);
  return remaining;
}

// ─── Part: Root ──────────────────────────────────────────────────────────────

export interface ChatLayoutRootProps extends React.HTMLAttributes<HTMLDivElement>, ChatLayoutVariantProps {
  height?: string | number;
  maxWidth?: string | number;
}

function ChatLayoutRoot({ mode, size = "default", disabled, height, maxWidth, className, children, style, ...rest }: ChatLayoutRootProps) {
  const { root } = chatLayoutVariants({ mode, size, disabled });
  const ctx = React.useMemo<ChatLayoutContextValue>(() => ({ variants: { mode, size, disabled } }), [mode, size, disabled]);

  return (
    <ChatLayoutContext.Provider value={ctx}>
      <div className={root({ class: className })} style={{ height, maxWidth, ...style }} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </ChatLayoutContext.Provider>
  );
}
ChatLayoutRoot.displayName = "ChatLayout.Root";

// ─── Part: Header ────────────────────────────────────────────────────────────

export type ChatLayoutHeaderProps = React.HTMLAttributes<HTMLElement>;

function ChatLayoutHeader({ className, children, ...rest }: ChatLayoutHeaderProps) {
  const { variants } = React.useContext(ChatLayoutContext);
  const { header } = chatLayoutVariants(variants);
  return (
    <header className={header({ class: className })} {...rest}>
      {children}
    </header>
  );
}
ChatLayoutHeader.displayName = "ChatLayout.Header";

// ─── Part: Breadcrumb ────────────────────────────────────────────────────────

export interface ChatLayoutBreadcrumbProps {
  category?: string;
  title?: string;
  onChevronClick?: () => void;
  className?: string;
}

function ChatLayoutBreadcrumb({ category = "Conversations", title = "New chat", onChevronClick, className }: ChatLayoutBreadcrumbProps) {
  const { variants } = React.useContext(ChatLayoutContext);
  const { breadcrumb, breadcrumbCategory, breadcrumbSep, breadcrumbTitle, breadcrumbChevron } = chatLayoutVariants(variants);

  return (
    <div className={breadcrumb({ class: className })}>
      <span className={breadcrumbCategory()}>{category}</span>
      <span className={breadcrumbSep()}>/</span>
      <span className={breadcrumbTitle()}>{title}</span>
      <button type="button" className={breadcrumbChevron()} onClick={onChevronClick} aria-label="Chat menu">
        <RiArrowDownSLine className="text-foreground-soft size-5" />
      </button>
    </div>
  );
}
ChatLayoutBreadcrumb.displayName = "ChatLayout.Breadcrumb";

// ─── Part: HeaderActions ─────────────────────────────────────────────────────

export type ChatLayoutHeaderActionsProps = React.HTMLAttributes<HTMLDivElement>;

function ChatLayoutHeaderActions({ className, children, ...rest }: ChatLayoutHeaderActionsProps) {
  const { variants } = React.useContext(ChatLayoutContext);
  const { headerActions } = chatLayoutVariants(variants);
  return (
    <div className={headerActions({ class: className })} {...rest}>
      {children}
    </div>
  );
}
ChatLayoutHeaderActions.displayName = "ChatLayout.HeaderActions";

// ─── Part: Body ──────────────────────────────────────────────────────────────

export type ChatLayoutBodyProps = React.HTMLAttributes<HTMLDivElement>;

function ChatLayoutBody({ className, children, ...rest }: ChatLayoutBodyProps) {
  const { variants } = React.useContext(ChatLayoutContext);
  const { body } = chatLayoutVariants(variants);
  return (
    <div className={body({ class: className })} {...rest}>
      {children}
    </div>
  );
}
ChatLayoutBody.displayName = "ChatLayout.Body";

// ─── Part: EmptyState ────────────────────────────────────────────────────────

export interface ChatLayoutEmptyStateProps {
  userName?: string;
  emptyIcon?: React.ReactNode;
  emptyHeading?: string;
  emptySubtext?: string;
  className?: string;
}

function ChatLayoutEmptyState({ userName, emptyIcon, emptyHeading, emptySubtext = "What can I help you with today?", className }: ChatLayoutEmptyStateProps) {
  const { variants } = React.useContext(ChatLayoutContext);
  const { emptyState, emptyIcon: emptyIconSlot, emptyHeading: emptyHeadingSlot, emptySubtext: emptySubtextSlot } = chatLayoutVariants(variants);

  const heading = emptyHeading ?? (userName ? `Hello, ${userName}` : "Hello");

  return (
    <div className={emptyState({ class: className })}>
      <div className={emptyIconSlot()}>{emptyIcon ?? <DefaultEmptyIcon className="size-8" />}</div>
      <h2 className={emptyHeadingSlot()}>{heading}</h2>
      <p className={emptySubtextSlot()}>{emptySubtext}</p>
    </div>
  );
}
ChatLayoutEmptyState.displayName = "ChatLayout.EmptyState";

// ─── Part: Footer ────────────────────────────────────────────────────────────

export type ChatLayoutFooterProps = React.HTMLAttributes<HTMLDivElement>;

function ChatLayoutFooter({ className, children, ...rest }: ChatLayoutFooterProps) {
  const { variants } = React.useContext(ChatLayoutContext);
  const { footer } = chatLayoutVariants(variants);
  return (
    <div className={footer({ class: className })} {...rest}>
      {children}
    </div>
  );
}
ChatLayoutFooter.displayName = "ChatLayout.Footer";

// ─── Part: Disclaimer ────────────────────────────────────────────────────────

export type ChatLayoutDisclaimerProps = React.HTMLAttributes<HTMLParagraphElement>;

function ChatLayoutDisclaimer({ className, children, ...rest }: ChatLayoutDisclaimerProps) {
  const { variants } = React.useContext(ChatLayoutContext);
  const { disclaimer } = chatLayoutVariants(variants);
  return (
    <p className={disclaimer({ class: className })} {...rest}>
      {children}
    </p>
  );
}
ChatLayoutDisclaimer.displayName = "ChatLayout.Disclaimer";

// ─── Composed convenience component ─────────────────────────────────────────

export interface ChatLayoutProps {
  mode?: "empty" | "thread";
  size?: "default" | "fullscreen" | "fixed";
  height?: string | number;
  maxWidth?: string | number;
  /** Header */
  showHeader?: boolean;
  category?: string;
  title?: string;
  headerActions?: React.ReactNode;
  onChevronClick?: () => void;
  /** Empty state */
  userName?: string;
  emptyIcon?: React.ReactNode;
  emptyHeading?: string;
  emptySubtext?: string;
  /** Thread messages — when provided and non-empty, mode defaults to "thread" */
  messages?: ChatThreadMessage[];
  showAssistantAvatar?: boolean;
  onCopyMessage?: (id: string) => void;
  onThumbUp?: (id: string) => void;
  onThumbDown?: (id: string) => void;
  onRegenerateMessage?: (id: string) => void;
  onRetryMessage?: (id: string) => void;
  copiedMessageId?: string;
  thumbUpMessageId?: string;
  thumbDownMessageId?: string;
  /** Composer */
  composerProps?: ChatComposerProps;
  /** Disclaimer node (defaults to standard AI disclaimer) */
  disclaimer?: React.ReactNode;
  /** Rate limit */
  rateLimitExpiresAt?: Date;
  disabled?: boolean;
  className?: string;
}

function ChatLayoutComposed({
  mode: modeProp,
  size = "default",
  height,
  maxWidth,
  showHeader = true,
  category,
  title,
  headerActions,
  onChevronClick,
  userName,
  emptyIcon,
  emptyHeading,
  emptySubtext,
  messages = [],
  showAssistantAvatar = true,
  onCopyMessage,
  onThumbUp,
  onThumbDown,
  onRegenerateMessage,
  onRetryMessage,
  copiedMessageId,
  thumbUpMessageId,
  thumbDownMessageId,
  composerProps,
  disclaimer,
  rateLimitExpiresAt,
  disabled,
  className,
}: ChatLayoutProps) {
  const rateLimitRemaining = useRateLimitCountdown(rateLimitExpiresAt);
  const isRateLimited = !!rateLimitExpiresAt && rateLimitRemaining > 0;

  // Auto-determine mode if not specified
  const mode = modeProp ?? (messages.length > 0 ? "thread" : "empty");

  const { rateLimitBanner, rateLimitText } = chatLayoutVariants({ mode, size, disabled });

  return (
    <ChatLayoutRoot mode={mode} size={size} disabled={disabled} height={height} maxWidth={maxWidth} className={className}>
      {/* Header */}
      {showHeader && (
        <ChatLayoutHeader>
          <ChatLayoutBreadcrumb category={category} title={title} onChevronClick={onChevronClick} />
          <ChatLayoutHeaderActions>
            {headerActions ?? (
              <button
                type="button"
                className="bg-card hover:bg-muted inline-flex size-7 cursor-pointer items-center justify-center rounded-md p-0 transition-all duration-200 outline-none"
                aria-label="More options"
              >
                <RiMoreLine className="text-foreground-soft size-5" />
              </button>
            )}
          </ChatLayoutHeaderActions>
        </ChatLayoutHeader>
      )}

      {/* Body */}
      <ChatLayoutBody>
        {mode === "empty" && <ChatLayoutEmptyState userName={userName} emptyIcon={emptyIcon} emptyHeading={emptyHeading} emptySubtext={emptySubtext} />}
        {mode === "thread" && (
          <ChatThread
            messages={messages}
            showAssistantAvatar={showAssistantAvatar}
            onCopyMessage={onCopyMessage}
            onThumbUp={onThumbUp}
            onThumbDown={onThumbDown}
            onRegenerateMessage={onRegenerateMessage}
            onRetryMessage={onRetryMessage}
            copiedMessageId={copiedMessageId}
            thumbUpMessageId={thumbUpMessageId}
            thumbDownMessageId={thumbDownMessageId}
            className="flex-1"
          />
        )}
      </ChatLayoutBody>

      {/* Footer */}
      <ChatLayoutFooter>
        {/* Rate limit banner (overrides composer send) */}
        {isRateLimited && (
          <div className={cn(rateLimitBanner(), "w-full")}>
            <p className={rateLimitText()}>
              Rate limit reached. Try again in <strong>{rateLimitRemaining}s</strong>.
            </p>
          </div>
        )}

        <ChatComposer {...composerProps} disabled={composerProps?.disabled ?? isRateLimited ?? disabled} className={cn("w-full", composerProps?.className)} />

        <ChatLayoutDisclaimer>
          {disclaimer ?? (
            <>
              AI can make mistakes — please <span className="text-muted-foreground font-medium">double-check</span>
            </>
          )}
        </ChatLayoutDisclaimer>
      </ChatLayoutFooter>
    </ChatLayoutRoot>
  );
}
ChatLayoutComposed.displayName = "ChatLayout";

// ─── Presets ─────────────────────────────────────────────────────────────────

function PresetEmpty(props: Omit<ChatLayoutProps, "mode">) {
  return <ChatLayoutComposed mode="empty" {...props} />;
}
PresetEmpty.displayName = "ChatLayout.Presets.Empty";

function PresetThread(props: Omit<ChatLayoutProps, "mode">) {
  return <ChatLayoutComposed mode="thread" showHeader {...props} />;
}
PresetThread.displayName = "ChatLayout.Presets.Thread";

function PresetHeaderless(props: Omit<ChatLayoutProps, "showHeader">) {
  return <ChatLayoutComposed showHeader={false} {...props} />;
}
PresetHeaderless.displayName = "ChatLayout.Presets.Headerless";

const Presets = {
  Empty: PresetEmpty,
  Thread: PresetThread,
  Headerless: PresetHeaderless,
};

// ─── Exports ─────────────────────────────────────────────────────────────────

export {
  ChatLayoutRoot as Root,
  ChatLayoutHeader as Header,
  ChatLayoutBreadcrumb as Breadcrumb,
  ChatLayoutHeaderActions as HeaderActions,
  ChatLayoutBody as Body,
  ChatLayoutEmptyState as EmptyState,
  ChatLayoutFooter as Footer,
  ChatLayoutDisclaimer as Disclaimer,
  ChatLayoutComposed as ChatLayout,
  Presets,
};

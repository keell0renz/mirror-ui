// mirror-ui — ChatThread
// Scrollable message list with groups, date dividers, scroll-to-bottom, auto-scroll.

"use client";

import * as React from "react";
import { RiArrowDownLine } from "@remixicon/react";

import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";
import type { ChatThreadMessage } from "../_shared/types";
import { ChatMessage } from "../chat-message/chat-message";

// ─── tv() Variants ──────────────────────────────────────────────────────────

const chatThreadVariants = tv({
  slots: {
    root: ["relative flex w-full flex-1 flex-col overflow-y-auto", "transition-opacity duration-200"],
    group: "flex flex-col gap-0",
    dateDivider: "flex items-center gap-3 py-3",
    dateDividerLine: "h-px flex-1 bg-stroke-soft-200",
    dateDividerLabel: "text-label-xs text-foreground-soft shrink-0",
    scrollAnchor: "h-0 w-full",
    scrollToBottom: [
      "absolute bottom-4 right-4 z-10",
      "bg-card shadow-regular-md hover:bg-muted",
      "flex size-8 cursor-pointer items-center justify-center rounded-full",
      "ring-1 ring-inset ring-border",
      "transition-all duration-200",
    ],
  },
  variants: {
    disabled: {
      true: {
        root: "pointer-events-none opacity-50",
      },
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

type ChatThreadVariantProps = VariantProps<typeof chatThreadVariants>;

// ─── Context ─────────────────────────────────────────────────────────────────

interface ChatThreadContextValue {
  variants: ChatThreadVariantProps;
}

const ChatThreadContext = React.createContext<ChatThreadContextValue>({
  variants: {},
});

// ─── Headless Hook ───────────────────────────────────────────────────────────

export interface UseChatThreadOptions {
  autoScrollOnNewMessage?: boolean;
  messages?: ChatThreadMessage[];
}

export interface UseChatThreadReturn {
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  anchorRef: React.RefObject<HTMLDivElement | null>;
  isAtBottom: boolean;
  scrollToBottom: () => void;
}

function useChatThread(opts: UseChatThreadOptions = {}): UseChatThreadReturn {
  const { autoScrollOnNewMessage = true, messages } = opts;
  const scrollContainerRef = React.useRef<HTMLDivElement | null>(null);
  const anchorRef = React.useRef<HTMLDivElement | null>(null);
  const [isAtBottom, setIsAtBottom] = React.useState(true);
  // Mirror of isAtBottom for the auto-scroll effect, so it can read the latest
  // position without listing isAtBottom as a dependency (which would re-fire
  // the scroll on every manual scroll, not just on new messages).
  const isAtBottomRef = React.useRef(true);

  const scrollToBottom = React.useCallback(() => {
    anchorRef.current?.scrollIntoView({ behavior: "smooth" });
    isAtBottomRef.current = true;
    setIsAtBottom(true);
  }, []);

  // Track scroll position
  React.useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const onScroll = () => {
      const threshold = 80;
      const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < threshold;
      isAtBottomRef.current = atBottom;
      setIsAtBottom(atBottom);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll when messages change and user is at bottom
  React.useEffect(() => {
    if (!autoScrollOnNewMessage) return;
    if (isAtBottomRef.current) {
      anchorRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages?.length, autoScrollOnNewMessage]);

  return { scrollContainerRef, anchorRef, isAtBottom, scrollToBottom };
}

// ─── Part: Root ──────────────────────────────────────────────────────────────

export interface ChatThreadRootProps extends React.HTMLAttributes<HTMLDivElement>, ChatThreadVariantProps {
  scrollRef?: React.RefObject<HTMLDivElement | null>;
}

function ChatThreadRoot({ disabled, scrollRef, className, children, ...rest }: ChatThreadRootProps) {
  const { root } = chatThreadVariants({ disabled });
  const ctx = React.useMemo<ChatThreadContextValue>(() => ({ variants: { disabled } }), [disabled]);

  return (
    <ChatThreadContext.Provider value={ctx}>
      <div ref={scrollRef} className={root({ class: className })} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </ChatThreadContext.Provider>
  );
}
ChatThreadRoot.displayName = "ChatThread.Root";

// ─── Part: Group ─────────────────────────────────────────────────────────────

export type ChatThreadGroupProps = React.HTMLAttributes<HTMLDivElement>;

function ChatThreadGroup({ className, children, ...rest }: ChatThreadGroupProps) {
  const { variants } = React.useContext(ChatThreadContext);
  const { group } = chatThreadVariants(variants);
  return (
    <div className={group({ class: className })} {...rest}>
      {children}
    </div>
  );
}
ChatThreadGroup.displayName = "ChatThread.Group";

// ─── Part: DateDivider ───────────────────────────────────────────────────────

export interface ChatThreadDateDividerProps {
  label: string;
  className?: string;
}

function ChatThreadDateDivider({ label, className }: ChatThreadDateDividerProps) {
  const { variants } = React.useContext(ChatThreadContext);
  const { dateDivider, dateDividerLine, dateDividerLabel } = chatThreadVariants(variants);
  return (
    <div className={dateDivider({ class: className })}>
      <div className={dateDividerLine()} />
      <span className={dateDividerLabel()}>{label}</span>
      <div className={dateDividerLine()} />
    </div>
  );
}
ChatThreadDateDivider.displayName = "ChatThread.DateDivider";

// ─── Part: ScrollAnchor ──────────────────────────────────────────────────────

export interface ChatThreadScrollAnchorProps {
  anchorRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

function ChatThreadScrollAnchor({ anchorRef, className }: ChatThreadScrollAnchorProps) {
  const { variants } = React.useContext(ChatThreadContext);
  const { scrollAnchor } = chatThreadVariants(variants);
  return <div ref={anchorRef} className={scrollAnchor({ class: className })} aria-hidden />;
}
ChatThreadScrollAnchor.displayName = "ChatThread.ScrollAnchor";

// ─── Part: ScrollToBottom ────────────────────────────────────────────────────

export interface ChatThreadScrollToBottomProps {
  visible?: boolean;
  onClick?: () => void;
  className?: string;
}

function ChatThreadScrollToBottom({ visible = true, onClick, className }: ChatThreadScrollToBottomProps) {
  const { variants } = React.useContext(ChatThreadContext);
  const { scrollToBottom } = chatThreadVariants(variants);

  if (!visible) return null;

  return (
    <button type="button" onClick={onClick} className={scrollToBottom({ class: className })} aria-label="Scroll to bottom">
      <RiArrowDownLine className="text-muted-foreground size-4" />
    </button>
  );
}
ChatThreadScrollToBottom.displayName = "ChatThread.ScrollToBottom";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDateLabel(isoDate: string): string {
  const d = new Date(isoDate);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function shouldShowDivider(prev: ChatThreadMessage | undefined, curr: ChatThreadMessage): boolean {
  if (!curr.timestamp) return false;
  if (!prev?.timestamp) return true;
  return formatDateLabel(prev.timestamp) !== formatDateLabel(curr.timestamp);
}

function isConsecutiveSameRole(prev: ChatThreadMessage | undefined, curr: ChatThreadMessage): boolean {
  return prev?.role === curr.role;
}

// ─── Composed convenience component ─────────────────────────────────────────

export interface ChatThreadProps {
  messages?: ChatThreadMessage[];
  showAssistantAvatar?: boolean;
  autoScrollOnNewMessage?: boolean;
  showScrollToBottom?: boolean;
  groupConsecutiveMessages?: boolean;
  showDateDividers?: boolean;
  /** Override message renderer — receives message + default element */
  renderMessage?: (msg: ChatThreadMessage) => React.ReactNode;
  /** Per-message callbacks */
  onCopyMessage?: (id: string) => void;
  onThumbUp?: (id: string) => void;
  onThumbDown?: (id: string) => void;
  onRegenerateMessage?: (id: string) => void;
  onRetryMessage?: (id: string) => void;
  /** Which message has been copied (id) */
  copiedMessageId?: string;
  /** Which message has thumb-up active */
  thumbUpMessageId?: string;
  /** Which message has thumb-down active */
  thumbDownMessageId?: string;
  className?: string;
  contentClassName?: string;
  disabled?: boolean;
}

function ChatThreadComposed({
  messages = [],
  showAssistantAvatar = true,
  autoScrollOnNewMessage = true,
  showScrollToBottom = true,
  groupConsecutiveMessages = true,
  showDateDividers = true,
  renderMessage,
  onCopyMessage,
  onThumbUp,
  onThumbDown,
  onRegenerateMessage,
  onRetryMessage,
  copiedMessageId,
  thumbUpMessageId,
  thumbDownMessageId,
  className,
  contentClassName,
  disabled,
}: ChatThreadProps) {
  const { scrollContainerRef, anchorRef, isAtBottom, scrollToBottom } = useChatThread({ autoScrollOnNewMessage, messages });

  const isEmpty = messages.length === 0;

  return (
    <ChatThreadRoot disabled={disabled} scrollRef={scrollContainerRef} className={className}>
      <div className={cn("flex w-full flex-col space-y-3.5 px-5 py-6", contentClassName)}>
        {isEmpty && (
          <div className="flex flex-1 items-center justify-center py-16">
            <p className="text-foreground-soft text-paragraph-sm">No messages yet.</p>
          </div>
        )}

        {messages.map((msg, idx) => {
          const prev = messages[idx - 1];
          const showDivider = showDateDividers && shouldShowDivider(prev, msg);
          const isConsecutive = groupConsecutiveMessages && isConsecutiveSameRole(prev, msg);

          const messageNode = renderMessage ? (
            renderMessage(msg)
          ) : (
            <ChatMessage
              key={msg.id}
              role={msg.role}
              status={msg.status}
              contentType={msg.contentType ?? "text"}
              content={msg.content}
              fileName={msg.attachments?.[0]?.name}
              fileExt={msg.attachments?.[0]?.ext}
              showAvatar={showAssistantAvatar && !isConsecutive}
              avatarSrc={msg.avatarSrc}
              avatarFallback={msg.avatarFallback ?? (msg.role === "assistant" ? "AI" : "U")}
              copyState={copiedMessageId === msg.id ? "copied" : "idle"}
              thumbUpActive={thumbUpMessageId === msg.id}
              thumbDownActive={thumbDownMessageId === msg.id}
              onCopy={() => onCopyMessage?.(msg.id)}
              onThumbUp={() => onThumbUp?.(msg.id)}
              onThumbDown={() => onThumbDown?.(msg.id)}
              onRegenerate={() => onRegenerateMessage?.(msg.id)}
              onRetry={() => onRetryMessage?.(msg.id)}
              errorMessage={msg.status === "error" ? "Something went wrong. Please try again." : undefined}
              actionsVisibility="hover"
            />
          );

          return (
            <React.Fragment key={msg.id}>
              {showDivider && msg.timestamp && <ChatThreadDateDivider label={formatDateLabel(msg.timestamp)} />}
              <div className={isConsecutive ? "mt-1" : "mt-3.5 first:mt-0"}>{messageNode}</div>
            </React.Fragment>
          );
        })}
      </div>

      <ChatThreadScrollAnchor anchorRef={anchorRef} />

      {showScrollToBottom && <ChatThreadScrollToBottom visible={!isAtBottom && !isEmpty} onClick={scrollToBottom} />}
    </ChatThreadRoot>
  );
}
ChatThreadComposed.displayName = "ChatThread";

// ─── Presets ─────────────────────────────────────────────────────────────────

function PresetDefault(props: ChatThreadProps) {
  return <ChatThreadComposed showAssistantAvatar autoScrollOnNewMessage showScrollToBottom groupConsecutiveMessages showDateDividers {...props} />;
}
PresetDefault.displayName = "ChatThread.Presets.Default";

function PresetCompact(props: ChatThreadProps) {
  return <ChatThreadComposed showAssistantAvatar={false} groupConsecutiveMessages showDateDividers={false} showScrollToBottom {...props} />;
}
PresetCompact.displayName = "ChatThread.Presets.Compact";

const Presets = {
  Default: PresetDefault,
  Compact: PresetCompact,
};

// ─── Exports ─────────────────────────────────────────────────────────────────

export {
  ChatThreadRoot as Root,
  ChatThreadGroup as Group,
  ChatThreadDateDivider as DateDivider,
  ChatThreadScrollAnchor as ScrollAnchor,
  ChatThreadScrollToBottom as ScrollToBottom,
  ChatThreadComposed as ChatThread,
  Presets,
  useChatThread,
};

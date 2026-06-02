// mirror-ui — ChatMessage
// Single message, polymorphic by role × contentType × status.
// User bubble: asymmetric radius rounded-[14px] rounded-br-[8px] — do NOT generalize.

"use client";

import * as React from "react";
import { RiAlertFill, RiAttachmentLine, RiCheckLine, RiClipboardLine, RiRefreshLine, RiThumbDownLine, RiThumbUpLine } from "@remixicon/react";

import * as Avatar from "@/components/ui/avatar";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";
import type { ChatMessageRole, ChatMessageStatus } from "../_shared/types";

// ─── tv() Variants ──────────────────────────────────────────────────────────

const chatMessageVariants = tv({
  slots: {
    root: ["flex w-full gap-3", "transition-opacity duration-200"],
    avatarWrapper: "shrink-0 pt-0.5",
    messageBody: "flex flex-1 flex-col gap-1.5",
    // User bubble — asymmetric radius is intentional per spec — do not generalize
    bubble: ["bg-accent max-w-md self-end rounded-[14px] rounded-br-[8px]", "px-3.5 py-2.5"],
    bubbleText: "text-foreground tracking-spacing-tiny-2 text-[14px] leading-5 lg:text-[15px] lg:leading-6",
    // Assistant body (no bubble background)
    bodyText: "text-foreground tracking-spacing-tiny-2 px-1 text-[14px] leading-5 lg:text-[15px] lg:leading-6",
    // File card
    fileCard: ["bg-card flex items-center gap-3 self-end rounded-2xl py-2.5 pr-4 pl-3", "ring-1 ring-inset ring-border"],
    fileCardIcon: "bg-muted flex size-9 items-center justify-center rounded-full",
    fileCardName: "text-foreground tracking-spacing-tiny-2 text-sm font-medium",
    fileCardExt: "text-muted-foreground text-xs font-medium",
    // Image card
    imageCard: "size-37 self-end rounded-2xl overflow-hidden bg-muted",
    // Actions row
    actions: "flex items-center gap-1.5",
    actionButton: [
      "bg-card hover:bg-muted inline-flex size-6 cursor-pointer items-center justify-center rounded-md p-0",
      "transition-colors duration-200 outline-none",
    ],
    actionIcon: "text-foreground-soft size-4.5 transition-colors duration-200",
    // Typing indicator
    typingDot: "size-1.5 rounded-full bg-current",
    // Error state
    errorBanner: [
      "flex items-start gap-2.5 rounded-xl px-3 py-2.5",
      "bg-error-lighter ring-error-light mirror-dark:bg-error-base/10 mirror-dark:ring-error-base/25 ring-1 ring-inset",
    ],
    errorIcon: "mt-0.5 size-4 shrink-0 text-error-base",
    errorText: "text-paragraph-sm text-error-dark mirror-dark:text-error-light flex-1",
    retryButton: [
      "text-error-dark mirror-dark:text-error-light hover:text-error-base text-paragraph-sm font-medium",
      "inline-flex items-center gap-1 transition-colors duration-200",
    ],
  },
  variants: {
    role: {
      user: {
        root: "justify-end",
        messageBody: "items-end",
      },
      assistant: {
        root: "justify-start",
        messageBody: "items-start",
      },
    },
    status: {
      complete: {},
      streaming: {},
      typing: {},
      stopped: {},
      error: {},
    },
    actionsVisibility: {
      hover: {
        actions: "opacity-0 group-hover/message:opacity-100 transition-opacity duration-200",
      },
      always: {},
    },
  },
  defaultVariants: {
    role: "assistant",
    status: "complete",
    actionsVisibility: "hover",
  },
});

type ChatMessageVariantProps = VariantProps<typeof chatMessageVariants>;

// ─── Context ─────────────────────────────────────────────────────────────────

interface ChatMessageContextValue {
  variants: ChatMessageVariantProps;
  role: ChatMessageRole;
  status: ChatMessageStatus;
}

const ChatMessageContext = React.createContext<ChatMessageContextValue>({
  variants: {},
  role: "assistant",
  status: "complete",
});

// ─── Part: Root ──────────────────────────────────────────────────────────────

export interface ChatMessageRootProps extends React.HTMLAttributes<HTMLDivElement>, ChatMessageVariantProps {
  role?: ChatMessageRole;
  status?: ChatMessageStatus;
}

function ChatMessageRoot({ role = "assistant", status = "complete", actionsVisibility = "hover", className, children, ...rest }: ChatMessageRootProps) {
  const { root } = chatMessageVariants({ role, status, actionsVisibility });
  const ctx = React.useMemo<ChatMessageContextValue>(
    () => ({ variants: { role, status, actionsVisibility }, role, status }),
    [role, status, actionsVisibility],
  );

  return (
    <ChatMessageContext.Provider value={ctx}>
      <div className={cn("group/message", root({ class: className }))} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </ChatMessageContext.Provider>
  );
}
ChatMessageRoot.displayName = "ChatMessage.Root";

// ─── Part: Avatar ────────────────────────────────────────────────────────────

export interface ChatMessageAvatarProps {
  src?: string;
  fallback?: string;
  className?: string;
}

function ChatMessageAvatar({ src, fallback = "AI", className }: ChatMessageAvatarProps) {
  const { variants } = React.useContext(ChatMessageContext);
  const { avatarWrapper } = chatMessageVariants(variants);

  return (
    <div className={avatarWrapper({ class: className })}>
      <Avatar.Root size="24" color="purple">
        {src ? <Avatar.Image src={src} alt={fallback} /> : null}
        {!src && fallback}
      </Avatar.Root>
    </div>
  );
}
ChatMessageAvatar.displayName = "ChatMessage.Avatar";

// ─── Part: Bubble (user) ─────────────────────────────────────────────────────

export type ChatMessageBubbleProps = React.HTMLAttributes<HTMLDivElement>;

function ChatMessageBubble({ className, children, ...rest }: ChatMessageBubbleProps) {
  const { variants } = React.useContext(ChatMessageContext);
  const { bubble } = chatMessageVariants(variants);
  return (
    <div className={bubble({ class: className })} {...rest}>
      {children}
    </div>
  );
}
ChatMessageBubble.displayName = "ChatMessage.Bubble";

// ─── Part: Body (assistant) ──────────────────────────────────────────────────

export type ChatMessageBodyProps = React.HTMLAttributes<HTMLDivElement>;

function ChatMessageBody({ className, children, ...rest }: ChatMessageBodyProps) {
  const { variants } = React.useContext(ChatMessageContext);
  const { messageBody } = chatMessageVariants(variants);
  return (
    <div className={messageBody({ class: className })} {...rest}>
      {children}
    </div>
  );
}
ChatMessageBody.displayName = "ChatMessage.Body";

// ─── Part: FileCard ──────────────────────────────────────────────────────────

export interface ChatMessageFileCardProps {
  name: string;
  ext?: string;
  className?: string;
}

function ChatMessageFileCard({ name, ext, className }: ChatMessageFileCardProps) {
  const { variants } = React.useContext(ChatMessageContext);
  const { fileCard, fileCardIcon, fileCardName, fileCardExt } = chatMessageVariants(variants);
  const resolvedExt = ext ?? (name.split(".").pop() ?? "FILE").toUpperCase().slice(0, 4);

  return (
    <div className={fileCard({ class: className })}>
      <div className={fileCardIcon()}>
        <RiAttachmentLine className="text-muted-foreground size-5" />
      </div>
      <div className="flex flex-col gap-0.5">
        <div className={fileCardName()}>{name}</div>
        <div className={fileCardExt()}>{resolvedExt}</div>
      </div>
    </div>
  );
}
ChatMessageFileCard.displayName = "ChatMessage.FileCard";

// ─── Part: ImageCard ─────────────────────────────────────────────────────────

export interface ChatMessageImageCardProps {
  src?: string;
  alt?: string;
  className?: string;
}

function ChatMessageImageCard({ src, alt = "Uploaded image", className }: ChatMessageImageCardProps) {
  const { variants } = React.useContext(ChatMessageContext);
  const { imageCard } = chatMessageVariants(variants);

  return (
    <div
      className={imageCard({ class: className })}
      aria-label={alt}
      style={
        src
          ? undefined
          : {
              backgroundImage:
                "radial-gradient(at 30% 30%, #e9e2ff 0%, transparent 60%), radial-gradient(at 70% 65%, #ffd8b8 0%, transparent 55%), radial-gradient(at 50% 80%, #b8d5ff 0%, transparent 60%), linear-gradient(135deg, #f5f7ff, #ffe9d6)",
            }
      }
    >
      {src && <img src={src} alt={alt} className="size-full object-cover" />}
    </div>
  );
}
ChatMessageImageCard.displayName = "ChatMessage.ImageCard";

// ─── Part: Actions ───────────────────────────────────────────────────────────

export interface ChatMessageActionsProps {
  showCopy?: boolean;
  showThumbUp?: boolean;
  showThumbDown?: boolean;
  showRegenerate?: boolean;
  showRetry?: boolean;
  copyState?: "idle" | "copied";
  thumbUpActive?: boolean;
  thumbDownActive?: boolean;
  onCopy?: () => void;
  onThumbUp?: () => void;
  onThumbDown?: () => void;
  onRegenerate?: () => void;
  onRetry?: () => void;
  className?: string;
}

function ChatMessageActions({
  showCopy = true,
  showThumbUp = true,
  showThumbDown = true,
  showRegenerate = false,
  showRetry = false,
  copyState = "idle",
  thumbUpActive = false,
  thumbDownActive = false,
  onCopy,
  onThumbUp,
  onThumbDown,
  onRegenerate,
  onRetry,
  className,
}: ChatMessageActionsProps) {
  const { variants } = React.useContext(ChatMessageContext);
  const { actions, actionButton, actionIcon } = chatMessageVariants(variants);

  return (
    <div className={actions({ class: className })}>
      {showCopy && (
        <button type="button" onClick={onCopy} className={actionButton()} aria-label="Copy message" title="Copy">
          {copyState === "copied" ? <RiCheckLine className={cn(actionIcon(), "text-success-base")} /> : <RiClipboardLine className={actionIcon()} />}
        </button>
      )}
      {showThumbUp && (
        <button type="button" onClick={onThumbUp} className={actionButton()} aria-label="Helpful" title="Helpful" aria-pressed={thumbUpActive}>
          <RiThumbUpLine className={cn(actionIcon(), thumbUpActive && "text-primary-base")} />
        </button>
      )}
      {showThumbDown && (
        <button type="button" onClick={onThumbDown} className={actionButton()} aria-label="Not helpful" title="Not helpful" aria-pressed={thumbDownActive}>
          <RiThumbDownLine className={cn(actionIcon(), thumbDownActive && "text-error-base")} />
        </button>
      )}
      {showRegenerate && (
        <button type="button" onClick={onRegenerate} className={actionButton()} aria-label="Regenerate" title="Regenerate">
          <RiRefreshLine className={actionIcon()} />
        </button>
      )}
      {showRetry && (
        <button type="button" onClick={onRetry} className={actionButton()} aria-label="Retry" title="Retry">
          <RiRefreshLine className={cn(actionIcon(), "text-error-base")} />
        </button>
      )}
    </div>
  );
}
ChatMessageActions.displayName = "ChatMessage.Actions";

// ─── Part: TypingIndicator ───────────────────────────────────────────────────

export interface ChatMessageTypingIndicatorProps {
  className?: string;
}

function ChatMessageTypingIndicator({ className }: ChatMessageTypingIndicatorProps) {
  const { variants } = React.useContext(ChatMessageContext);
  const { bubble: _bubble, typingDot } = chatMessageVariants({ ...variants, role: "assistant" });

  return (
    <div className={cn("bg-muted flex items-center gap-1.5 rounded-[14px] px-3.5 py-3", className)}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={cn(typingDot(), "text-foreground-soft animate-bounce")} style={{ animationDelay: `${i * 150}ms` }} />
      ))}
    </div>
  );
}
ChatMessageTypingIndicator.displayName = "ChatMessage.TypingIndicator";

// ─── Part: ErrorState ────────────────────────────────────────────────────────

export interface ChatMessageErrorStateProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

function ChatMessageErrorState({ message = "Something went wrong. Please try again.", onRetry, className }: ChatMessageErrorStateProps) {
  const { variants } = React.useContext(ChatMessageContext);
  const { errorBanner, errorIcon, errorText, retryButton } = chatMessageVariants(variants);

  return (
    <div className={errorBanner({ class: className })}>
      <RiAlertFill className={errorIcon()} />
      <p className={errorText()}>{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className={retryButton()}>
          <RiRefreshLine className="size-3.5" />
          Retry
        </button>
      )}
    </div>
  );
}
ChatMessageErrorState.displayName = "ChatMessage.ErrorState";

// ─── Composed convenience component ─────────────────────────────────────────

export interface ChatMessageProps {
  role?: ChatMessageRole;
  status?: ChatMessageStatus;
  contentType?: "text" | "file" | "image";
  content?: string;
  /** For file content */
  fileName?: string;
  fileExt?: string;
  /** For image content */
  imageSrc?: string;
  imageAlt?: string;
  showAvatar?: boolean;
  avatarSrc?: string;
  avatarFallback?: string;
  actionsVisibility?: "hover" | "always";
  copyState?: "idle" | "copied";
  thumbUpActive?: boolean;
  thumbDownActive?: boolean;
  onCopy?: () => void;
  onThumbUp?: () => void;
  onThumbDown?: () => void;
  onRegenerate?: () => void;
  onRetry?: () => void;
  errorMessage?: string;
  className?: string;
}

function ChatMessageComposed({
  role = "assistant",
  status = "complete",
  contentType = "text",
  content = "",
  fileName,
  fileExt,
  imageSrc,
  imageAlt,
  showAvatar = true,
  avatarSrc,
  avatarFallback,
  actionsVisibility = "hover",
  copyState = "idle",
  thumbUpActive = false,
  thumbDownActive = false,
  onCopy,
  onThumbUp,
  onThumbDown,
  onRegenerate,
  onRetry,
  errorMessage,
  className,
}: ChatMessageProps) {
  const isUser = role === "user";
  const isAssistant = role === "assistant";
  const isTyping = status === "typing";
  const isStreaming = status === "streaming";
  const isStopped = status === "stopped";
  const isError = status === "error";

  return (
    <ChatMessageRoot role={role} status={status} actionsVisibility={actionsVisibility} className={className}>
      {/* Avatar — assistant side only */}
      {isAssistant && showAvatar && <ChatMessageAvatar src={avatarSrc} fallback={avatarFallback} />}

      {/* Message body */}
      <ChatMessageBody>
        {/* Typing indicator */}
        {isTyping && <ChatMessageTypingIndicator />}

        {/* User: bubble */}
        {isUser && !isTyping && (
          <>
            {contentType === "file" && fileName && <ChatMessageFileCard name={fileName} ext={fileExt} />}
            {contentType === "image" && <ChatMessageImageCard src={imageSrc} alt={imageAlt} />}
            {(contentType === "text" || content) && (
              <ChatMessageBubble>
                <span className="text-foreground tracking-spacing-tiny-2 text-[14px] leading-5 lg:text-[15px] lg:leading-6">{content}</span>
              </ChatMessageBubble>
            )}
          </>
        )}

        {/* Assistant: body text or streaming */}
        {isAssistant && !isTyping && (
          <>
            <div className="text-foreground tracking-spacing-tiny-2 px-1 text-[14px] leading-5 lg:text-[15px] lg:leading-6">
              {content}
              {isStreaming && <span className="ml-0.5 inline-block size-2 animate-pulse rounded-sm bg-current" />}
            </div>

            {/* Error state */}
            {isError && <ChatMessageErrorState message={errorMessage} onRetry={onRetry} />}

            {/* Actions */}
            {!isError && (
              <ChatMessageActions
                showCopy={!isStreaming}
                showThumbUp={!isStreaming}
                showThumbDown={!isStreaming}
                showRegenerate={isStopped}
                copyState={copyState}
                thumbUpActive={thumbUpActive}
                thumbDownActive={thumbDownActive}
                onCopy={onCopy}
                onThumbUp={onThumbUp}
                onThumbDown={onThumbDown}
                onRegenerate={onRegenerate}
              />
            )}
          </>
        )}
      </ChatMessageBody>

      {/* Right-side avatar (user) — not shown in default layout, kept for composition */}
      {isUser && showAvatar && avatarSrc && <ChatMessageAvatar src={avatarSrc} fallback={avatarFallback} />}
    </ChatMessageRoot>
  );
}
ChatMessageComposed.displayName = "ChatMessage";

// ─── Presets ─────────────────────────────────────────────────────────────────

function PresetUser(props: Omit<ChatMessageProps, "role">) {
  return <ChatMessageComposed role="user" showAvatar={false} {...props} />;
}
PresetUser.displayName = "ChatMessage.Presets.User";

function PresetAssistant(props: Omit<ChatMessageProps, "role">) {
  return <ChatMessageComposed role="assistant" showAvatar actionsVisibility="hover" {...props} />;
}
PresetAssistant.displayName = "ChatMessage.Presets.Assistant";

function PresetAssistantStreaming(props: Omit<ChatMessageProps, "role" | "status">) {
  return <ChatMessageComposed role="assistant" status="streaming" showAvatar {...props} />;
}
PresetAssistantStreaming.displayName = "ChatMessage.Presets.AssistantStreaming";

const Presets = {
  User: PresetUser,
  Assistant: PresetAssistant,
  AssistantStreaming: PresetAssistantStreaming,
};

// ─── Exports ─────────────────────────────────────────────────────────────────

export {
  ChatMessageRoot as Root,
  ChatMessageAvatar as MessageAvatar,
  ChatMessageBubble as Bubble,
  ChatMessageBody as Body,
  ChatMessageFileCard as FileCard,
  ChatMessageImageCard as ImageCard,
  ChatMessageActions as Actions,
  ChatMessageTypingIndicator as TypingIndicator,
  ChatMessageErrorState as ErrorState,
  ChatMessageComposed as ChatMessage,
  Presets,
};

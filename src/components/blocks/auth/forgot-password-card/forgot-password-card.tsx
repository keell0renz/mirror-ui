// mirror-ui — ForgotPasswordCard
// Per BLOCKS-PLAN §5.1 + BLOCKS-PLAN §4 (Block Authoring Contract).
// Compound dot-namespace API, tv() variants, headless useForgotPasswordCard hook, presets.

"use client";

import * as React from "react";
import { RiCheckLine, RiDoorLockFill, RiErrorWarningLine, RiLoaderLine, RiMailLine } from "@remixicon/react";

import * as Divider from "@/components/ui/divider";
import * as FancyButton from "@/components/ui/fancy-button";
import * as Input from "@/components/ui/input";
import * as Label from "@/components/ui/label";
import * as LinkButton from "@/components/ui/link-button";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";
import { AuthIconBadge } from "../_shared";

// ─── Types ──────────────────────────────────────────────────────────────────

export type ForgotPasswordCardStatus = "idle" | "sent" | "error";

export interface ForgotPasswordCardSubmitPayload {
  email: string;
}

// ─── tv() Variants ──────────────────────────────────────────────────────────

const forgotPasswordCardVariants = tv({
  slots: {
    root: ["flex w-full flex-col", "transition-opacity duration-200"],
    header: "flex flex-col items-center",
    iconBadge: "shrink-0",
    headerCopy: "text-center",
    title: "text-foreground",
    subtitle: "text-muted-foreground",
    divider: "",
    fields: "flex flex-col gap-3",
    fieldRow: "flex flex-col gap-1",
    submit: "w-full",
    errorBanner: [
      "flex items-start gap-2.5 rounded-xl",
      "bg-error-lighter ring-error-light mirror-dark:bg-error-base/10 mirror-dark:ring-error-base/25 ring-1 ring-inset",
    ],
    errorIcon: "mt-0.5 size-4 shrink-0 text-error-base",
    errorText: "text-paragraph-sm text-error-dark mirror-dark:text-error-light flex-1",
    errorAction: "shrink-0",
    rateLimitText: "text-paragraph-sm text-muted-foreground text-center",
    successRoot: ["flex flex-col items-center gap-3 text-center"],
    successIconWrap: [
      "flex size-12 items-center justify-center rounded-full",
      "bg-success-lighter ring-success-light mirror-dark:bg-success-base/10 mirror-dark:ring-success-base/25 ring-1 ring-inset",
    ],
    successIcon: "size-5 text-success-base",
    successTitle: "text-foreground",
    successBody: "text-muted-foreground",
    successEmailChip: ["inline-flex items-center gap-1.5 rounded-lg", "bg-muted ring-border ring-1 ring-inset"],
    successEmailText: "text-foreground",
    resendRow: "flex items-baseline justify-center gap-1",
    resendPrompt: "text-muted-foreground",
    cooldownText: "text-muted-foreground",
    footer: "text-paragraph-sm text-muted-foreground flex items-baseline justify-center gap-1",
  },
  variants: {
    surface: {
      flat: {
        root: "bg-card shadow-regular-xs rounded-3xl",
      },
      carded: {
        root: "bg-card rounded-3xl",
      },
    },
    size: {
      default: {
        root: "max-w-[440px] gap-6 p-5 md:p-8",
        header: "gap-2",
        headerCopy: "space-y-1",
        title: "text-title-h6 md:text-title-h5",
        subtitle: "text-paragraph-sm md:text-paragraph-md",
        errorBanner: "px-4 py-3",
        rateLimitText: "py-1",
        successRoot: "py-2",
        successTitle: "text-title-h6 md:text-title-h5",
        successBody: "text-paragraph-sm md:text-paragraph-md",
        successEmailChip: "px-3 py-1.5",
        successEmailText: "text-paragraph-sm font-medium",
        resendPrompt: "text-paragraph-sm",
        cooldownText: "text-paragraph-sm",
        resendRow: "",
      },
      compact: {
        root: "max-w-[400px] gap-5 p-6",
        header: "gap-1.5",
        headerCopy: "",
        title: "text-title-h6",
        subtitle: "text-paragraph-sm",
        errorBanner: "px-3.5 py-2.5",
        rateLimitText: "py-0.5",
        successRoot: "py-1",
        successTitle: "text-title-h6",
        successBody: "text-paragraph-sm",
        successEmailChip: "px-2.5 py-1",
        successEmailText: "text-paragraph-sm font-medium",
        resendPrompt: "text-paragraph-sm",
        cooldownText: "text-paragraph-sm",
        resendRow: "",
      },
    },
    disabled: {
      true: {
        root: "pointer-events-none opacity-50",
      },
    },
  },
  defaultVariants: {
    surface: "flat",
    size: "default",
    disabled: false,
  },
});

type ForgotPasswordCardVariantProps = VariantProps<typeof forgotPasswordCardVariants>;

// ─── Context ────────────────────────────────────────────────────────────────

interface ForgotPasswordCardContextValue {
  variants: ForgotPasswordCardVariantProps;
}
const ForgotPasswordCardContext = React.createContext<ForgotPasswordCardContextValue>({ variants: {} });

// ─── Headless Hook ───────────────────────────────────────────────────────────

export interface UseForgotPasswordCardOptions {
  /** Seconds to block resend after first send. Drives local countdown UI. */
  resendCooldownSeconds?: number;
  /** External rate-limit expiry (controlled). */
  rateLimitExpiresAt?: Date;
}

export interface UseForgotPasswordCardReturn {
  /** Seconds remaining in the resend cooldown (0 means cooldown expired). */
  resendCooldownRemaining: number;
  /** Start the cooldown timer (call after a successful send/resend). */
  startResendCooldown: () => void;
  /** Seconds remaining in external rate-limit countdown (0 = expired/none). */
  rateLimitRemaining: number;
}

/**
 * Manages uncontrolled local state for ForgotPasswordCard:
 * - resend cooldown countdown
 * - rate-limit countdown (mirrors LoginCard's useRateLimitCountdown)
 */
function useForgotPasswordCard(opts: UseForgotPasswordCardOptions = {}): UseForgotPasswordCardReturn {
  const { resendCooldownSeconds = 60, rateLimitExpiresAt } = opts;

  // Resend cooldown — starts when startResendCooldown() is called.
  const [cooldownEnd, setCooldownEnd] = React.useState<number | null>(null);
  const [resendCooldownRemaining, setResendCooldownRemaining] = React.useState(0);

  React.useEffect(() => {
    if (cooldownEnd === null) {
      setResendCooldownRemaining(0);
      return;
    }
    const tick = () => {
      const diff = Math.max(0, Math.ceil((cooldownEnd - Date.now()) / 1000));
      setResendCooldownRemaining(diff);
      if (diff === 0) setCooldownEnd(null);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [cooldownEnd]);

  const startResendCooldown = React.useCallback(() => {
    setCooldownEnd(Date.now() + resendCooldownSeconds * 1000);
  }, [resendCooldownSeconds]);

  // Rate-limit countdown — controlled via prop.
  const [rateLimitRemaining, setRateLimitRemaining] = React.useState(0);

  React.useEffect(() => {
    if (!rateLimitExpiresAt) {
      setRateLimitRemaining(0);
      return;
    }
    const tick = () => {
      const diff = Math.max(0, Math.ceil((rateLimitExpiresAt.getTime() - Date.now()) / 1000));
      setRateLimitRemaining(diff);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [rateLimitExpiresAt]);

  return { resendCooldownRemaining, startResendCooldown, rateLimitRemaining };
}

// ─── Internal rate-limit countdown (for composed component) ─────────────────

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

export interface ForgotPasswordCardRootProps extends React.HTMLAttributes<HTMLDivElement>, ForgotPasswordCardVariantProps {
  disabled?: boolean;
}

function ForgotPasswordCardRoot({ surface = "flat", size = "default", disabled = false, className, children, ...rest }: ForgotPasswordCardRootProps) {
  const { root } = forgotPasswordCardVariants({ surface, size, disabled });
  const ctx = React.useMemo<ForgotPasswordCardContextValue>(() => ({ variants: { surface, size, disabled } }), [surface, size, disabled]);

  return (
    <ForgotPasswordCardContext.Provider value={ctx}>
      <div className={root({ class: className })} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </ForgotPasswordCardContext.Provider>
  );
}
ForgotPasswordCardRoot.displayName = "ForgotPasswordCard.Root";

// ─── Part: Header ────────────────────────────────────────────────────────────

export type ForgotPasswordCardHeaderProps = React.HTMLAttributes<HTMLDivElement>;

function ForgotPasswordCardHeader({ className, children, ...rest }: ForgotPasswordCardHeaderProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const { header } = forgotPasswordCardVariants(variants);
  return (
    <div className={header({ class: className })} {...rest}>
      {children}
    </div>
  );
}
ForgotPasswordCardHeader.displayName = "ForgotPasswordCard.Header";

// ─── Part: IconBadge ─────────────────────────────────────────────────────────

export interface ForgotPasswordCardIconBadgeProps {
  icon?: React.ReactNode;
  className?: string;
}

function ForgotPasswordCardIconBadge({ icon, className }: ForgotPasswordCardIconBadgeProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const { iconBadge } = forgotPasswordCardVariants(variants);
  return (
    <div className={iconBadge({ class: className })}>
      <AuthIconBadge.Root icon={icon ?? <RiDoorLockFill />} />
    </div>
  );
}
ForgotPasswordCardIconBadge.displayName = "ForgotPasswordCard.IconBadge";

// ─── Part: HeaderCopy ────────────────────────────────────────────────────────

export interface ForgotPasswordCardHeaderCopyProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
}

function ForgotPasswordCardHeaderCopy({
  title = "Reset Password",
  subtitle = "Enter your email and we'll send you a reset link.",
  className,
  children,
  ...rest
}: ForgotPasswordCardHeaderCopyProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const { headerCopy, title: titleSlot, subtitle: subtitleSlot } = forgotPasswordCardVariants(variants);
  return (
    <div className={headerCopy({ class: className })} {...rest}>
      {children ?? (
        <>
          <div className={titleSlot()}>{title}</div>
          <div className={subtitleSlot()}>{subtitle}</div>
        </>
      )}
    </div>
  );
}
ForgotPasswordCardHeaderCopy.displayName = "ForgotPasswordCard.HeaderCopy";

// ─── Part: Divider ───────────────────────────────────────────────────────────

export interface ForgotPasswordCardDividerProps {
  className?: string;
}

function ForgotPasswordCardDivider({ className }: ForgotPasswordCardDividerProps) {
  return <Divider.Root className={className} />;
}
ForgotPasswordCardDivider.displayName = "ForgotPasswordCard.Divider";

// ─── Part: Fields ────────────────────────────────────────────────────────────

export type ForgotPasswordCardFieldsProps = React.HTMLAttributes<HTMLDivElement>;

function ForgotPasswordCardFields({ className, children, ...rest }: ForgotPasswordCardFieldsProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const { fields } = forgotPasswordCardVariants(variants);
  return (
    <div className={fields({ class: className })} {...rest}>
      {children}
    </div>
  );
}
ForgotPasswordCardFields.displayName = "ForgotPasswordCard.Fields";

// ─── Part: EmailField ────────────────────────────────────────────────────────

export interface ForgotPasswordCardEmailFieldProps {
  id?: string;
  label?: string;
  placeholder?: string;
  showIcon?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

function ForgotPasswordCardEmailField({
  id = "fpc-email",
  label = "Email Address",
  placeholder = "hello@example.com",
  showIcon = false,
  value,
  onChange,
  error,
  disabled,
  required,
}: ForgotPasswordCardEmailFieldProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const { fieldRow } = forgotPasswordCardVariants(variants);
  return (
    <div className={fieldRow()}>
      <Label.Root htmlFor={id} disabled={disabled}>
        {label} {required && <Label.Asterisk />}
      </Label.Root>
      <Input.Root hasError={!!error}>
        <Input.Wrapper>
          {showIcon && <Input.Icon as={RiMailLine} />}
          <Input.Input id={id} type="email" placeholder={placeholder} value={value} onChange={onChange} disabled={disabled} autoComplete="email" />
        </Input.Wrapper>
      </Input.Root>
      {error && <p className="text-paragraph-xs text-error-base">{error}</p>}
    </div>
  );
}
ForgotPasswordCardEmailField.displayName = "ForgotPasswordCard.EmailField";

// ─── Part: Submit ────────────────────────────────────────────────────────────

export interface ForgotPasswordCardSubmitProps {
  label?: string;
  pending?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

function ForgotPasswordCardSubmit({ label = "Send Reset Link", pending = false, disabled = false, onClick, className }: ForgotPasswordCardSubmitProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const { submit } = forgotPasswordCardVariants(variants);
  return (
    <FancyButton.Root variant="primary" size="medium" disabled={disabled || pending} onClick={onClick} className={submit({ class: className })} type="submit">
      {pending && <FancyButton.Icon as={RiLoaderLine} className="animate-spin" />}
      {label}
    </FancyButton.Root>
  );
}
ForgotPasswordCardSubmit.displayName = "ForgotPasswordCard.Submit";

// ─── Part: Error ─────────────────────────────────────────────────────────────

export interface ForgotPasswordCardErrorProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

function ForgotPasswordCardError({ message, actionLabel, onAction, className }: ForgotPasswordCardErrorProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const { errorBanner, errorIcon, errorText, errorAction } = forgotPasswordCardVariants(variants);
  return (
    <div role="alert" className={errorBanner({ class: className })}>
      <RiErrorWarningLine className={errorIcon()} />
      <span className={errorText()}>{message}</span>
      {actionLabel && onAction && (
        <LinkButton.Root variant="error" size="small" onClick={onAction} className={errorAction()}>
          {actionLabel}
        </LinkButton.Root>
      )}
    </div>
  );
}
ForgotPasswordCardError.displayName = "ForgotPasswordCard.Error";

// ─── Part: RateLimit ─────────────────────────────────────────────────────────

export interface ForgotPasswordCardRateLimitProps {
  expiresAt: Date;
  label?: string;
  className?: string;
}

function ForgotPasswordCardRateLimit({ expiresAt, label = "Too many attempts. Try again in", className }: ForgotPasswordCardRateLimitProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const { errorBanner, errorIcon, errorText, rateLimitText } = forgotPasswordCardVariants(variants);
  const remaining = useRateLimitCountdown(expiresAt);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const display = mins > 0 ? `${mins}m ${secs.toString().padStart(2, "0")}s` : `${secs}s`;

  return (
    <div role="alert" className={errorBanner({ class: className })}>
      <RiErrorWarningLine className={errorIcon()} />
      <span className={errorText()}>
        {label} <span className={cn(rateLimitText(), "text-error-dark mirror-dark:text-error-light inline font-medium")}>{display}</span>
      </span>
    </div>
  );
}
ForgotPasswordCardRateLimit.displayName = "ForgotPasswordCard.RateLimit";

// ─── Part: Success ────────────────────────────────────────────────────────────
// Replaces Fields + Submit when status="sent". Shows sent-to email + resend CTA
// with optional cooldown countdown.

export interface ForgotPasswordCardSuccessProps {
  sentToEmail?: string;
  title?: string;
  body?: string;
  resendPrompt?: string;
  resendLabel?: string;
  resendPending?: boolean;
  /** Seconds remaining in resend cooldown (0 = cooldown expired, show button). */
  resendCooldownRemaining?: number;
  onResend?: () => void;
  className?: string;
}

function ForgotPasswordCardSuccess({
  sentToEmail,
  title = "Check your inbox",
  body = "We've sent a password reset link to",
  resendPrompt = "Didn't receive it?",
  resendLabel = "Resend",
  resendPending = false,
  resendCooldownRemaining = 0,
  onResend,
  className,
}: ForgotPasswordCardSuccessProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const {
    successRoot,
    successIconWrap,
    successIcon,
    successTitle,
    successBody,
    successEmailChip,
    successEmailText,
    resendRow,
    resendPrompt: resendPromptSlot,
    cooldownText,
  } = forgotPasswordCardVariants(variants);

  const inCooldown = resendCooldownRemaining > 0;
  const mins = Math.floor(resendCooldownRemaining / 60);
  const secs = resendCooldownRemaining % 60;
  const cooldownDisplay = mins > 0 ? `${mins}m ${secs.toString().padStart(2, "0")}s` : `${secs}s`;

  return (
    <div role="status" className={successRoot({ class: className })}>
      {/* Checkmark badge */}
      <div className={successIconWrap()}>
        <RiCheckLine className={successIcon()} />
      </div>

      {/* Title + body copy */}
      <div className="space-y-1">
        <div className={successTitle()}>{title}</div>
        <div className={successBody()}>{body}</div>
      </div>

      {/* Email chip — its own column item so it sits at the even gap, not jammed
          inline under the body text. */}
      {sentToEmail && (
        <span className={successEmailChip()}>
          <RiMailLine className="text-foreground-soft size-3.5" />
          <span className={successEmailText()}>{sentToEmail}</span>
        </span>
      )}

      {/* Resend row */}
      <div className={resendRow()}>
        <span className={resendPromptSlot()}>{resendPrompt}</span>
        {inCooldown ? (
          <span className={cooldownText()}>
            Resend in <span className="text-foreground font-medium">{cooldownDisplay}</span>
          </span>
        ) : (
          <LinkButton.Root variant="black" size="medium" onClick={onResend} disabled={resendPending}>
            {resendPending ? (
              <>
                <RiLoaderLine className="size-3.5 animate-spin" />
                Sending…
              </>
            ) : (
              resendLabel
            )}
          </LinkButton.Root>
        )}
      </div>
    </div>
  );
}
ForgotPasswordCardSuccess.displayName = "ForgotPasswordCard.Success";

// ─── Part: Footer ────────────────────────────────────────────────────────────

export interface ForgotPasswordCardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  promptText?: string;
  ctaLabel?: string;
  onCta?: () => void;
}

function ForgotPasswordCardFooter({
  promptText = "Remember your password?",
  ctaLabel = "Back to login",
  onCta,
  className,
  children,
  ...rest
}: ForgotPasswordCardFooterProps) {
  const { variants } = React.useContext(ForgotPasswordCardContext);
  const { footer } = forgotPasswordCardVariants(variants);
  return (
    <div className={footer({ class: className })} {...rest}>
      {children ?? (
        <>
          {promptText}
          <LinkButton.Root variant="black" size="medium" onClick={onCta}>
            {ctaLabel}
          </LinkButton.Root>
        </>
      )}
    </div>
  );
}
ForgotPasswordCardFooter.displayName = "ForgotPasswordCard.Footer";

// ─── Controlled ForgotPasswordCard (full compound usage) ─────────────────────

export interface ForgotPasswordCardProps {
  // Layout
  surface?: "flat" | "carded";
  headerIcon?: React.ReactNode;
  // Copy
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  footerPromptText?: string;
  footerCtaLabel?: string;
  // Field options
  showInputIcon?: boolean;
  // Controlled state
  status?: ForgotPasswordCardStatus;
  pending?: boolean;
  resendPending?: boolean;
  emailError?: string;
  formError?: string;
  errorAction?: { label: string; onAction: () => void };
  rateLimitExpiresAt?: Date;
  sentToEmail?: string;
  resendCooldownSeconds?: number;
  disabled?: boolean;
  // Callbacks
  onSubmit?: (payload: ForgotPasswordCardSubmitPayload) => void;
  onResend?: () => void;
  onFooterCta?: () => void;
  className?: string;
}

function ForgotPasswordCardComposed({
  surface = "flat",
  headerIcon,
  title = "Reset Password",
  subtitle = "Enter your email and we'll send you a reset link.",
  submitLabel = "Send Reset Link",
  footerPromptText = "Remember your password?",
  footerCtaLabel = "Back to login",
  showInputIcon = false,
  status = "idle",
  pending = false,
  resendPending = false,
  emailError,
  formError,
  errorAction,
  rateLimitExpiresAt,
  sentToEmail,
  resendCooldownSeconds = 60,
  disabled = false,
  onSubmit,
  onResend,
  onFooterCta,
  className,
}: ForgotPasswordCardProps) {
  const [email, setEmail] = React.useState("");

  // Resend cooldown state — starts once status becomes "sent".
  const [cooldownEnd, setCooldownEnd] = React.useState<number | null>(null);
  const [resendCooldownRemaining, setResendCooldownRemaining] = React.useState(0);

  // Start cooldown when status first becomes "sent".
  const prevStatus = React.useRef(status);
  React.useEffect(() => {
    if (prevStatus.current !== "sent" && status === "sent") {
      setCooldownEnd(Date.now() + resendCooldownSeconds * 1000);
    }
    prevStatus.current = status;
  }, [status, resendCooldownSeconds]);

  // Tick the resend cooldown.
  React.useEffect(() => {
    if (cooldownEnd === null) {
      setResendCooldownRemaining(0);
      return;
    }
    const tick = () => {
      const diff = Math.max(0, Math.ceil((cooldownEnd - Date.now()) / 1000));
      setResendCooldownRemaining(diff);
      if (diff === 0) setCooldownEnd(null);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [cooldownEnd]);

  const isRateLimited = !!rateLimitExpiresAt;
  const isSent = status === "sent";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pending && !isRateLimited && !disabled && !isSent) {
      onSubmit?.({ email });
    }
  };

  return (
    <ForgotPasswordCardRoot surface={surface} disabled={disabled} className={className}>
      <form onSubmit={handleSubmit} className="contents">
        {/* Header */}
        <ForgotPasswordCardHeader>
          <ForgotPasswordCardIconBadge icon={headerIcon} />
          <ForgotPasswordCardHeaderCopy title={title} subtitle={subtitle} />
        </ForgotPasswordCardHeader>

        {/* Divider only separates the header from the input form; in the sent state the
            success view stands on its own (no divider, even gap-6 rhythm throughout). */}
        {!isSent && <ForgotPasswordCardDivider />}

        {/* Success view — replaces fields + submit */}
        {isSent ? (
          <ForgotPasswordCardSuccess
            sentToEmail={sentToEmail ?? email}
            resendPending={resendPending}
            resendCooldownRemaining={resendCooldownRemaining}
            onResend={onResend}
          />
        ) : (
          <>
            {/* Email field */}
            <ForgotPasswordCardFields>
              <ForgotPasswordCardEmailField
                showIcon={showInputIcon}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
                disabled={disabled || pending || isRateLimited}
                required
              />
            </ForgotPasswordCardFields>

            {/* Rate limit banner (overrides submit) */}
            {isRateLimited && rateLimitExpiresAt && <ForgotPasswordCardRateLimit expiresAt={rateLimitExpiresAt} />}

            {/* Form error */}
            {formError && !isRateLimited && <ForgotPasswordCardError message={formError} actionLabel={errorAction?.label} onAction={errorAction?.onAction} />}

            {/* Submit */}
            <ForgotPasswordCardSubmit label={submitLabel} pending={pending} disabled={disabled || isRateLimited} />
          </>
        )}

        {/* Footer */}
        <ForgotPasswordCardFooter promptText={footerPromptText} ctaLabel={footerCtaLabel} onCta={onFooterCta} />
      </form>
    </ForgotPasswordCardRoot>
  );
}
ForgotPasswordCardComposed.displayName = "ForgotPasswordCard";

// ─── Presets ──────────────────────────────────────────────────────────────────

/** Simple: icon-badge header, input icon, no extras. */
function PresetSimple(props: Omit<ForgotPasswordCardProps, "showInputIcon">) {
  return <ForgotPasswordCardComposed showInputIcon {...props} />;
}
PresetSimple.displayName = "ForgotPasswordCard.Presets.Simple";

/** Minimal: icon-badge header (default), no input icon, no divider variant. */
function PresetMinimal(props: ForgotPasswordCardProps) {
  return <ForgotPasswordCardComposed showInputIcon={false} {...props} />;
}
PresetMinimal.displayName = "ForgotPasswordCard.Presets.Minimal";

const Presets = {
  Simple: PresetSimple,
  Minimal: PresetMinimal,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  ForgotPasswordCardRoot as Root,
  ForgotPasswordCardHeader as Header,
  ForgotPasswordCardIconBadge as IconBadge,
  ForgotPasswordCardHeaderCopy as HeaderCopy,
  ForgotPasswordCardDivider as Divider,
  ForgotPasswordCardFields as Fields,
  ForgotPasswordCardEmailField as EmailField,
  ForgotPasswordCardSubmit as Submit,
  ForgotPasswordCardError as Error,
  ForgotPasswordCardRateLimit as RateLimit,
  ForgotPasswordCardSuccess as Success,
  ForgotPasswordCardFooter as Footer,
  ForgotPasswordCardComposed as ForgotPasswordCard,
  Presets,
  useForgotPasswordCard,
};

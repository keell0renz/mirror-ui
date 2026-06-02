// mirror-ui — OtpVerificationCard
// Block per BLOCKS-PLAN §5.1 + §4 (Block Authoring Contract).
// Compound dot-namespace API, tv() variants, headless useOtpVerificationCard hook, presets.
// Absorbs auth-card-08 design. Supports email-verification / 2FA / SMS / password-reset.

"use client";

import * as React from "react";
import {
  RiErrorWarningLine,
  RiLoaderLine,
  RiMailCheckFill,
  RiShieldCheckLine,
  RiShieldKeyholeLine,
  RiLockPasswordLine,
  RiSmartphoneLine,
  RiTimeLine,
} from "@remixicon/react";

import * as DigitInput from "@/components/ui/digit-input";
import * as Divider from "@/components/ui/divider";
import * as FancyButton from "@/components/ui/fancy-button";
import * as LinkButton from "@/components/ui/link-button";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";
import { AuthIconBadge } from "../_shared";

// ─── Types ──────────────────────────────────────────────────────────────────

export type OtpPurpose = "email-verification" | "two-factor" | "phone-verification" | "password-reset";

export type OtpNumDigits = 4 | 6;

export type OtpStatus =
  | "idle"
  | "filling"
  | "complete"
  | "pending"
  | "code-error"
  | "form-error"
  | "expired"
  | "resend-cooldown"
  | "resend-pending"
  | "resend-success"
  | "rate-limited"
  | "success"
  | "disabled";

// ─── Purpose defaults ────────────────────────────────────────────────────────

const PURPOSE_DEFAULTS: Record<
  OtpPurpose,
  {
    title: string;
    subtitle: (address?: string) => string;
    submitLabel: string;
    icon: React.ReactNode;
    footerPrompt: string;
    resendLabel: string;
  }
> = {
  "email-verification": {
    title: "Enter Verification Code",
    subtitle: (address) => (address ? `We've sent a 6-digit code to ${address}` : "We've sent a verification code to your email address."),
    submitLabel: "Verify Email",
    icon: <RiMailCheckFill />,
    footerPrompt: "Experiencing issues receiving the code?",
    resendLabel: "Resend code",
  },
  "two-factor": {
    title: "Two-Factor Authentication",
    subtitle: (address) => (address ? `Enter the code sent to ${address}` : "Enter the authentication code from your authenticator app."),
    submitLabel: "Authenticate",
    icon: <RiShieldKeyholeLine />,
    footerPrompt: "Lost access to your authenticator?",
    resendLabel: "Use backup code",
  },
  "phone-verification": {
    title: "Verify Phone Number",
    subtitle: (address) => (address ? `We've sent an SMS code to ${address}` : "We've sent a verification code to your phone."),
    submitLabel: "Verify Phone",
    icon: <RiSmartphoneLine />,
    footerPrompt: "Didn't receive the SMS?",
    resendLabel: "Resend SMS",
  },
  "password-reset": {
    title: "Enter Reset Code",
    subtitle: (address) => (address ? `We've sent a reset code to ${address}` : "We've sent a password reset code to your email address."),
    submitLabel: "Continue",
    icon: <RiLockPasswordLine />,
    footerPrompt: "Didn't receive the code?",
    resendLabel: "Resend code",
  },
};

// ─── tv() Variants ──────────────────────────────────────────────────────────

const otpVerificationCardVariants = tv({
  slots: {
    root: ["flex w-full flex-col", "transition-opacity duration-200"],
    header: "flex flex-col items-center",
    iconBadge: "shrink-0",
    headerCopy: "text-center",
    title: "text-foreground",
    subtitle: "text-muted-foreground",
    divider: "",
    codeInput: "w-full",
    errorBanner: [
      "flex items-start gap-2.5 rounded-xl",
      "bg-error-lighter ring-error-light mirror-dark:bg-error-base/10 mirror-dark:ring-error-base/25 ring-1 ring-inset",
    ],
    errorIcon: "mt-0.5 size-4 shrink-0 text-error-base",
    errorText: "text-paragraph-sm text-error-dark mirror-dark:text-error-light flex-1",
    expiryRow: "flex items-center justify-center gap-1.5",
    expiryIcon: "size-4 shrink-0",
    expiryText: "text-paragraph-sm",
    submit: "w-full",
    footer: "text-paragraph-sm text-muted-foreground flex flex-col items-center gap-1 text-center",
    resendRow: "flex items-center gap-1",
    successBanner: [
      "flex items-center gap-2.5 rounded-xl",
      "bg-success-lighter ring-success-light mirror-dark:bg-success-base/10 mirror-dark:ring-success-base/25 ring-1 ring-inset",
    ],
    successIcon: "size-4 shrink-0 text-success-base",
    successText: "text-paragraph-sm text-success-dark mirror-dark:text-success-light",
    rateLimitText: "text-paragraph-sm text-muted-foreground text-center",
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
        successBanner: "px-4 py-3",
        rateLimitText: "py-1",
      },
    },
    disabled: {
      true: {
        root: "pointer-events-none opacity-50",
      },
    },
    codeError: {
      true: {},
    },
  },
  defaultVariants: {
    surface: "flat",
    size: "default",
    disabled: false,
    codeError: false,
  },
});

type OtpVerificationCardVariantProps = VariantProps<typeof otpVerificationCardVariants>;

// ─── Context ────────────────────────────────────────────────────────────────

interface OtpVerificationCardContextValue {
  variants: OtpVerificationCardVariantProps;
}
const OtpVerificationCardContext = React.createContext<OtpVerificationCardContextValue>({ variants: {} });

// ─── Internal countdowns ─────────────────────────────────────────────────────

function useCountdown(targetDate: Date | undefined): number {
  const [remaining, setRemaining] = React.useState(0);

  React.useEffect(() => {
    if (!targetDate) {
      setRemaining(0);
      return;
    }
    const tick = () => {
      const diff = Math.max(0, Math.ceil((targetDate.getTime() - Date.now()) / 1000));
      setRemaining(diff);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return remaining;
}

function useResendCooldown(cooldownSeconds: number, resendPending: boolean): number {
  const [expiresAt, setExpiresAt] = React.useState<Date | undefined>(undefined);

  React.useEffect(() => {
    if (resendPending) {
      setExpiresAt(new Date(Date.now() + cooldownSeconds * 1000));
    }
  }, [resendPending, cooldownSeconds]);

  return useCountdown(expiresAt);
}

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins > 0 ? `${mins}m ${secs.toString().padStart(2, "0")}s` : `${secs}s`;
}

// ─── Headless Hook ───────────────────────────────────────────────────────────

export interface UseOtpVerificationCardOptions {
  /** External expiry date — hook runs countdown from this. */
  expiresAt?: Date;
  /** Seconds to prevent re-send after each send. Default: 60. */
  resendCooldownSeconds?: number;
  /** Triggered after code-error to auto-clear after this many ms. Default: 1800. */
  codeErrorAutoClearMs?: number;
  /** Auto-submit when numDigits are filled. */
  autoSubmit?: boolean;
  /** Number of digits. */
  numDigits?: OtpNumDigits;
  /** Controlled value. */
  value?: string;
  /** Callback when value changes. */
  onChange?: (value: string) => void;
  /** Callback on submit. */
  onSubmit?: (code: string) => void;
  /** Whether resend is in progress — triggers cooldown start. */
  resendPending?: boolean;
}

export interface UseOtpVerificationCardReturn {
  /** Seconds left until the code expires (0 = expired). */
  expiryRemaining: number;
  /** Seconds left of the resend cooldown (0 = can resend). */
  resendCooldownRemaining: number;
  /** Formatted expiry string, e.g. "4m 23s". */
  expiryDisplay: string;
  /** Formatted resend cooldown string. */
  resendCooldownDisplay: string;
  /** Whether expiry countdown is active (> 0). */
  isExpired: boolean;
}

/**
 * Manages uncontrolled local state for OtpVerificationCard:
 * - expiry countdown (driven by expiresAt prop)
 * - resend cooldown countdown (triggered when resendPending flips true)
 */
function useOtpVerificationCard(opts: UseOtpVerificationCardOptions = {}): UseOtpVerificationCardReturn {
  const { expiresAt, resendCooldownSeconds = 60, resendPending = false } = opts;

  const expiryRemaining = useCountdown(expiresAt);
  const resendCooldownRemaining = useResendCooldown(resendCooldownSeconds, resendPending);

  const isExpired = expiresAt !== undefined && expiryRemaining === 0;

  return {
    expiryRemaining,
    resendCooldownRemaining,
    expiryDisplay: formatCountdown(expiryRemaining),
    resendCooldownDisplay: formatCountdown(resendCooldownRemaining),
    isExpired,
  };
}

// ─── Part: Root ──────────────────────────────────────────────────────────────

export interface OtpVerificationCardRootProps extends React.HTMLAttributes<HTMLDivElement>, OtpVerificationCardVariantProps {
  disabled?: boolean;
}

function OtpVerificationCardRoot({
  surface = "flat",
  size = "default",
  disabled = false,
  codeError = false,
  className,
  children,
  ...rest
}: OtpVerificationCardRootProps) {
  const { root } = otpVerificationCardVariants({ surface, size, disabled, codeError });
  const ctx = React.useMemo<OtpVerificationCardContextValue>(
    () => ({ variants: { surface, size, disabled, codeError } }),
    [surface, size, disabled, codeError],
  );

  return (
    <OtpVerificationCardContext.Provider value={ctx}>
      <div className={root({ class: className })} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </OtpVerificationCardContext.Provider>
  );
}
OtpVerificationCardRoot.displayName = "OtpVerificationCard.Root";

// ─── Part: Header ────────────────────────────────────────────────────────────

export type OtpVerificationCardHeaderProps = React.HTMLAttributes<HTMLDivElement>;

function OtpVerificationCardHeader({ className, children, ...rest }: OtpVerificationCardHeaderProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { header } = otpVerificationCardVariants(variants);
  return (
    <div className={header({ class: className })} {...rest}>
      {children}
    </div>
  );
}
OtpVerificationCardHeader.displayName = "OtpVerificationCard.Header";

// ─── Part: IconBadge ─────────────────────────────────────────────────────────

export interface OtpVerificationCardIconBadgeProps {
  icon?: React.ReactNode;
  className?: string;
}

function OtpVerificationCardIconBadge({ icon, className }: OtpVerificationCardIconBadgeProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { iconBadge } = otpVerificationCardVariants(variants);
  return (
    <div className={iconBadge({ class: className })}>
      <AuthIconBadge.Root icon={icon ?? <RiMailCheckFill />} />
    </div>
  );
}
OtpVerificationCardIconBadge.displayName = "OtpVerificationCard.IconBadge";

// ─── Part: HeaderCopy ────────────────────────────────────────────────────────

export interface OtpVerificationCardHeaderCopyProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  /** Highlighted address in the subtitle (email / phone). */
  sentToAddress?: string;
}

function OtpVerificationCardHeaderCopy({
  title = "Enter Verification Code",
  subtitle,
  sentToAddress,
  className,
  children,
  ...rest
}: OtpVerificationCardHeaderCopyProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { headerCopy, title: titleSlot, subtitle: subtitleSlot } = otpVerificationCardVariants(variants);

  const resolvedSubtitle = subtitle ?? (sentToAddress ? `We've sent a code to` : "We've sent a verification code to your address.");

  return (
    <div className={headerCopy({ class: className })} {...rest}>
      {children ?? (
        <>
          <div className={titleSlot()}>{title}</div>
          <div className={subtitleSlot()}>
            {sentToAddress ? (
              <>
                {resolvedSubtitle} <span className="text-foreground font-medium">{sentToAddress}</span>
              </>
            ) : (
              resolvedSubtitle
            )}
          </div>
        </>
      )}
    </div>
  );
}
OtpVerificationCardHeaderCopy.displayName = "OtpVerificationCard.HeaderCopy";

// ─── Part: Divider ───────────────────────────────────────────────────────────

export interface OtpVerificationCardDividerProps {
  className?: string;
}

function OtpVerificationCardDivider({ className }: OtpVerificationCardDividerProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { divider } = otpVerificationCardVariants(variants);
  return <Divider.Root className={divider({ class: className })} />;
}
OtpVerificationCardDivider.displayName = "OtpVerificationCard.Divider";

// ─── Part: CodeInput ─────────────────────────────────────────────────────────

export interface OtpVerificationCardCodeInputProps {
  numDigits?: OtpNumDigits;
  value?: string;
  onChange?: (value: string) => void;
  hasError?: boolean;
  disabled?: boolean;
  className?: string;
}

function OtpVerificationCardCodeInput({
  numDigits = 6,
  value = "",
  onChange,
  hasError = false,
  disabled = false,
  className,
}: OtpVerificationCardCodeInputProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { codeInput } = otpVerificationCardVariants(variants);
  return (
    <DigitInput.Root
      numInputs={numDigits}
      value={value}
      onChange={(v) => onChange?.(v)}
      hasError={hasError}
      disabled={disabled}
      inputType="tel"
      className={codeInput({ class: className })}
    />
  );
}
OtpVerificationCardCodeInput.displayName = "OtpVerificationCard.CodeInput";

// ─── Part: Error ─────────────────────────────────────────────────────────────

export interface OtpVerificationCardErrorProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

function OtpVerificationCardError({ message, actionLabel, onAction, className }: OtpVerificationCardErrorProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { errorBanner, errorIcon, errorText } = otpVerificationCardVariants(variants);
  return (
    <div role="alert" className={errorBanner({ class: className })}>
      <RiErrorWarningLine className={errorIcon()} />
      <span className={errorText()}>{message}</span>
      {actionLabel && onAction && (
        <LinkButton.Root variant="error" size="small" onClick={onAction} className="shrink-0">
          {actionLabel}
        </LinkButton.Root>
      )}
    </div>
  );
}
OtpVerificationCardError.displayName = "OtpVerificationCard.Error";

// ─── Part: Expiry ────────────────────────────────────────────────────────────

export interface OtpVerificationCardExpiryProps {
  /** Seconds remaining (from useOtpVerificationCard). */
  remainingSeconds: number;
  /** Label prefix, e.g. "Code expires in". */
  label?: string;
  /** Whether the code has fully expired. */
  isExpired?: boolean;
  expiredLabel?: string;
  className?: string;
}

function OtpVerificationCardExpiry({
  remainingSeconds,
  label = "Code expires in",
  isExpired = false,
  expiredLabel = "Code has expired. Request a new one.",
  className,
}: OtpVerificationCardExpiryProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { expiryRow, expiryIcon, expiryText } = otpVerificationCardVariants(variants);

  if (isExpired) {
    return (
      <div role="alert" className={cn(expiryRow({ class: className }))}>
        <RiTimeLine className={cn(expiryIcon(), "text-error-base")} />
        <span className={cn(expiryText(), "text-error-base")}>{expiredLabel}</span>
      </div>
    );
  }

  if (remainingSeconds <= 0) return null;

  return (
    <div className={expiryRow({ class: className })}>
      <RiTimeLine className={cn(expiryIcon(), "text-foreground-soft")} />
      <span className={cn(expiryText(), "text-muted-foreground")}>
        {label} <span className="text-foreground font-medium tabular-nums">{formatCountdown(remainingSeconds)}</span>
      </span>
    </div>
  );
}
OtpVerificationCardExpiry.displayName = "OtpVerificationCard.Expiry";

// ─── Part: Submit ────────────────────────────────────────────────────────────

export interface OtpVerificationCardSubmitProps {
  label?: string;
  pending?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

function OtpVerificationCardSubmit({ label = "Submit Code", pending = false, disabled = false, onClick, className }: OtpVerificationCardSubmitProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { submit } = otpVerificationCardVariants(variants);
  return (
    <FancyButton.Root variant="primary" size="medium" disabled={disabled || pending} onClick={onClick} className={submit({ class: className })} type="submit">
      {pending && <FancyButton.Icon as={RiLoaderLine} className="animate-spin" />}
      {label}
    </FancyButton.Root>
  );
}
OtpVerificationCardSubmit.displayName = "OtpVerificationCard.Submit";

// ─── Part: Success ────────────────────────────────────────────────────────────

export interface OtpVerificationCardSuccessProps {
  message?: string;
  className?: string;
}

function OtpVerificationCardSuccess({ message = "Code verified successfully!", className }: OtpVerificationCardSuccessProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { successBanner, successIcon, successText } = otpVerificationCardVariants(variants);
  return (
    <div role="status" className={successBanner({ class: className })}>
      <RiShieldCheckLine className={successIcon()} />
      <span className={successText()}>{message}</span>
    </div>
  );
}
OtpVerificationCardSuccess.displayName = "OtpVerificationCard.Success";

// ─── Part: RateLimit ─────────────────────────────────────────────────────────

export interface OtpVerificationCardRateLimitProps {
  expiresAt: Date;
  label?: string;
  className?: string;
}

function OtpVerificationCardRateLimit({ expiresAt, label = "Too many attempts. Try again in", className }: OtpVerificationCardRateLimitProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { errorBanner, errorIcon, errorText } = otpVerificationCardVariants(variants);
  const remaining = useCountdown(expiresAt);

  return (
    <div role="alert" className={errorBanner({ class: className })}>
      <RiErrorWarningLine className={errorIcon()} />
      <span className={errorText()}>
        {label} <span className="text-error-dark mirror-dark:text-error-light inline font-medium tabular-nums">{formatCountdown(remaining)}</span>
      </span>
    </div>
  );
}
OtpVerificationCardRateLimit.displayName = "OtpVerificationCard.RateLimit";

// ─── Part: Footer ────────────────────────────────────────────────────────────

export interface OtpVerificationCardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  promptText?: string;
  resendLabel?: string;
  resendDisabled?: boolean;
  resendPending?: boolean;
  resendCooldownRemaining?: number;
  onResend?: () => void;
}

function OtpVerificationCardFooter({
  promptText = "Experiencing issues receiving the code?",
  resendLabel = "Resend code",
  resendDisabled = false,
  resendPending = false,
  resendCooldownRemaining = 0,
  onResend,
  className,
  children,
  ...rest
}: OtpVerificationCardFooterProps) {
  const { variants } = React.useContext(OtpVerificationCardContext);
  const { footer, resendRow } = otpVerificationCardVariants(variants);

  const isCoolingDown = resendCooldownRemaining > 0;
  const isResendDisabled = resendDisabled || resendPending || isCoolingDown;

  return (
    <div className={footer({ class: className })} {...rest}>
      {children ?? (
        <>
          {promptText}
          <div className={resendRow()}>
            {resendPending ? (
              <span className="text-paragraph-sm text-foreground-soft inline-flex items-center gap-1">
                <RiLoaderLine className="size-4 animate-spin" />
                Sending…
              </span>
            ) : isCoolingDown ? (
              <span className="text-paragraph-sm text-foreground-soft">
                Resend in <span className="text-foreground font-medium tabular-nums">{formatCountdown(resendCooldownRemaining)}</span>
              </span>
            ) : (
              <LinkButton.Root variant="black" size="medium" underline onClick={onResend} disabled={isResendDisabled}>
                {resendLabel}
              </LinkButton.Root>
            )}
          </div>
        </>
      )}
    </div>
  );
}
OtpVerificationCardFooter.displayName = "OtpVerificationCard.Footer";

// ─── Controlled composed component ───────────────────────────────────────────

export interface OtpVerificationCardProps {
  // Layout
  surface?: "flat" | "carded";
  // Config axes
  numDigits?: OtpNumDigits;
  autoSubmit?: boolean;
  purpose?: OtpPurpose;
  sentToAddress?: string;
  expiresAt?: Date;
  resendCooldownSeconds?: number;
  // Copy overrides
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  footerPromptText?: string;
  resendLabel?: string;
  successMessage?: string;
  // Controlled value
  value?: string;
  onChange?: (value: string) => void;
  // State
  pending?: boolean;
  resendPending?: boolean;
  status?: OtpStatus;
  codeError?: string;
  formError?: string;
  errorAction?: { label: string; onAction: () => void };
  rateLimitExpiresAt?: Date;
  disabled?: boolean;
  // Callbacks
  onSubmit?: (code: string) => void;
  onResend?: () => void;
  className?: string;
}

function OtpVerificationCardComposed({
  surface = "flat",
  numDigits = 6,
  autoSubmit = false,
  purpose = "email-verification",
  sentToAddress,
  expiresAt,
  resendCooldownSeconds = 60,
  title,
  subtitle,
  submitLabel,
  footerPromptText,
  resendLabel,
  successMessage,
  value: controlledValue,
  onChange: controlledOnChange,
  pending = false,
  resendPending = false,
  status,
  codeError,
  formError,
  errorAction,
  rateLimitExpiresAt,
  disabled = false,
  onSubmit,
  onResend,
  className,
}: OtpVerificationCardProps) {
  const defaults = PURPOSE_DEFAULTS[purpose];

  // Internal value state (uncontrolled fallback)
  const [internalValue, setInternalValue] = React.useState("");
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  const handleChange = React.useCallback(
    (v: string) => {
      if (!isControlled) setInternalValue(v);
      controlledOnChange?.(v);
    },
    [isControlled, controlledOnChange],
  );

  // Auto-submit when all digits filled
  React.useEffect(() => {
    if (autoSubmit && value.length === numDigits && !pending && !disabled) {
      onSubmit?.(value);
    }
  }, [autoSubmit, value, numDigits, pending, disabled, onSubmit]);

  // Code-error auto-clear
  const [showCodeError, setShowCodeError] = React.useState(false);
  React.useEffect(() => {
    if (codeError) {
      setShowCodeError(true);
      const id = setTimeout(() => {
        setShowCodeError(false);
        handleChange("");
      }, 1800);
      return () => clearTimeout(id);
    } else {
      setShowCodeError(false);
    }
  }, [codeError, handleChange]);

  // Countdowns
  const { expiryRemaining, resendCooldownRemaining, isExpired } = useOtpVerificationCard({
    expiresAt,
    resendCooldownSeconds,
    resendPending,
  });

  const isRateLimited = !!rateLimitExpiresAt;
  const isSuccess = status === "success" || !!successMessage;
  const isDisabled = disabled || status === "disabled";
  const isExpiredStatus = isExpired || status === "expired";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pending && !isRateLimited && !isDisabled && !isSuccess && !isExpiredStatus) {
      onSubmit?.(value);
    }
  };

  const resolvedTitle = title ?? defaults.title;
  const resolvedSubtitle = subtitle;
  const resolvedSubmitLabel = submitLabel ?? defaults.submitLabel;
  const resolvedFooterPrompt = footerPromptText ?? defaults.footerPrompt;
  const resolvedResendLabel = resendLabel ?? defaults.resendLabel;
  const resolvedSuccessMessage = successMessage ?? "Code verified successfully!";

  const inputsDisabled = isDisabled || pending || isRateLimited || isSuccess || isExpiredStatus;

  return (
    <OtpVerificationCardRoot surface={surface} disabled={isDisabled} className={className}>
      <form onSubmit={handleSubmit} className="contents">
        {/* Header */}
        <OtpVerificationCardHeader>
          <OtpVerificationCardIconBadge icon={defaults.icon} />
          <OtpVerificationCardHeaderCopy title={resolvedTitle} subtitle={resolvedSubtitle} sentToAddress={sentToAddress} />
        </OtpVerificationCardHeader>

        {/* Divider */}
        <OtpVerificationCardDivider />

        {/* Code input */}
        <OtpVerificationCardCodeInput numDigits={numDigits} value={value} onChange={handleChange} hasError={showCodeError} disabled={inputsDisabled} />

        {/* Code error inline */}
        {showCodeError && codeError && <OtpVerificationCardError message={codeError} />}

        {/* Expiry countdown */}
        {expiresAt && !isSuccess && <OtpVerificationCardExpiry remainingSeconds={expiryRemaining} isExpired={isExpiredStatus} />}

        {/* Rate limit */}
        {isRateLimited && rateLimitExpiresAt && <OtpVerificationCardRateLimit expiresAt={rateLimitExpiresAt} />}

        {/* Success */}
        {isSuccess && <OtpVerificationCardSuccess message={resolvedSuccessMessage} />}

        {/* Form error */}
        {formError && !isRateLimited && !isSuccess && !showCodeError && (
          <OtpVerificationCardError message={formError} actionLabel={errorAction?.label} onAction={errorAction?.onAction} />
        )}

        {/* Submit */}
        {!isSuccess && <OtpVerificationCardSubmit label={resolvedSubmitLabel} pending={pending} disabled={isDisabled || isRateLimited || isExpiredStatus} />}

        {/* Footer / resend */}
        <OtpVerificationCardFooter
          promptText={resolvedFooterPrompt}
          resendLabel={resolvedResendLabel}
          resendDisabled={isDisabled || isExpiredStatus}
          resendPending={resendPending}
          resendCooldownRemaining={resendCooldownRemaining}
          onResend={onResend}
        />
      </form>
    </OtpVerificationCardRoot>
  );
}
OtpVerificationCardComposed.displayName = "OtpVerificationCard";

// ─── Presets ──────────────────────────────────────────────────────────────────

/** EmailVerify: 6-digit code for email verification, auto-submit on. */
function PresetEmailVerify(props: Omit<OtpVerificationCardProps, "purpose" | "numDigits">) {
  return <OtpVerificationCardComposed purpose="email-verification" numDigits={6} autoSubmit {...props} />;
}
PresetEmailVerify.displayName = "OtpVerificationCard.Presets.EmailVerify";

/** TwoFactor: 6-digit TOTP / 2FA, no auto-submit. */
function PresetTwoFactor(props: Omit<OtpVerificationCardProps, "purpose" | "numDigits">) {
  return <OtpVerificationCardComposed purpose="two-factor" numDigits={6} autoSubmit={false} {...props} />;
}
PresetTwoFactor.displayName = "OtpVerificationCard.Presets.TwoFactor";

/** SMS: 4-digit SMS code, auto-submit. */
function PresetSms(props: Omit<OtpVerificationCardProps, "purpose" | "numDigits">) {
  return <OtpVerificationCardComposed purpose="phone-verification" numDigits={4} autoSubmit {...props} />;
}
PresetSms.displayName = "OtpVerificationCard.Presets.Sms";

/** PasswordReset: 6-digit reset code. */
function PresetPasswordReset(props: Omit<OtpVerificationCardProps, "purpose" | "numDigits">) {
  return <OtpVerificationCardComposed purpose="password-reset" numDigits={6} {...props} />;
}
PresetPasswordReset.displayName = "OtpVerificationCard.Presets.PasswordReset";

const Presets = {
  EmailVerify: PresetEmailVerify,
  TwoFactor: PresetTwoFactor,
  Sms: PresetSms,
  PasswordReset: PresetPasswordReset,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  OtpVerificationCardRoot as Root,
  OtpVerificationCardHeader as Header,
  OtpVerificationCardIconBadge as IconBadge,
  OtpVerificationCardHeaderCopy as HeaderCopy,
  OtpVerificationCardDivider as Divider,
  OtpVerificationCardCodeInput as CodeInput,
  OtpVerificationCardError as Error,
  OtpVerificationCardExpiry as Expiry,
  OtpVerificationCardSubmit as Submit,
  OtpVerificationCardSuccess as Success,
  OtpVerificationCardRateLimit as RateLimit,
  OtpVerificationCardFooter as Footer,
  OtpVerificationCardComposed as OtpVerificationCard,
  Presets,
  useOtpVerificationCard,
};

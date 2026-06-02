// mirror-ui — SetNewPasswordCard
// Reset-link landing form per BLOCKS-PLAN §5.9.
// Compound dot-namespace API, tv() variants, headless useSetNewPasswordCard hook, presets.
// Gap class — no source snapshot; designed from scratch following LoginCard/ForgotPasswordCard patterns.

"use client";

import * as React from "react";
import { RiErrorWarningLine, RiEyeLine, RiEyeOffLine, RiKeyboardLine, RiLock2Line, RiLoaderLine, RiShieldCheckLine, RiTimeLine } from "@remixicon/react";

import * as Divider from "@/components/ui/divider";
import * as FancyButton from "@/components/ui/fancy-button";
import * as Input from "@/components/ui/input";
import * as Label from "@/components/ui/label";
import * as LinkButton from "@/components/ui/link-button";
import * as ProgressBar from "@/components/ui/progress-bar";
import { tv, type VariantProps } from "@/components/ui/utils/tv";
import { AuthIconBadge } from "../_shared";

// ─── Types ──────────────────────────────────────────────────────────────────

export type PasswordStrength = "weak" | "fair" | "strong";

export interface SetNewPasswordCardSubmitPayload {
  newPassword: string;
  confirmPassword: string;
}

// ─── tv() Variants ──────────────────────────────────────────────────────────

const setNewPasswordCardVariants = tv({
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
    strengthMeter: "flex flex-col gap-1.5",
    strengthTrack: "flex gap-1",
    strengthSegment: "h-1.5 flex-1 rounded-full transition-colors duration-300",
    strengthLabel: "text-paragraph-xs",
    errorBanner: [
      "flex items-start gap-2.5 rounded-xl",
      "bg-error-lighter ring-error-light mirror-dark:bg-error-base/10 mirror-dark:ring-error-base/25 ring-1 ring-inset",
    ],
    errorIcon: "mt-0.5 size-4 shrink-0 text-error-base",
    errorText: "text-paragraph-sm text-error-dark mirror-dark:text-error-light flex-1",
    errorAction: "shrink-0",
    tokenExpiredBanner: [
      "flex items-start gap-2.5 rounded-xl",
      "bg-warning-lighter ring-warning-light mirror-dark:bg-warning-base/10 mirror-dark:ring-warning-base/25 ring-1 ring-inset",
    ],
    tokenExpiredIcon: "mt-0.5 size-4 shrink-0 text-warning-base",
    tokenExpiredText: "text-paragraph-sm text-warning-dark mirror-dark:text-warning-light flex-1",
    tokenExpiredAction: "shrink-0",
    successBanner: [
      "flex items-center gap-2.5 rounded-xl",
      "bg-success-lighter ring-success-light mirror-dark:bg-success-base/10 mirror-dark:ring-success-base/25 ring-1 ring-inset",
    ],
    successIcon: "size-5 shrink-0 text-success-base",
    successText: "text-paragraph-sm text-success-dark mirror-dark:text-success-light flex-1",
    successAction: "shrink-0",
    submit: "w-full",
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
        tokenExpiredBanner: "px-4 py-3",
        successBanner: "px-4 py-3",
      },
      compact: {
        root: "max-w-[400px] gap-5 p-6",
        header: "gap-5",
        headerCopy: "",
        title: "text-title-h6",
        subtitle: "text-paragraph-sm",
        errorBanner: "px-3.5 py-2.5",
        tokenExpiredBanner: "px-3.5 py-2.5",
        successBanner: "px-3.5 py-2.5",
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

type SetNewPasswordCardVariantProps = VariantProps<typeof setNewPasswordCardVariants>;

// ─── Context ────────────────────────────────────────────────────────────────

interface SetNewPasswordCardContextValue {
  variants: SetNewPasswordCardVariantProps;
}
const SetNewPasswordCardContext = React.createContext<SetNewPasswordCardContextValue>({
  variants: {},
});

// ─── Internal Headless Hook ──────────────────────────────────────────────────

export interface UseSetNewPasswordCardOptions {
  /** External caps-lock state override (optional; falls back to native detection). */
  externalCapsLock?: boolean;
}

export interface UseSetNewPasswordCardReturn {
  showNewPassword: boolean;
  setShowNewPassword: (v: boolean) => void;
  toggleShowNewPassword: () => void;
  showConfirmPassword: boolean;
  setShowConfirmPassword: (v: boolean) => void;
  toggleShowConfirmPassword: () => void;
  capsLockOn: boolean;
  /** Derives a simple strength signal from a plain password string. */
  deriveStrength: (password: string) => PasswordStrength;
}

/**
 * Manages uncontrolled local state for SetNewPasswordCard:
 * - reveal toggles for both password fields
 * - caps-lock detection
 * - optional derived strength helper
 */
function useSetNewPasswordCard(opts: UseSetNewPasswordCardOptions = {}): UseSetNewPasswordCardReturn {
  const [showNewPassword, setShowNewPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [capsLockOn, setCapsLockOn] = React.useState(false);

  React.useEffect(() => {
    if (opts.externalCapsLock !== undefined) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.getModifierState) {
        setCapsLockOn(e.getModifierState("CapsLock"));
      }
    };
    window.addEventListener("keydown", handleKey);
    window.addEventListener("keyup", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("keyup", handleKey);
    };
  }, [opts.externalCapsLock]);

  const toggleShowNewPassword = React.useCallback(() => setShowNewPassword((v) => !v), []);
  const toggleShowConfirmPassword = React.useCallback(() => setShowConfirmPassword((v) => !v), []);

  const deriveStrength = React.useCallback((password: string): PasswordStrength => {
    if (!password || password.length < 6) return "weak";
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);
    const score = [password.length >= 12, hasUpper, hasLower, hasDigit, hasSymbol].filter(Boolean).length;
    if (score >= 4) return "strong";
    if (score >= 2) return "fair";
    return "weak";
  }, []);

  return {
    showNewPassword,
    setShowNewPassword,
    toggleShowNewPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    toggleShowConfirmPassword,
    capsLockOn: opts.externalCapsLock !== undefined ? opts.externalCapsLock : capsLockOn,
    deriveStrength,
  };
}

// ─── Strength helpers ────────────────────────────────────────────────────────

const STRENGTH_COLORS: Record<PasswordStrength, string> = {
  weak: "bg-error-base",
  fair: "bg-warning-base",
  strong: "bg-success-base",
};

const STRENGTH_LABELS: Record<PasswordStrength, string> = {
  weak: "Weak password",
  fair: "Fair — add symbols or length",
  strong: "Strong password",
};

const STRENGTH_LABEL_COLORS: Record<PasswordStrength, string> = {
  weak: "text-error-base",
  fair: "text-warning-base",
  strong: "text-success-base",
};

// filled segments per strength level: 1 / 2 / 3
const STRENGTH_FILLED: Record<PasswordStrength, number> = {
  weak: 1,
  fair: 2,
  strong: 3,
};

// ─── Part: Root ──────────────────────────────────────────────────────────────

export interface SetNewPasswordCardRootProps extends React.HTMLAttributes<HTMLDivElement>, SetNewPasswordCardVariantProps {
  disabled?: boolean;
}

function SetNewPasswordCardRoot({ surface = "flat", size = "default", disabled = false, className, children, ...rest }: SetNewPasswordCardRootProps) {
  const { root } = setNewPasswordCardVariants({ surface, size, disabled });
  const ctx = React.useMemo<SetNewPasswordCardContextValue>(() => ({ variants: { surface, size, disabled } }), [surface, size, disabled]);

  return (
    <SetNewPasswordCardContext.Provider value={ctx}>
      <div className={root({ class: className })} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </SetNewPasswordCardContext.Provider>
  );
}
SetNewPasswordCardRoot.displayName = "SetNewPasswordCard.Root";

// ─── Part: Header ────────────────────────────────────────────────────────────

export type SetNewPasswordCardHeaderProps = React.HTMLAttributes<HTMLDivElement>;

function SetNewPasswordCardHeader({ className, children, ...rest }: SetNewPasswordCardHeaderProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { header } = setNewPasswordCardVariants(variants);
  return (
    <div className={header({ class: className })} {...rest}>
      {children}
    </div>
  );
}
SetNewPasswordCardHeader.displayName = "SetNewPasswordCard.Header";

// ─── Part: IconBadge ─────────────────────────────────────────────────────────

export interface SetNewPasswordCardIconBadgeProps {
  icon: React.ReactNode;
  className?: string;
}

function SetNewPasswordCardIconBadge({ icon, className }: SetNewPasswordCardIconBadgeProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { iconBadge } = setNewPasswordCardVariants(variants);
  return (
    <div className={iconBadge({ class: className })}>
      <AuthIconBadge.Root icon={icon} />
    </div>
  );
}
SetNewPasswordCardIconBadge.displayName = "SetNewPasswordCard.IconBadge";

// ─── Part: HeaderCopy ────────────────────────────────────────────────────────

export interface SetNewPasswordCardHeaderCopyProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
}

function SetNewPasswordCardHeaderCopy({
  title = "Set new password",
  subtitle = "Your new password must be different from your previous password.",
  className,
  children,
  ...rest
}: SetNewPasswordCardHeaderCopyProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { headerCopy, title: titleSlot, subtitle: subtitleSlot } = setNewPasswordCardVariants(variants);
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
SetNewPasswordCardHeaderCopy.displayName = "SetNewPasswordCard.HeaderCopy";

// ─── Part: Divider ───────────────────────────────────────────────────────────

export interface SetNewPasswordCardDividerProps {
  className?: string;
}

function SetNewPasswordCardDivider({ className }: SetNewPasswordCardDividerProps) {
  return <Divider.Root className={className} />;
}
SetNewPasswordCardDivider.displayName = "SetNewPasswordCard.Divider";

// ─── Part: Fields ────────────────────────────────────────────────────────────

export type SetNewPasswordCardFieldsProps = React.HTMLAttributes<HTMLDivElement>;

function SetNewPasswordCardFields({ className, children, ...rest }: SetNewPasswordCardFieldsProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { fields } = setNewPasswordCardVariants(variants);
  return (
    <div className={fields({ class: className })} {...rest}>
      {children}
    </div>
  );
}
SetNewPasswordCardFields.displayName = "SetNewPasswordCard.Fields";

// ─── Part: NewPasswordField ──────────────────────────────────────────────────

export interface SetNewPasswordCardNewPasswordFieldProps {
  id?: string;
  label?: string;
  placeholder?: string;
  showIcon?: boolean;
  showPassword: boolean;
  onToggleShowPassword: () => void;
  capsLockOn?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

function SetNewPasswordCardNewPasswordField({
  id = "snp-new-password",
  label = "New Password",
  placeholder = "••••••••••",
  showIcon = false,
  showPassword,
  onToggleShowPassword,
  capsLockOn = false,
  value,
  onChange,
  error,
  disabled,
  required,
}: SetNewPasswordCardNewPasswordFieldProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { fieldRow } = setNewPasswordCardVariants(variants);
  return (
    <div className={fieldRow()}>
      <Label.Root htmlFor={id} disabled={disabled}>
        {label} {required && <Label.Asterisk />}
      </Label.Root>
      <Input.Root hasError={!!error}>
        <Input.Wrapper>
          {showIcon && <Input.Icon as={RiLock2Line} />}
          <Input.Input
            id={id}
            type={showPassword ? "text" : "password"}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={disabled}
            autoComplete="new-password"
          />
          {capsLockOn && (
            <span title="Caps Lock is on">
              <RiKeyboardLine className="text-warning-base size-5" />
            </span>
          )}
          <button
            type="button"
            onClick={onToggleShowPassword}
            disabled={disabled}
            className="focus-visible:ring-ring rounded outline-none focus-visible:ring-2"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <RiEyeOffLine className="text-foreground-soft group-has-[disabled]:text-foreground-disabled size-5" />
            ) : (
              <RiEyeLine className="text-foreground-soft group-has-[disabled]:text-foreground-disabled size-5" />
            )}
          </button>
        </Input.Wrapper>
      </Input.Root>
      {error && <p className="text-paragraph-xs text-error-base">{error}</p>}
    </div>
  );
}
SetNewPasswordCardNewPasswordField.displayName = "SetNewPasswordCard.NewPasswordField";

// ─── Part: ConfirmPasswordField ──────────────────────────────────────────────

export interface SetNewPasswordCardConfirmPasswordFieldProps {
  id?: string;
  label?: string;
  placeholder?: string;
  showIcon?: boolean;
  showPassword: boolean;
  onToggleShowPassword: () => void;
  capsLockOn?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

function SetNewPasswordCardConfirmPasswordField({
  id = "snp-confirm-password",
  label = "Confirm Password",
  placeholder = "••••••••••",
  showIcon = false,
  showPassword,
  onToggleShowPassword,
  capsLockOn = false,
  value,
  onChange,
  error,
  disabled,
  required,
}: SetNewPasswordCardConfirmPasswordFieldProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { fieldRow } = setNewPasswordCardVariants(variants);
  return (
    <div className={fieldRow()}>
      <Label.Root htmlFor={id} disabled={disabled}>
        {label} {required && <Label.Asterisk />}
      </Label.Root>
      <Input.Root hasError={!!error}>
        <Input.Wrapper>
          {showIcon && <Input.Icon as={RiLock2Line} />}
          <Input.Input
            id={id}
            type={showPassword ? "text" : "password"}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={disabled}
            autoComplete="new-password"
          />
          {capsLockOn && (
            <span title="Caps Lock is on">
              <RiKeyboardLine className="text-warning-base size-5" />
            </span>
          )}
          <button
            type="button"
            onClick={onToggleShowPassword}
            disabled={disabled}
            className="focus-visible:ring-ring rounded outline-none focus-visible:ring-2"
            aria-label={showPassword ? "Hide confirm password" : "Show confirm password"}
          >
            {showPassword ? (
              <RiEyeOffLine className="text-foreground-soft group-has-[disabled]:text-foreground-disabled size-5" />
            ) : (
              <RiEyeLine className="text-foreground-soft group-has-[disabled]:text-foreground-disabled size-5" />
            )}
          </button>
        </Input.Wrapper>
      </Input.Root>
      {error && <p className="text-paragraph-xs text-error-base">{error}</p>}
    </div>
  );
}
SetNewPasswordCardConfirmPasswordField.displayName = "SetNewPasswordCard.ConfirmPasswordField";

// ─── Part: StrengthMeter ─────────────────────────────────────────────────────

export interface SetNewPasswordCardStrengthMeterProps {
  strength: PasswordStrength;
  className?: string;
}

function SetNewPasswordCardStrengthMeter({ strength, className }: SetNewPasswordCardStrengthMeterProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { strengthMeter, strengthTrack, strengthSegment, strengthLabel } = setNewPasswordCardVariants(variants);
  const filled = STRENGTH_FILLED[strength];
  const color = STRENGTH_COLORS[strength];
  const labelColor = STRENGTH_LABEL_COLORS[strength];
  const label = STRENGTH_LABELS[strength];

  return (
    <div className={strengthMeter({ class: className })} role="status" aria-label={`Password strength: ${label}`}>
      <div className={strengthTrack()}>
        {[1, 2, 3].map((seg) => (
          <div
            key={seg}
            className={strengthSegment({
              class: seg <= filled ? color : "bg-accent",
            })}
          />
        ))}
      </div>
      <p className={strengthLabel({ class: labelColor })}>{label}</p>
    </div>
  );
}
SetNewPasswordCardStrengthMeter.displayName = "SetNewPasswordCard.StrengthMeter";

// ─── Part: Submit ────────────────────────────────────────────────────────────

export interface SetNewPasswordCardSubmitProps {
  label?: string;
  pending?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

function SetNewPasswordCardSubmit({ label = "Set new password", pending = false, disabled = false, onClick, className }: SetNewPasswordCardSubmitProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { submit } = setNewPasswordCardVariants(variants);
  return (
    <FancyButton.Root variant="primary" size="medium" disabled={disabled || pending} onClick={onClick} className={submit({ class: className })} type="submit">
      {pending && <FancyButton.Icon as={RiLoaderLine} className="animate-spin" />}
      {label}
    </FancyButton.Root>
  );
}
SetNewPasswordCardSubmit.displayName = "SetNewPasswordCard.Submit";

// ─── Part: Error ─────────────────────────────────────────────────────────────

export interface SetNewPasswordCardErrorProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

function SetNewPasswordCardError({ message, actionLabel, onAction, className }: SetNewPasswordCardErrorProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { errorBanner, errorIcon, errorText, errorAction } = setNewPasswordCardVariants(variants);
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
SetNewPasswordCardError.displayName = "SetNewPasswordCard.Error";

// ─── Part: TokenExpired ──────────────────────────────────────────────────────

export interface SetNewPasswordCardTokenExpiredProps {
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

function SetNewPasswordCardTokenExpired({
  message = "This reset link has expired or is invalid.",
  actionLabel = "Request new link",
  onAction,
  className,
}: SetNewPasswordCardTokenExpiredProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { tokenExpiredBanner, tokenExpiredIcon, tokenExpiredText, tokenExpiredAction } = setNewPasswordCardVariants(variants);
  return (
    <div role="alert" className={tokenExpiredBanner({ class: className })}>
      <RiTimeLine className={tokenExpiredIcon()} />
      <span className={tokenExpiredText()}>{message}</span>
      {actionLabel && onAction && (
        <LinkButton.Root variant="gray" size="small" onClick={onAction} className={tokenExpiredAction()}>
          {actionLabel}
        </LinkButton.Root>
      )}
    </div>
  );
}
SetNewPasswordCardTokenExpired.displayName = "SetNewPasswordCard.TokenExpired";

// ─── Part: Success ───────────────────────────────────────────────────────────

export interface SetNewPasswordCardSuccessProps {
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

function SetNewPasswordCardSuccess({
  message = "Password updated successfully.",
  actionLabel = "Sign in",
  onAction,
  className,
}: SetNewPasswordCardSuccessProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { successBanner, successIcon, successText, successAction } = setNewPasswordCardVariants(variants);
  return (
    <div role="status" className={successBanner({ class: className })}>
      <RiShieldCheckLine className={successIcon()} />
      <span className={successText()}>{message}</span>
      {actionLabel && onAction && (
        <LinkButton.Root variant="black" size="small" onClick={onAction} className={successAction()}>
          {actionLabel}
        </LinkButton.Root>
      )}
    </div>
  );
}
SetNewPasswordCardSuccess.displayName = "SetNewPasswordCard.Success";

// ─── Part: Footer ────────────────────────────────────────────────────────────

export interface SetNewPasswordCardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  promptText?: string;
  ctaLabel?: string;
  onCta?: () => void;
}

function SetNewPasswordCardFooter({
  promptText = "Remember your password?",
  ctaLabel = "Sign in",
  onCta,
  className,
  children,
  ...rest
}: SetNewPasswordCardFooterProps) {
  const { variants } = React.useContext(SetNewPasswordCardContext);
  const { footer } = setNewPasswordCardVariants(variants);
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
SetNewPasswordCardFooter.displayName = "SetNewPasswordCard.Footer";

// ─── Controlled SetNewPasswordCard ───────────────────────────────────────────

export interface SetNewPasswordCardProps {
  // Layout
  surface?: "flat" | "carded";
  headerIcon?: React.ReactNode;
  // Copy
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  footerPromptText?: string;
  footerCtaLabel?: string;
  // Visibility axes
  showStrengthMeter?: boolean;
  showInputIcons?: boolean;
  // Controlled state
  pending?: boolean;
  newPasswordError?: string;
  confirmPasswordError?: string;
  formError?: string;
  errorAction?: { label: string; onAction: () => void };
  tokenExpired?: boolean;
  tokenExpiredMessage?: string;
  onRequestNewLink?: () => void;
  passwordStrength?: PasswordStrength;
  status?: "idle" | "success";
  successMessage?: string;
  disabled?: boolean;
  // Callbacks
  onSubmit?: (payload: SetNewPasswordCardSubmitPayload) => void;
  onFooterCta?: () => void;
  className?: string;
}

function SetNewPasswordCardComposed({
  surface = "flat",
  headerIcon,
  title = "Set new password",
  subtitle = "Your new password must be different from your previous password.",
  submitLabel = "Set new password",
  footerPromptText = "Remember your password?",
  footerCtaLabel = "Sign in",
  showStrengthMeter = true,
  showInputIcons = false,
  pending = false,
  newPasswordError,
  confirmPasswordError,
  formError,
  errorAction,
  tokenExpired = false,
  tokenExpiredMessage,
  onRequestNewLink,
  passwordStrength,
  status = "idle",
  successMessage,
  disabled = false,
  onSubmit,
  onFooterCta,
  className,
}: SetNewPasswordCardProps) {
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const { showNewPassword, toggleShowNewPassword, showConfirmPassword, toggleShowConfirmPassword, capsLockOn, deriveStrength } = useSetNewPasswordCard();

  const isSuccess = status === "success";
  const isTokenExpired = tokenExpired;
  // Use controlled strength prop if provided, otherwise derive from new password value
  const derivedStrength: PasswordStrength | undefined = passwordStrength ?? (newPassword ? deriveStrength(newPassword) : undefined);
  const shouldShowStrength = showStrengthMeter && !!derivedStrength && !isSuccess && !isTokenExpired;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pending && !disabled && !isSuccess && !isTokenExpired) {
      onSubmit?.({ newPassword, confirmPassword });
    }
  };

  const fieldsDisabled = disabled || pending || isSuccess || isTokenExpired;

  return (
    <SetNewPasswordCardRoot surface={surface} disabled={disabled} className={className}>
      <form onSubmit={handleSubmit} className="contents">
        {/* Header */}
        <SetNewPasswordCardHeader>
          <SetNewPasswordCardIconBadge icon={headerIcon ?? <RiLock2Line />} />
          <SetNewPasswordCardHeaderCopy title={title} subtitle={subtitle} />
        </SetNewPasswordCardHeader>

        <SetNewPasswordCardDivider />

        {/* Token expired — replaces fields + submit */}
        {isTokenExpired ? (
          <SetNewPasswordCardTokenExpired
            message={tokenExpiredMessage}
            actionLabel={onRequestNewLink ? "Request new link" : undefined}
            onAction={onRequestNewLink}
          />
        ) : isSuccess ? (
          /* Success state — replaces fields + submit */
          <SetNewPasswordCardSuccess message={successMessage} actionLabel={onFooterCta ? footerCtaLabel : undefined} onAction={onFooterCta} />
        ) : (
          <>
            {/* Fields */}
            <SetNewPasswordCardFields>
              <SetNewPasswordCardNewPasswordField
                showIcon={showInputIcons}
                showPassword={showNewPassword}
                onToggleShowPassword={toggleShowNewPassword}
                capsLockOn={capsLockOn}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                error={newPasswordError}
                disabled={fieldsDisabled}
                required
              />

              {/* Strength meter between the two fields */}
              {shouldShowStrength && <SetNewPasswordCardStrengthMeter strength={derivedStrength!} />}

              <SetNewPasswordCardConfirmPasswordField
                showIcon={showInputIcons}
                showPassword={showConfirmPassword}
                onToggleShowPassword={toggleShowConfirmPassword}
                capsLockOn={capsLockOn}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                error={confirmPasswordError}
                disabled={fieldsDisabled}
                required
              />
            </SetNewPasswordCardFields>

            {/* Form error */}
            {formError && <SetNewPasswordCardError message={formError} actionLabel={errorAction?.label} onAction={errorAction?.onAction} />}

            {/* Submit */}
            <SetNewPasswordCardSubmit label={submitLabel} pending={pending} disabled={disabled} />
          </>
        )}

        {/* Footer */}
        <SetNewPasswordCardFooter promptText={footerPromptText} ctaLabel={footerCtaLabel} onCta={onFooterCta} />
      </form>
    </SetNewPasswordCardRoot>
  );
}
SetNewPasswordCardComposed.displayName = "SetNewPasswordCard";

// ─── Presets ──────────────────────────────────────────────────────────────────

/** Default: lock icon, strength meter on, input icons off */
function PresetDefault(props: Omit<SetNewPasswordCardProps, "headerIcon" | "showStrengthMeter">) {
  return <SetNewPasswordCardComposed headerIcon={<RiLock2Line />} showStrengthMeter {...props} />;
}
PresetDefault.displayName = "SetNewPasswordCard.Presets.Default";

/** WithInputIcons: lock icon, strength meter, input icons enabled */
function PresetWithInputIcons(props: Omit<SetNewPasswordCardProps, "headerIcon" | "showStrengthMeter" | "showInputIcons">) {
  return <SetNewPasswordCardComposed headerIcon={<RiLock2Line />} showStrengthMeter showInputIcons {...props} />;
}
PresetWithInputIcons.displayName = "SetNewPasswordCard.Presets.WithInputIcons";

/** ShieldIcon: shield-check icon variant */
function PresetShieldIcon(props: Omit<SetNewPasswordCardProps, "headerIcon">) {
  return (
    <SetNewPasswordCardComposed
      headerIcon={<RiShieldCheckLine />}
      title="Secure your account"
      subtitle="Choose a strong password to protect your account."
      {...props}
    />
  );
}
PresetShieldIcon.displayName = "SetNewPasswordCard.Presets.ShieldIcon";

/** NoStrengthMeter: minimal — no strength meter, no input icons */
function PresetNoStrengthMeter(props: Omit<SetNewPasswordCardProps, "showStrengthMeter">) {
  return <SetNewPasswordCardComposed showStrengthMeter={false} {...props} />;
}
PresetNoStrengthMeter.displayName = "SetNewPasswordCard.Presets.NoStrengthMeter";

const Presets = {
  Default: PresetDefault,
  WithInputIcons: PresetWithInputIcons,
  ShieldIcon: PresetShieldIcon,
  NoStrengthMeter: PresetNoStrengthMeter,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  SetNewPasswordCardRoot as Root,
  SetNewPasswordCardHeader as Header,
  SetNewPasswordCardIconBadge as IconBadge,
  SetNewPasswordCardHeaderCopy as HeaderCopy,
  SetNewPasswordCardDivider as Divider,
  SetNewPasswordCardFields as Fields,
  SetNewPasswordCardNewPasswordField as NewPasswordField,
  SetNewPasswordCardConfirmPasswordField as ConfirmPasswordField,
  SetNewPasswordCardStrengthMeter as StrengthMeter,
  SetNewPasswordCardSubmit as Submit,
  SetNewPasswordCardError as Error,
  SetNewPasswordCardTokenExpired as TokenExpired,
  SetNewPasswordCardSuccess as Success,
  SetNewPasswordCardFooter as Footer,
  SetNewPasswordCardComposed as SetNewPasswordCard,
  Presets,
  useSetNewPasswordCard,
};

// Re-export progress bar used internally so callers can compose custom meters
export { ProgressBar };

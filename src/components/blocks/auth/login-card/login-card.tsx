// mirror-ui — LoginCard
// Reference implementation per BLOCKS-PLAN §5.1 + §4 (Block Authoring Contract).
// Compound dot-namespace API, tv() variants, headless useLoginCard hook, presets.

"use client";

import * as React from "react";
import {
  RiErrorWarningLine,
  RiEyeLine,
  RiEyeOffLine,
  RiKeyboardLine,
  RiLock2Line,
  RiLoaderLine,
  RiMailLine,
  RiShieldCheckLine,
  RiUserFill,
} from "@remixicon/react";

import * as Divider from "@/components/ui/divider";
import * as FancyButton from "@/components/ui/fancy-button";
import * as Input from "@/components/ui/input";
import * as Label from "@/components/ui/label";
import * as LinkButton from "@/components/ui/link-button";
import * as SocialButton from "@/components/ui/social-button";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";
import { AuthIconBadge } from "../_shared";

// ─── Types ──────────────────────────────────────────────────────────────────

export type SocialProvider = "google" | "apple" | "github" | "facebook" | "linkedin" | "twitter" | "dropbox";

export type SocialLayout = "vertical" | "icon-grid" | "horizontal-grid";

export type SocialPosition = "before-fields" | "after-fields";

export interface LoginCardSubmitPayload {
  email: string;
  password: string;
}

// ─── tv() Variants ──────────────────────────────────────────────────────────

const loginCardVariants = tv({
  slots: {
    root: ["flex w-full flex-col", "transition-opacity duration-200"],
    header: "flex flex-col items-center",
    logoBadge: "shrink-0",
    iconBadge: "shrink-0",
    headerCopy: "text-center",
    title: "text-foreground",
    subtitle: "text-muted-foreground",
    social: "flex flex-col",
    socialRow: "flex",
    divider: "",
    fields: "flex flex-col gap-3",
    fieldRow: "flex flex-col gap-1",
    fieldLabel: "",
    passwordActions: "flex items-center",
    errorBanner: [
      "flex items-start gap-2.5 rounded-xl",
      "bg-error-lighter ring-error-light mirror-dark:bg-error-base/10 mirror-dark:ring-error-base/25 ring-1 ring-inset",
    ],
    errorIcon: "mt-0.5 size-4 shrink-0 text-error-base",
    errorText: "text-paragraph-sm text-error-dark mirror-dark:text-error-light flex-1",
    errorAction: "shrink-0",
    footer: "text-paragraph-sm text-muted-foreground flex items-baseline justify-center gap-1",
    submit: "w-full",
    rateLimitText: "text-paragraph-sm text-muted-foreground text-center",
    successBanner: [
      "flex items-center gap-2.5 rounded-xl",
      "bg-success-lighter ring-success-light mirror-dark:bg-success-base/10 mirror-dark:ring-success-base/25 ring-1 ring-inset",
    ],
    successIcon: "size-4 shrink-0 text-success-base",
    successText: "text-paragraph-sm text-success-dark mirror-dark:text-success-light",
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
        social: "gap-3",
        errorBanner: "px-4 py-3",
        successBanner: "px-4 py-3",
        rateLimitText: "py-1",
      },
      compact: {
        root: "max-w-[400px] gap-5 p-6",
        header: "gap-5",
        headerCopy: "",
        title: "text-title-h6",
        subtitle: "text-paragraph-sm",
        social: "gap-3",
        errorBanner: "px-3.5 py-2.5",
        successBanner: "px-3.5 py-2.5",
        rateLimitText: "py-0.5",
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

type LoginCardVariantProps = VariantProps<typeof loginCardVariants>;

// ─── Context ────────────────────────────────────────────────────────────────

interface LoginCardContextValue {
  variants: LoginCardVariantProps;
}
const LoginCardContext = React.createContext<LoginCardContextValue>({
  variants: {},
});

// ─── Internal Headless Hook ──────────────────────────────────────────────────

export interface UseLoginCardOptions {
  /** External caps-lock state override (optional; falls back to native detection). */
  externalCapsLock?: boolean;
}

export interface UseLoginCardReturn {
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
  toggleShowPassword: () => void;
  capsLockOn: boolean;
}

/**
 * Manages uncontrolled local state for LoginCard:
 * - password reveal toggle
 * - caps-lock detection (via keydown/keyup events)
 */
function useLoginCard(opts: UseLoginCardOptions = {}): UseLoginCardReturn {
  const [showPassword, setShowPassword] = React.useState(false);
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

  const toggleShowPassword = React.useCallback(() => setShowPassword((v) => !v), []);

  return {
    showPassword,
    setShowPassword,
    toggleShowPassword,
    capsLockOn: opts.externalCapsLock !== undefined ? opts.externalCapsLock : capsLockOn,
  };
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

// ─── Social icon helpers ─────────────────────────────────────────────────────

function IconGoogle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M16.2449 13.8184V18.4657H22.8349C22.5455 19.9602 21.6771 21.2257 20.3747 22.0766L24.3487 25.0985C26.6642 23.004 28 19.9276 28 16.273C28 15.4221 27.9221 14.6039 27.7773 13.8185L16.2449 13.8184Z"
        fill="#4285F4"
      />
      <path
        d="M5.3137 10.6221C4.47886 12.2366 4.00024 14.0584 4.00024 16.0002C4.00024 17.942 4.47886 19.7639 5.3137 21.3784C5.3137 21.3892 9.388 18.2802 9.388 18.2802C9.14311 17.5602 8.99835 16.7966 8.99835 16.0001C8.99835 15.2036 9.14311 14.44 9.388 13.72L5.3137 10.6221Z"
        fill="#FBBC05"
      />
      <path
        d="M16.2448 8.77821C18.0482 8.77821 19.6511 9.3891 20.9313 10.5673L24.4378 7.13097C22.3116 5.18917 19.551 4 16.2448 4C11.4582 4 7.32833 6.69456 5.31348 10.6219L9.38766 13.7201C10.3561 10.8837 13.0611 8.77821 16.2448 8.77821Z"
        fill="#EA4335"
      />
      <path
        d="M9.38238 18.2842L8.48609 18.9566L5.31348 21.3784C7.32833 25.2947 11.4579 28.0002 16.2445 28.0002C19.5506 28.0002 22.3224 26.9311 24.3484 25.0984L20.3744 22.0766C19.2835 22.7966 17.892 23.233 16.2445 23.233C13.0609 23.233 10.3559 21.1275 9.38739 18.2911L9.38238 18.2842Z"
        fill="#34A853"
      />
    </svg>
  );
}

function IconApple(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M22.5475 16.0837C22.5813 19.7157 25.7337 20.9243 25.7687 20.9397C25.742 21.0249 25.2649 22.6621 24.1078 24.3532C23.1074 25.8152 22.0693 27.2718 20.4338 27.302C18.8268 27.3316 18.3101 26.3491 16.4728 26.3491C14.6361 26.3491 14.062 27.2719 12.5408 27.3317C10.9622 27.3914 9.76003 25.7507 8.75145 24.294C6.69045 21.3143 5.11542 15.8742 7.23028 12.202C8.2809 10.3784 10.1584 9.22356 12.1963 9.19394C13.7465 9.16437 15.2097 10.2368 16.1573 10.2368C17.1044 10.2368 18.8825 8.9471 20.7517 9.13652C21.5342 9.16909 23.7308 9.45261 25.1412 11.5172C25.0276 11.5876 22.5203 13.0472 22.5475 16.0837ZM19.5274 7.16521C20.3655 6.15072 20.9296 4.73845 20.7757 3.33325C19.5676 3.38181 18.1068 4.13827 17.2403 5.15221C16.4637 6.0501 15.7836 7.48722 15.9671 8.86461C17.3136 8.96879 18.6892 8.18035 19.5274 7.16521Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconGithub(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const SOCIAL_ICONS: Partial<Record<SocialProvider, React.ComponentType<React.SVGProps<SVGSVGElement>>>> = {
  google: IconGoogle,
  apple: IconApple,
  github: IconGithub,
};

const SOCIAL_LABELS: Record<SocialProvider, string> = {
  google: "Google",
  apple: "Apple",
  github: "GitHub",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  twitter: "Twitter",
  dropbox: "Dropbox",
};

// ─── Part: Root ──────────────────────────────────────────────────────────────

export interface LoginCardRootProps extends React.HTMLAttributes<HTMLDivElement>, LoginCardVariantProps {
  disabled?: boolean;
}

function LoginCardRoot({ surface = "flat", size = "default", disabled = false, className, children, ...rest }: LoginCardRootProps) {
  const { root } = loginCardVariants({ surface, size, disabled });
  const ctx = React.useMemo<LoginCardContextValue>(() => ({ variants: { surface, size, disabled } }), [surface, size, disabled]);

  return (
    <LoginCardContext.Provider value={ctx}>
      <div className={root({ class: className })} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </LoginCardContext.Provider>
  );
}
LoginCardRoot.displayName = "LoginCard.Root";

// ─── Part: Header ────────────────────────────────────────────────────────────

export type LoginCardHeaderProps = React.HTMLAttributes<HTMLDivElement>;

function LoginCardHeader({ className, children, ...rest }: LoginCardHeaderProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { header } = loginCardVariants(variants);
  return (
    <div className={header({ class: className })} {...rest}>
      {children}
    </div>
  );
}
LoginCardHeader.displayName = "LoginCard.Header";

// ─── Part: LogoBadge ─────────────────────────────────────────────────────────

export interface LoginCardLogoBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  alt?: string;
}

function LoginCardLogoBadge({ src, alt = "", className, ...rest }: LoginCardLogoBadgeProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { logoBadge } = loginCardVariants(variants);
  return (
    <div className={logoBadge({ class: className })} {...rest}>
      {/* Logo carries the same concentric halo as the icon-badge header (AuthIconBadge). */}
      <AuthIconBadge.Root icon={<img src={src} alt={alt} />} />
    </div>
  );
}
LoginCardLogoBadge.displayName = "LoginCard.LogoBadge";

// ─── Part: IconBadge ─────────────────────────────────────────────────────────

export interface LoginCardIconBadgeProps {
  icon: React.ReactNode;
  className?: string;
}

function LoginCardIconBadge({ icon, className }: LoginCardIconBadgeProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { iconBadge } = loginCardVariants(variants);
  return (
    <div className={iconBadge({ class: className })}>
      <AuthIconBadge.Root icon={icon} />
    </div>
  );
}
LoginCardIconBadge.displayName = "LoginCard.IconBadge";

// ─── Part: HeaderCopy ────────────────────────────────────────────────────────

export interface LoginCardHeaderCopyProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
}

function LoginCardHeaderCopy({
  title = "Welcome back",
  subtitle = "Please enter your details to login.",
  className,
  children,
  ...rest
}: LoginCardHeaderCopyProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { headerCopy, title: titleSlot, subtitle: subtitleSlot } = loginCardVariants(variants);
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
LoginCardHeaderCopy.displayName = "LoginCard.HeaderCopy";

// ─── Part: Social ────────────────────────────────────────────────────────────

export interface LoginCardSocialProps {
  providers: SocialProvider[];
  layout?: SocialLayout;
  /** Whether any OAuth is in progress */
  oauthPending?: SocialProvider | null;
  onOAuthProvider?: (provider: SocialProvider) => void;
  className?: string;
}

function LoginCardSocial({ providers, layout = "horizontal-grid", oauthPending, onOAuthProvider, className }: LoginCardSocialProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { social, socialRow } = loginCardVariants(variants);

  if (providers.length === 0) return null;

  if (layout === "vertical") {
    return (
      <div className={social({ class: cn("flex-col", className) })}>
        {providers.map((p) => {
          const IconComp = SOCIAL_ICONS[p];
          const isPending = oauthPending === p;
          return (
            <SocialButton.Root
              key={p}
              brand={p as Parameters<typeof SocialButton.Root>[0]["brand"]}
              mode="stroke"
              className="w-full justify-center"
              disabled={!!oauthPending}
              onClick={() => onOAuthProvider?.(p)}
            >
              {isPending ? <RiLoaderLine className="size-4 animate-spin" /> : IconComp ? <SocialButton.Icon as={IconComp} /> : null}
              Continue with {SOCIAL_LABELS[p]}
            </SocialButton.Root>
          );
        })}
      </div>
    );
  }

  if (layout === "icon-grid") {
    const cols = providers.length <= 2 ? providers.length : 3;
    return (
      <div className={socialRow({ class: cn(`grid gap-3`, className) })} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {providers.map((p) => {
          const IconComp = SOCIAL_ICONS[p];
          const isPending = oauthPending === p;
          return (
            <SocialButton.Root
              key={p}
              brand={p as Parameters<typeof SocialButton.Root>[0]["brand"]}
              mode="stroke"
              disabled={!!oauthPending}
              onClick={() => onOAuthProvider?.(p)}
            >
              {isPending ? <RiLoaderLine className="size-4 animate-spin" /> : IconComp ? <SocialButton.Icon as={IconComp} /> : null}
            </SocialButton.Root>
          );
        })}
      </div>
    );
  }

  // horizontal-grid: 2 or 3 col grid with labels
  const cols = providers.length === 1 ? 1 : providers.length <= 2 ? 2 : 3;
  return (
    <div className={socialRow({ class: cn("grid gap-3", className) })} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {providers.map((p) => {
        const IconComp = SOCIAL_ICONS[p];
        const isPending = oauthPending === p;
        return (
          <SocialButton.Root
            key={p}
            brand={p as Parameters<typeof SocialButton.Root>[0]["brand"]}
            mode="stroke"
            disabled={!!oauthPending}
            onClick={() => onOAuthProvider?.(p)}
          >
            {isPending ? <RiLoaderLine className="size-4 animate-spin" /> : IconComp ? <SocialButton.Icon as={IconComp} /> : null}
            {SOCIAL_LABELS[p]}
          </SocialButton.Root>
        );
      })}
    </div>
  );
}
LoginCardSocial.displayName = "LoginCard.Social";

// ─── Part: Divider ───────────────────────────────────────────────────────────

export interface LoginCardDividerProps {
  label?: string;
  className?: string;
}

function LoginCardDivider({ label = "OR", className }: LoginCardDividerProps) {
  return (
    <Divider.Root variant="line-text" className={className}>
      {label}
    </Divider.Root>
  );
}
LoginCardDivider.displayName = "LoginCard.Divider";

// ─── Part: Fields ────────────────────────────────────────────────────────────

export type LoginCardFieldsProps = React.HTMLAttributes<HTMLDivElement>;

function LoginCardFields({ className, children, ...rest }: LoginCardFieldsProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { fields } = loginCardVariants(variants);
  return (
    <div className={fields({ class: className })} {...rest}>
      {children}
    </div>
  );
}
LoginCardFields.displayName = "LoginCard.Fields";

// ─── Part: EmailField ────────────────────────────────────────────────────────

export interface LoginCardEmailFieldProps {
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

function LoginCardEmailField({
  id = "lc-email",
  label = "Email Address",
  placeholder = "hello@example.com",
  showIcon = false,
  value,
  onChange,
  error,
  disabled,
  required,
}: LoginCardEmailFieldProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { fieldRow } = loginCardVariants(variants);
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
LoginCardEmailField.displayName = "LoginCard.EmailField";

// ─── Part: PasswordField ─────────────────────────────────────────────────────

export interface LoginCardPasswordFieldProps {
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

function LoginCardPasswordField({
  id = "lc-password",
  label = "Password",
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
}: LoginCardPasswordFieldProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { fieldRow } = loginCardVariants(variants);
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
            autoComplete="current-password"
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
LoginCardPasswordField.displayName = "LoginCard.PasswordField";

// ─── Part: Submit ────────────────────────────────────────────────────────────

export interface LoginCardSubmitProps {
  label?: string;
  pending?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

function LoginCardSubmit({ label = "Login", pending = false, disabled = false, onClick, className }: LoginCardSubmitProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { submit } = loginCardVariants(variants);
  return (
    <FancyButton.Root variant="primary" size="medium" disabled={disabled || pending} onClick={onClick} className={submit({ class: className })} type="submit">
      {pending && <FancyButton.Icon as={RiLoaderLine} className="animate-spin" />}
      {label}
    </FancyButton.Root>
  );
}
LoginCardSubmit.displayName = "LoginCard.Submit";

// ─── Part: Error ─────────────────────────────────────────────────────────────

export interface LoginCardErrorProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

function LoginCardError({ message, actionLabel, onAction, className }: LoginCardErrorProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { errorBanner, errorIcon, errorText, errorAction } = loginCardVariants(variants);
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
LoginCardError.displayName = "LoginCard.Error";

// ─── Part: Success ────────────────────────────────────────────────────────────

export interface LoginCardSuccessProps {
  message?: string;
  className?: string;
}

function LoginCardSuccess({ message = "Login successful!", className }: LoginCardSuccessProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { successBanner, successIcon, successText } = loginCardVariants(variants);
  return (
    <div role="status" className={successBanner({ class: className })}>
      <RiShieldCheckLine className={successIcon()} />
      <span className={successText()}>{message}</span>
    </div>
  );
}
LoginCardSuccess.displayName = "LoginCard.Success";

// ─── Part: RateLimit ─────────────────────────────────────────────────────────

export interface LoginCardRateLimitProps {
  expiresAt: Date;
  label?: string;
  className?: string;
}

function LoginCardRateLimit({ expiresAt, label = "Too many attempts. Try again in", className }: LoginCardRateLimitProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { rateLimitText, errorBanner, errorIcon, errorText } = loginCardVariants(variants);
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
LoginCardRateLimit.displayName = "LoginCard.RateLimit";

// ─── Part: Footer ────────────────────────────────────────────────────────────

export interface LoginCardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  promptText?: string;
  ctaLabel?: string;
  onCta?: () => void;
}

function LoginCardFooter({ promptText = "Don't have an account?", ctaLabel = "Register", onCta, className, children, ...rest }: LoginCardFooterProps) {
  const { variants } = React.useContext(LoginCardContext);
  const { footer } = loginCardVariants(variants);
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
LoginCardFooter.displayName = "LoginCard.Footer";

// ─── Controlled LoginCard (full compound usage) ──────────────────────────────

export interface LoginCardProps {
  // Layout
  surface?: "flat" | "carded";
  headerVariant?: "logo" | "icon-badge";
  logoSrc?: string;
  logoAlt?: string;
  headerIcon?: React.ReactNode;
  // Copy
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  footerPromptText?: string;
  footerCtaLabel?: string;
  // Social
  providers?: SocialProvider[];
  socialLayout?: SocialLayout;
  socialPosition?: SocialPosition;
  // Field options
  showForgotPassword?: boolean;
  forgotPasswordLabel?: string;
  showInputIcons?: boolean;
  // Controlled state
  pending?: boolean;
  formError?: string;
  emailError?: string;
  passwordError?: string;
  errorAction?: { label: string; onAction: () => void };
  rateLimitExpiresAt?: Date;
  successMessage?: string;
  disabled?: boolean;
  oauthPending?: SocialProvider | null;
  // Callbacks
  onSubmit?: (payload: LoginCardSubmitPayload) => void;
  onForgotPassword?: () => void;
  onOAuthProvider?: (provider: SocialProvider) => void;
  onFooterCta?: () => void;
  className?: string;
}

function LoginCardComposed({
  surface = "flat",
  headerVariant = "logo",
  logoSrc = "https://alignui.com/images/logo/phoenix.svg",
  logoAlt = "",
  headerIcon,
  title = "Welcome back",
  subtitle = "Please enter your details to login.",
  submitLabel = "Login",
  footerPromptText = "Don't have an account?",
  footerCtaLabel = "Register",
  providers = [],
  socialLayout = "horizontal-grid",
  socialPosition = "after-fields",
  showForgotPassword = true,
  forgotPasswordLabel = "Forgot password?",
  showInputIcons = false,
  pending = false,
  formError,
  emailError,
  passwordError,
  errorAction,
  rateLimitExpiresAt,
  successMessage,
  disabled = false,
  oauthPending,
  onSubmit,
  onForgotPassword,
  onOAuthProvider,
  onFooterCta,
  className,
}: LoginCardProps) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const { showPassword, toggleShowPassword, capsLockOn } = useLoginCard();

  const isRateLimited = !!rateLimitExpiresAt;
  const isSuccess = !!successMessage;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pending && !isRateLimited && !disabled && !isSuccess) {
      onSubmit?.({ email, password });
    }
  };

  const hasSocial = providers.length > 0;

  return (
    <LoginCardRoot surface={surface} disabled={disabled} className={className}>
      <form onSubmit={handleSubmit} className="contents">
        {/* Header */}
        <LoginCardHeader>
          {headerVariant === "logo" ? <LoginCardLogoBadge src={logoSrc} alt={logoAlt} /> : <LoginCardIconBadge icon={headerIcon ?? <RiUserFill />} />}
          <LoginCardHeaderCopy title={title} subtitle={subtitle} />
        </LoginCardHeader>

        {/* Social before fields */}
        {hasSocial && socialPosition === "before-fields" && (
          <>
            <LoginCardSocial providers={providers} layout={socialLayout} oauthPending={oauthPending} onOAuthProvider={onOAuthProvider} />
            <LoginCardDivider />
          </>
        )}

        {/* Fields */}
        <LoginCardFields>
          <LoginCardEmailField
            showIcon={showInputIcons}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError}
            disabled={disabled || pending || isRateLimited || isSuccess}
          />
          <LoginCardPasswordField
            showIcon={showInputIcons}
            showPassword={showPassword}
            onToggleShowPassword={toggleShowPassword}
            capsLockOn={capsLockOn}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={passwordError}
            disabled={disabled || pending || isRateLimited || isSuccess}
          />
        </LoginCardFields>

        {/* Rate limit banner (overrides submit) */}
        {isRateLimited && rateLimitExpiresAt && <LoginCardRateLimit expiresAt={rateLimitExpiresAt} />}

        {/* Success banner */}
        {isSuccess && <LoginCardSuccess message={successMessage} />}

        {/* Form error */}
        {formError && !isRateLimited && !isSuccess && <LoginCardError message={formError} actionLabel={errorAction?.label} onAction={errorAction?.onAction} />}

        {/* Submit */}
        {!isSuccess && <LoginCardSubmit label={submitLabel} pending={pending} disabled={disabled || isRateLimited} />}

        {/* Social after fields */}
        {hasSocial && socialPosition === "after-fields" && (
          <>
            <LoginCardDivider />
            <LoginCardSocial providers={providers} layout={socialLayout} oauthPending={oauthPending} onOAuthProvider={onOAuthProvider} />
          </>
        )}

        {/* Forgot password — single consistent placement, pinned at the very bottom of the card */}
        {showForgotPassword && !isSuccess && (
          <div className="flex justify-center">
            <LinkButton.Root variant="gray" size="medium" underline onClick={onForgotPassword} disabled={disabled || pending || isRateLimited}>
              {forgotPasswordLabel}
            </LinkButton.Root>
          </div>
        )}

        {/* Footer */}
        <LoginCardFooter promptText={footerPromptText} ctaLabel={footerCtaLabel} onCta={onFooterCta} />
      </form>
    </LoginCardRoot>
  );
}
LoginCardComposed.displayName = "LoginCard";

// ─── Presets ──────────────────────────────────────────────────────────────────

// Presets reproduce the old "N looks" via thin named compositions — NO duplicated markup.

/** Classic: logo header, social after fields (2-col), no remember-me */
function PresetClassic(props: Omit<LoginCardProps, "headerVariant" | "socialPosition"> & { providers?: SocialProvider[] }) {
  return (
    <LoginCardComposed
      headerVariant="logo"
      socialPosition="after-fields"
      socialLayout="horizontal-grid"
      providers={props.providers ?? ["google", "apple"]}
      {...props}
    />
  );
}
PresetClassic.displayName = "LoginCard.Presets.Classic";

/** SocialFirst: logo header, social before fields (2-col) */
function PresetSocialFirst(props: Omit<LoginCardProps, "headerVariant" | "socialPosition">) {
  return (
    <LoginCardComposed
      headerVariant="logo"
      socialPosition="before-fields"
      socialLayout="horizontal-grid"
      providers={props.providers ?? ["google", "apple"]}
      {...props}
    />
  );
}
PresetSocialFirst.displayName = "LoginCard.Presets.SocialFirst";

/** IconGrid: logo header, social icon-grid (3 providers) */
function PresetIconGrid(props: Omit<LoginCardProps, "socialLayout">) {
  return <LoginCardComposed socialLayout="icon-grid" socialPosition="before-fields" providers={props.providers ?? ["google", "apple", "github"]} {...props} />;
}
PresetIconGrid.displayName = "LoginCard.Presets.IconGrid";

/** WithInputIcons: icon-badge header, leading input icons */
function PresetWithInputIcons(props: Omit<LoginCardProps, "headerVariant" | "showInputIcons">) {
  return <LoginCardComposed headerVariant="icon-badge" showInputIcons providers={props.providers ?? []} {...props} />;
}
PresetWithInputIcons.displayName = "LoginCard.Presets.WithInputIcons";

const Presets = {
  Classic: PresetClassic,
  SocialFirst: PresetSocialFirst,
  IconGrid: PresetIconGrid,
  WithInputIcons: PresetWithInputIcons,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  LoginCardRoot as Root,
  LoginCardHeader as Header,
  LoginCardLogoBadge as LogoBadge,
  LoginCardIconBadge as IconBadge,
  LoginCardHeaderCopy as HeaderCopy,
  LoginCardSocial as Social,
  LoginCardDivider as Divider,
  LoginCardFields as Fields,
  LoginCardEmailField as EmailField,
  LoginCardPasswordField as PasswordField,
  LoginCardSubmit as Submit,
  LoginCardError as Error,
  LoginCardSuccess as Success,
  LoginCardRateLimit as RateLimit,
  LoginCardFooter as Footer,
  LoginCardComposed as LoginCard,
  Presets,
  useLoginCard,
};

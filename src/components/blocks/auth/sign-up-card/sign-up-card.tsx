// mirror-ui — SignUpCard
// Reference implementation per BLOCKS-PLAN §5.1 + §4 (Block Authoring Contract).
// Compound dot-namespace API, tv() variants, headless useSignUpCard hook, presets.

"use client";

import * as React from "react";
import {
  RiErrorWarningLine,
  RiEyeLine,
  RiEyeOffLine,
  RiInformationFill,
  RiLoaderLine,
  RiLock2Line,
  RiMailLine,
  RiShieldCheckLine,
  RiUserAddFill,
  RiUserLine,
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

export type NameLayout = "single" | "split";

export type FooterVariant = "switch-link" | "tos";

export type PasswordStrength = "weak" | "fair" | "strong";

export interface SignUpCardSubmitPayload {
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// ─── tv() Variants ──────────────────────────────────────────────────────────

const signUpCardVariants = tv({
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
    nameRow: "flex gap-4",
    nameCol: "flex min-w-0 flex-1 flex-col gap-1",
    passwordActions: "flex items-center",
    passwordHint: "text-paragraph-xs text-muted-foreground flex items-start gap-1",
    passwordStrengthRow: "flex flex-col gap-1",
    passwordStrengthBar: "flex gap-1",
    passwordStrengthLabel: "text-paragraph-xs",
    errorBanner: [
      "flex items-start gap-2.5 rounded-xl",
      "bg-error-lighter ring-error-light mirror-dark:bg-error-base/10 mirror-dark:ring-error-base/25 ring-1 ring-inset",
    ],
    errorIcon: "mt-0.5 size-4 shrink-0 text-error-base",
    errorText: "text-paragraph-sm text-error-dark mirror-dark:text-error-light flex-1",
    errorAction: "shrink-0",
    footer: "text-paragraph-sm text-muted-foreground flex items-baseline justify-center gap-1",
    tosFooter: "text-paragraph-sm text-muted-foreground text-center",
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

type SignUpCardVariantProps = VariantProps<typeof signUpCardVariants>;

// ─── Context ────────────────────────────────────────────────────────────────

interface SignUpCardContextValue {
  variants: SignUpCardVariantProps;
}
const SignUpCardContext = React.createContext<SignUpCardContextValue>({
  variants: {},
});

// ─── Internal Headless Hook ──────────────────────────────────────────────────

export interface UseSignUpCardOptions {
  /** External caps-lock state override (optional; falls back to native detection). */
  externalCapsLock?: boolean;
}

export interface UseSignUpCardReturn {
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
  toggleShowPassword: () => void;
  capsLockOn: boolean;
}

/**
 * Manages uncontrolled local state for SignUpCard:
 * - password reveal toggle
 * - caps-lock detection (via keydown/keyup events)
 */
function useSignUpCard(opts: UseSignUpCardOptions = {}): UseSignUpCardReturn {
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

// ─── Password strength helpers ───────────────────────────────────────────────

const STRENGTH_CONFIG: Record<PasswordStrength, { label: string; barClass: string; labelClass: string; activeBars: number }> = {
  weak: {
    label: "Weak",
    barClass: "bg-error-base",
    labelClass: "text-error-base",
    activeBars: 1,
  },
  fair: {
    label: "Fair",
    barClass: "bg-warning-base",
    labelClass: "text-warning-base",
    activeBars: 2,
  },
  strong: {
    label: "Strong",
    barClass: "bg-success-base",
    labelClass: "text-success-base",
    activeBars: 3,
  },
};

// ─── Part: Root ──────────────────────────────────────────────────────────────

export interface SignUpCardRootProps extends React.HTMLAttributes<HTMLDivElement>, SignUpCardVariantProps {
  disabled?: boolean;
}

function SignUpCardRoot({ surface = "flat", size = "default", disabled = false, className, children, ...rest }: SignUpCardRootProps) {
  const { root } = signUpCardVariants({ surface, size, disabled });
  const ctx = React.useMemo<SignUpCardContextValue>(() => ({ variants: { surface, size, disabled } }), [surface, size, disabled]);

  return (
    <SignUpCardContext.Provider value={ctx}>
      <div className={root({ class: className })} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </SignUpCardContext.Provider>
  );
}
SignUpCardRoot.displayName = "SignUpCard.Root";

// ─── Part: Header ────────────────────────────────────────────────────────────

export type SignUpCardHeaderProps = React.HTMLAttributes<HTMLDivElement>;

function SignUpCardHeader({ className, children, ...rest }: SignUpCardHeaderProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { header } = signUpCardVariants(variants);
  return (
    <div className={header({ class: className })} {...rest}>
      {children}
    </div>
  );
}
SignUpCardHeader.displayName = "SignUpCard.Header";

// ─── Part: LogoBadge ─────────────────────────────────────────────────────────

export interface SignUpCardLogoBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  alt?: string;
}

function SignUpCardLogoBadge({ src, alt = "", className, ...rest }: SignUpCardLogoBadgeProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { logoBadge } = signUpCardVariants(variants);
  return (
    <div className={logoBadge({ class: className })} {...rest}>
      {/* Logo carries the same concentric halo as the icon-badge header (AuthIconBadge). */}
      <AuthIconBadge.Root icon={<img src={src} alt={alt} />} />
    </div>
  );
}
SignUpCardLogoBadge.displayName = "SignUpCard.LogoBadge";

// ─── Part: IconBadge ─────────────────────────────────────────────────────────

export interface SignUpCardIconBadgeProps {
  icon: React.ReactNode;
  className?: string;
}

function SignUpCardIconBadge({ icon, className }: SignUpCardIconBadgeProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { iconBadge } = signUpCardVariants(variants);
  return (
    <div className={iconBadge({ class: className })}>
      <AuthIconBadge.Root icon={icon} />
    </div>
  );
}
SignUpCardIconBadge.displayName = "SignUpCard.IconBadge";

// ─── Part: HeaderCopy ────────────────────────────────────────────────────────

export interface SignUpCardHeaderCopyProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
}

function SignUpCardHeaderCopy({
  title = "Create an account",
  subtitle = "Please enter your details to register.",
  className,
  children,
  ...rest
}: SignUpCardHeaderCopyProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { headerCopy, title: titleSlot, subtitle: subtitleSlot } = signUpCardVariants(variants);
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
SignUpCardHeaderCopy.displayName = "SignUpCard.HeaderCopy";

// ─── Part: Social ────────────────────────────────────────────────────────────

export interface SignUpCardSocialProps {
  providers: SocialProvider[];
  layout?: SocialLayout;
  oauthPending?: SocialProvider | null;
  onOAuthProvider?: (provider: SocialProvider) => void;
  className?: string;
}

function SignUpCardSocial({ providers, layout = "horizontal-grid", oauthPending, onOAuthProvider, className }: SignUpCardSocialProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { social, socialRow } = signUpCardVariants(variants);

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
SignUpCardSocial.displayName = "SignUpCard.Social";

// ─── Part: Divider ───────────────────────────────────────────────────────────

export interface SignUpCardDividerProps {
  label?: string;
  className?: string;
}

function SignUpCardDivider({ label = "OR", className }: SignUpCardDividerProps) {
  return (
    <Divider.Root variant="line-text" className={className}>
      {label}
    </Divider.Root>
  );
}
SignUpCardDivider.displayName = "SignUpCard.Divider";

// ─── Part: Fields ────────────────────────────────────────────────────────────

export type SignUpCardFieldsProps = React.HTMLAttributes<HTMLDivElement>;

function SignUpCardFields({ className, children, ...rest }: SignUpCardFieldsProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { fields } = signUpCardVariants(variants);
  return (
    <div className={fields({ class: className })} {...rest}>
      {children}
    </div>
  );
}
SignUpCardFields.displayName = "SignUpCard.Fields";

// ─── Part: NameField ─────────────────────────────────────────────────────────

export interface SignUpCardNameFieldProps {
  layout?: NameLayout;
  // single layout
  id?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  // split layout
  firstNameId?: string;
  firstNameLabel?: string;
  firstNamePlaceholder?: string;
  firstNameValue?: string;
  onFirstNameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  firstNameError?: string;
  lastNameId?: string;
  lastNameLabel?: string;
  lastNamePlaceholder?: string;
  lastNameValue?: string;
  onLastNameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  lastNameError?: string;
  showIcon?: boolean;
  disabled?: boolean;
  required?: boolean;
}

function SignUpCardNameField({
  layout = "single",
  id = "suc-name",
  label = "Full Name",
  placeholder = "James Brown",
  value,
  onChange,
  error,
  firstNameId = "suc-first-name",
  firstNameLabel = "First Name",
  firstNamePlaceholder = "James",
  firstNameValue,
  onFirstNameChange,
  firstNameError,
  lastNameId = "suc-last-name",
  lastNameLabel = "Last Name",
  lastNamePlaceholder = "Brown",
  lastNameValue,
  onLastNameChange,
  lastNameError,
  showIcon = false,
  disabled,
  required,
}: SignUpCardNameFieldProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { fieldRow, nameRow, nameCol } = signUpCardVariants(variants);

  if (layout === "split") {
    return (
      <div className={nameRow()}>
        <div className={nameCol()}>
          <Label.Root htmlFor={firstNameId} disabled={disabled}>
            {firstNameLabel} {required && <Label.Asterisk />}
          </Label.Root>
          <Input.Root hasError={!!firstNameError}>
            <Input.Wrapper>
              {showIcon && <Input.Icon as={RiUserLine} />}
              <Input.Input
                id={firstNameId}
                type="text"
                placeholder={firstNamePlaceholder}
                value={firstNameValue}
                onChange={onFirstNameChange}
                disabled={disabled}
                autoComplete="given-name"
              />
            </Input.Wrapper>
          </Input.Root>
          {firstNameError && <p className="text-paragraph-xs text-error-base">{firstNameError}</p>}
        </div>
        <div className={nameCol()}>
          <Label.Root htmlFor={lastNameId} disabled={disabled}>
            {lastNameLabel} {required && <Label.Asterisk />}
          </Label.Root>
          <Input.Root hasError={!!lastNameError}>
            <Input.Wrapper>
              {showIcon && <Input.Icon as={RiUserLine} />}
              <Input.Input
                id={lastNameId}
                type="text"
                placeholder={lastNamePlaceholder}
                value={lastNameValue}
                onChange={onLastNameChange}
                disabled={disabled}
                autoComplete="family-name"
              />
            </Input.Wrapper>
          </Input.Root>
          {lastNameError && <p className="text-paragraph-xs text-error-base">{lastNameError}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={fieldRow()}>
      <Label.Root htmlFor={id} disabled={disabled}>
        {label} {required && <Label.Asterisk />}
      </Label.Root>
      <Input.Root hasError={!!error}>
        <Input.Wrapper>
          {showIcon && <Input.Icon as={RiUserLine} />}
          <Input.Input id={id} type="text" placeholder={placeholder} value={value} onChange={onChange} disabled={disabled} autoComplete="name" />
        </Input.Wrapper>
      </Input.Root>
      {error && <p className="text-paragraph-xs text-error-base">{error}</p>}
    </div>
  );
}
SignUpCardNameField.displayName = "SignUpCard.NameField";

// ─── Part: EmailField ────────────────────────────────────────────────────────

export interface SignUpCardEmailFieldProps {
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

function SignUpCardEmailField({
  id = "suc-email",
  label = "Email Address",
  placeholder = "hello@example.com",
  showIcon = false,
  value,
  onChange,
  error,
  disabled,
  required,
}: SignUpCardEmailFieldProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { fieldRow } = signUpCardVariants(variants);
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
SignUpCardEmailField.displayName = "SignUpCard.EmailField";

// ─── Part: PasswordField ─────────────────────────────────────────────────────

export interface SignUpCardPasswordFieldProps {
  id?: string;
  label?: string;
  placeholder?: string;
  showIcon?: boolean;
  showPassword: boolean;
  onToggleShowPassword: () => void;
  showClearButton?: boolean;
  onClear?: () => void;
  capsLockOn?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

function SignUpCardPasswordField({
  id = "suc-password",
  label = "Password",
  placeholder = "••••••••••",
  showIcon = false,
  showPassword,
  onToggleShowPassword,
  showClearButton = false,
  onClear,
  capsLockOn: _capsLockOn = false,
  value,
  onChange,
  error,
  disabled,
  required,
}: SignUpCardPasswordFieldProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { fieldRow, passwordActions } = signUpCardVariants(variants);
  return (
    <div className={fieldRow()}>
      <div className={passwordActions({ class: "justify-between" })}>
        <Label.Root htmlFor={id} disabled={disabled}>
          {label} {required && <Label.Asterisk />}
        </Label.Root>
        {showClearButton && (
          <button
            type="button"
            onClick={onClear}
            disabled={disabled}
            className="text-label-xs text-muted-foreground hover:text-foreground disabled:text-foreground-disabled transition-colors"
          >
            Clear
          </button>
        )}
      </div>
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
SignUpCardPasswordField.displayName = "SignUpCard.PasswordField";

// ─── Part: PasswordHint ──────────────────────────────────────────────────────

export interface SignUpCardPasswordHintProps {
  hint?: string;
  className?: string;
}

function SignUpCardPasswordHint({ hint = "Must contain 1 uppercase letter, 1 number, min. 8 characters.", className }: SignUpCardPasswordHintProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { passwordHint } = signUpCardVariants(variants);
  return (
    <div className={passwordHint({ class: className })}>
      <RiInformationFill className="text-foreground-soft mt-0.5 size-4 shrink-0" />
      <span>{hint}</span>
    </div>
  );
}
SignUpCardPasswordHint.displayName = "SignUpCard.PasswordHint";

// ─── Part: PasswordStrength ──────────────────────────────────────────────────

export interface SignUpCardPasswordStrengthProps {
  strength: PasswordStrength;
  className?: string;
}

function SignUpCardPasswordStrength({ strength, className }: SignUpCardPasswordStrengthProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { passwordStrengthRow, passwordStrengthBar, passwordStrengthLabel } = signUpCardVariants(variants);
  const cfg = STRENGTH_CONFIG[strength];

  return (
    <div className={passwordStrengthRow({ class: className })}>
      <div className={passwordStrengthBar()}>
        {[1, 2, 3].map((i) => (
          <div key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300", i <= cfg.activeBars ? cfg.barClass : "bg-accent")} />
        ))}
      </div>
      <p className={passwordStrengthLabel({ class: cfg.labelClass })}>{cfg.label} password</p>
    </div>
  );
}
SignUpCardPasswordStrength.displayName = "SignUpCard.PasswordStrength";

// ─── Part: Submit ────────────────────────────────────────────────────────────

export interface SignUpCardSubmitProps {
  label?: string;
  pending?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

function SignUpCardSubmit({ label = "Create Account", pending = false, disabled = false, onClick, className }: SignUpCardSubmitProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { submit } = signUpCardVariants(variants);
  return (
    <FancyButton.Root variant="primary" size="medium" disabled={disabled || pending} onClick={onClick} className={submit({ class: className })} type="submit">
      {pending && <FancyButton.Icon as={RiLoaderLine} className="animate-spin" />}
      {label}
    </FancyButton.Root>
  );
}
SignUpCardSubmit.displayName = "SignUpCard.Submit";

// ─── Part: Error ─────────────────────────────────────────────────────────────

export interface SignUpCardErrorProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

function SignUpCardError({ message, actionLabel, onAction, className }: SignUpCardErrorProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { errorBanner, errorIcon, errorText, errorAction } = signUpCardVariants(variants);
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
SignUpCardError.displayName = "SignUpCard.Error";

// ─── Part: Success ────────────────────────────────────────────────────────────

export interface SignUpCardSuccessProps {
  message?: string;
  className?: string;
}

function SignUpCardSuccess({ message = "Account created successfully!", className }: SignUpCardSuccessProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { successBanner, successIcon, successText } = signUpCardVariants(variants);
  return (
    <div role="status" className={successBanner({ class: className })}>
      <RiShieldCheckLine className={successIcon()} />
      <span className={successText()}>{message}</span>
    </div>
  );
}
SignUpCardSuccess.displayName = "SignUpCard.Success";

// ─── Part: RateLimit ─────────────────────────────────────────────────────────

export interface SignUpCardRateLimitProps {
  expiresAt: Date;
  label?: string;
  className?: string;
}

function SignUpCardRateLimit({ expiresAt, label = "Too many attempts. Try again in", className }: SignUpCardRateLimitProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { rateLimitText, errorBanner, errorIcon, errorText } = signUpCardVariants(variants);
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
SignUpCardRateLimit.displayName = "SignUpCard.RateLimit";

// ─── Part: Footer (switch-link variant) ─────────────────────────────────────

export interface SignUpCardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  promptText?: string;
  ctaLabel?: string;
  onCta?: () => void;
}

function SignUpCardFooter({ promptText = "Already have an account?", ctaLabel = "Login", onCta, className, children, ...rest }: SignUpCardFooterProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { footer } = signUpCardVariants(variants);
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
SignUpCardFooter.displayName = "SignUpCard.Footer";

// ─── Part: TosFooter ─────────────────────────────────────────────────────────

export interface SignUpCardTosFooterProps {
  appName?: string;
  promptText?: string;
  tosLinkLabel?: string;
  onTosClick?: () => void;
  className?: string;
}

function SignUpCardTosFooter({ appName, promptText, tosLinkLabel = "Terms of Service", onTosClick, className }: SignUpCardTosFooterProps) {
  const { variants } = React.useContext(SignUpCardContext);
  const { tosFooter } = signUpCardVariants(variants);

  const baseText =
    promptText ?? (appName ? `By clicking Create Account, you agree to accept ${appName}'s` : "By clicking Create Account, you agree to accept our");

  return (
    <div className={tosFooter({ class: className })}>
      {baseText}
      <span className="inline-block pt-1 align-baseline">
        <LinkButton.Root variant="black" size="medium" underline onClick={onTosClick} className="px-1">
          {tosLinkLabel}
        </LinkButton.Root>
      </span>
    </div>
  );
}
SignUpCardTosFooter.displayName = "SignUpCard.TosFooter";

// ─── Controlled SignUpCard (full compound usage) ─────────────────────────────

export interface SignUpCardProps {
  // Layout
  surface?: "flat" | "carded";
  headerVariant?: "logo" | "icon-badge";
  logoSrc?: string;
  logoAlt?: string;
  headerIcon?: React.ReactNode;
  nameLayout?: NameLayout;
  footerVariant?: FooterVariant;
  // Copy
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  appName?: string;
  tosLinkLabel?: string;
  footerPromptText?: string;
  footerCtaLabel?: string;
  // Social
  providers?: SocialProvider[];
  socialLayout?: SocialLayout;
  socialPosition?: SocialPosition;
  // Field options
  showInputIcons?: boolean;
  passwordHint?: string;
  showPasswordClear?: boolean;
  // Controlled state
  pending?: boolean;
  formError?: string;
  nameError?: string;
  firstNameError?: string;
  lastNameError?: string;
  emailError?: string;
  passwordError?: string;
  errorAction?: { label: string; onAction: () => void };
  rateLimitExpiresAt?: Date;
  successMessage?: string;
  disabled?: boolean;
  oauthPending?: SocialProvider | null;
  passwordStrength?: PasswordStrength;
  // Callbacks
  onSubmit?: (payload: SignUpCardSubmitPayload) => void;
  onOAuthProvider?: (provider: SocialProvider) => void;
  onFooterCta?: () => void;
  onTosClick?: () => void;
  className?: string;
}

function SignUpCardComposed({
  surface = "flat",
  headerVariant = "logo",
  logoSrc = "https://alignui.com/images/logo/phoenix.svg",
  logoAlt = "",
  headerIcon,
  nameLayout = "single",
  footerVariant = "switch-link",
  title = "Create an account",
  subtitle = "Please enter your details to register.",
  submitLabel = "Create Account",
  appName,
  tosLinkLabel = "Terms of Service",
  footerPromptText = "Already have an account?",
  footerCtaLabel = "Login",
  providers = [],
  socialLayout = "horizontal-grid",
  socialPosition = "after-fields",
  showInputIcons = false,
  passwordHint,
  showPasswordClear = false,
  pending = false,
  formError,
  nameError,
  firstNameError,
  lastNameError,
  emailError,
  passwordError,
  errorAction,
  rateLimitExpiresAt,
  successMessage,
  disabled = false,
  oauthPending,
  passwordStrength,
  onSubmit,
  onOAuthProvider,
  onFooterCta,
  onTosClick,
  className,
}: SignUpCardProps) {
  const [name, setName] = React.useState("");
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const { showPassword, toggleShowPassword, capsLockOn } = useSignUpCard();

  const isRateLimited = !!rateLimitExpiresAt;
  const isSuccess = !!successMessage;
  const isFieldsDisabled = disabled || pending || isRateLimited || isSuccess;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pending && !isRateLimited && !disabled && !isSuccess) {
      onSubmit?.({ name, firstName, lastName, email, password });
    }
  };

  const handleClearPassword = () => setPassword("");

  const hasSocial = providers.length > 0;

  return (
    <SignUpCardRoot surface={surface} disabled={disabled} className={className}>
      <form onSubmit={handleSubmit} className="contents">
        {/* Header */}
        <SignUpCardHeader>
          {headerVariant === "logo" ? <SignUpCardLogoBadge src={logoSrc} alt={logoAlt} /> : <SignUpCardIconBadge icon={headerIcon ?? <RiUserAddFill />} />}
          <SignUpCardHeaderCopy title={title} subtitle={subtitle} />
        </SignUpCardHeader>

        {/* Social before fields */}
        {hasSocial && socialPosition === "before-fields" && (
          <>
            <SignUpCardSocial providers={providers} layout={socialLayout} oauthPending={oauthPending} onOAuthProvider={onOAuthProvider} />
            <SignUpCardDivider />
          </>
        )}

        {/* Fields */}
        <SignUpCardFields>
          <SignUpCardNameField
            layout={nameLayout}
            showIcon={showInputIcons}
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={nameError}
            firstNameValue={firstName}
            onFirstNameChange={(e) => setFirstName(e.target.value)}
            firstNameError={firstNameError}
            lastNameValue={lastName}
            onLastNameChange={(e) => setLastName(e.target.value)}
            lastNameError={lastNameError}
            disabled={isFieldsDisabled}
            required
          />
          <SignUpCardEmailField
            showIcon={showInputIcons}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError}
            disabled={isFieldsDisabled}
            required
          />
          <div className="flex flex-col gap-1.5">
            <SignUpCardPasswordField
              showIcon={showInputIcons}
              showPassword={showPassword}
              onToggleShowPassword={toggleShowPassword}
              showClearButton={showPasswordClear}
              onClear={handleClearPassword}
              capsLockOn={capsLockOn}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passwordError}
              disabled={isFieldsDisabled}
              required
            />
            {passwordStrength && !passwordError && <SignUpCardPasswordStrength strength={passwordStrength} />}
            {passwordHint && !passwordError && !passwordStrength && <SignUpCardPasswordHint hint={passwordHint} />}
          </div>
        </SignUpCardFields>

        {/* Rate limit banner (overrides submit) */}
        {isRateLimited && rateLimitExpiresAt && <SignUpCardRateLimit expiresAt={rateLimitExpiresAt} />}

        {/* Success banner */}
        {isSuccess && <SignUpCardSuccess message={successMessage} />}

        {/* Form error */}
        {formError && !isRateLimited && !isSuccess && <SignUpCardError message={formError} actionLabel={errorAction?.label} onAction={errorAction?.onAction} />}

        {/* Submit */}
        {!isSuccess && <SignUpCardSubmit label={submitLabel} pending={pending} disabled={disabled || isRateLimited} />}

        {/* Social after fields */}
        {hasSocial && socialPosition === "after-fields" && (
          <>
            <SignUpCardDivider />
            <SignUpCardSocial providers={providers} layout={socialLayout} oauthPending={oauthPending} onOAuthProvider={onOAuthProvider} />
          </>
        )}

        {/* Footer */}
        {footerVariant === "switch-link" ? (
          <SignUpCardFooter promptText={footerPromptText} ctaLabel={footerCtaLabel} onCta={onFooterCta} />
        ) : (
          <SignUpCardTosFooter appName={appName} tosLinkLabel={tosLinkLabel} onTosClick={onTosClick} />
        )}
      </form>
    </SignUpCardRoot>
  );
}
SignUpCardComposed.displayName = "SignUpCard";

// ─── Presets ──────────────────────────────────────────────────────────────────

// Presets reproduce the old "N looks" via thin named compositions — NO duplicated markup.

/** Classic: logo header, split name, social after fields (2-col), switch-link footer.
 *  Reproduces auth-card-01 look. */
function PresetClassic(props: Omit<SignUpCardProps, "headerVariant" | "nameLayout" | "socialPosition">) {
  return (
    <SignUpCardComposed
      headerVariant="logo"
      nameLayout="split"
      socialPosition="after-fields"
      socialLayout="horizontal-grid"
      providers={props.providers ?? ["google", "apple"]}
      {...props}
    />
  );
}
PresetClassic.displayName = "SignUpCard.Presets.Classic";

/** SocialFirst: logo header, single name field, social before fields (vertical), switch-link footer.
 *  Reproduces auth-card-02 look. */
function PresetSocialFirst(props: Omit<SignUpCardProps, "headerVariant" | "nameLayout" | "socialPosition" | "socialLayout">) {
  return (
    <SignUpCardComposed
      headerVariant="logo"
      nameLayout="single"
      socialPosition="before-fields"
      socialLayout="vertical"
      providers={props.providers ?? ["google", "apple"]}
      {...props}
    />
  );
}
PresetSocialFirst.displayName = "SignUpCard.Presets.SocialFirst";

/** WithHint: icon-badge header, single name + input icons, password hint, no social, ToS footer.
 *  Reproduces auth-card-06 look. */
function PresetWithHint(props: Omit<SignUpCardProps, "headerVariant" | "footerVariant" | "showInputIcons" | "passwordHint" | "providers">) {
  return (
    <SignUpCardComposed
      headerVariant="icon-badge"
      footerVariant="tos"
      showInputIcons
      passwordHint="Must contain 1 uppercase letter, 1 number, min. 8 characters."
      providers={[]}
      {...props}
    />
  );
}
PresetWithHint.displayName = "SignUpCard.Presets.WithHint";

/** WithStrength: logo header, split name, password strength meter, social icon-grid, switch-link footer. */
function PresetWithStrength(props: Omit<SignUpCardProps, "nameLayout" | "showPasswordClear">) {
  return (
    <SignUpCardComposed
      nameLayout="split"
      showPasswordClear
      passwordStrength={props.passwordStrength ?? "fair"}
      providers={props.providers ?? ["google", "apple", "github"]}
      socialLayout={props.socialLayout ?? "icon-grid"}
      socialPosition={props.socialPosition ?? "before-fields"}
      {...props}
    />
  );
}
PresetWithStrength.displayName = "SignUpCard.Presets.WithStrength";

const Presets = {
  Classic: PresetClassic,
  SocialFirst: PresetSocialFirst,
  WithHint: PresetWithHint,
  WithStrength: PresetWithStrength,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  SignUpCardRoot as Root,
  SignUpCardHeader as Header,
  SignUpCardLogoBadge as LogoBadge,
  SignUpCardIconBadge as IconBadge,
  SignUpCardHeaderCopy as HeaderCopy,
  SignUpCardSocial as Social,
  SignUpCardDivider as Divider,
  SignUpCardFields as Fields,
  SignUpCardNameField as NameField,
  SignUpCardEmailField as EmailField,
  SignUpCardPasswordField as PasswordField,
  SignUpCardPasswordHint as PasswordHint,
  SignUpCardPasswordStrength as PasswordStrength,
  SignUpCardSubmit as Submit,
  SignUpCardError as Error,
  SignUpCardSuccess as Success,
  SignUpCardRateLimit as RateLimit,
  SignUpCardFooter as Footer,
  SignUpCardTosFooter as TosFooter,
  SignUpCardComposed as SignUpCard,
  Presets,
  useSignUpCard,
};

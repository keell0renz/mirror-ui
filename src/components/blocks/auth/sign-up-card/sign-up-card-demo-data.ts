// Demo fixture data for SignUpCard showcase — co-located per convention.
// These are static values only; all async behavior is simulated in the demo page.

import type { PasswordStrength, SocialProvider } from "./sign-up-card";

export const DEMO_PROVIDERS_2: SocialProvider[] = ["google", "apple"];
export const DEMO_PROVIDERS_3: SocialProvider[] = ["google", "apple", "github"];

export const DEMO_RATE_LIMIT_DATE = () => new Date(Date.now() + 2 * 60 * 1000); // 2 minutes from now

export const DEMO_STATES = [
  "idle",
  "pending",
  "name-error",
  "email-error",
  "password-error",
  "form-error",
  "email-exists",
  "oauth-pending",
  "password-strength-weak",
  "password-strength-fair",
  "password-strength-strong",
  "rate-limited",
  "success",
  "disabled",
] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  idle: "Idle",
  pending: "Pending (submitting)",
  "name-error": "Name field error",
  "email-error": "Email field error",
  "password-error": "Password field error",
  "form-error": "Form error (generic)",
  "email-exists": "Email already exists (CTA)",
  "oauth-pending": "OAuth pending",
  "password-strength-weak": "Password strength — Weak",
  "password-strength-fair": "Password strength — Fair",
  "password-strength-strong": "Password strength — Strong",
  "rate-limited": "Rate limited (countdown)",
  success: "Success",
  disabled: "Disabled",
};

export const DEMO_PASSWORD_STRENGTH_MAP: Partial<Record<DemoState, PasswordStrength>> = {
  "password-strength-weak": "weak",
  "password-strength-fair": "fair",
  "password-strength-strong": "strong",
};

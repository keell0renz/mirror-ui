// Demo fixture data for LoginCard showcase — co-located per convention.
// These are static values only; all async behavior is simulated in the demo page.

import type { SocialProvider } from "./login-card";

export const DEMO_PROVIDERS_2: SocialProvider[] = ["google", "apple"];
export const DEMO_PROVIDERS_3: SocialProvider[] = ["google", "apple", "github"];

export const DEMO_RATE_LIMIT_DATE = () => new Date(Date.now() + 2 * 60 * 1000); // 2 minutes from now

export const DEMO_STATES = [
  "idle",
  "pending",
  "email-error",
  "password-error",
  "form-error",
  "oauth-pending",
  "unverified-email",
  "rate-limited",
  "success",
  "disabled",
] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  idle: "Idle",
  pending: "Pending (submitting)",
  "email-error": "Email field error",
  "password-error": "Password field error",
  "form-error": "Form error (invalid creds)",
  "oauth-pending": "OAuth pending",
  "unverified-email": "Unverified email (CTA)",
  "rate-limited": "Rate limited (countdown)",
  success: "Success",
  disabled: "Disabled",
};

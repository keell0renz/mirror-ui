// Demo fixture data for SetNewPasswordCard showcase — co-located per convention.
// These are static values only; all async behavior is simulated in the demo page.

import type { PasswordStrength } from "./set-new-password-card";

export const DEMO_STATES = [
  "idle",
  "pending",
  "new-password-error",
  "confirm-mismatch-error",
  "strength-weak",
  "strength-fair",
  "strength-strong",
  "form-error",
  "token-expired",
  "success",
  "disabled",
] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  idle: "Idle",
  pending: "Pending (submitting)",
  "new-password-error": "New password field error",
  "confirm-mismatch-error": "Confirm password mismatch",
  "strength-weak": "Strength meter — Weak",
  "strength-fair": "Strength meter — Fair",
  "strength-strong": "Strength meter — Strong",
  "form-error": "Form error (generic)",
  "token-expired": "Token expired (CTA)",
  success: "Success (sign-in CTA)",
  disabled: "Disabled",
};

export const DEMO_STRENGTH_MAP: Partial<Record<DemoState, PasswordStrength>> = {
  "strength-weak": "weak",
  "strength-fair": "fair",
  "strength-strong": "strong",
};

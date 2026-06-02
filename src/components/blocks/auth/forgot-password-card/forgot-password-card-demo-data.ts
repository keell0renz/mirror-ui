// Demo fixture data for ForgotPasswordCard showcase — co-located per convention.
// These are static values only; all async behavior is simulated in the demo page.

export const DEMO_RATE_LIMIT_DATE = () => new Date(Date.now() + 2 * 60 * 1000); // 2 minutes from now

export const DEMO_SENT_EMAIL = "hello@example.com";

export const DEMO_STATES = ["idle", "pending", "email-error", "form-error", "rate-limited", "sent", "resend-pending", "disabled"] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  idle: "Idle",
  pending: "Pending (submitting)",
  "email-error": "Email field error",
  "form-error": "Form error (no account)",
  "rate-limited": "Rate limited (countdown)",
  sent: "Sent / Success (check inbox)",
  "resend-pending": "Resend pending",
  disabled: "Disabled",
};

// Demo fixture data for OtpVerificationCard showcase — co-located per convention.
// These are static values only; all async behavior is simulated in the demo page.

export const DEMO_SENT_TO_EMAIL = "arthur@alignui.com";
export const DEMO_SENT_TO_PHONE = "+1 (555) 000-1234";

/** Returns a Date 2 minutes from now — used for rate-limit and expiry demos. */
export const DEMO_RATE_LIMIT_DATE = () => new Date(Date.now() + 2 * 60 * 1000);

/** Returns a Date 5 minutes from now — used for expiry countdown demo. */
export const DEMO_EXPIRY_DATE = () => new Date(Date.now() + 5 * 60 * 1000);

export const DEMO_STATES = [
  "idle",
  "filling",
  "complete",
  "pending",
  "code-error",
  "form-error",
  "expired",
  "resend-cooldown",
  "resend-pending",
  "resend-success",
  "rate-limited",
  "success",
  "disabled",
] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  idle: "Idle",
  filling: "Filling (partial code)",
  complete: "Complete (all digits)",
  pending: "Pending (submitting)",
  "code-error": "Code error (cells red, auto-clear)",
  "form-error": "Form error",
  expired: "Expired",
  "resend-cooldown": "Resend cooldown",
  "resend-pending": "Resend pending",
  "resend-success": "Resend success",
  "rate-limited": "Rate limited (countdown)",
  success: "Success (verified)",
  disabled: "Disabled",
};

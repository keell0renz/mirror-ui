// Demo fixture data for InlineAlert showcase — co-located per convention.
// Static values only; interactive dismiss state is managed in the demo page.

import type { InlineAlertTone } from "./inline-alert";

export type InlineAlertVariant = "filled" | "lighter" | "stroke";

export const DEMO_TONES: InlineAlertTone[] = ["info", "success", "warning", "error", "feature"];

export const DEMO_VARIANTS: InlineAlertVariant[] = ["filled", "lighter", "stroke"];

export const DEMO_TONE_LABELS: Record<InlineAlertTone, string> = {
  info: "Info",
  success: "Success",
  warning: "Warning",
  error: "Error",
  feature: "Feature",
};

export const DEMO_VARIANT_LABELS: Record<InlineAlertVariant, string> = {
  filled: "Filled",
  lighter: "Lighter",
  stroke: "Stroke",
};

// ── State matrix ──────────────────────────────────────────────────────────────

export const DEMO_STATES = ["default", "with-title", "with-actions", "dismissible", "dismissed", "size-sm", "no-icon"] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  default: "Default",
  "with-title": "With title",
  "with-actions": "With actions",
  dismissible: "Dismissible (hover)",
  dismissed: "Dismissed",
  "size-sm": "Size sm",
  "no-icon": "No icon",
};

// ── Sample copy per tone ──────────────────────────────────────────────────────

export const DEMO_MESSAGES: Record<InlineAlertTone, string> = {
  info: "Your session will expire in 10 minutes. Save your work to avoid losing changes.",
  success: "Changes saved successfully. Your data has been updated across all regions.",
  warning: "Your API quota is at 90%. Requests will be throttled if the limit is reached.",
  error: "Failed to submit the form. Check the fields below and try again.",
  feature: "Early access: AI-assisted classification is now available in your workspace.",
};

export const DEMO_TITLES: Record<InlineAlertTone, string> = {
  info: "Session expiring soon",
  success: "Changes saved",
  warning: "Quota almost full",
  error: "Submission failed",
  feature: "New feature available",
};

export const DEMO_ACTION_LABELS: Record<InlineAlertTone, string> = {
  info: "Extend session",
  success: "View history",
  warning: "Upgrade plan",
  error: "Review errors",
  feature: "Try it now",
};

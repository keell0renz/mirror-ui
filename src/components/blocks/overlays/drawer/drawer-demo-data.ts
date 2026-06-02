// Demo fixture data for the unified Drawer showcase — co-located per convention.
// Covers the three use-cases the one Drawer now serves: Form, Detail, Navigation.

// ── Use-case picker ───────────────────────────────────────────────────────────

export const DRAWER_USECASES = ["form", "detail", "navigation"] as const;
export type DrawerUsecase = (typeof DRAWER_USECASES)[number];

export const DRAWER_USECASE_LABELS: Record<DrawerUsecase, string> = {
  form: "Form (create / edit / settings)",
  detail: "Detail (read-primary entity)",
  navigation: "Navigation (searchable help)",
};

// ── Shared state matrix ───────────────────────────────────────────────────────

export const DRAWER_STATES = ["idle", "loading", "pending", "form-error", "dirty", "empty"] as const;
export type DrawerDemoState = (typeof DRAWER_STATES)[number];

export const DRAWER_STATE_LABELS: Record<DrawerDemoState, string> = {
  idle: "Idle (open)",
  loading: "Loading (skeleton / spinner)",
  pending: "Pending (submitting)",
  "form-error": "Form error banner",
  dirty: "Dirty / unsaved guard",
  empty: "Empty section",
};

// ── Detail fixtures ───────────────────────────────────────────────────────────

export const DEMO_CONTACT = {
  name: "Matthew Johnson",
  meta: "A-8486214",
  avatarSrc: "https://alignui.com/images/avatar/illustration/matthew.png",
  badges: [
    { label: "Verified", color: "success" as const },
    { label: "Premium", color: "feature" as const },
  ],
  infoRows: [
    { label: "Email Address", value: "matthew@alignui.com" },
    { label: "Phone number", value: "+1 548 485 62 16" },
  ],
};

export const DEMO_GOAL = {
  name: "Q4 2025 Revenue Goals",
  meta: "October 1 — December 31, 2025",
  metrics: [
    { label: "Lead Conversion Rate", value: "18.5%", delta: "+2.1%", trend: "up" as const, progress: 44, deltaLabel: "vs last week" },
    { label: "Sales Pipeline Progress", value: "65%", delta: "-2%", trend: "down" as const, progress: 72, deltaLabel: "vs last week" },
  ],
};

// ── Navigation fixtures ─────────────────────────────────────────────────────────

export const DEMO_STEPS = [{ label: "Two-Factor Authentication Issues" }, { label: "Incorrect Login Information" }];

export const DEMO_SUGGESTIONS = ["Generate monthly statement?", "Want to automate your bill payments?", "Looking to earn rewards with premium banking?"];

// ── Preset list ───────────────────────────────────────────────────────────────

export const DRAWER_PRESETS = [
  { key: "form", label: "Presets.Form" },
  { key: "detail", label: "Presets.Detail" },
  { key: "navigation", label: "Presets.Navigation" },
] as const;

export type DrawerPresetKey = (typeof DRAWER_PRESETS)[number]["key"];

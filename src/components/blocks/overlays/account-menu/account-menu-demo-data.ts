// Demo fixture data for AccountMenu showcase — co-located per convention.
// Static values only; all async behavior is simulated in the demo page.

import { RiFolderSettingsLine, RiLayoutGridLine, RiQuestionAnswerLine, RiSettings2Line, RiUserSettingsLine } from "@remixicon/react";

import type { AccountMenuGroup, AccountMenuIdentity, AccountMenuPlan } from "./account-menu";

// ─── Identities ───────────────────────────────────────────────────────────────

export const DEMO_IDENTITY_EMMA: AccountMenuIdentity = {
  name: "Emma Wright",
  email: "emma@alignui.com",
  avatarSrc: "https://alignui.com/images/avatar/illustration/emma.png",
  avatarColor: "sky",
  verified: true,
  badge: { label: "PRO", color: "red" },
};

export const DEMO_IDENTITY_RAVI: AccountMenuIdentity = {
  name: "Ravi Patel",
  email: "ravi@alignui.com",
  avatarColor: "purple",
};

export const DEMO_IDENTITY_JAMES: AccountMenuIdentity = {
  name: "James Brown",
  email: "james@alignui.com",
  avatarSrc: "https://alignui.com/images/avatar/illustration/james.png",
  verified: true,
  badge: { label: "PRO", color: "green" },
};

// ─── Plans ────────────────────────────────────────────────────────────────────

export const DEMO_PLAN_FREE: AccountMenuPlan = {
  label: "Free Plan",
  detail: "12,000 views",
  actionLabel: "Upgrade",
  onAction: () => undefined,
};

export const DEMO_PLAN_STORAGE: AccountMenuPlan = {
  label: "Account Storage",
  detail: "Your account has 2GB storage",
  actionLabel: "Manage",
  onAction: () => undefined,
};

// ─── Groups ───────────────────────────────────────────────────────────────────

export const DEMO_GROUPS_FULL: AccountMenuGroup[] = [
  {
    id: "account",
    items: [
      { id: "account-settings", label: "Account Settings", icon: RiUserSettingsLine, onSelect: () => undefined },
      { id: "integrations", label: "Integrations", icon: RiLayoutGridLine, onSelect: () => undefined },
      { id: "settings", label: "Settings", icon: RiSettings2Line, onSelect: () => undefined },
    ],
  },
  {
    id: "support",
    label: "SUPPORT",
    items: [
      { id: "guide", label: "Guide", icon: RiFolderSettingsLine, onSelect: () => undefined },
      { id: "help", label: "Help Center", icon: RiQuestionAnswerLine, onSelect: () => undefined },
    ],
  },
];

export const DEMO_GROUPS_MINIMAL: AccountMenuGroup[] = [
  {
    id: "account",
    items: [
      { id: "manage-account", label: "Manage Account", icon: RiUserSettingsLine, onSelect: () => undefined },
      { id: "switch-account", label: "Switch Account", icon: RiLayoutGridLine, onSelect: () => undefined },
    ],
  },
];

export const DEMO_GROUPS_WITH_DISABLED: AccountMenuGroup[] = [
  {
    id: "account",
    items: [
      { id: "settings", label: "Settings", icon: RiSettings2Line, onSelect: () => undefined },
      { id: "manage-account", label: "Manage Account", icon: RiUserSettingsLine, onSelect: () => undefined },
      { id: "automations", label: "Automations", icon: RiFolderSettingsLine, disabled: true, onSelect: () => undefined },
      { id: "install-app", label: "Install Dropbox App", iconSrc: "https://alignui.com/images/major-brands/dropbox-circle.svg", onSelect: () => undefined },
    ],
  },
];

// ─── States ───────────────────────────────────────────────────────────────────

export const DEMO_STATES = ["closed", "open", "loading-user", "item-disabled", "item-destructive"] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  closed: "Closed",
  open: "Open",
  "loading-user": "Loading user (skeleton)",
  "item-disabled": "Item disabled",
  "item-destructive": "Destructive item",
};

export const DEMO_GROUPS_FLAT = DEMO_GROUPS_MINIMAL;
export const DEMO_GROUPS_WITH_SUPPORT = DEMO_GROUPS_FULL;

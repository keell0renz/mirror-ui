// Demo fixture data for ActionMenu showcase — co-located per convention.
// Static values only; all async behavior is simulated in the demo page.

import {
  RiChatSmileLine,
  RiDeleteBinLine,
  RiFileLine,
  RiLayout5Line,
  RiLayoutGridLine,
  RiLogoutBoxRLine,
  RiQuestionAnswerLine,
  RiSettings2Line,
} from "@remixicon/react";

import type { ActionMenuGroupDef } from "./action-menu";

// ─── Groups ───────────────────────────────────────────────────────────────────

export const DEMO_GROUPS_FLAT: ActionMenuGroupDef[] = [
  {
    id: "main",
    items: [
      { id: "dashboard", label: "Dashboard", icon: RiLayout5Line, onSelect: () => undefined },
      { id: "messages", label: "Messages", icon: RiChatSmileLine, onSelect: () => undefined },
      { id: "settings", label: "Settings", icon: RiSettings2Line, onSelect: () => undefined },
      { id: "integrations", label: "Integrations", icon: RiLayoutGridLine, onSelect: () => undefined },
    ],
  },
];

export const DEMO_GROUPS_WITH_SUPPORT: ActionMenuGroupDef[] = [
  {
    id: "main",
    items: [
      { id: "dashboard", label: "Dashboard", icon: RiLayout5Line, onSelect: () => undefined },
      { id: "messages", label: "Messages", icon: RiChatSmileLine, onSelect: () => undefined },
      { id: "settings", label: "Settings", icon: RiSettings2Line, onSelect: () => undefined },
      { id: "integrations", label: "Integrations", icon: RiLayoutGridLine, onSelect: () => undefined },
    ],
  },
  {
    id: "support",
    label: "SUPPORT",
    items: [
      { id: "guide", label: "Guide", icon: RiFileLine, onSelect: () => undefined },
      { id: "help", label: "Help Center", icon: RiQuestionAnswerLine, onSelect: () => undefined },
    ],
  },
  {
    id: "danger",
    items: [{ id: "logout", label: "Logout", icon: RiLogoutBoxRLine, destructive: true, onSelect: () => undefined }],
  },
];

export const DEMO_GROUPS_WITH_SHORTCUTS: ActionMenuGroupDef[] = [
  {
    id: "main",
    items: [
      { id: "dashboard", label: "Dashboard", icon: RiLayout5Line, shortcut: ["⌘", "D"], onSelect: () => undefined },
      { id: "messages", label: "Messages", icon: RiChatSmileLine, shortcut: ["⌘", "M"], onSelect: () => undefined },
      { id: "settings", label: "Settings", icon: RiSettings2Line, shortcut: ["⌘", ","], onSelect: () => undefined },
    ],
  },
];

export const DEMO_GROUPS_WITH_DISABLED: ActionMenuGroupDef[] = [
  {
    id: "main",
    items: [
      { id: "dashboard", label: "Dashboard", icon: RiLayout5Line, onSelect: () => undefined },
      { id: "messages", label: "Messages", icon: RiChatSmileLine, disabled: true, onSelect: () => undefined },
      { id: "settings", label: "Settings", icon: RiSettings2Line, onSelect: () => undefined },
    ],
  },
  {
    id: "danger",
    items: [{ id: "delete", label: "Delete", icon: RiDeleteBinLine, destructive: true, onSelect: () => undefined }],
  },
];

export const DEMO_GROUPS_WITH_DESCRIPTION: ActionMenuGroupDef[] = [
  {
    id: "main",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        description: "See your activity at a glance",
        icon: RiLayout5Line,
        onSelect: () => undefined,
      },
      {
        id: "messages",
        label: "Messages",
        description: "Chat with your team",
        icon: RiChatSmileLine,
        onSelect: () => undefined,
      },
      {
        id: "settings",
        label: "Settings",
        description: "Configure your workspace",
        icon: RiSettings2Line,
        onSelect: () => undefined,
      },
    ],
  },
];

// ─── Checkbox groups ──────────────────────────────────────────────────────────

export type CheckboxGroupItem = {
  id: string;
  label: string;
  disabled?: boolean;
};

export type CheckboxGroup = {
  id: string;
  label: string;
  items: CheckboxGroupItem[];
};

export const DEMO_CHECKBOX_GROUPS: CheckboxGroup[] = [
  {
    id: "social",
    label: "Social Media",
    items: [
      { id: "google", label: "Google" },
      { id: "youtube", label: "YouTube" },
      { id: "instagram", label: "Instagram" },
      { id: "linkedin", label: "LinkedIn", disabled: true },
    ],
  },
  {
    id: "companies",
    label: "Companies",
    items: [
      { id: "apex", label: "Apex Tech" },
      { id: "synergy", label: "Synergy HR" },
    ],
  },
];

// ─── States ───────────────────────────────────────────────────────────────────

export const DEMO_STATES = [
  "closed",
  "open",
  "item-disabled",
  "item-destructive",
  "item-with-shortcut",
  "item-with-description",
  "submenu-open",
  "checked",
  "indeterminate",
] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  closed: "Closed",
  open: "Open",
  "item-disabled": "Item disabled",
  "item-destructive": "Destructive item",
  "item-with-shortcut": "Item with shortcut",
  "item-with-description": "Item with description",
  "submenu-open": "Submenu open",
  checked: "Checkbox checked",
  indeterminate: "Checkbox indeterminate",
};

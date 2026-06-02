// Demo fixture data for NotificationCenter showcase — co-located per convention.
// Static values only; all async/interaction behavior is simulated in the demo page.

import { RiChatSmileLine, RiFileAddLine, RiFocus2Line, RiFocus3Line, RiPieChartLine, RiUser2Line, RiUser6Line, RiVerifiedBadgeLine } from "@remixicon/react";

import type { NotificationItem, NotificationTone } from "./notification-center";

// ─── Demo states ─────────────────────────────────────────────────────────────

export const DEMO_STATES = ["idle", "open", "has-unread", "empty", "empty-unread-tab", "loading", "tab-unread", "dismissible", "tones"] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  idle: "Idle (closed, no dot)",
  open: "Open (populated)",
  "has-unread": "Closed (unread dot)",
  empty: "Open — empty list",
  "empty-unread-tab": "Open — empty unread tab",
  loading: "Item loading",
  "tab-unread": "Unread tab active",
  dismissible: "Dismissible items",
  tones: "Tone variants",
};

// ─── Base notification fixtures ───────────────────────────────────────────────

export const DEMO_ITEMS_RING: NotificationItem[] = [
  {
    id: "n-1",
    icon: RiUser6Line,
    tone: "information",
    iconVariant: "ring",
    title: "New Lead Generated",
    description: "John Smith submitted the web form",
    timestamp: "10 minutes ago",
    read: false,
  },
  {
    id: "n-2",
    icon: RiFocus2Line,
    tone: "away",
    iconVariant: "ring",
    title: "Campaign Milestone",
    description: "Black Friday campaign hit 150% target",
    timestamp: "3 days ago",
    read: true,
  },
  {
    id: "n-3",
    icon: RiChatSmileLine,
    tone: "feature",
    iconVariant: "ring",
    title: "Live Chat Interaction",
    description: "Customer started a live chat session",
    timestamp: "4 days ago",
    read: false,
  },
];

export const DEMO_ITEMS_FLAT: NotificationItem[] = [
  {
    id: "f-1",
    icon: RiPieChartLine,
    tone: "warning",
    iconVariant: "flat",
    title: "Performance Review Due",
    description: "5 team members need Q4 evaluation",
    timestamp: "15 minutes ago",
    read: false,
  },
  {
    id: "f-2",
    icon: RiFileAddLine,
    tone: "primary",
    iconVariant: "flat",
    title: "Onboarding Status",
    description: "New hire documentation pending for James",
    timestamp: "1 hour ago",
    read: false,
  },
];

export const DEMO_ITEMS_COMPACT: NotificationItem[] = [
  {
    id: "c-1",
    icon: RiUser2Line,
    tone: "information",
    iconVariant: "flat",
    title: "Your investment portfolio First Steps started.",
    timestamp: "1:27 PM",
    read: true,
  },
  {
    id: "c-2",
    icon: RiVerifiedBadgeLine,
    tone: "verified",
    iconVariant: "flat",
    title: "Your risk assessment Profile Setup started.",
    timestamp: "1:27 PM",
    read: true,
  },
  {
    id: "c-3",
    icon: RiFocus3Line,
    tone: "feature",
    iconVariant: "flat",
    title: "Your financial goals 2024 Planning started.",
    timestamp: "1:27 PM",
    read: true,
  },
];

export const DEMO_ITEMS_WITH_TAG: NotificationItem[] = [
  {
    id: "t-1",
    icon: RiFocus2Line,
    tone: "warning",
    iconVariant: "flat",
    tag: "Marketing",
    title: "There's a drop in campaign performance",
    description: "Critical drop in conversion rates affecting Q4 targets requires immediate review.",
    timestamp: "2 minutes ago",
    read: false,
    timestampPosition: "meta-row",
  },
];

// ─── Tone showcase items ──────────────────────────────────────────────────────

export const DEMO_TONES: NotificationTone[] = ["primary", "information", "success", "warning", "error", "away", "feature", "verified", "stable", "faded"];

export const DEMO_TONE_ITEMS: NotificationItem[] = DEMO_TONES.map((tone, i) => ({
  id: `tone-${i}`,
  icon: RiUser6Line,
  tone,
  iconVariant: "ring" as const,
  title: `${tone.charAt(0).toUpperCase() + tone.slice(1)} tone notification`,
  description: `This is how the ${tone} tone looks in a notification item.`,
  timestamp: "just now",
  read: i % 2 === 0,
}));

// ─── Unread count helpers ─────────────────────────────────────────────────────

export function countUnread(items: NotificationItem[]): number {
  return items.filter((n) => !n.read).length;
}

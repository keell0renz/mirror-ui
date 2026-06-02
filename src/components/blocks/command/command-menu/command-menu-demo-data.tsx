// Demo fixture data for CommandMenu showcase — co-located per convention.

import * as React from "react";

import * as Avatar from "@/components/ui/avatar";
import { RiBankCardLine, RiMoneyDollarBoxLine, RiPieChartLine, RiTimeLine } from "@remixicon/react";

import type { CommandFilter, CommandGroupData, CommandItemData, CommandQuickAction, CommandScope } from "./command-menu";

// ─── Avatar helpers ──────────────────────────────────────────────────────────

function PersonAvatar({ src, name, status = "online" }: { src: string; name: string; status?: "online" | "away" | "offline" | "busy" }) {
  return (
    <Avatar.Root size="20">
      <Avatar.Image src={src} alt={name} />
      <Avatar.Indicator>
        <Avatar.Status status={status} />
      </Avatar.Indicator>
    </Avatar.Root>
  );
}

// ─── Scopes ──────────────────────────────────────────────────────────────────

export const DEMO_SCOPES: CommandScope[] = [
  { value: "people", label: "People", count: 12 },
  { value: "files", label: "Files", count: 4 },
  { value: "emails", label: "Emails", count: 8 },
  { value: "actions", label: "Actions" },
];

// ─── Filters ─────────────────────────────────────────────────────────────────

export const DEMO_FILTERS: CommandFilter[] = [
  { value: "all", label: "All" },
  { value: "training", label: "Training" },
  { value: "interview", label: "Interview" },
  { value: "design", label: "Design task" },
  { value: "review", label: "Review" },
];

// ─── Quick Actions ────────────────────────────────────────────────────────────

export const DEMO_QUICK_ACTIONS: CommandQuickAction[] = [
  {
    id: "transfer",
    title: "Transfer",
    description: "Send Money",
    icon: RiTimeLine,
    iconBg: "bg-information-lighter",
    iconColor: "text-information-base",
  },
  {
    id: "pay",
    title: "Pay",
    description: "Bills & Payments",
    icon: RiMoneyDollarBoxLine,
    iconBg: "bg-feature-lighter",
    iconColor: "text-feature-base",
  },
  {
    id: "invest",
    title: "Invest",
    description: "Grow Wealth",
    icon: RiPieChartLine,
    iconBg: "bg-success-lighter",
    iconColor: "text-success-base",
  },
  {
    id: "cards",
    title: "Cards",
    description: "Manage Cards",
    icon: RiBankCardLine,
    iconBg: "bg-warning-lighter",
    iconColor: "text-warning-base",
  },
];

// ─── Groups with items ────────────────────────────────────────────────────────

export const DEMO_RECENT_ITEMS: CommandItemData[] = [
  {
    id: "james-brown",
    label: "James Brown",
    description: "@james",
    inlineHandle: true,
    icon: <PersonAvatar src="https://alignui.com/images/avatar/illustration/james.png" name="James Brown" />,
    iconVariant: "avatar",
    groupId: "history",
  },
  {
    id: "sophia-williams",
    label: "Sophia Williams",
    description: "@sophia",
    inlineHandle: true,
    icon: <PersonAvatar src="https://alignui.com/images/avatar/illustration/sophia.png" name="Sophia Williams" />,
    iconVariant: "avatar",
    groupId: "history",
  },
];

export const DEMO_RESULT_ITEMS: CommandItemData[] = [
  {
    id: "matthew-johnson",
    label: "Matthew Johnson",
    description: "@matthew",
    inlineHandle: true,
    icon: <PersonAvatar src="https://alignui.com/images/avatar/illustration/matthew.png" name="Matthew Johnson" />,
    iconVariant: "avatar",
    groupId: "results",
  },
  {
    id: "laura-perez",
    label: "Laura Perez",
    description: "@laura",
    inlineHandle: true,
    icon: <PersonAvatar src="https://alignui.com/images/avatar/illustration/laura.png" name="Laura Perez" />,
    iconVariant: "avatar",
    groupId: "results",
  },
  {
    id: "wei-chen",
    label: "Wei Chen",
    description: "@wei",
    inlineHandle: true,
    icon: <PersonAvatar src="https://alignui.com/images/avatar/illustration/wei.png" name="Wei Chen" />,
    iconVariant: "avatar",
    groupId: "results",
  },
  {
    id: "lena-muller",
    label: "Lena Müller",
    description: "@lena",
    inlineHandle: true,
    icon: <PersonAvatar src="https://alignui.com/images/avatar/illustration/lena.png" name="Lena Müller" status="away" />,
    iconVariant: "avatar",
    groupId: "results",
  },
];

export const DEMO_GROUPS: CommandGroupData[] = [
  { id: "history", label: "History", items: DEMO_RECENT_ITEMS },
  { id: "results", label: "Results (4)", items: DEMO_RESULT_ITEMS },
];

export const DEMO_FINANCE_GROUPS: CommandGroupData[] = [
  {
    id: "recent",
    label: "Recent activity",
    items: [
      { id: "netflix", label: "Netflix Subscription", description: "2 hours ago", badge: "$15.99", badgeColor: "red" },
      { id: "salary", label: "Salary Deposit", description: "1 day ago", badge: "$3,450.00", badgeColor: "green" },
      { id: "investment", label: "Investment Transfer", description: "2 days ago", badge: "$500.00", badgeColor: "gray" },
    ],
  },
  {
    id: "services",
    label: "Financial services",
    items: [
      {
        id: "wealth",
        label: "Wealth Management",
        description: "Investment portfolios & advisory",
        badge: "Premium",
        badgeColor: "purple",
      },
      { id: "joint", label: "Joint Accounts", description: "Family & business accounts" },
      { id: "loans", label: "Loans", description: "Personal & business loans" },
      { id: "payroll", label: "Payroll", description: "Employee payroll & benefits" },
    ],
  },
];

// ─── States ───────────────────────────────────────────────────────────────────

export const DEMO_STATES = [
  "closed",
  "open-empty",
  "query-active",
  "loading",
  "results",
  "no-results",
  "scope-active",
  "filter-active",
  "quick-action",
  "keyboard-active",
  "disabled-item",
] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  closed: "Closed",
  "open-empty": "Open — empty (recents)",
  "query-active": "Query active",
  loading: "Loading (skeleton)",
  results: "Results",
  "no-results": "No results (EmptyState)",
  "scope-active": "Scope active",
  "filter-active": "Filter active",
  "quick-action": "Quick actions grid",
  "keyboard-active": "Keyboard active item",
  "disabled-item": "Disabled item",
};

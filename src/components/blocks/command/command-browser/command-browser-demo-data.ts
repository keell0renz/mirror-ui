// Demo fixture data for CommandBrowser showcase — co-located per convention.

import type { BentoColumn, BrowserListGroup, DetailField, SidebarItemData } from "./command-browser";
import {
  RiBookletLine,
  RiDashboardLine,
  RiFocus3Line,
  RiGiftLine,
  RiGitForkLine,
  RiGlobalLine,
  RiHandHeartLine,
  RiLayoutGridLine,
  RiLineChartLine,
  RiMailLine,
  RiMap2Line,
  RiPieChartLine,
  RiStarSmileLine,
  RiSuitcaseLine,
} from "@remixicon/react";
import * as React from "react";

// ─── Sidebar items (icon-based, command-menu-05 look) ────────────────────────

export const DEMO_SIDEBAR_ICON_ITEMS: SidebarItemData[] = [
  { value: "analytics", label: "Analytics", icon: React.createElement(RiLineChartLine, { className: "size-5" }) },
  { value: "categories", label: "Categories", icon: React.createElement(RiLayoutGridLine, { className: "size-5" }) },
  { value: "dashboards", label: "Dashboards", icon: React.createElement(RiDashboardLine, { className: "size-5" }) },
  { value: "workflows", label: "Workflows", icon: React.createElement(RiGitForkLine, { className: "size-5" }) },
];

// ─── Sidebar items (avatar-based, command-menu-08 look) ──────────────────────

export const DEMO_SIDEBAR_AVATAR_ITEMS: SidebarItemData[] = [
  {
    value: "james-brown",
    label: "James Brown",
    avatarSrc: "https://alignui.com/images/avatar/memoji/james.png",
    avatarColor: "gray",
  },
  {
    value: "sophia-williams",
    label: "Sophia Williams",
    avatarSrc: "https://alignui.com/images/avatar/memoji/sophia.png",
    avatarColor: "yellow",
  },
  {
    value: "arthur-taylor",
    label: "Arthur Taylor",
    avatarSrc: "https://alignui.com/images/avatar/memoji/arthur.png",
    avatarColor: "blue",
  },
  {
    value: "emma-wright",
    label: "Emma Wright",
    avatarSrc: "https://alignui.com/images/avatar/memoji/emma.png",
    avatarColor: "sky",
  },
  {
    value: "matthew-johnson",
    label: "Matthew Johnson",
    avatarSrc: "https://alignui.com/images/avatar/memoji/matthew.png",
    avatarColor: "purple",
  },
  {
    value: "laura-perez",
    label: "Laura Perez",
    avatarSrc: "https://alignui.com/images/avatar/memoji/laura.png",
    avatarColor: "red",
  },
];

// ─── Detail map for avatar items ─────────────────────────────────────────────

export const DEMO_DETAIL_MAP: Record<
  string,
  { name: string; role: string; avatarSrc: string; avatarColor: SidebarItemData["avatarColor"]; fields: DetailField[] }
> = {
  "james-brown": {
    name: "James Brown",
    role: "Product Designer",
    avatarSrc: "https://alignui.com/images/avatar/memoji/james.png",
    avatarColor: "gray",
    fields: [
      { key: "location", label: "Location", value: "London, UK", icon: React.createElement(RiMap2Line, { className: "text-muted-foreground size-5" }) },
      {
        key: "specialty",
        label: "Specialty",
        value: "UI/UX, Product Design",
        icon: React.createElement(RiSuitcaseLine, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "email",
        label: "Email Address",
        value: "james@alignui.com",
        icon: React.createElement(RiMailLine, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "languages",
        label: "Languages",
        value: "English, French",
        icon: React.createElement(RiGlobalLine, { className: "text-muted-foreground size-5" }),
      },
    ],
  },
  "sophia-williams": {
    name: "Sophia Williams",
    role: "Marketing Manager",
    avatarSrc: "https://alignui.com/images/avatar/memoji/sophia.png",
    avatarColor: "yellow",
    fields: [
      { key: "location", label: "Location", value: "Berlin, Germany", icon: React.createElement(RiMap2Line, { className: "text-muted-foreground size-5" }) },
      {
        key: "specialty",
        label: "Specialty",
        value: "Marketing, SEO, Team Leader",
        icon: React.createElement(RiSuitcaseLine, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "email",
        label: "Email Address",
        value: "sophia@alignui.com",
        icon: React.createElement(RiMailLine, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "languages",
        label: "Languages",
        value: "English, German, Spanish",
        icon: React.createElement(RiGlobalLine, { className: "text-muted-foreground size-5" }),
      },
    ],
  },
  "arthur-taylor": {
    name: "Arthur Taylor",
    role: "Frontend Developer",
    avatarSrc: "https://alignui.com/images/avatar/memoji/arthur.png",
    avatarColor: "blue",
    fields: [
      { key: "location", label: "Location", value: "Paris, France", icon: React.createElement(RiMap2Line, { className: "text-muted-foreground size-5" }) },
      {
        key: "specialty",
        label: "Specialty",
        value: "React, TypeScript, UI",
        icon: React.createElement(RiSuitcaseLine, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "email",
        label: "Email Address",
        value: "arthur@alignui.com",
        icon: React.createElement(RiMailLine, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "languages",
        label: "Languages",
        value: "English, French",
        icon: React.createElement(RiGlobalLine, { className: "text-muted-foreground size-5" }),
      },
    ],
  },
  "emma-wright": {
    name: "Emma Wright",
    role: "Content Strategist",
    avatarSrc: "https://alignui.com/images/avatar/memoji/emma.png",
    avatarColor: "sky",
    fields: [
      { key: "location", label: "Location", value: "New York, USA", icon: React.createElement(RiMap2Line, { className: "text-muted-foreground size-5" }) },
      {
        key: "specialty",
        label: "Specialty",
        value: "Content Writing, SEO",
        icon: React.createElement(RiSuitcaseLine, { className: "text-muted-foreground size-5" }),
      },
      { key: "email", label: "Email Address", value: "emma@alignui.com", icon: React.createElement(RiMailLine, { className: "text-muted-foreground size-5" }) },
      {
        key: "languages",
        label: "Languages",
        value: "English, Spanish",
        icon: React.createElement(RiGlobalLine, { className: "text-muted-foreground size-5" }),
      },
    ],
  },
  "matthew-johnson": {
    name: "Matthew Johnson",
    role: "Backend Developer",
    avatarSrc: "https://alignui.com/images/avatar/memoji/matthew.png",
    avatarColor: "purple",
    fields: [
      {
        key: "location",
        label: "Location",
        value: "Amsterdam, Netherlands",
        icon: React.createElement(RiMap2Line, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "specialty",
        label: "Specialty",
        value: "Node.js, Python, Database Design",
        icon: React.createElement(RiSuitcaseLine, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "email",
        label: "Email Address",
        value: "matthew@alignui.com",
        icon: React.createElement(RiMailLine, { className: "text-muted-foreground size-5" }),
      },
      { key: "languages", label: "Languages", value: "English, Dutch", icon: React.createElement(RiGlobalLine, { className: "text-muted-foreground size-5" }) },
    ],
  },
  "laura-perez": {
    name: "Laura Perez",
    role: "UX Researcher",
    avatarSrc: "https://alignui.com/images/avatar/memoji/laura.png",
    avatarColor: "red",
    fields: [
      { key: "location", label: "Location", value: "Barcelona, Spain", icon: React.createElement(RiMap2Line, { className: "text-muted-foreground size-5" }) },
      {
        key: "specialty",
        label: "Specialty",
        value: "User Research, Analytics",
        icon: React.createElement(RiSuitcaseLine, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "email",
        label: "Email Address",
        value: "laura@alignui.com",
        icon: React.createElement(RiMailLine, { className: "text-muted-foreground size-5" }),
      },
      {
        key: "languages",
        label: "Languages",
        value: "English, Spanish, Catalan",
        icon: React.createElement(RiGlobalLine, { className: "text-muted-foreground size-5" }),
      },
    ],
  },
};

// ─── Category list groups (command-menu-05 look) ─────────────────────────────

export const DEMO_CATEGORY_GROUPS: BrowserListGroup[] = [
  {
    id: "categories",
    label: "HR Categories",
    items: [
      {
        id: "benefits",
        label: "Benefits & Compensation",
        description: "Employee benefits, salary, and rewards",
        count: 18,
        icon: React.createElement(RiGiftLine, { className: "size-5" }),
      },
      {
        id: "employee-dev",
        label: "Employee Development",
        description: "Career growth and skill development",
        count: 24,
        icon: React.createElement(RiPieChartLine, { className: "size-5" }),
      },
      {
        id: "relations",
        label: "Employee Relations",
        description: "Workplace relationships and culture",
        count: 12,
        icon: React.createElement(RiHandHeartLine, { className: "size-5" }),
      },
      {
        id: "onboarding",
        label: "Onboarding",
        description: "New employee integration process",
        count: 36,
        icon: React.createElement(RiFocus3Line, { className: "size-5" }),
      },
      {
        id: "performance",
        label: "Performance",
        description: "Employee evaluation and metrics",
        count: 48,
        icon: React.createElement(RiStarSmileLine, { className: "size-5" }),
      },
      {
        id: "training",
        label: "Training",
        description: "Learning and development programs",
        count: 16,
        icon: React.createElement(RiBookletLine, { className: "size-5" }),
      },
      {
        id: "workflows",
        label: "Workflows",
        description: "Automated workflows and processes",
        count: 16,
        icon: React.createElement(RiGitForkLine, { className: "size-5" }),
      },
      {
        id: "analytics",
        label: "Analytics",
        description: "Data analysis and reporting",
        count: 16,
        icon: React.createElement(RiLineChartLine, { className: "size-5" }),
      },
    ],
  },
];

// ─── Bento columns (command-menu-04 look) ────────────────────────────────────

export const DEMO_BENTO_COLUMNS: BentoColumn[] = [
  {
    id: "tools",
    label: "Tools & Apps",
    items: [
      { id: "monday", label: "Monday.com", avatarSrc: "https://alignui.com/images/major-brands/monday.svg" },
      { id: "loom", label: "Loom", avatarSrc: "https://alignui.com/images/major-brands/loom.svg" },
      { id: "asana", label: "Asana", avatarSrc: "https://alignui.com/images/major-brands/asana.svg" },
    ],
  },
  {
    id: "employees",
    label: "Employees",
    items: [
      { id: "james", label: "James Brown", avatarSrc: "https://alignui.com/images/avatar/illustration/james.png" },
      { id: "sophia", label: "Sophia Williams", avatarSrc: "https://alignui.com/images/avatar/illustration/sophia.png" },
      { id: "laura", label: "Laura Perez", avatarSrc: "https://alignui.com/images/avatar/illustration/laura.png" },
    ],
  },
  {
    id: "teams",
    label: "Teams",
    items: [
      { id: "aurora", label: "Aurora Solutions", avatarSrc: "https://alignui.com/images/logo/aurora.svg" },
      { id: "pulse", label: "Pulse Medical", avatarSrc: "https://alignui.com/images/logo/pulse.svg" },
      { id: "synergy", label: "Synergy HR", avatarSrc: "https://alignui.com/images/logo/synergy.svg" },
    ],
  },
  {
    id: "locations",
    label: "Locations",
    items: [
      { id: "us", label: "United States", avatarSrc: "https://alignui.com/flags/US.svg" },
      { id: "es", label: "Spain", avatarSrc: "https://alignui.com/flags/ES.svg" },
      { id: "it", label: "Italy", avatarSrc: "https://alignui.com/flags/IT.svg" },
    ],
  },
];

// ─── States ───────────────────────────────────────────────────────────────────

export const DEMO_STATES = ["open-empty", "query-active", "no-results", "sidebar-active", "detail-loading", "roster-loading", "disabled"] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  "open-empty": "Open — empty",
  "query-active": "Query active",
  "no-results": "No results",
  "sidebar-active": "Sidebar active",
  "detail-loading": "Detail loading",
  "roster-loading": "Roster loading",
  disabled: "Disabled",
};

export const DEMO_LAYOUTS = ["sidebar-list", "sidebar-detail", "bento"] as const;
export type DemoLayout = (typeof DEMO_LAYOUTS)[number];
export const DEMO_LAYOUT_LABELS: Record<DemoLayout, string> = {
  "sidebar-list": "Sidebar + List",
  "sidebar-detail": "Sidebar + Detail",
  bento: "Bento Grid",
};

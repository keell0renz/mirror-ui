"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

// Sidebar shell — the dashboard's collapsible two-tone layout, extracted from the
// mirror-ui clone (`app/mirror-ui/dashboard`). A flush `bg-card` sidebar pinned to
// the left edge separates from the `bg-background` content canvas by FILL CONTRAST
// (no border, no shadow); collapse slides the aside offcanvas (width → 0), driven
// from the header trigger through this context.
//
// Surface (kept compatible with the prior shadcn sidebar so consumers swap imports
// 1:1): `SidebarProvider` owns the collapse state + the flex shell wrapper,
// `SidebarInset` is the main content column, `useSidebar()` exposes the state.
// The collapsing aside itself is rendered by `AppSidebar` (the clone's column).

type SidebarValue = {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
  toggle: () => void;
};

const SidebarContext = React.createContext<SidebarValue | null>(null);

export function SidebarProvider({ children, className }: { children: React.ReactNode; className?: string }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const value = React.useMemo<SidebarValue>(() => ({ collapsed, setCollapsed, toggle: () => setCollapsed((prev) => !prev) }), [collapsed]);

  return (
    <SidebarContext.Provider value={value}>
      <div className={cn("bg-background flex h-dvh w-full overflow-hidden", className)}>{children}</div>
    </SidebarContext.Provider>
  );
}

export function SidebarInset({ children, className }: { children: React.ReactNode; className?: string }) {
  return <main className={cn("flex min-w-0 flex-1 flex-col overflow-hidden", className)}>{children}</main>;
}

export function useSidebar(): SidebarValue {
  const value = React.useContext(SidebarContext);
  if (!value) throw new Error("useSidebar must be used inside SidebarProvider");
  return value;
}

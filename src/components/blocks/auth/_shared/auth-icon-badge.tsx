// mirror-ui — AuthIconBadge
// Frosted-glass concentric icon-badge header used across auth-card 05/06/07/08.
// One `icon` prop accepts any Remixicon *Line component (or any React element).

"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

export interface AuthIconBadgeProps {
  /** Icon element to render inside the badge — a @remixicon/react *Line (auto size-6/8) or a logo <img> (auto size-9/12). */
  icon: React.ReactNode;
  className?: string;
}

function AuthIconBadgeRoot({ icon, className }: AuthIconBadgeProps) {
  return (
    <div
      className={cn(
        // Outer frosted ring
        "relative flex size-[68px] shrink-0 items-center justify-center rounded-full backdrop-blur-xl md:size-24",
        // Gradient pseudo-overlay
        "before:absolute before:inset-0 before:rounded-full",
        "before:bg-gradient-to-b before:from-neutral-500 before:to-transparent before:opacity-10",
        className,
      )}
    >
      {/* Inner white circle with shadow */}
      <div
        className={cn(
          "bg-card shadow-regular-xs ring-border",
          "relative z-10 flex size-12 items-center justify-center rounded-full ring-1 ring-inset md:size-16",
        )}
      >
        <div className="text-muted-foreground [&>img]:size-9 [&>img]:object-contain [&>img]:md:size-12 [&>svg]:size-6 [&>svg]:md:size-8">{icon}</div>
      </div>
    </div>
  );
}
AuthIconBadgeRoot.displayName = "AuthIconBadge";

export { AuthIconBadgeRoot as Root };

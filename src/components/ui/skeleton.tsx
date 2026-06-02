// mirror-ui — Skeleton
// Loading placeholder. A muted, pulsing surface sized by the consumer. Extracted
// from the inline skeletons in Drawer/DataTable so there's one reusable primitive.

"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

function Skeleton({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn("bg-accent animate-pulse rounded-md", className)} {...rest} />;
}
Skeleton.displayName = "Skeleton.Root";

export { Skeleton as Root };

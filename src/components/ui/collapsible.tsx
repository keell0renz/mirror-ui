// mirror-ui — Collapsible
// A single show/hide region (the bare primitive Accordion is built on). Uses the
// shared `radix-ui` umbrella (same as the app), animated with the collapsible-down/up
// keyframes in mirror-ui.css. Dot-namespace: Root / Trigger / Content.

"use client";

import * as React from "react";
import { Collapsible as CollapsiblePrimitive } from "radix-ui";

import { cn } from "@/lib/utils/cn";

const CollapsibleRoot = CollapsiblePrimitive.Root;
const CollapsibleTrigger = CollapsiblePrimitive.Trigger;

const CollapsibleContent = React.forwardRef<
  React.ComponentRef<typeof CollapsiblePrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Content>
>(({ className, ...rest }, forwardedRef) => (
  <CollapsiblePrimitive.Content
    ref={forwardedRef}
    className={cn("overflow-hidden", "data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up", className)}
    {...rest}
  />
));
CollapsibleContent.displayName = "CollapsibleContent";

export { CollapsibleRoot as Root, CollapsibleTrigger as Trigger, CollapsibleContent as Content };

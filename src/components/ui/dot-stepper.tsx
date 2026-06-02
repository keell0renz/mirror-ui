// mirror-ui — DotStepper
// Compact progress dots (carousels, onboarding). The active dot stretches to a pill;
// completed/upcoming read via fill. Dot-namespace: Root / Dot + composed from props.

"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

export type DotState = "completed" | "active" | "upcoming";

function dotClass(state: DotState) {
  return cn(
    "h-1.5 rounded-full transition-all duration-200 ease-out",
    state === "active" ? "bg-primary-base w-4" : "w-1.5",
    state === "completed" && "bg-primary-base/40",
    state === "upcoming" && "bg-accent",
  );
}

export interface DotStepperDotProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  state: DotState;
  interactive?: boolean;
}

function DotStepperDot({ state, interactive, className, ...rest }: DotStepperDotProps) {
  if (interactive) {
    return <button type="button" aria-current={state === "active"} className={cn(dotClass(state), "cursor-pointer", className)} {...rest} />;
  }
  return <span aria-hidden className={cn(dotClass(state), className)} />;
}
DotStepperDot.displayName = "DotStepper.Dot";

export interface DotStepperRootProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  total: number;
  /** Zero-based index of the active step. */
  active: number;
  onStepChange?: (index: number) => void;
}

function DotStepperRoot({ total, active, onStepChange, className, ...rest }: DotStepperRootProps) {
  return (
    <div role="group" aria-label="Progress" className={cn("inline-flex items-center gap-1.5", className)} {...rest}>
      {Array.from({ length: total }, (_, i) => {
        const state: DotState = i < active ? "completed" : i === active ? "active" : "upcoming";
        return (
          <DotStepperDot
            key={i}
            state={state}
            interactive={!!onStepChange}
            aria-label={`Step ${i + 1}`}
            onClick={onStepChange ? () => onStepChange(i) : undefined}
          />
        );
      })}
    </div>
  );
}
DotStepperRoot.displayName = "DotStepper.Root";

export { DotStepperRoot as Root, DotStepperDot as Dot };

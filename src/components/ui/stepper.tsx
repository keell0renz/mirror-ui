// mirror-ui — Stepper (Horizontal + Vertical)
// Numbered multi-step progress with connectors. `orientation` covers both the
// Horizontal Stepper and Vertical Stepper use-cases. Dot-namespace: Root / Item /
// Indicator / Content / Title / Description / Separator + a composed `Stepper`.

"use client";

import * as React from "react";
import { RiCheckLine } from "@remixicon/react";

import { cn } from "@/lib/utils/cn";

export type StepperOrientation = "horizontal" | "vertical";
export type StepState = "completed" | "active" | "upcoming";

interface StepperCtx {
  orientation: StepperOrientation;
}
const StepperContext = React.createContext<StepperCtx>({ orientation: "horizontal" });

export interface StepperRootProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: StepperOrientation;
}

function StepperRoot({ orientation = "horizontal", className, ...rest }: StepperRootProps) {
  const ctx = React.useMemo<StepperCtx>(() => ({ orientation }), [orientation]);
  return (
    <StepperContext.Provider value={ctx}>
      <div className={cn("flex", orientation === "horizontal" ? "items-start" : "flex-col", className)} {...rest} />
    </StepperContext.Provider>
  );
}
StepperRoot.displayName = "Stepper.Root";

function StepperIndicator({ state, index }: { state: StepState; index: number }) {
  return (
    <div
      className={cn(
        "text-label-sm flex size-7 shrink-0 items-center justify-center rounded-full ring-1 transition-colors duration-200 ring-inset",
        state === "completed" && "bg-primary-base text-static-white ring-transparent",
        state === "active" && "bg-card text-foreground ring-primary-base",
        state === "upcoming" && "bg-card text-foreground-soft ring-border",
      )}
    >
      {state === "completed" ? <RiCheckLine className="size-4" /> : index + 1}
    </div>
  );
}
StepperIndicator.displayName = "Stepper.Indicator";

function StepperTitle({ state, children, className }: { state?: StepState; children: React.ReactNode; className?: string }) {
  return <div className={cn("text-label-sm", state === "upcoming" ? "text-muted-foreground" : "text-foreground", className)}>{children}</div>;
}
StepperTitle.displayName = "Stepper.Title";

function StepperDescription({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("text-paragraph-xs text-foreground-soft", className)}>{children}</div>;
}
StepperDescription.displayName = "Stepper.Description";

function StepperContent({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("space-y-0.5", className)} {...rest} />;
}
StepperContent.displayName = "Stepper.Content";

function StepperSeparator({ done }: { done?: boolean }) {
  const { orientation } = React.useContext(StepperContext);
  return (
    <div
      aria-hidden
      className={cn(
        "transition-colors duration-200",
        done ? "bg-primary-base" : "bg-border",
        orientation === "horizontal" ? "mt-3.5 h-0.5 min-w-6 flex-1" : "my-1 ml-3.5 min-h-6 w-0.5 flex-1",
      )}
    />
  );
}
StepperSeparator.displayName = "Stepper.Separator";

// ── composed ──────────────────────────────────────────────────────────────────

export interface StepItem {
  title: string;
  description?: string;
}

export interface StepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  steps: StepItem[];
  /** Zero-based index of the active step. */
  active: number;
  orientation?: StepperOrientation;
}

function StepperComposed({ steps, active, orientation = "horizontal", className, ...rest }: StepperProps) {
  return (
    <StepperRoot orientation={orientation} className={className} {...rest}>
      {steps.map((step, i) => {
        const state: StepState = i < active ? "completed" : i === active ? "active" : "upcoming";
        const isLast = i === steps.length - 1;
        return (
          <React.Fragment key={i}>
            <div className={cn("flex gap-3", orientation === "horizontal" ? "flex-col items-center text-center" : "items-start")}>
              <StepperIndicator state={state} index={i} />
              <StepperContent>
                <StepperTitle state={state}>{step.title}</StepperTitle>
                {step.description && <StepperDescription>{step.description}</StepperDescription>}
              </StepperContent>
            </div>
            {!isLast && <StepperSeparator done={i < active} />}
          </React.Fragment>
        );
      })}
    </StepperRoot>
  );
}
StepperComposed.displayName = "Stepper";

export {
  StepperRoot as Root,
  StepperIndicator as Indicator,
  StepperContent as Content,
  StepperTitle as Title,
  StepperDescription as Description,
  StepperSeparator as Separator,
  StepperComposed as Stepper,
};

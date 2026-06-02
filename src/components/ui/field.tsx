// mirror-ui — Field
// Form-field wrapper that bundles a label, the control, helper text, and an error
// into one consistent vertical rhythm (so consumers stop hand-assembling
// Label + Input + Hint). Dot-namespace: Root / Label / Control / Description / Error.

"use client";

import * as React from "react";

import * as Hint from "@/components/ui/hint";
import * as Label from "@/components/ui/label";
import { cn } from "@/lib/utils/cn";

function FieldRoot({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex w-full flex-col gap-1", className)} {...rest} />;
}
FieldRoot.displayName = "Field.Root";

export interface FieldLabelProps extends React.ComponentPropsWithoutRef<typeof Label.Root> {
  /** Shows the required asterisk. */
  required?: boolean;
  /** Optional trailing "(optional)"-style sub text. */
  sub?: React.ReactNode;
}

function FieldLabel({ children, required, sub, ...rest }: FieldLabelProps) {
  return (
    <Label.Root {...rest}>
      {children}
      {required && <Label.Asterisk />}
      {sub && <Label.Sub>{sub}</Label.Sub>}
    </Label.Root>
  );
}
FieldLabel.displayName = "Field.Label";

function FieldControl({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1", className)} {...rest} />;
}
FieldControl.displayName = "Field.Control";

function FieldDescription({ className, children, ...rest }: React.ComponentPropsWithoutRef<typeof Hint.Root>) {
  return (
    <Hint.Root className={className} {...rest}>
      {children}
    </Hint.Root>
  );
}
FieldDescription.displayName = "Field.Description";

export type FieldErrorProps = React.HTMLAttributes<HTMLParagraphElement>;

function FieldError({ className, children, ...rest }: FieldErrorProps) {
  if (!children) return null;
  return (
    <p role="alert" className={cn("text-paragraph-xs text-error-base", className)} {...rest}>
      {children}
    </p>
  );
}
FieldError.displayName = "Field.Error";

export { FieldRoot as Root, FieldLabel as Label, FieldControl as Control, FieldDescription as Description, FieldError as Error };

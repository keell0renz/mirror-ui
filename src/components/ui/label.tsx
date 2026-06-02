// AlignUI Label v0.0.0

"use client";

import * as React from "react";
import * as LabelPrimitives from "@radix-ui/react-label";

import { cn } from "@/lib/utils/cn";

const LabelRoot = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitives.Root> & {
    disabled?: boolean;
  }
>(({ className, disabled, ...rest }, forwardedRef) => {
  return (
    <LabelPrimitives.Root
      ref={forwardedRef}
      className={cn(
        "group text-label-sm text-foreground cursor-pointer",
        "flex items-center gap-px",
        // disabled
        "aria-disabled:text-foreground-disabled",
        className,
      )}
      aria-disabled={disabled}
      {...rest}
    />
  );
});
LabelRoot.displayName = "LabelRoot";

function LabelAsterisk({ className, children, ...rest }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "text-primary-base",
        // disabled
        "group-aria-disabled:text-foreground-disabled",
        className,
      )}
      {...rest}
    >
      {children || "*"}
    </span>
  );
}

function LabelSub({ children, className, ...rest }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "text-paragraph-sm text-muted-foreground",
        // disabled
        "group-aria-disabled:text-foreground-disabled",
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}

export { LabelRoot as Root, LabelAsterisk as Asterisk, LabelSub as Sub };

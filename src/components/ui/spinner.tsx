// mirror-ui — Spinner
// The indeterminate loading indicator, finally a primitive (mirror-ui spins
// RiLoaderLine inline everywhere). Size variants; inherits text color via currentColor.

"use client";

import * as React from "react";
import { RiLoaderLine } from "@remixicon/react";

import { tv, type VariantProps } from "@/components/ui/utils/tv";

const spinnerVariants = tv({
  base: "text-muted-foreground shrink-0 animate-spin",
  variants: {
    size: {
      xs: "size-3.5",
      sm: "size-4",
      md: "size-5",
      lg: "size-6",
    },
  },
  defaultVariants: { size: "md" },
});

export interface SpinnerProps extends Omit<React.SVGProps<SVGSVGElement>, "ref" | "children">, VariantProps<typeof spinnerVariants> {
  label?: string;
}

function Spinner({ size, className, label = "Loading", ...rest }: SpinnerProps) {
  return <RiLoaderLine role="status" aria-label={label} className={spinnerVariants({ size, class: className })} {...rest} />;
}
Spinner.displayName = "Spinner.Root";

export { Spinner as Root, spinnerVariants };

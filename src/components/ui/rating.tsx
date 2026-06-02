// mirror-ui — Rating
// Star rating, read-only or interactive (controlled/uncontrolled). Dot-namespace:
// Root (the star row) — plus a headless value/hover model built in.

"use client";

import * as React from "react";
import { RiStarFill, RiStarLine } from "@remixicon/react";

import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

const ratingVariants = tv({
  slots: {
    root: "inline-flex items-center gap-0.5",
    star: "relative outline-none",
    icon: "block",
  },
  variants: {
    size: {
      small: { icon: "size-4" },
      medium: { icon: "size-5" },
      large: { icon: "size-6" },
    },
    interactive: {
      true: { star: "cursor-pointer rounded-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1" },
      false: { star: "cursor-default" },
    },
  },
  defaultVariants: { size: "medium", interactive: false },
});

export interface RatingRootProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">, Omit<VariantProps<typeof ratingVariants>, "interactive"> {
  /** Number of stars. */
  max?: number;
  /** Controlled value. */
  value?: number;
  /** Uncontrolled initial value. */
  defaultValue?: number;
  /** Fires on click when interactive. Providing it makes the rating interactive. */
  onValueChange?: (value: number) => void;
  /** Force read-only even if onValueChange is set. */
  readOnly?: boolean;
}

function RatingRoot({ max = 5, value, defaultValue = 0, onValueChange, readOnly = false, size = "medium", className, ...rest }: RatingRootProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue);
  const current = isControlled ? value : internal;
  const [hover, setHover] = React.useState<number | null>(null);

  const interactive = !readOnly && !!onValueChange;
  const { root, star, icon } = ratingVariants({ size, interactive });

  const shown = hover ?? current;

  const set = (v: number) => {
    if (!interactive) return;
    if (!isControlled) setInternal(v);
    onValueChange?.(v);
  };

  return (
    <div role={interactive ? "radiogroup" : "img"} aria-label={`${current} out of ${max} stars`} className={root({ class: className })} {...rest}>
      {Array.from({ length: max }, (_, i) => {
        const v = i + 1;
        const filled = v <= shown;
        return (
          <button
            key={v}
            type="button"
            tabIndex={interactive ? 0 : -1}
            disabled={!interactive}
            aria-label={`${v} star${v > 1 ? "s" : ""}`}
            className={star()}
            onClick={() => set(v)}
            onMouseEnter={interactive ? () => setHover(v) : undefined}
            onMouseLeave={interactive ? () => setHover(null) : undefined}
          >
            {filled ? <RiStarFill className={cn(icon(), "text-away-base")} /> : <RiStarLine className={cn(icon(), "text-foreground-soft")} />}
          </button>
        );
      })}
    </div>
  );
}
RatingRoot.displayName = "Rating.Root";

export { RatingRoot as Root, ratingVariants };

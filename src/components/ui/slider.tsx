"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils/cn";

const SLIDER_ROOT_NAME = "SliderRoot";
const SLIDER_THUMB_NAME = "SliderThumb";

type SliderRootProps = React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> & {
  trackClassName?: string;
  rangeClassName?: string;
};

const SliderRoot = React.forwardRef<React.ComponentRef<typeof SliderPrimitive.Root>, SliderRootProps>(
  ({ className, trackClassName, rangeClassName, children, ...rest }, forwardedRef) => (
    <SliderPrimitive.Root ref={forwardedRef} className={cn("relative flex h-4 w-full touch-none items-center select-none", className)} {...rest}>
      <SliderPrimitive.Track className={cn("bg-accent relative h-1.5 w-full overflow-hidden rounded-full", trackClassName)}>
        <SliderPrimitive.Range className={cn("bg-primary-base absolute h-full", rangeClassName)} />
      </SliderPrimitive.Track>
      {children}
    </SliderPrimitive.Root>
  ),
);
SliderRoot.displayName = SLIDER_ROOT_NAME;

const SliderThumb = React.forwardRef<React.ComponentRef<typeof SliderPrimitive.Thumb>, React.ComponentPropsWithoutRef<typeof SliderPrimitive.Thumb>>(
  ({ className, ...rest }, forwardedRef) => {
    return (
      <SliderPrimitive.Thumb
        ref={forwardedRef}
        className={cn(
          [
            // base
            "border-static-white bg-primary-base shadow-toggle-switch box-content block size-1.5 shrink-0 cursor-grab rounded-full border-[5px] outline-none active:cursor-grabbing",
            // focus
            "focus:outline-none",
          ],
          className,
        )}
        {...rest}
      />
    );
  },
);
SliderThumb.displayName = SLIDER_THUMB_NAME;

export { SliderRoot as Root, SliderThumb as Thumb };

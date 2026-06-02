"use client";

import { RiCloseLine } from "@remixicon/react";

import * as Badge from "@/components/ui/badge";
import * as Button from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";
const announcementVariants = tv({
  base: "relative flex h-10 items-center justify-center px-4 py-2.5 gap-2 w-full",
  variants: {
    variant: {
      stroke: "border-border bg-card border-b",
      lighter: "bg-bg-weak-25",
      filled: "bg-primary-base",
    },
  },
  defaultVariants: {
    variant: "stroke",
  },
});

type AnnouncementVariants = VariantProps<typeof announcementVariants>;

type Announcement02Props = AnnouncementVariants & {
  className?: string;
  text?: string;
};

export default function Announcement02({
  variant = "lighter",
  className,
  text = "This is a text area for announcements or product updates.",
}: Announcement02Props) {
  const isFilled = variant === "filled";

  return (
    <div className={announcementVariants({ variant, class: className })}>
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex shrink-0">
          <Badge.Root
            variant="lighter"
            color="blue"
            className={cn(
              "rounded-[5px] px-1.25 text-[9px] leading-[11px] font-semibold tracking-[0.18px]",
              isFilled
                ? "bg-information-lighter md:bg-white-alpha-16 text-information-base md:text-static-white"
                : "bg-information-lighter text-information-base",
            )}
          >
            NEW
          </Badge.Root>
        </div>
        <div className={cn("text-label-xs truncate", isFilled ? "text-static-white" : "text-muted-foreground")}>{text}</div>
      </div>
      <div className="flex md:absolute md:top-1/2 md:right-4 md:-translate-y-1/2">
        <Button.Root variant="primary" mode="ghost" className="hover:text-foreground size-5 cursor-pointer rounded-none p-0 hover:bg-transparent">
          <Button.Icon
            as={RiCloseLine}
            className={cn(
              "size-4 duration-300",
              isFilled ? "text-static-white group-hover:text-static-white/60" : "text-foreground-soft group-hover:text-muted-foreground",
            )}
          />
        </Button.Root>
      </div>
    </div>
  );
}

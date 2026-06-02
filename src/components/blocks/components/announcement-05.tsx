"use client";

import { RiArrowRightUpLongLine, RiCloseLine } from "@remixicon/react";

import * as Button from "@/components/ui/button";
import * as LinkButton from "@/components/ui/link-button";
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

type Announcement05Props = AnnouncementVariants & {
  className?: string;
  text?: string;
};

export default function Announcement05({
  variant = "lighter",
  className,
  text = "Use this space to share key info or link to a feature",
}: Announcement05Props) {
  const isFilled = variant === "filled";

  return (
    <div className={announcementVariants({ variant, class: className })}>
      <div className="flex min-w-0 items-center gap-2 md:gap-3">
        <div className={cn("text-label-xs truncate", isFilled ? "text-static-white" : "text-muted-foreground")}>{text}</div>
        <div className="flex shrink-0">
          <div className="hidden items-center gap-3 md:flex">
            <div className="bg-text-soft-400 h-[1px] w-4 opacity-[0.48]"></div>
            <div>
              <LinkButton.Root
                variant="modifiable"
                size="small"
                className={cn("cursor-pointer", isFilled ? "text-neutral-0 hover:text-neutral-0" : "text-primary-base hover:text-blue-700")}
              >
                Learn more
                <LinkButton.Icon as={RiArrowRightUpLongLine} />
              </LinkButton.Root>
            </div>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <div>
              <LinkButton.Root
                variant="modifiable"
                size="small"
                className={cn("cursor-pointer", isFilled ? "text-neutral-0 hover:text-neutral-0" : "text-primary-base hover:text-blue-700")}
              >
                Learn
                <LinkButton.Icon as={RiArrowRightUpLongLine} />
              </LinkButton.Root>
            </div>
          </div>
        </div>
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

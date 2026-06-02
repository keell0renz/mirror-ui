// mirror-ui — Card
// The canonical content surface, finally a primitive. mirror-ui style: a `bg-card`
// surface whose edge comes from the SHADOW (white-alpha outline in dark), NOT a ring
// — the "white card on a soft stage" soul (same treatment as the login card).
// Dot-namespace mirrors shadcn's Card so it stays drop-in compatible:
//   Root / Header / Title / Description / Action / Content / Footer.

"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

const cardVariants = tv({
  base: "bg-card text-card-foreground rounded-2xl",
  variants: {
    // Edge comes from elevation, never a structural ring.
    elevation: {
      flat: "shadow-regular-xs", // resting card (default — like the login card)
      raised: "shadow-regular-md", // a card that needs to pop off the stage
      none: "", // opt out (e.g. nested inside another card)
    },
    padding: {
      none: "",
      default: "p-5 sm:p-6",
    },
  },
  defaultVariants: { elevation: "flat", padding: "none" },
});

export interface CardRootProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}

function CardRoot({ className, elevation, padding, ...rest }: CardRootProps) {
  return <div className={cn(cardVariants({ elevation, padding }), className)} {...rest} />;
}
CardRoot.displayName = "Card.Root";

function CardHeader({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid grid-cols-[1fr_auto] items-start gap-1.5 px-5 pt-5 sm:px-6 sm:pt-6", className)} {...rest} />;
}
CardHeader.displayName = "Card.Header";

function CardTitle({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("text-label-md text-foreground col-start-1", className)} {...rest} />;
}
CardTitle.displayName = "Card.Title";

function CardDescription({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("text-paragraph-sm text-muted-foreground col-start-1", className)} {...rest} />;
}
CardDescription.displayName = "Card.Description";

function CardAction({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)} {...rest} />;
}
CardAction.displayName = "Card.Action";

function CardContent({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-5 py-5 sm:px-6", className)} {...rest} />;
}
CardContent.displayName = "Card.Content";

function CardFooter({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center gap-3 px-5 pb-5 sm:px-6 sm:pb-6", className)} {...rest} />;
}
CardFooter.displayName = "Card.Footer";

export {
  CardRoot as Root,
  CardHeader as Header,
  CardTitle as Title,
  CardDescription as Description,
  CardAction as Action,
  CardContent as Content,
  CardFooter as Footer,
  cardVariants,
};

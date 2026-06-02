// mirror-ui — Breadcrumb
// Wayfinding trail. Dot-namespace: Root / List / Item / Link / Page / Separator / Icon.

"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { RiArrowRightSLine } from "@remixicon/react";

import { cn } from "@/lib/utils/cn";

function BreadcrumbRoot({ className, ...rest }: React.ComponentPropsWithoutRef<"nav">) {
  return <nav aria-label="Breadcrumb" className={className} {...rest} />;
}
BreadcrumbRoot.displayName = "Breadcrumb.Root";

function BreadcrumbList({ className, ...rest }: React.ComponentPropsWithoutRef<"ol">) {
  return <ol className={cn("text-label-sm flex flex-wrap items-center gap-1.5", className)} {...rest} />;
}
BreadcrumbList.displayName = "Breadcrumb.List";

function BreadcrumbItem({ className, ...rest }: React.ComponentPropsWithoutRef<"li">) {
  return <li className={cn("inline-flex items-center gap-1.5", className)} {...rest} />;
}
BreadcrumbItem.displayName = "Breadcrumb.Item";

interface BreadcrumbLinkProps extends React.ComponentPropsWithoutRef<"a"> {
  asChild?: boolean;
}
function BreadcrumbLink({ asChild, className, ...rest }: BreadcrumbLinkProps) {
  const Component = asChild ? Slot : "a";
  return (
    <Component
      className={cn("text-muted-foreground hover:text-foreground cursor-pointer rounded-sm transition-colors duration-200 outline-none", className)}
      {...rest}
    />
  );
}
BreadcrumbLink.displayName = "Breadcrumb.Link";

function BreadcrumbPage({ className, ...rest }: React.ComponentPropsWithoutRef<"span">) {
  return <span aria-current="page" className={cn("text-foreground font-medium", className)} {...rest} />;
}
BreadcrumbPage.displayName = "Breadcrumb.Page";

function BreadcrumbSeparator({ className, children, ...rest }: React.ComponentPropsWithoutRef<"li">) {
  return (
    <li role="presentation" aria-hidden className={cn("text-foreground-soft inline-flex items-center [&>svg]:size-4", className)} {...rest}>
      {children ?? <RiArrowRightSLine />}
    </li>
  );
}
BreadcrumbSeparator.displayName = "Breadcrumb.Separator";

function BreadcrumbIcon({ as: Icon, className }: { as: React.ComponentType<{ className?: string }>; className?: string }) {
  return <Icon className={cn("size-4 shrink-0", className)} />;
}
BreadcrumbIcon.displayName = "Breadcrumb.Icon";

export {
  BreadcrumbRoot as Root,
  BreadcrumbList as List,
  BreadcrumbItem as Item,
  BreadcrumbLink as Link,
  BreadcrumbPage as Page,
  BreadcrumbSeparator as Separator,
  BreadcrumbIcon as Icon,
};

// mirror-ui — Pagination
// Page navigation. Dot-namespace: Root / Item / Ellipsis / PrevButton / NextButton,
// plus a composed `Pagination` that renders a windowed page list from props.

"use client";

import * as React from "react";
import { RiArrowLeftSLine, RiArrowRightSLine, RiMore2Fill } from "@remixicon/react";

import { cn } from "@/lib/utils/cn";

const baseItem =
  "text-label-sm text-muted-foreground inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg outline-none transition duration-200 ease-out hover:bg-muted hover:text-foreground focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:text-foreground-disabled disabled:hover:bg-transparent";

function PaginationRoot({ className, ...rest }: React.ComponentPropsWithoutRef<"nav">) {
  return <nav aria-label="Pagination" className={cn("flex items-center gap-1", className)} {...rest} />;
}
PaginationRoot.displayName = "Pagination.Root";

export interface PaginationItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}
function PaginationItem({ active, className, ...rest }: PaginationItemProps) {
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      data-active={active ? "true" : undefined}
      className={cn(baseItem, active && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground", className)}
      {...rest}
    />
  );
}
PaginationItem.displayName = "Pagination.Item";

function PaginationPrevButton({ className, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-label="Previous page" className={cn(baseItem, className)} {...rest}>
      <RiArrowLeftSLine className="size-5" />
    </button>
  );
}
PaginationPrevButton.displayName = "Pagination.PrevButton";

function PaginationNextButton({ className, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-label="Next page" className={cn(baseItem, className)} {...rest}>
      <RiArrowRightSLine className="size-5" />
    </button>
  );
}
PaginationNextButton.displayName = "Pagination.NextButton";

function PaginationEllipsis({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("text-foreground-soft inline-flex size-9 items-center justify-center", className)}>
      <RiMore2Fill className="size-5 rotate-90" />
    </span>
  );
}
PaginationEllipsis.displayName = "Pagination.Ellipsis";

// ── windowed page list (1 … n) ────────────────────────────────────────────────

function buildPages(page: number, total: number, siblings = 1): (number | "ellipsis")[] {
  const pages: (number | "ellipsis")[] = [];
  const push = (v: number | "ellipsis") => pages.push(v);
  const left = Math.max(2, page - siblings);
  const right = Math.min(total - 1, page + siblings);
  push(1);
  if (left > 2) push("ellipsis");
  for (let i = left; i <= right; i++) push(i);
  if (right < total - 1) push("ellipsis");
  if (total > 1) push(total);
  return pages;
}

export interface PaginationProps {
  page: number;
  total: number;
  siblings?: number;
  onPageChange?: (page: number) => void;
  className?: string;
}

function PaginationComposed({ page, total, siblings = 1, onPageChange, className }: PaginationProps) {
  const pages = React.useMemo(() => buildPages(page, total, siblings), [page, total, siblings]);
  return (
    <PaginationRoot className={className}>
      <PaginationPrevButton disabled={page <= 1} onClick={() => onPageChange?.(page - 1)} />
      {pages.map((p, i) =>
        p === "ellipsis" ? (
          <PaginationEllipsis key={`e${i}`} />
        ) : (
          <PaginationItem key={p} active={p === page} onClick={() => onPageChange?.(p)}>
            {p}
          </PaginationItem>
        ),
      )}
      <PaginationNextButton disabled={page >= total} onClick={() => onPageChange?.(page + 1)} />
    </PaginationRoot>
  );
}
PaginationComposed.displayName = "Pagination";

export {
  PaginationRoot as Root,
  PaginationItem as Item,
  PaginationPrevButton as PrevButton,
  PaginationNextButton as NextButton,
  PaginationEllipsis as Ellipsis,
  PaginationComposed as Pagination,
};

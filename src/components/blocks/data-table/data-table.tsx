// mirror-ui — DataTable
// Composable, stateful data table per BLOCKS-PLAN §5.4 + §4 (Block Authoring Contract).
// Compound dot-namespace API, tv() variants, TanStack Table headless engine,
// typed column-def factories, full state matrix + cell renderers.

"use client";

import * as React from "react";
import {
  RiArrowDownSFill,
  RiArrowDownSLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiArrowUpSFill,
  RiCheckboxCircleFill,
  RiExpandUpDownFill,
  RiFilter3Fill,
  RiMore2Line,
  RiSearch2Line,
  RiSortDesc,
  RiStarFill,
  RiStarHalfFill,
  RiStarLine,
} from "@remixicon/react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type PaginationState,
  type Row,
  type RowSelectionState,
  type SortingState,
  type Table as TanstackTable,
} from "@tanstack/react-table";

import * as Avatar from "@/components/ui/avatar";
import * as AvatarGroup from "@/components/ui/avatar-group";
import * as Badge from "@/components/ui/badge";
import * as Button from "@/components/ui/button";
import * as Checkbox from "@/components/ui/checkbox";
import * as Dropdown from "@/components/ui/dropdown";
import * as FileFormatIcon from "@/components/ui/file-format-icon";
import * as Input from "@/components/ui/input";
import * as ProgressBar from "@/components/ui/progress-bar";
import * as SegmentedControl from "@/components/ui/segmented-control";
import * as Skeleton from "@/components/ui/skeleton";
import * as StatusBadge from "@/components/ui/status-badge";
import * as Table from "@/components/ui/table";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

// ─── Types ────────────────────────────────────────────────────────────────────

export type DataTableDensity = "compact" | "default" | "comfortable";
export type DataTablePaginationStyle = "simple" | "full";
export type DataTableActionsStyle = "menu" | "inline";

export interface DataTableFilterTab {
  value: string;
  label: string;
}

// Status cell: maps a tone string to StatusBadge status
export type DataTableStatusTone = "completed" | "pending" | "failed" | "disabled";

// Amount cell options
export interface DataTableAmountOptions {
  locale?: string;
  currency?: string;
  showSign?: boolean;
}

// Star rating cell
export interface DataTableStarRatingOptions {
  max?: number;
}

// Action item used in CellActions
export interface DataTableActionItem {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  destructive?: boolean;
  onAction: () => void;
}

// ─── tv() Variants ────────────────────────────────────────────────────────────

const dataTableVariants = tv({
  slots: {
    root: ["flex w-full flex-col", "transition-opacity duration-200"],
    toolbar: "mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
    toolbarLeft: "flex items-center gap-3",
    toolbarRight: "flex w-full flex-col gap-3 sm:w-auto sm:flex-row",
    filterTabs: "w-full sm:w-auto",
    searchWrapper: "w-full sm:w-auto",
    filterBtn: "flex-1 sm:flex-initial",
    sortBtn: "flex-1 sm:flex-initial",
    scroller: "overflow-x-auto",
    tableRoot: "",
    headerRow: "",
    head: "",
    bodyRow: [
      "group/row",
      // selected highlight
      "data-[state=selected]:bg-primary-alpha-24",
    ],
    cell: "",
    rowDivider: "",
    empty: ["flex flex-col items-center justify-center gap-3 py-16", "text-muted-foreground"],
    emptyIcon: "text-foreground-soft size-10",
    emptyText: "text-paragraph-sm text-muted-foreground",
    loading: "flex flex-col gap-0",
    skeletonRow: "",
    skeletonCell: "h-16 animate-pulse rounded-xl bg-accent",
    pagination: "mt-4 flex items-center justify-between gap-2",
    paginationInfo: "text-paragraph-sm text-muted-foreground shrink-0",
    paginationButtons: "flex items-center gap-1",
  },
  variants: {
    density: {
      compact: {
        cell: "!h-11",
      },
      default: {
        cell: "!h-16",
      },
      comfortable: {
        cell: "!h-20",
      },
    },
    zebraStripe: {
      true: {
        bodyRow: "even:bg-muted/60",
      },
    },
    bordered: {
      true: {
        root: "ring-border rounded-2xl ring-1",
        scroller: "p-4",
      },
    },
    stickyHeader: {
      true: {
        head: "sticky top-0 z-10",
      },
    },
    disabled: {
      true: {
        root: "pointer-events-none opacity-50",
      },
    },
  },
  defaultVariants: {
    density: "default",
    zebraStripe: false,
    bordered: false,
    stickyHeader: false,
    disabled: false,
  },
});

type DataTableVariantProps = VariantProps<typeof dataTableVariants>;

// ─── Context ──────────────────────────────────────────────────────────────────

interface DataTableContextValue {
  variants: DataTableVariantProps;
  actionsStyle: DataTableActionsStyle;
}

const DataTableContext = React.createContext<DataTableContextValue>({
  variants: {},
  actionsStyle: "menu",
});

// ─── Sorting icon helper ──────────────────────────────────────────────────────

function SortIcon({ state }: { state: "asc" | "desc" | false }) {
  if (state === "asc") return <RiArrowUpSFill className="text-foreground-soft size-5" />;
  if (state === "desc") return <RiArrowDownSFill className="text-foreground-soft size-5" />;
  return <RiExpandUpDownFill className="text-foreground-soft size-5" />;
}

// ─── Part: Root ───────────────────────────────────────────────────────────────

export interface DataTableRootProps extends React.HTMLAttributes<HTMLDivElement>, DataTableVariantProps {
  actionsStyle?: DataTableActionsStyle;
  disabled?: boolean;
}

function DataTableRoot({
  density = "default",
  zebraStripe = false,
  bordered = false,
  stickyHeader = false,
  disabled = false,
  actionsStyle = "menu",
  className,
  children,
  ...rest
}: DataTableRootProps) {
  const { root } = dataTableVariants({ density, zebraStripe, bordered, stickyHeader, disabled });
  const ctx = React.useMemo<DataTableContextValue>(
    () => ({ variants: { density, zebraStripe, bordered, stickyHeader, disabled }, actionsStyle }),
    [density, zebraStripe, bordered, stickyHeader, disabled, actionsStyle],
  );

  return (
    <DataTableContext.Provider value={ctx}>
      <div className={root({ class: className })} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    </DataTableContext.Provider>
  );
}
DataTableRoot.displayName = "DataTable.Root";

// ─── Part: Toolbar ────────────────────────────────────────────────────────────

export interface DataTableToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  slotLeft?: React.ReactNode;
  slotRight?: React.ReactNode;
}

function DataTableToolbar({ slotLeft, slotRight, className, children, ...rest }: DataTableToolbarProps) {
  const { variants } = React.useContext(DataTableContext);
  const { toolbar, toolbarLeft, toolbarRight } = dataTableVariants(variants);
  return (
    <div className={toolbar({ class: className })} {...rest}>
      {children ?? (
        <>
          <div className={toolbarLeft()}>{slotLeft}</div>
          <div className={toolbarRight()}>{slotRight}</div>
        </>
      )}
    </div>
  );
}
DataTableToolbar.displayName = "DataTable.Toolbar";

// ─── Part: Toolbar.FilterTabs ─────────────────────────────────────────────────

export interface DataTableFilterTabsProps {
  tabs: DataTableFilterTab[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

function DataTableFilterTabs({ tabs, value, onValueChange, className }: DataTableFilterTabsProps) {
  const { variants } = React.useContext(DataTableContext);
  const { filterTabs } = dataTableVariants(variants);
  return (
    <SegmentedControl.Root value={value} onValueChange={onValueChange} className={filterTabs({ class: className })}>
      <SegmentedControl.List>
        {tabs.map((tab) => (
          <SegmentedControl.Trigger key={tab.value} value={tab.value}>
            {tab.label}
          </SegmentedControl.Trigger>
        ))}
      </SegmentedControl.List>
    </SegmentedControl.Root>
  );
}
DataTableFilterTabs.displayName = "DataTable.Toolbar.FilterTabs";

// ─── Part: Toolbar.Search ─────────────────────────────────────────────────────

export interface DataTableSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

function DataTableSearch({ value, onChange, placeholder = "Search...", className }: DataTableSearchProps) {
  const { variants } = React.useContext(DataTableContext);
  const { searchWrapper } = dataTableVariants(variants);
  return (
    <Input.Root size="small" className={searchWrapper({ class: className })}>
      <Input.Wrapper>
        <Input.Icon as={RiSearch2Line} />
        <Input.Input placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      </Input.Wrapper>
    </Input.Root>
  );
}
DataTableSearch.displayName = "DataTable.Toolbar.Search";

// ─── Part: Toolbar.FilterBtn ──────────────────────────────────────────────────

export interface DataTableFilterBtnProps {
  onClick?: () => void;
  active?: boolean;
  label?: string;
  className?: string;
}

function DataTableFilterBtn({ onClick, active = false, label = "Filter", className }: DataTableFilterBtnProps) {
  const { variants } = React.useContext(DataTableContext);
  const { filterBtn } = dataTableVariants(variants);
  return (
    <Button.Root variant="neutral" mode="stroke" size="small" className={filterBtn({ class: className })} onClick={onClick} data-active={active || undefined}>
      <Button.Icon as={RiFilter3Fill} className={cn("text-muted-foreground", active && "text-primary-base")} />
      <span className={cn("text-paragraph-sm text-muted-foreground", active && "text-primary-base")}>{label}</span>
    </Button.Root>
  );
}
DataTableFilterBtn.displayName = "DataTable.Toolbar.FilterBtn";

// ─── Part: Toolbar.SortBtn ────────────────────────────────────────────────────

export interface DataTableSortBtnProps {
  onClick?: () => void;
  label?: string;
  className?: string;
}

function DataTableSortBtn({ onClick, label = "Sort by", className }: DataTableSortBtnProps) {
  const { variants } = React.useContext(DataTableContext);
  const { sortBtn } = dataTableVariants(variants);
  return (
    <Button.Root variant="neutral" mode="stroke" size="small" className={sortBtn({ class: className })} onClick={onClick}>
      <Button.Icon as={RiSortDesc} className="text-foreground-soft" />
      <span className="text-paragraph-sm text-muted-foreground">{label}</span>
      <Button.Icon as={RiArrowDownSLine} className="text-foreground-soft" />
    </Button.Root>
  );
}
DataTableSortBtn.displayName = "DataTable.Toolbar.SortBtn";

// ─── Part: Scroller ───────────────────────────────────────────────────────────

export type DataTableScrollerProps = React.HTMLAttributes<HTMLDivElement>;

function DataTableScroller({ className, children, ...rest }: DataTableScrollerProps) {
  const { variants } = React.useContext(DataTableContext);
  const { scroller } = dataTableVariants(variants);
  return (
    <div className={scroller({ class: className })} {...rest}>
      {children}
    </div>
  );
}
DataTableScroller.displayName = "DataTable.Scroller";

// ─── Part: Table ──────────────────────────────────────────────────────────────

export type DataTableTableProps = React.TableHTMLAttributes<HTMLTableElement>;

function DataTableTable({ className, children, ...rest }: DataTableTableProps) {
  const { variants } = React.useContext(DataTableContext);
  const { tableRoot } = dataTableVariants(variants);
  return (
    <Table.Root className={tableRoot({ class: className })} {...rest}>
      {children}
    </Table.Root>
  );
}
DataTableTable.displayName = "DataTable.Table";

// ─── Part: Header ─────────────────────────────────────────────────────────────

export type DataTableHeaderProps = React.HTMLAttributes<HTMLTableSectionElement>;

function DataTableHeader({ className, children, ...rest }: DataTableHeaderProps) {
  return (
    <Table.Header className={className} {...rest}>
      {children}
    </Table.Header>
  );
}
DataTableHeader.displayName = "DataTable.Header";

// ─── Part: Header.HeaderRow ───────────────────────────────────────────────────

export type DataTableHeaderRowProps = React.HTMLAttributes<HTMLTableRowElement>;

function DataTableHeaderRow({ className, children, ...rest }: DataTableHeaderRowProps) {
  const { variants } = React.useContext(DataTableContext);
  const { headerRow } = dataTableVariants(variants);
  return (
    <Table.Row className={headerRow({ class: className })} {...rest}>
      {children}
    </Table.Row>
  );
}
DataTableHeaderRow.displayName = "DataTable.Header.HeaderRow";

// ─── Part: Header.Head ────────────────────────────────────────────────────────

export type DataTableHeadProps = React.ThHTMLAttributes<HTMLTableCellElement>;

function DataTableHead({ className, children, ...rest }: DataTableHeadProps) {
  const { variants } = React.useContext(DataTableContext);
  const { head } = dataTableVariants(variants);
  return (
    <Table.Head className={head({ class: className })} {...rest}>
      {children}
    </Table.Head>
  );
}
DataTableHead.displayName = "DataTable.Header.Head";

// ─── Part: Body ───────────────────────────────────────────────────────────────

export interface DataTableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  spacing?: number;
}

function DataTableBody({ className, children, spacing, ...rest }: DataTableBodyProps) {
  return (
    <Table.Body className={className} spacing={spacing} {...rest}>
      {children}
    </Table.Body>
  );
}
DataTableBody.displayName = "DataTable.Body";

// ─── Part: Body.Row ───────────────────────────────────────────────────────────

export interface DataTableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean;
}

function DataTableRow({ selected, className, children, ...rest }: DataTableRowProps) {
  const { variants } = React.useContext(DataTableContext);
  const { bodyRow } = dataTableVariants(variants);
  return (
    <Table.Row data-state={selected ? "selected" : undefined} className={bodyRow({ class: className })} {...rest}>
      {children}
    </Table.Row>
  );
}
DataTableRow.displayName = "DataTable.Body.Row";

// ─── Part: Body.Cell ──────────────────────────────────────────────────────────

export type DataTableCellProps = React.TdHTMLAttributes<HTMLTableCellElement>;

function DataTableCell({ className, children, ...rest }: DataTableCellProps) {
  const { variants } = React.useContext(DataTableContext);
  const { cell } = dataTableVariants(variants);
  return (
    <Table.Cell className={cell({ class: className })} {...rest}>
      {children}
    </Table.Cell>
  );
}
DataTableCell.displayName = "DataTable.Body.Cell";

// ─── Part: Body.RowDivider ────────────────────────────────────────────────────

export type DataTableRowDividerProps = React.HTMLAttributes<HTMLTableRowElement>;

function DataTableRowDivider({ className, ...rest }: DataTableRowDividerProps) {
  const { variants } = React.useContext(DataTableContext);
  const { rowDivider } = dataTableVariants(variants);
  return <Table.RowDivider className={rowDivider({ class: className })} {...rest} />;
}
DataTableRowDivider.displayName = "DataTable.Body.RowDivider";

// ─── Part: Empty ──────────────────────────────────────────────────────────────

export interface DataTableEmptyProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  message?: string;
}

function DataTableEmpty({ icon, message = "No data found.", className, children, ...rest }: DataTableEmptyProps) {
  const { variants } = React.useContext(DataTableContext);
  const { empty, emptyText } = dataTableVariants(variants);
  return (
    <tr>
      <td colSpan={999}>
        <div className={empty({ class: className })} {...rest}>
          {children ?? (
            <>
              {icon}
              <p className={emptyText()}>{message}</p>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}
DataTableEmpty.displayName = "DataTable.Empty";

// ─── Part: Loading (skeleton) ─────────────────────────────────────────────────

/** Per-column skeleton shape, so the loading state mirrors the real cell content
 *  (avatar entity, text, status pill, …) at the real row height — a seamless swap. */
export type DataTableSkeletonShape = "avatar" | "text" | "badge" | "number" | "actions";

export interface DataTableLoadingProps {
  columnCount: number;
  rowCount?: number;
  /** Optional per-column shapes. Defaults to: avatar in col 0, a pill in the last
   *  column, text everywhere else — the common entity-table layout. */
  columns?: DataTableSkeletonShape[];
}

function DataTableCellSkeleton({ shape, rowIdx, colIdx }: { shape: DataTableSkeletonShape; rowIdx: number; colIdx: number }) {
  switch (shape) {
    case "avatar":
      return (
        <div className="flex items-center gap-3">
          <Skeleton.Root className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-col gap-1.5">
            <Skeleton.Root className="h-3.5 w-28" />
            <Skeleton.Root className="h-3 w-20" />
          </div>
        </div>
      );
    case "badge":
      return <Skeleton.Root className="h-6 w-20 rounded-full" />;
    case "number":
      return <Skeleton.Root className="ml-auto h-4 w-12" />;
    case "actions":
      return <Skeleton.Root className="ml-auto size-6 rounded-md" />;
    case "text":
    default:
      // vary width a little per row/col so the table doesn't look like a barcode
      return <Skeleton.Root className={cn("h-4", (rowIdx + colIdx) % 3 === 0 ? "w-2/3" : (rowIdx + colIdx) % 3 === 1 ? "w-1/2" : "w-3/4")} />;
  }
}

function DataTableLoading({ columnCount, rowCount = 5, columns }: DataTableLoadingProps) {
  const shapes: DataTableSkeletonShape[] =
    columns ?? Array.from({ length: columnCount }, (_, i) => (i === 0 ? "avatar" : i === columnCount - 1 ? "badge" : "text"));
  return (
    <>
      {Array.from({ length: rowCount }).map((_, rowIdx) => (
        <Table.Row key={rowIdx}>
          {shapes.map((shape, colIdx) => (
            <Table.Cell key={colIdx}>
              <DataTableCellSkeleton shape={shape} rowIdx={rowIdx} colIdx={colIdx} />
            </Table.Cell>
          ))}
        </Table.Row>
      ))}
    </>
  );
}
DataTableLoading.displayName = "DataTable.Loading";

// ─── Part: Pagination ─────────────────────────────────────────────────────────

export interface DataTablePaginationProps {
  table: TanstackTable<unknown>;
  paginationStyle?: DataTablePaginationStyle;
  className?: string;
}

function DataTablePagination({ table, paginationStyle = "full", className }: DataTablePaginationProps) {
  const { variants } = React.useContext(DataTableContext);
  const { pagination, paginationInfo, paginationButtons } = dataTableVariants(variants);

  const { pageIndex, pageSize } = table.getState().pagination;
  const totalRows = table.getFilteredRowModel().rows.length;
  const from = pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <div className={pagination({ class: className })}>
      {paginationStyle === "full" && (
        <span className={paginationInfo()}>
          {from}–{to} of {totalRows}
        </span>
      )}
      <div className={paginationButtons()}>
        <Button.Root
          variant="neutral"
          mode="stroke"
          size="xsmall"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          aria-label="Previous page"
        >
          <Button.Icon as={RiArrowLeftSLine} />
        </Button.Root>
        {paginationStyle === "full" && (
          <span className="text-paragraph-sm text-muted-foreground min-w-[6ch] text-center">
            Page {pageIndex + 1} / {table.getPageCount()}
          </span>
        )}
        <Button.Root variant="neutral" mode="stroke" size="xsmall" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} aria-label="Next page">
          <Button.Icon as={RiArrowRightSLine} />
        </Button.Root>
      </div>
    </div>
  );
}
DataTablePagination.displayName = "DataTable.Pagination";

// ─── Cell Renderers ───────────────────────────────────────────────────────────

// CellCheckbox
export interface CellCheckboxProps {
  checked: boolean | "indeterminate";
  onCheckedChange: (value: boolean) => void;
  ariaLabel?: string;
}
function CellCheckbox({ checked, onCheckedChange, ariaLabel = "Select row" }: CellCheckboxProps) {
  return <Checkbox.Root checked={checked} onCheckedChange={onCheckedChange} aria-label={ariaLabel} />;
}
CellCheckbox.displayName = "DataTable.CellCheckbox";

// CellAvatar
export interface CellAvatarProps {
  src?: string;
  name: string;
  sub?: string;
  color?: "gray" | "yellow" | "blue" | "sky" | "purple" | "red";
  size?: "24" | "32" | "40";
}
function CellAvatar({ src, name, sub, color = "gray", size = "40" }: CellAvatarProps) {
  return (
    <div className="flex items-center gap-3">
      <Avatar.Root size={size} color={color}>
        {src && <Avatar.Image src={src} />}
        {!src && name.slice(0, 2).toUpperCase()}
      </Avatar.Root>
      <div className="flex flex-col gap-0.5">
        <span className="text-label-sm text-foreground">{name}</span>
        {sub && <span className="text-paragraph-xs text-muted-foreground">{sub}</span>}
      </div>
    </div>
  );
}
CellAvatar.displayName = "DataTable.CellAvatar";

// CellAvatarGroup
export interface CellAvatarGroupProps {
  avatars: { src: string; name?: string }[];
  overflow?: number;
  size?: "24" | "32" | "40";
}
function CellAvatarGroup({ avatars, overflow, size = "32" }: CellAvatarGroupProps) {
  return (
    <AvatarGroup.Root size={size}>
      {avatars.map((a, i) => (
        <Avatar.Root key={i} size={size} color="gray">
          <Avatar.Image src={a.src} />
        </Avatar.Root>
      ))}
      {overflow !== undefined && overflow > 0 && <AvatarGroup.Overflow>+{overflow}</AvatarGroup.Overflow>}
    </AvatarGroup.Root>
  );
}
CellAvatarGroup.displayName = "DataTable.CellAvatarGroup";

// CellEntity — logo + primary + secondary (like company name with description)
export interface CellEntityProps {
  logoSrc?: string;
  primary: string;
  secondary?: string;
  logoSize?: number;
}
function CellEntity({ logoSrc, primary, secondary, logoSize = 28 }: CellEntityProps) {
  return (
    <div className="flex items-center gap-3">
      {logoSrc && (
        <div className="bg-card ring-border flex shrink-0 items-center justify-center rounded-full ring-1 ring-inset" style={{ width: 40, height: 40 }}>
          <img src={logoSrc} alt="" style={{ width: logoSize, height: logoSize }} />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-label-sm text-foreground">{primary}</span>
        {secondary && <span className="text-paragraph-xs text-muted-foreground truncate">{secondary}</span>}
      </div>
    </div>
  );
}
CellEntity.displayName = "DataTable.CellEntity";

// CellFile
export interface CellFileProps {
  fileName: string;
  fileSize?: string;
  format?: string;
  color?: "red" | "orange" | "yellow" | "green" | "sky" | "blue" | "purple" | "pink" | "gray";
}
function CellFile({ fileName, fileSize, format = "PDF", color = "gray" }: CellFileProps) {
  return (
    <div className="flex items-center gap-3">
      <FileFormatIcon.Root format={format as Parameters<typeof FileFormatIcon.Root>[0]["format"]} size="small" color={color} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-label-sm text-foreground truncate">{fileName}</span>
        {fileSize && <span className="text-paragraph-xs text-muted-foreground">{fileSize}</span>}
      </div>
    </div>
  );
}
CellFile.displayName = "DataTable.CellFile";

// CellStatus
export interface CellStatusProps {
  tone: DataTableStatusTone;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}
function CellStatus({ tone, label, icon: Icon }: CellStatusProps) {
  return (
    <StatusBadge.Root status={tone}>
      {Icon && <StatusBadge.Icon as={Icon} />}
      {!Icon && <StatusBadge.Icon as={RiCheckboxCircleFill} />}
      {label}
    </StatusBadge.Root>
  );
}
CellStatus.displayName = "DataTable.CellStatus";

// CellBadges
export interface CellBadgeItem {
  label: string;
  color?: "gray" | "blue" | "orange" | "red" | "green" | "yellow" | "purple" | "sky" | "pink" | "teal";
}
export interface CellBadgesProps {
  badges: CellBadgeItem[];
  overflow?: number;
}
function CellBadges({ badges, overflow }: CellBadgesProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {badges.map((b, i) => (
        <Badge.Root key={i} color={b.color ?? "gray"} variant="lighter" size="medium">
          <span className="whitespace-nowrap">{b.label}</span>
        </Badge.Root>
      ))}
      {overflow !== undefined && overflow > 0 && (
        <Badge.Root color="gray" variant="lighter" size="medium">
          +{overflow}
        </Badge.Root>
      )}
    </div>
  );
}
CellBadges.displayName = "DataTable.CellBadges";

// CellProgress
export interface CellProgressProps {
  value: number;
  max?: number;
  color?: "blue" | "red" | "orange" | "green";
  showLabel?: boolean;
}
function CellProgress({ value, max = 100, color = "blue", showLabel = true }: CellProgressProps) {
  const pct = Math.round((Math.min(value, max) / max) * 100);
  const effectiveColor = pct >= 100 ? "green" : color;
  return (
    <div className="flex min-w-[100px] flex-col gap-1">
      <ProgressBar.Root value={value} max={max} color={effectiveColor} />
      {showLabel && <span className="text-paragraph-xs text-muted-foreground">{pct}%</span>}
    </div>
  );
}
CellProgress.displayName = "DataTable.CellProgress";

// CellStarRating
export interface CellStarRatingProps {
  rating: number;
  max?: number;
}
function CellStarRating({ rating, max = 5 }: CellStarRatingProps) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => {
        if (rating >= i + 1) return <RiStarFill key={i} className="size-4 text-yellow-500" />;
        if (rating >= i + 0.5) return <RiStarHalfFill key={i} className="size-4 text-yellow-500" />;
        return <RiStarLine key={i} className="text-stroke-sub-300 size-4" />;
      })}
    </div>
  );
}
CellStarRating.displayName = "DataTable.CellStarRating";

// CellAmount — normalized locale/currency (no tr-TR artifacts)
export interface CellAmountProps {
  amount: number;
  locale?: string;
  currency?: string;
  showSign?: boolean;
}
function CellAmount({ amount, locale = "en-US", currency = "USD", showSign = true }: CellAmountProps) {
  const formatted = amount.toLocaleString(locale, { style: "currency", currency, minimumFractionDigits: 2 });
  const isPositive = amount >= 0;
  return (
    <span
      className={cn(
        "text-paragraph-sm font-medium",
        isPositive ? "text-success-dark mirror-dark:text-success-light" : "text-error-dark mirror-dark:text-error-light",
      )}
    >
      {showSign && isPositive && amount !== 0 ? "+" : ""}
      {formatted}
    </span>
  );
}
CellAmount.displayName = "DataTable.CellAmount";

// CellActions — menu (dropdown) or inline buttons
export interface CellActionsProps {
  actions: DataTableActionItem[];
  style?: DataTableActionsStyle;
}
function CellActions({ actions, style }: CellActionsProps) {
  const { actionsStyle } = React.useContext(DataTableContext);
  const resolvedStyle = style ?? actionsStyle;

  if (resolvedStyle === "inline") {
    return (
      <div className="flex items-center gap-1">
        {actions.map((a, i) => {
          const Icon = a.icon;
          return (
            <Button.Root
              key={i}
              variant="neutral"
              mode="ghost"
              size="xsmall"
              onClick={a.onAction}
              className={cn(a.destructive && "text-error-base hover:text-error-dark mirror-dark:text-error-light")}
              aria-label={a.label}
            >
              {Icon ? <Button.Icon as={Icon} /> : <span className="text-label-xs">{a.label}</span>}
            </Button.Root>
          );
        })}
      </div>
    );
  }

  // menu style — dropdown
  return (
    <Dropdown.Root>
      <Dropdown.Trigger asChild>
        <Button.Root variant="neutral" mode="ghost" size="xsmall" aria-label="Row actions">
          <Button.Icon as={RiMore2Line} />
        </Button.Root>
      </Dropdown.Trigger>
      <Dropdown.Content align="end">
        {actions.map((a, i) => {
          const Icon = a.icon;
          return (
            <Dropdown.Item key={i} onSelect={a.onAction} className={cn(a.destructive && "text-error-base data-[highlighted]:bg-error-lighter")}>
              {Icon && <Dropdown.ItemIcon as={Icon} />}
              {a.label}
            </Dropdown.Item>
          );
        })}
      </Dropdown.Content>
    </Dropdown.Root>
  );
}
CellActions.displayName = "DataTable.CellActions";

// ─── Composed DataTable — full controlled table ────────────────────────────────

export interface DataTableProps<TData> {
  // Data
  data: TData[];
  columns: ColumnDef<TData>[];
  // Toolbar / Filtering
  filterTabs?: DataTableFilterTab[];
  filterValue?: string;
  onFilterChange?: (value: string) => void;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
  showFilterBtn?: boolean;
  showSortBtn?: boolean;
  toolbarSlotLeft?: React.ReactNode;
  toolbarSlotRight?: React.ReactNode;
  // Selection
  selectable?: boolean;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: (value: RowSelectionState) => void;
  // Sorting
  sortable?: boolean;
  sorting?: SortingState;
  onSortingChange?: (value: SortingState) => void;
  manualSorting?: boolean;
  // Pagination
  pagination?: boolean;
  paginationState?: PaginationState;
  onPaginationChange?: (value: PaginationState) => void;
  manualPagination?: boolean;
  paginationStyle?: DataTablePaginationStyle;
  pageCount?: number;
  // Appearance
  density?: DataTableDensity;
  stickyHeader?: boolean;
  zebraStripe?: boolean;
  rowDividers?: boolean;
  bordered?: boolean;
  actionsStyle?: DataTableActionsStyle;
  // Loading / empty / error
  loading?: boolean;
  skeletonRowCount?: number;
  emptySlot?: React.ReactNode;
  errorSlot?: React.ReactNode;
  // Row customization
  renderRow?: (row: Row<TData>) => React.ReactNode;
  className?: string;
}

function DataTableComposed<TData>({
  data,
  columns,
  filterTabs,
  filterValue = "all",
  onFilterChange,
  searchValue = "",
  onSearchChange,
  showSearch = true,
  showFilterBtn = true,
  showSortBtn = true,
  toolbarSlotLeft,
  toolbarSlotRight,
  selectable = false,
  rowSelection: controlledRowSelection,
  onRowSelectionChange,
  sortable = true,
  sorting: controlledSorting,
  onSortingChange,
  manualSorting = false,
  pagination: enablePagination = false,
  paginationState: controlledPagination,
  onPaginationChange,
  manualPagination = false,
  paginationStyle = "full",
  pageCount,
  density = "default",
  stickyHeader = false,
  zebraStripe = false,
  rowDividers = true,
  bordered = false,
  actionsStyle = "menu",
  loading = false,
  skeletonRowCount = 5,
  emptySlot,
  errorSlot,
  renderRow,
  className,
}: DataTableProps<TData>) {
  const [internalSorting, setInternalSorting] = React.useState<SortingState>([]);
  const [internalRowSelection, setInternalRowSelection] = React.useState<RowSelectionState>({});
  const [internalPagination, setInternalPagination] = React.useState<PaginationState>({ pageIndex: 0, pageSize: 10 });

  const sorting = controlledSorting ?? internalSorting;
  const rowSelectionState = controlledRowSelection ?? internalRowSelection;
  const paginationStateResolved = controlledPagination ?? internalPagination;

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      rowSelection: rowSelectionState,
      ...(enablePagination ? { pagination: paginationStateResolved } : {}),
    },
    onSortingChange: (updater) => {
      const newValue = typeof updater === "function" ? updater(sorting) : updater;
      if (onSortingChange) onSortingChange(newValue);
      else setInternalSorting(newValue);
    },
    onRowSelectionChange: (updater) => {
      const newValue = typeof updater === "function" ? updater(rowSelectionState) : updater;
      if (onRowSelectionChange) onRowSelectionChange(newValue);
      else setInternalRowSelection(newValue);
    },
    ...(enablePagination && {
      onPaginationChange: (updater) => {
        const newValue = typeof updater === "function" ? updater(paginationStateResolved) : updater;
        if (onPaginationChange) onPaginationChange(newValue);
        else setInternalPagination(newValue);
      },
    }),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: sortable ? getSortedRowModel() : undefined,
    getPaginationRowModel: enablePagination ? getPaginationRowModel() : undefined,
    manualSorting,
    manualPagination,
    ...(pageCount !== undefined && { pageCount }),
    enableRowSelection: selectable,
  });

  const hasRows = table.getRowModel().rows.length > 0;
  const colCount = columns.length;

  // Build toolbar if needed
  const hasToolbar = filterTabs || showSearch || showFilterBtn || showSortBtn || toolbarSlotLeft || toolbarSlotRight;

  return (
    <DataTableRoot
      density={density}
      stickyHeader={stickyHeader}
      zebraStripe={zebraStripe}
      bordered={bordered}
      actionsStyle={actionsStyle}
      className={className}
    >
      {hasToolbar && (
        <DataTableToolbar
          slotLeft={
            <>
              {toolbarSlotLeft}
              {filterTabs && <DataTableFilterTabs tabs={filterTabs} value={filterValue} onValueChange={onFilterChange ?? (() => undefined)} />}
            </>
          }
          slotRight={
            <>
              {showSearch && <DataTableSearch value={searchValue} onChange={onSearchChange ?? (() => undefined)} />}
              <div className="flex w-full gap-3 sm:w-auto">
                {showFilterBtn && <DataTableFilterBtn />}
                {showSortBtn && <DataTableSortBtn />}
                {toolbarSlotRight}
              </div>
            </>
          }
        />
      )}

      <DataTableScroller>
        <DataTableTable>
          <DataTableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <DataTableHeaderRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <DataTableHead key={header.id} className={header.id === "select" ? "pr-0" : ""}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </DataTableHead>
                ))}
              </DataTableHeaderRow>
            ))}
          </DataTableHeader>

          <DataTableBody>
            {loading && <DataTableLoading columnCount={colCount} rowCount={skeletonRowCount} />}

            {!loading && !hasRows && (
              <>
                {errorSlot ? (
                  <tr>
                    <td colSpan={999}>{errorSlot}</td>
                  </tr>
                ) : emptySlot ? (
                  <tr>
                    <td colSpan={999}>{emptySlot}</td>
                  </tr>
                ) : (
                  <DataTableEmpty />
                )}
              </>
            )}

            {!loading &&
              hasRows &&
              table.getRowModel().rows.map((row, i, arr) => {
                if (renderRow) return <React.Fragment key={row.id}>{renderRow(row)}</React.Fragment>;

                return (
                  <React.Fragment key={row.id}>
                    <DataTableRow selected={row.getIsSelected()}>
                      {row.getVisibleCells().map((cell) => (
                        <DataTableCell key={cell.id} className={cell.column.id === "select" ? "pr-0" : ""}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </DataTableCell>
                      ))}
                    </DataTableRow>
                    {rowDividers && i < arr.length - 1 && <DataTableRowDivider />}
                  </React.Fragment>
                );
              })}
          </DataTableBody>
        </DataTableTable>
      </DataTableScroller>

      {enablePagination && (
        // cast to unknown to satisfy generic Table constraint
        <DataTablePagination table={table as unknown as TanstackTable<unknown>} paginationStyle={paginationStyle} />
      )}
    </DataTableRoot>
  );
}
DataTableComposed.displayName = "DataTable";

// ─── Column-def factories ─────────────────────────────────────────────────────
// These reduce boilerplate for callers; each returns a fully-typed ColumnDef.

function colSelect<TData>(): ColumnDef<TData> {
  return {
    id: "select",
    header: ({ table }) => (
      <Checkbox.Root
        checked={table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? "indeterminate" : false}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => <Checkbox.Root checked={row.getIsSelected()} onCheckedChange={(value) => row.toggleSelected(!!value)} aria-label="Select row" />,
    enableSorting: false,
  };
}

function colText<TData>(id: string, accessor: keyof TData | string, label: string, opts?: { width?: number; sortable?: boolean }): ColumnDef<TData> {
  return {
    id,
    accessorKey: accessor as string,
    header: ({ column }) => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
        {opts?.sortable !== false && (
          <button type="button" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            <SortIcon state={column.getIsSorted()} />
          </button>
        )}
      </div>
    ),
    cell: ({ getValue }) => <span className="text-paragraph-sm text-muted-foreground">{String(getValue() ?? "")}</span>,
  };
}

function colAvatar<TData>(
  id: string,
  label: string,
  accessor: (row: TData) => { src?: string; name: string; sub?: string; color?: CellAvatarProps["color"] },
  opts?: { width?: number },
): ColumnDef<TData> {
  return {
    id,
    header: ({ column }) => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
        <button type="button" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          <SortIcon state={column.getIsSorted()} />
        </button>
      </div>
    ),
    cell: ({ row }) => {
      const data = accessor(row.original);
      return <CellAvatar {...data} />;
    },
    accessorFn: (row) => accessor(row).name,
  };
}

function colAvatarGroup<TData>(
  id: string,
  label: string,
  accessor: (row: TData) => { avatars: { src: string }[]; overflow?: number },
  opts?: { width?: number },
): ColumnDef<TData> {
  return {
    id,
    header: () => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
      </div>
    ),
    cell: ({ row }) => {
      const data = accessor(row.original);
      return <CellAvatarGroup {...data} />;
    },
    enableSorting: false,
  };
}

function colEntity<TData>(
  id: string,
  label: string,
  accessor: (row: TData) => { logoSrc?: string; primary: string; secondary?: string },
  opts?: { width?: number },
): ColumnDef<TData> {
  return {
    id,
    header: ({ column }) => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
        <button type="button" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          <SortIcon state={column.getIsSorted()} />
        </button>
      </div>
    ),
    cell: ({ row }) => {
      const data = accessor(row.original);
      return <CellEntity {...data} />;
    },
    accessorFn: (row) => accessor(row).primary,
  };
}

function colFile<TData>(
  id: string,
  label: string,
  accessor: (row: TData) => { fileName: string; fileSize?: string; format?: string; color?: CellFileProps["color"] },
  opts?: { width?: number },
): ColumnDef<TData> {
  return {
    id,
    header: ({ column }) => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
        <button type="button" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          <SortIcon state={column.getIsSorted()} />
        </button>
      </div>
    ),
    cell: ({ row }) => {
      const data = accessor(row.original);
      return <CellFile {...data} />;
    },
    accessorFn: (row) => accessor(row).fileName,
  };
}

function colStatus<TData>(
  id: string,
  label: string,
  accessor: (row: TData) => { tone: DataTableStatusTone; label: string; icon?: React.ComponentType<{ className?: string }> },
  opts?: { width?: number },
): ColumnDef<TData> {
  return {
    id,
    header: ({ column }) => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
        <button type="button" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          <SortIcon state={column.getIsSorted()} />
        </button>
      </div>
    ),
    cell: ({ row }) => {
      const data = accessor(row.original);
      return <CellStatus {...data} />;
    },
    accessorFn: (row) => accessor(row).label,
  };
}

function colBadges<TData>(
  id: string,
  label: string,
  accessor: (row: TData) => { badges: CellBadgeItem[]; overflow?: number },
  opts?: { width?: number },
): ColumnDef<TData> {
  return {
    id,
    header: () => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
      </div>
    ),
    cell: ({ row }) => {
      const data = accessor(row.original);
      return <CellBadges {...data} />;
    },
    enableSorting: false,
  };
}

function colProgress<TData>(
  id: string,
  label: string,
  accessor: (row: TData) => { value: number; max?: number; color?: CellProgressProps["color"] },
  opts?: { width?: number },
): ColumnDef<TData> {
  return {
    id,
    header: ({ column }) => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
        <button type="button" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          <SortIcon state={column.getIsSorted()} />
        </button>
      </div>
    ),
    cell: ({ row }) => {
      const data = accessor(row.original);
      return <CellProgress {...data} />;
    },
    accessorFn: (row) => accessor(row).value,
  };
}

function colStarRating<TData>(
  id: string,
  label: string,
  accessor: (row: TData) => { rating: number; max?: number },
  opts?: { width?: number },
): ColumnDef<TData> {
  return {
    id,
    header: ({ column }) => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
        <button type="button" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          <SortIcon state={column.getIsSorted()} />
        </button>
      </div>
    ),
    cell: ({ row }) => {
      const data = accessor(row.original);
      return <CellStarRating {...data} />;
    },
    accessorFn: (row) => accessor(row).rating,
  };
}

function colAmount<TData>(
  id: string,
  label: string,
  accessor: (row: TData) => number,
  opts?: { locale?: string; currency?: string; showSign?: boolean; width?: number },
): ColumnDef<TData> {
  return {
    id,
    header: ({ column }) => (
      <div className={cn("flex items-center gap-0.5", opts?.width && `w-[${opts.width}px]`)}>
        <span className="text-paragraph-sm text-muted-foreground">{label}</span>
        <button type="button" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          <SortIcon state={column.getIsSorted()} />
        </button>
      </div>
    ),
    cell: ({ row }) => (
      <CellAmount amount={accessor(row.original)} locale={opts?.locale ?? "en-US"} currency={opts?.currency ?? "USD"} showSign={opts?.showSign ?? true} />
    ),
    accessorFn: (row) => accessor(row),
  };
}

function colActions<TData>(accessor: (row: TData) => DataTableActionItem[], opts?: { style?: DataTableActionsStyle }): ColumnDef<TData> {
  return {
    id: "actions",
    enableHiding: false,
    enableSorting: false,
    cell: ({ row }) => <CellActions actions={accessor(row.original)} style={opts?.style} />,
  };
}

const col = {
  select: colSelect,
  text: colText,
  avatar: colAvatar,
  entity: colEntity,
  avatarGroup: colAvatarGroup,
  file: colFile,
  status: colStatus,
  badges: colBadges,
  progress: colProgress,
  starRating: colStarRating,
  amount: colAmount,
  actions: colActions,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  DataTableRoot as Root,
  DataTableToolbar as Toolbar,
  DataTableFilterTabs as FilterTabs,
  DataTableSearch as Search,
  DataTableFilterBtn as FilterBtn,
  DataTableSortBtn as SortBtn,
  DataTableScroller as Scroller,
  DataTableTable as TableEl,
  DataTableHeader as Header,
  DataTableHeaderRow as HeaderRow,
  DataTableHead as Head,
  DataTableBody as Body,
  DataTableRow as Row,
  DataTableCell as Cell,
  DataTableRowDivider as RowDivider,
  DataTableEmpty as Empty,
  DataTableLoading as Loading,
  DataTablePagination as Pagination,
  // Cell renderers
  CellCheckbox,
  CellAvatar,
  CellAvatarGroup,
  CellEntity,
  CellFile,
  CellStatus,
  CellBadges,
  CellProgress,
  CellStarRating,
  CellAmount,
  CellActions,
  // Composed convenience
  DataTableComposed as DataTable,
  // Column-def factories
  col,
};

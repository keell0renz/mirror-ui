// mirror-ui — AccountMenu
// Block §5.3 — User/profile dropdown: identity header + plan block + grouped nav + footer CTA.
// Compound dot-namespace API, tv() variants, headless useAccountMenu hook, presets.

"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { RiAddLine, RiLogoutBoxRLine, RiShieldCheckLine, RiUserLine } from "@remixicon/react";

import * as Avatar from "@/components/ui/avatar";
import * as Badge from "@/components/ui/badge";
import * as Button from "@/components/ui/button";
import * as Divider from "@/components/ui/divider";
import * as Dropdown from "@/components/ui/dropdown";
import * as Kbd from "@/components/ui/kbd";
import { cn } from "@/lib/utils/cn";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

// ─── Types ───────────────────────────────────────────────────────────────────

export type AccountMenuAlign = "start" | "center" | "end";
export type AccountMenuSide = "top" | "right" | "bottom" | "left";

export type AccountMenuIdentity = {
  name: string;
  email: string;
  avatarSrc?: string;
  avatarColor?: "gray" | "yellow" | "blue" | "sky" | "purple" | "red";
  verified?: boolean;
  badge?: { label: string; color?: "red" | "green" | "blue" | "purple" | "sky" | "orange" };
};

export type AccountMenuPlan = {
  label: string;
  detail?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export type AccountMenuItem = {
  id: string;
  label: string;
  icon?: React.ElementType;
  iconSrc?: string;
  disabled?: boolean;
  destructive?: boolean;
  shortcut?: string[];
  href?: string;
  onSelect?: () => void;
};

export type AccountMenuGroup = {
  id: string;
  label?: string;
  items: AccountMenuItem[];
};

// ─── tv() Variants ───────────────────────────────────────────────────────────

const accountMenuVariants = tv({
  slots: {
    content: [
      "mirror-ui",
      "bg-card shadow-regular-md ring-border z-50 w-[280px] overflow-hidden rounded-2xl p-2 ring-1 ring-inset",
      "flex flex-col gap-1",
      "data-[side=bottom]:origin-top data-[side=left]:origin-right data-[side=right]:origin-left data-[side=top]:origin-bottom",
      "scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-out data-[state=open]:scale-100 data-[state=open]:opacity-100",
    ],
    identityBlock: "flex items-center gap-3 p-2",
    identityMeta: "flex min-w-0 flex-1 flex-col",
    identityName: "text-label-sm text-foreground flex items-center gap-1.5 truncate",
    identityEmail: "text-paragraph-xs text-muted-foreground mt-0.5 truncate",
    identityVerified: "text-verified-base size-4 shrink-0",
    planBlock: "flex items-center gap-3 p-2",
    planMeta: "flex min-w-0 flex-1 flex-col",
    planLabel: "text-label-sm text-foreground",
    planDetail: "text-paragraph-xs text-muted-foreground mt-0.5",
    groupLabel: "text-subheading-xs text-foreground-soft px-2 py-1 uppercase",
    item: [
      "group/item text-paragraph-sm text-foreground relative cursor-pointer rounded-lg p-2 outline-none select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      "data-[highlighted]:bg-muted",
      "focus:outline-none",
      "data-[disabled]:pointer-events-none data-[disabled]:text-foreground-disabled",
    ],
    itemDestructive: [
      "group/item text-paragraph-sm text-error-base relative cursor-pointer rounded-lg p-2 outline-none select-none",
      "flex items-center gap-2",
      "transition duration-200 ease-out",
      "data-[highlighted]:bg-error-lighter",
      "focus:outline-none",
      "data-[disabled]:pointer-events-none data-[disabled]:text-foreground-disabled",
    ],
    itemIcon: ["text-muted-foreground size-5 shrink-0", "group-has-[[data-disabled]]:text-foreground-disabled"],
    itemIconDestructive: ["text-error-base size-5 shrink-0", "group-has-[[data-disabled]]:text-foreground-disabled"],
    itemShortcut: "ml-auto flex items-center gap-0.5",
    footerBlock: "flex items-center gap-3 p-2",
    loadingSkeleton: "flex items-center gap-3 p-2 animate-pulse",
    skeletonAvatar: "bg-accent size-10 shrink-0 rounded-full",
    skeletonLine: "bg-accent rounded",
  },
  variants: {
    width: {
      default: { content: "w-[280px]" },
      wide: { content: "w-[320px]" },
      narrow: { content: "w-[240px]" },
    },
  },
  defaultVariants: {
    width: "default",
  },
});

type AccountMenuVariantProps = VariantProps<typeof accountMenuVariants>;

// ─── Context ─────────────────────────────────────────────────────────────────

interface AccountMenuContextValue {
  variants: AccountMenuVariantProps;
}
const AccountMenuContext = React.createContext<AccountMenuContextValue>({ variants: {} });

// ─── Headless Hook ────────────────────────────────────────────────────────────

export interface UseAccountMenuOptions {
  defaultOpen?: boolean;
}

export interface UseAccountMenuReturn {
  open: boolean;
  setOpen: (v: boolean) => void;
  toggle: () => void;
}

function useAccountMenu(opts: UseAccountMenuOptions = {}): UseAccountMenuReturn {
  const [open, setOpen] = React.useState(opts.defaultOpen ?? false);
  const toggle = React.useCallback(() => setOpen((v) => !v), []);
  return { open, setOpen, toggle };
}

// ─── Part: Root ──────────────────────────────────────────────────────────────

export interface AccountMenuRootProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
  width?: AccountMenuVariantProps["width"];
  /** Radix modal mode traps the page (blocks outside clicks). Off by default so the menu never freezes the page. */
  modal?: boolean;
}

function AccountMenuRoot({ open, onOpenChange, children, width = "default", modal = false }: AccountMenuRootProps) {
  const ctx = React.useMemo<AccountMenuContextValue>(() => ({ variants: { width } }), [width]);
  return (
    <AccountMenuContext.Provider value={ctx}>
      <Dropdown.Root open={open} onOpenChange={onOpenChange} modal={modal}>
        {children}
      </Dropdown.Root>
    </AccountMenuContext.Provider>
  );
}
AccountMenuRoot.displayName = "AccountMenu.Root";

// ─── Part: Trigger ───────────────────────────────────────────────────────────

export interface AccountMenuTriggerProps {
  children?: React.ReactNode;
  asChild?: boolean;
}

function AccountMenuTrigger({ children, asChild }: AccountMenuTriggerProps) {
  return <Dropdown.Trigger asChild={asChild}>{children}</Dropdown.Trigger>;
}
AccountMenuTrigger.displayName = "AccountMenu.Trigger";

// ─── Part: Content ────────────────────────────────────────────────────────────

export interface AccountMenuContentProps extends Omit<React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>, "align" | "side"> {
  align?: AccountMenuAlign;
  side?: AccountMenuSide;
  sideOffset?: number;
}

const AccountMenuContent = React.forwardRef<React.ComponentRef<typeof DropdownMenuPrimitive.Content>, AccountMenuContentProps>(
  ({ className, align = "end", side = "bottom", sideOffset = 8, children, ...rest }, ref) => {
    const { variants } = React.useContext(AccountMenuContext);
    const { content } = accountMenuVariants(variants);

    return (
      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content ref={ref} align={align} side={side} sideOffset={sideOffset} className={content({ class: className })} {...rest}>
          {children}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    );
  },
);
AccountMenuContent.displayName = "AccountMenu.Content";

// ─── Part: IdentityBlock ─────────────────────────────────────────────────────

export interface AccountMenuIdentityBlockProps {
  identity?: AccountMenuIdentity;
  loading?: boolean;
  className?: string;
}

function AccountMenuIdentityBlock({ identity, loading = false, className }: AccountMenuIdentityBlockProps) {
  const { variants } = React.useContext(AccountMenuContext);
  const { identityBlock, identityMeta, identityName, identityEmail, identityVerified, loadingSkeleton, skeletonAvatar, skeletonLine } =
    accountMenuVariants(variants);

  if (loading) {
    return (
      <div className={loadingSkeleton({ class: className })}>
        <div className={skeletonAvatar()} />
        <div className="flex flex-1 flex-col gap-2">
          <div className={skeletonLine({ class: "h-3.5 w-24" })} />
          <div className={skeletonLine({ class: "h-3 w-32" })} />
        </div>
      </div>
    );
  }

  if (!identity) return null;

  const initials = identity.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={identityBlock({ class: className })}>
      <Avatar.Root size="40" color={identity.avatarColor ?? "sky"}>
        {identity.avatarSrc ? <Avatar.Image src={identity.avatarSrc} /> : <span>{initials}</span>}
        {identity.verified && (
          <Avatar.Indicator position="top">
            <VerifiedBadgeSVG />
          </Avatar.Indicator>
        )}
      </Avatar.Root>
      <div className={identityMeta()}>
        <div className={identityName()}>
          <span className="truncate">{identity.name}</span>
          {identity.verified && <RiShieldCheckLine className={identityVerified()} />}
        </div>
        <div className={identityEmail()}>{identity.email}</div>
      </div>
      {identity.badge && (
        <Badge.Root variant="light" color={identity.badge.color ?? "blue"} size="medium">
          {identity.badge.label}
        </Badge.Root>
      )}
    </div>
  );
}
AccountMenuIdentityBlock.displayName = "AccountMenu.IdentityBlock";

// ─── Part: PlanBlock ─────────────────────────────────────────────────────────

export interface AccountMenuPlanBlockProps {
  plan: AccountMenuPlan;
  className?: string;
}

function AccountMenuPlanBlock({ plan, className }: AccountMenuPlanBlockProps) {
  const { variants } = React.useContext(AccountMenuContext);
  const { planBlock, planMeta, planLabel, planDetail } = accountMenuVariants(variants);

  return (
    <div className={planBlock({ class: className })}>
      <div className={planMeta()}>
        <div className={planLabel()}>{plan.label}</div>
        {plan.detail && <div className={planDetail()}>{plan.detail}</div>}
      </div>
      {plan.actionLabel && plan.onAction && (
        <Button.Root variant="primary" mode="lighter" size="xsmall" onClick={plan.onAction}>
          {plan.actionLabel}
        </Button.Root>
      )}
    </div>
  );
}
AccountMenuPlanBlock.displayName = "AccountMenu.PlanBlock";

// ─── Part: Group ─────────────────────────────────────────────────────────────

export interface AccountMenuGroupProps {
  children?: React.ReactNode;
  className?: string;
}

const AccountMenuGroup = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Group>,
  AccountMenuGroupProps & Omit<React.ComponentPropsWithoutRef<typeof Dropdown.Group>, "children">
>(({ className, children, ...rest }, ref) => (
  <Dropdown.Group ref={ref} className={cn("flex flex-col gap-1", className)} {...rest}>
    {children}
  </Dropdown.Group>
));
AccountMenuGroup.displayName = "AccountMenu.Group";

// ─── Part: GroupLabel ─────────────────────────────────────────────────────────

export interface AccountMenuGroupLabelProps {
  children?: React.ReactNode;
  className?: string;
}

const AccountMenuGroupLabel = React.forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitive.Label>,
  AccountMenuGroupLabelProps & Omit<React.ComponentPropsWithoutRef<typeof Dropdown.Label>, "children">
>(({ className, children, ...rest }, ref) => {
  const { variants } = React.useContext(AccountMenuContext);
  const { groupLabel } = accountMenuVariants(variants);
  return (
    <Dropdown.Label ref={ref} className={groupLabel({ class: className })} {...rest}>
      {children}
    </Dropdown.Label>
  );
});
AccountMenuGroupLabel.displayName = "AccountMenu.GroupLabel";

// ─── Part: ItemIcon ───────────────────────────────────────────────────────────

export interface AccountMenuItemIconProps {
  as?: React.ElementType;
  className?: string;
  destructive?: boolean;
  src?: string;
  [key: string]: unknown;
}

function AccountMenuItemIcon({ as, className, destructive = false, ...rest }: AccountMenuItemIconProps) {
  const { variants } = React.useContext(AccountMenuContext);
  const { itemIcon, itemIconDestructive } = accountMenuVariants(variants);
  const IconComp = as ?? "div";
  return <IconComp className={cn(destructive ? itemIconDestructive() : itemIcon(), className)} {...rest} />;
}
AccountMenuItemIcon.displayName = "AccountMenu.ItemIcon";

// ─── Part: Item ───────────────────────────────────────────────────────────────

export interface AccountMenuItemProps extends Omit<React.ComponentPropsWithoutRef<typeof Dropdown.Item>, "children"> {
  icon?: React.ElementType;
  disabled?: boolean;
  shortcut?: string[];
  children?: React.ReactNode;
  className?: string;
  iconSrc?: string;
}

const AccountMenuItem = React.forwardRef<React.ComponentRef<typeof Dropdown.Item>, AccountMenuItemProps>(
  ({ icon, iconSrc, disabled, shortcut, children, className, ...rest }, ref) => {
    const { variants } = React.useContext(AccountMenuContext);
    const { item, itemShortcut } = accountMenuVariants(variants);

    return (
      <Dropdown.Item ref={ref} disabled={disabled} className={item({ class: className })} {...rest}>
        {(icon || iconSrc) && <AccountMenuItemIcon as={icon ?? "img"} src={iconSrc} />}
        <span className="flex-1">{children}</span>
        {shortcut && shortcut.length > 0 && (
          <span className={itemShortcut()}>
            {shortcut.map((k, i) => (
              <Kbd.Root key={i}>{k}</Kbd.Root>
            ))}
          </span>
        )}
      </Dropdown.Item>
    );
  },
);
AccountMenuItem.displayName = "AccountMenu.Item";

// Attach ItemIcon to Item as a sub-property for dot-namespace access
(AccountMenuItem as React.ForwardRefExoticComponent<AccountMenuItemProps> & { ItemIcon: typeof AccountMenuItemIcon }).ItemIcon = AccountMenuItemIcon;

// ─── Part: DestructiveItem ────────────────────────────────────────────────────

export interface AccountMenuDestructiveItemProps extends Omit<React.ComponentPropsWithoutRef<typeof Dropdown.Item>, "children"> {
  icon?: React.ElementType;
  disabled?: boolean;
  shortcut?: string[];
  children?: React.ReactNode;
  className?: string;
}

const AccountMenuDestructiveItem = React.forwardRef<React.ComponentRef<typeof Dropdown.Item>, AccountMenuDestructiveItemProps>(
  ({ icon, disabled, shortcut, children, className, ...rest }, ref) => {
    const { variants } = React.useContext(AccountMenuContext);
    const { itemDestructive, itemShortcut } = accountMenuVariants(variants);

    return (
      <Dropdown.Item ref={ref} disabled={disabled} className={itemDestructive({ class: className })} {...rest}>
        {icon && <AccountMenuItemIcon as={icon} destructive />}
        <span className="flex-1">{children}</span>
        {shortcut && shortcut.length > 0 && (
          <span className={itemShortcut()}>
            {shortcut.map((k, i) => (
              <Kbd.Root key={i}>{k}</Kbd.Root>
            ))}
          </span>
        )}
      </Dropdown.Item>
    );
  },
);
AccountMenuDestructiveItem.displayName = "AccountMenu.DestructiveItem";

// ─── Part: Separator ─────────────────────────────────────────────────────────

const AccountMenuSeparator = React.forwardRef<React.ComponentRef<typeof Dropdown.Separator>, React.ComponentPropsWithoutRef<typeof Dropdown.Separator>>(
  ({ className, ...rest }, ref) => <Dropdown.Separator ref={ref} className={cn("bg-stroke-soft-200 -mx-2 my-1 h-px", className)} {...rest} />,
);
AccountMenuSeparator.displayName = "AccountMenu.Separator";

// ─── Part: FooterBlock ────────────────────────────────────────────────────────

export interface AccountMenuFooterBlockProps {
  children?: React.ReactNode;
  className?: string;
}

function AccountMenuFooterBlock({ children, className }: AccountMenuFooterBlockProps) {
  const { variants } = React.useContext(AccountMenuContext);
  const { footerBlock } = accountMenuVariants(variants);
  return <div className={footerBlock({ class: className })}>{children}</div>;
}
AccountMenuFooterBlock.displayName = "AccountMenu.FooterBlock";

// ─── Verified badge SVG (inline) ─────────────────────────────────────────────

function VerifiedBadgeSVG(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M22.3431 5.51481L20.1212 3.29299C18.9497 2.12141 17.0502 2.12141 15.8786 3.29299L13.6568 5.51481H10.5146C8.85778 5.51481 7.51463 6.85796 7.51463 8.51481V11.6569L5.2928 13.8788C4.12123 15.0503 4.12123 16.9498 5.2928 18.1214L7.51463 20.3432V23.4854C7.51463 25.1422 8.85777 26.4854 10.5146 26.4854H13.6568L15.8786 28.7072C17.0502 29.8788 18.9497 29.8788 20.1212 28.7072L22.3431 26.4854H25.4852C27.142 26.4854 28.4852 25.1422 28.4852 23.4854V20.3432L30.707 18.1214C31.8786 16.9498 31.8786 15.0503 30.707 13.8788L28.4852 11.6569V8.51481C28.4852 6.85796 27.142 5.51481 25.4852 5.51481H22.3431Z"
        className="fill-bg-white-0"
      />
      <path
        d="M21.9288 7.51457C21.6636 7.51457 21.4092 7.40921 21.2217 7.22167L18.707 4.70696C18.3164 4.31643 17.6833 4.31643 17.2927 4.70696L14.778 7.22167C14.5905 7.40921 14.3361 7.51457 14.0709 7.51457H10.5146C9.96228 7.51457 9.51457 7.96228 9.51457 8.51457V12.0709C9.51457 12.3361 9.40921 12.5905 9.22167 12.778L6.70696 15.2927C6.31643 15.6833 6.31643 16.3164 6.70696 16.707L9.22167 19.2217C9.40921 19.4092 9.51457 19.6636 9.51457 19.9288V23.4851C9.51457 24.0374 9.96228 24.4851 10.5146 24.4851H14.0709C14.3361 24.4851 14.5905 24.5905 14.778 24.778L17.2927 27.2927C17.6833 27.6833 18.3164 27.6833 18.707 27.2927L21.2217 24.778C21.4092 24.5905 21.6636 24.4851 21.9288 24.4851H25.4851C26.0374 24.4851 26.4851 24.0374 26.4851 23.4851V19.9288C26.4851 19.6636 26.5905 19.4092 26.778 19.2217L29.2927 16.707C29.6833 16.3164 29.6833 15.6833 29.2927 15.2927L26.778 12.778C26.5905 12.5905 26.4851 12.3361 26.4851 12.0709V8.51457C26.4851 7.96228 26.0374 7.51457 25.4851 7.51457H21.9288Z"
        fill="#47C2FF"
      />
      <path d="M23.3737 13.3739L16.6666 20.081L13.2928 16.7073L14.707 15.2931L16.6666 17.2526L21.9595 11.9597L23.3737 13.3739Z" className="fill-text-white-0" />
    </svg>
  );
}

// ─── Composed AccountMenu ─────────────────────────────────────────────────────

export interface AccountMenuProps {
  // Trigger
  trigger?: React.ReactNode;
  // Open state (controlled)
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  // Content positioning
  align?: AccountMenuAlign;
  side?: AccountMenuSide;
  sideOffset?: number;
  width?: AccountMenuVariantProps["width"];
  // Identity
  identity?: AccountMenuIdentity;
  loadingUser?: boolean;
  // Plan
  plan?: AccountMenuPlan;
  // Navigation groups
  groups?: AccountMenuGroup[];
  // Footer action (e.g. "Add New Account")
  footerActionLabel?: string;
  footerActionIcon?: React.ElementType;
  onFooterAction?: () => void;
  // Logout/destructive
  logoutLabel?: string;
  logoutIcon?: React.ElementType;
  onLogout?: () => void;
  className?: string;
}

function AccountMenuComposed({
  trigger,
  open,
  onOpenChange,
  align = "end",
  side = "bottom",
  sideOffset = 8,
  width = "default",
  identity,
  loadingUser = false,
  plan,
  groups = [],
  footerActionLabel,
  footerActionIcon: FooterActionIcon = RiAddLine,
  onFooterAction,
  logoutLabel = "Logout",
  logoutIcon: LogoutIcon = RiLogoutBoxRLine,
  onLogout,
  className,
}: AccountMenuProps) {
  return (
    <AccountMenuRoot open={open} onOpenChange={onOpenChange} width={width}>
      <AccountMenuTrigger asChild>
        {trigger ?? (
          <Button.Root variant="neutral" mode="stroke" size="small">
            <Button.Icon as={RiUserLine} />
            Account
          </Button.Root>
        )}
      </AccountMenuTrigger>
      <AccountMenuContent align={align} side={side} sideOffset={sideOffset} className={className}>
        {/* Identity */}
        <AccountMenuIdentityBlock identity={identity} loading={loadingUser} />

        {/* Plan */}
        {plan && (
          <>
            <Divider.Root variant="line-spacing" />
            <AccountMenuPlanBlock plan={plan} />
          </>
        )}

        {/* Nav groups */}
        {groups.map((group, gi) => (
          <React.Fragment key={group.id}>
            {(plan || gi > 0 || identity) && gi === 0 ? (
              <Divider.Root variant={group.label ? "text" : "line-spacing"}>{group.label}</Divider.Root>
            ) : group.label ? (
              <Divider.Root variant="text">{group.label}</Divider.Root>
            ) : (
              <Divider.Root variant="line-spacing" />
            )}
            <AccountMenuGroup>
              {group.items.map((item) =>
                item.destructive ? (
                  <AccountMenuDestructiveItem key={item.id} icon={item.icon} disabled={item.disabled} shortcut={item.shortcut} onSelect={item.onSelect}>
                    {item.label}
                  </AccountMenuDestructiveItem>
                ) : (
                  <AccountMenuItem
                    key={item.id}
                    icon={item.icon}
                    iconSrc={item.iconSrc}
                    disabled={item.disabled}
                    shortcut={item.shortcut}
                    onSelect={item.onSelect}
                  >
                    {item.label}
                  </AccountMenuItem>
                ),
              )}
            </AccountMenuGroup>
          </React.Fragment>
        ))}

        {/* Footer add-account action */}
        {footerActionLabel && onFooterAction && (
          <>
            <Divider.Root variant="line-spacing" />
            <AccountMenuFooterBlock>
              <Button.Root variant="neutral" mode="stroke" size="xsmall" className="w-full" onClick={onFooterAction}>
                <Button.Icon as={FooterActionIcon} />
                {footerActionLabel}
              </Button.Root>
            </AccountMenuFooterBlock>
          </>
        )}

        {/* Logout */}
        {onLogout && (
          <>
            <Divider.Root variant="line-spacing" />
            <AccountMenuDestructiveItem icon={LogoutIcon} onSelect={onLogout}>
              {logoutLabel}
            </AccountMenuDestructiveItem>
          </>
        )}
      </AccountMenuContent>
    </AccountMenuRoot>
  );
}
AccountMenuComposed.displayName = "AccountMenu";

// ─── Presets ──────────────────────────────────────────────────────────────────

/** Classic: avatar + verified + PRO badge + nav groups + plan + logout (dropdown-01 look) */
function PresetClassic(props: Omit<AccountMenuProps, "width"> & { providers?: never }) {
  return <AccountMenuComposed width="default" align="end" logoutLabel="Logout" logoutIcon={RiLogoutBoxRLine} {...props} />;
}
PresetClassic.displayName = "AccountMenu.Presets.Classic";

/** Minimal: avatar + nav + logout — no plan block (dropdown-02 look) */
function PresetMinimal(props: AccountMenuProps) {
  return <AccountMenuComposed width="narrow" align="end" {...props} plan={undefined} />;
}
PresetMinimal.displayName = "AccountMenu.Presets.Minimal";

/** WithPlan: avatar + storage/plan block + nav + logout (dropdown-03 look) */
function PresetWithPlan(props: AccountMenuProps) {
  return <AccountMenuComposed width="default" align="end" {...props} />;
}
PresetWithPlan.displayName = "AccountMenu.Presets.WithPlan";

const Presets = {
  Classic: PresetClassic,
  Minimal: PresetMinimal,
  WithPlan: PresetWithPlan,
};

// ─── Exports ──────────────────────────────────────────────────────────────────

export {
  AccountMenuRoot as Root,
  AccountMenuTrigger as Trigger,
  AccountMenuContent as Content,
  AccountMenuIdentityBlock as IdentityBlock,
  AccountMenuPlanBlock as PlanBlock,
  AccountMenuGroup as Group,
  AccountMenuGroupLabel as GroupLabel,
  AccountMenuItem as Item,
  AccountMenuItemIcon as ItemIcon,
  AccountMenuSeparator as Separator,
  AccountMenuFooterBlock as FooterBlock,
  AccountMenuDestructiveItem as DestructiveItem,
  AccountMenuComposed as AccountMenu,
  Presets,
  useAccountMenu,
};

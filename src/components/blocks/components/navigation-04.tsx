"use client";

import { useEffect, useRef, useState } from "react";
import {
  RiArrowDownSLine,
  RiArrowRightUpLongLine,
  RiBookmarkLine,
  RiCloseFill,
  RiFlashlightFill,
  RiLayoutGridLine,
  RiMenu3Fill,
  RiMoonClearLine,
  RiPulseFill,
  RiSearch2Line,
  RiTaskLine,
} from "@remixicon/react";
import Image from "next/image";
import Link from "next/link";

import * as Button from "@/components/ui/button";
import * as Input from "@/components/ui/input";
import * as LinkButton from "@/components/ui/link-button";
import { cn } from "@/lib/utils/cn";
const nav: Array<{
  label: string;
  href?: string;
  isnew?: boolean;
  navMenu?: boolean;
}> = [
  { label: "Products", href: "/", isnew: true },
  { label: "Services", href: "/", navMenu: true },
  { label: "Pricing", href: "/" },
];
function NavDropdownMenu() {
  return (
    <div className="lg:border-border lg:shadow-complex-12 bg-card z-500 flex w-full flex-col lg:flex-row lg:gap-10 lg:border-b lg:p-8 xl:justify-center 2xl:gap-20">
      <div className="flex flex-col lg:gap-6">
        <div className="text-foreground-soft text-subheading-2xs bg-muted flex px-6 py-1.5 uppercase lg:hidden">QUICK ACCESS HUB</div>
        <div className="hidden flex-row items-center gap-3 lg:flex">
          <div className="border-border bg-muted flex size-9 items-center justify-center rounded-full border">
            <RiFlashlightFill className="text-muted-foreground size-5" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-foreground text-label-sm">Quick access hub</div>
            <div className="text-muted-foreground text-label-xs">Manage projects in one unified workspace.</div>
          </div>
        </div>
        <div className="flex flex-col py-1.5 lg:flex-row lg:items-center lg:gap-2.5 lg:px-0 lg:py-0">
          <Button.Root
            variant="neutral"
            mode="stroke"
            size="xxsmall"
            className="text-label-md lg:text-label-sm text-muted-foreground group/btn hover:bg-muted hover:text-foreground hover:ring-border border-border h-14 w-full cursor-pointer justify-start gap-2.5 rounded-none border-b px-6 ring-0 transition-all duration-300 focus:[box-shadow:none] lg:h-7 lg:w-auto lg:justify-center lg:gap-1.5 lg:rounded-[96px] lg:border-b-0 lg:pr-3.5 lg:pl-2.5 lg:ring-1"
          >
            <Button.Icon
              as={RiLayoutGridLine}
              className="text-primary-base lg:text-foreground-soft group-hover/btn:text-primary-base size-4.5 transition-all duration-300"
            />
            Overview
          </Button.Root>
          <Button.Root
            variant="neutral"
            mode="stroke"
            size="xxsmall"
            className="text-label-md lg:text-label-sm text-muted-foreground group/btn hover:bg-muted hover:text-foreground hover:ring-border border-border h-14 w-full cursor-pointer justify-start gap-2.5 rounded-none border-b px-6 ring-0 transition-all duration-300 focus:[box-shadow:none] lg:h-7 lg:w-auto lg:justify-center lg:gap-1.5 lg:rounded-[96px] lg:border-b-0 lg:pr-3.5 lg:pl-2.5 lg:ring-1"
          >
            <Button.Icon
              as={RiPulseFill}
              className="text-primary-base lg:text-foreground-soft group-hover/btn:text-primary-base size-4.5 transition-all duration-300"
            />
            Workflow
          </Button.Root>
          <Button.Root
            variant="neutral"
            mode="stroke"
            size="xxsmall"
            className="text-label-md lg:text-label-sm text-muted-foreground group/btn hover:bg-muted hover:text-foreground hover:ring-border h-14 w-full cursor-pointer justify-start gap-2.5 rounded-none px-6 ring-0 transition-all duration-300 focus:[box-shadow:none] lg:h-7 lg:w-auto lg:justify-center lg:gap-1.5 lg:rounded-[96px] lg:pr-3.5 lg:pl-2.5 lg:ring-1"
          >
            <Button.Icon
              as={RiTaskLine}
              className="text-primary-base lg:text-foreground-soft group-hover/btn:text-primary-base size-4.5 transition-all duration-300"
            />
            Checklists
          </Button.Root>
        </div>
        <div className="text-foreground-soft text-label-xs hidden flex-1 items-end lg:flex">v.1.5.69 · Apex Tech™</div>
      </div>
      <div className="lg:before:bg-accent relative flex w-full flex-col items-start lg:w-auto lg:gap-4 lg:before:absolute lg:before:top-0 lg:before:-left-5 lg:before:h-full lg:before:w-0.25 lg:before:content-[''] 2xl:before:-left-10">
        <div className="text-foreground-soft text-subheading-2xs lg:text-label-2xs bg-muted w-full px-6 py-1.5 uppercase lg:w-auto lg:bg-transparent lg:px-0 lg:py-0">
          TOOLS
        </div>
        <div className="flex w-full flex-col items-start gap-4 px-6 py-5 lg:w-auto lg:px-0 lg:py-0">
          <LinkButton.Root variant="gray" className="group/link hover:text-stroke-strong-950 flex items-center gap-1 no-underline hover:no-underline">
            Centralized workspace
            <LinkButton.Icon
              as={RiArrowRightUpLongLine}
              className="text-primary-base size-4 opacity-0 transition-all duration-300 group-hover/link:opacity-100"
            />
          </LinkButton.Root>
          <LinkButton.Root variant="gray" className="group/link hover:text-stroke-strong-950 flex items-center gap-1 no-underline hover:no-underline">
            Real-time sync
            <LinkButton.Icon
              as={RiArrowRightUpLongLine}
              className="text-primary-base size-4 opacity-0 transition-all duration-300 group-hover/link:opacity-100"
            />
          </LinkButton.Root>
          <LinkButton.Root variant="gray" className="group/link hover:text-stroke-strong-950 flex items-center gap-1 no-underline hover:no-underline">
            Smart alerts
            <LinkButton.Icon
              as={RiArrowRightUpLongLine}
              className="text-primary-base size-4 opacity-0 transition-all duration-300 group-hover/link:opacity-100"
            />
          </LinkButton.Root>
          <LinkButton.Root variant="gray" className="group/link hover:text-stroke-strong-950 flex items-center gap-1 no-underline hover:no-underline">
            Fast lookups
            <LinkButton.Icon
              as={RiArrowRightUpLongLine}
              className="text-primary-base size-4 opacity-0 transition-all duration-300 group-hover/link:opacity-100"
            />
          </LinkButton.Root>
        </div>
      </div>
      <div className="lg:before:bg-accent relative flex flex-col items-start lg:gap-4 lg:before:absolute lg:before:top-0 lg:before:-left-5 lg:before:h-full lg:before:w-0.25 lg:before:content-[''] 2xl:before:-left-10">
        <div className="text-foreground-soft text-subheading-2xs lg:text-label-2xs bg-muted w-full px-6 py-1.5 uppercase lg:w-auto lg:bg-transparent lg:px-0 lg:py-0">
          SUPPORTS
        </div>
        <div className="flex w-full flex-col items-start gap-4 px-6 py-5 lg:w-auto lg:px-0 lg:py-0">
          <LinkButton.Root variant="gray" className="group/link hover:text-stroke-strong-950 flex items-center gap-1 no-underline hover:no-underline">
            Help center
            <LinkButton.Icon
              as={RiArrowRightUpLongLine}
              className="text-primary-base size-4 opacity-0 transition-all duration-300 group-hover/link:opacity-100"
            />
          </LinkButton.Root>
          <LinkButton.Root variant="gray" className="group/link hover:text-stroke-strong-950 flex items-center gap-1 no-underline hover:no-underline">
            Getting started
            <LinkButton.Icon
              as={RiArrowRightUpLongLine}
              className="text-primary-base size-4 opacity-0 transition-all duration-300 group-hover/link:opacity-100"
            />
          </LinkButton.Root>
          <LinkButton.Root variant="gray" className="group/link hover:text-stroke-strong-950 flex items-center gap-1 no-underline hover:no-underline">
            Community forum
            <LinkButton.Icon
              as={RiArrowRightUpLongLine}
              className="text-primary-base size-4 opacity-0 transition-all duration-300 group-hover/link:opacity-100"
            />
          </LinkButton.Root>
        </div>
      </div>
      <div className="lg:before:bg-accent relative flex flex-col items-start lg:hidden lg:gap-4 lg:before:absolute lg:before:top-0 lg:before:-left-5 lg:before:h-full lg:before:w-0.25 lg:before:content-[''] xl:flex 2xl:before:-left-10">
        <div className="text-foreground-soft text-subheading-2xs lg:text-label-2xs bg-muted w-full px-6 py-1.5 uppercase lg:w-auto lg:bg-transparent lg:px-0 lg:py-0">
          featured
        </div>
        <div className="flex w-full flex-col items-start gap-4 px-6 py-5 lg:w-auto lg:px-0 lg:py-0">
          <div className="bg-muted flex h-full w-full flex-col justify-center gap-1 rounded-2xl p-6 lg:w-auto lg:min-w-85.5">
            <div className="text-foreground text-label-sm text-center">Your wallet, anywhere</div>
            <div className="text-muted-foreground text-label-xs mb-2 text-center">Securely manage money on the go</div>
            <Button.Root variant="primary" mode="filled" size="xsmall" asChild className="text-label-xs mx-auto h-6 w-fit rounded-[96px] px-3">
              <Link href="/">Get the app</Link>
            </Button.Root>
          </div>
        </div>
      </div>
    </div>
  );
}

const Logo = ({ className: _className }: { className?: string }) => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 9.33333L10.0333 7V2.33333L14 0L17.9667 2.33333V7L14 9.33333Z" className="fill-primary-base" />
    <path d="M21.9333 14L17.9667 11.6667V7L21.9333 4.66667L25.9 7V11.6667L21.9333 14Z" className="fill-primary-base" />
    <path d="M17.9667 21V16.3333L21.9333 14L25.9 16.3333V21L21.9333 23.3333L17.9667 21Z" className="fill-primary-base" />
    <path d="M10.0333 21L14 18.6667L17.9667 21V25.6667L14 28L10.0333 25.6667V21Z" className="fill-primary-base" />
    <path d="M6.06667 14L10.0333 16.3333V21L6.06667 23.3333L2.10001 21V16.3333L6.06667 14Z" className="fill-primary-base" />
    <path d="M6.06667 14L10.0333 11.6667V7L6.06667 4.66667L2.10001 7V11.6667L6.06667 14Z" className="fill-primary-base" />
  </svg>
);

type Header04Props = {
  announcement?: boolean;
};

export default function Header04({ announcement = false }: Header04Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeNavMenu, setActiveNavMenu] = useState<string | null>(null);
  const navContentRef = useRef<HTMLDivElement>(null);
  const [navHeight, setNavHeight] = useState<number>(0);

  useEffect(() => {
    if (navContentRef.current) {
      setNavHeight(navContentRef.current.scrollHeight);
    }
  }, [activeNavMenu]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleNavMenu = (label: string) => {
    setActiveNavMenu(activeNavMenu === label ? null : label);
  };

  return (
    <header className="border-border bg-card relative z-100 flex h-16 w-full items-center justify-between gap-6 border-b px-6 py-4.5 pl-4.5 lg:h-18 lg:px-11 lg:py-5">
      <div className="flex items-center gap-4 lg:gap-6">
        <div className="flex lg:hidden">
          <Button.Root variant="neutral" mode="ghost" size="xsmall" className={`rounded-10 ${isMenuOpen ? "hidden" : ""}`} onClick={toggleMenu}>
            <Button.Icon as={RiMenu3Fill} className="text-muted-foreground size-5" />
          </Button.Root>
          <Button.Root variant="neutral" mode="ghost" size="xsmall" className={`rounded-10 ${isMenuOpen ? "" : "hidden"}`} onClick={toggleMenu}>
            <Button.Icon as={RiCloseFill} className="text-muted-foreground size-5" />
          </Button.Root>
        </div>
        <Link href="/" className="flex items-center">
          <Logo className="text-primary-base size-7" />
        </Link>

        <nav
          aria-label="Primary"
          className={cn(
            "bg-card fixed left-0 flex w-full flex-col items-center overflow-auto transition-all duration-300 lg:static lg:top-0 lg:h-auto lg:w-auto lg:flex-row lg:gap-1 lg:overflow-visible lg:bg-transparent",
            announcement ? "top-26 h-[calc(100dvh-104px)]" : "top-16 h-[calc(100dvh-64px)]",
            isMenuOpen ? "active visible opacity-100" : "invisible opacity-0 lg:visible lg:opacity-100",
          )}
          data-state={isMenuOpen ? "open" : "closed"}
        >
          {nav.map((item) => (
            <li key={item.label} className="border-border group w-full list-none border-b last:border-b-0 lg:w-auto lg:border-b-0">
              {item.navMenu ? (
                <button
                  onClick={(_e) => {
                    if (window.innerWidth < 1024) {
                      toggleNavMenu(item.label);
                    }
                  }}
                  className={`text-label-md lg:text-label-sm lg:rounded-10 lg:group-hover:bg-muted lg:group-hover:text-foreground flex h-16 w-full items-center gap-2 rounded-none px-6 transition-all duration-300 lg:pointer-events-none lg:h-8 lg:w-auto lg:px-3 ${activeNavMenu === item.label ? "active text-foreground lg:text-muted-foreground bg-transparent lg:bg-transparent" : "text-muted-foreground bg-transparent"}`}
                >
                  {item.label}
                  {item.isnew && (
                    <span className="tracking-spacing-tiny-4 bg-information-lighter text-information-base rounded-[5px] px-1.25 py-0.5 text-[9px] leading-[11px] font-medium">
                      NEW
                    </span>
                  )}
                  <RiArrowDownSLine
                    className={`lg:group-hover:text-muted-foreground ml-auto size-5 transition-all duration-300 lg:ml-0 lg:group-hover:-rotate-180 ${activeNavMenu === item.label ? "text-muted-foreground lg:!text-foreground-soft -rotate-180 lg:rotate-0" : "text-foreground-soft"}`}
                  />
                </button>
              ) : (
                <Link
                  href={item.href || "/"}
                  className="text-muted-foreground text-label-md lg:text-label-sm lg:rounded-10 hover:bg-muted hover:text-foreground flex h-16 w-full items-center gap-2 rounded-none px-6 transition-all duration-300 lg:h-8 lg:w-auto lg:px-3"
                >
                  {item.label}
                  {item.isnew && (
                    <span className="tracking-spacing-tiny-4 bg-information-lighter text-information-base rounded-[5px] px-1.25 py-0.5 text-[9px] leading-[11px] font-medium">
                      NEW
                    </span>
                  )}
                </Link>
              )}
              {item.navMenu && (
                <div
                  ref={navContentRef}
                  style={{
                    height: activeNavMenu === item.label ? `${navHeight}px` : "0px",
                  }}
                  className={`ease lg:shadow-complex-12 w-full overflow-hidden transition-all duration-500 lg:invisible lg:absolute lg:top-18 lg:left-0 lg:!h-auto lg:opacity-0 lg:group-hover:visible lg:group-hover:opacity-100`}
                >
                  <NavDropdownMenu />
                </div>
              )}
            </li>
          ))}
        </nav>
      </div>
      <div className="hidden w-110 items-center lg:flex">
        <Input.Root size="xsmall" className="group/search">
          <Input.Wrapper>
            <Input.Icon as={RiSearch2Line} className="text-foreground-soft group-hover/search:text-muted-foreground" />
            <Input.Input placeholder="Search..." className="text-foreground placeholder:text-foreground-soft" />
          </Input.Wrapper>
        </Input.Root>
      </div>
      <div className="relative flex items-center gap-3">
        <Button.Root variant="neutral" mode="stroke" size="xsmall" asChild className="rounded-10 hidden w-full lg:flex lg:h-8 lg:w-auto">
          <Link href="/">Create</Link>
        </Button.Root>
        <Button.Root variant="neutral" mode="ghost" size="xsmall" className="rounded-10 hidden cursor-pointer lg:flex">
          <Button.Icon as={RiMoonClearLine} className="text-muted-foreground size-5" />
        </Button.Root>
        <Button.Root variant="neutral" mode="ghost" size="xsmall" className="rounded-10 hidden cursor-pointer lg:flex">
          <Button.Icon as={RiBookmarkLine} className="text-muted-foreground size-5" />
        </Button.Root>
        <div className="group/profile flex w-auto cursor-pointer items-center gap-1 bg-transparent p-0">
          <Image src="https://alignui.com/images/avatar/illustration/james.png" alt="profile" width={32} height={32} className="size-8 shrink-0 rounded-full" />
          <RiArrowDownSLine className="text-muted-foreground group-hover:text-foreground hidden size-5 shrink-0 transition-all duration-300 group-hover/profile:-rotate-180 lg:block" />
        </div>
      </div>
    </header>
  );
}

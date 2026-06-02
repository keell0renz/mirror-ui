"use client";

import { RiArrowRightUpLongLine, RiCustomerServiceLine, RiMap2Line } from "@remixicon/react";
import Image from "next/image";
import Link from "next/link";

import * as Divider from "@/components/ui/divider";
const contactInfo = [
  { icon: RiCustomerServiceLine, text: "123-456-7890" },
  { icon: RiMap2Line, text: "123 Sakura Street, New York City, NY, USA" },
];

const footerLinks = [
  { label: "Works", href: "/" },
  { label: "Services", href: "/" },
  { label: "About", href: "/" },
];

export default function Footer06() {
  return (
    <div className="bg-card w-full py-10 lg:py-12">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-7">
        <div className="flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col items-start gap-4 lg:items-center">
            <Image
              src="https://alignui.com/images/blocks/footer-6-text-mobile.svg"
              alt="Reach out today"
              width={331}
              height={157}
              className="block h-auto w-full md:hidden dark:hidden"
              priority
            />
            <Image
              src="https://alignui.com/images/blocks/footer-6-text-mobile-dark.svg"
              alt="Reach out today"
              width={331}
              height={157}
              className="hidden h-auto w-full dark:block md:dark:hidden"
              priority
            />
            <Image
              src="https://alignui.com/images/blocks/footer-6-text.svg"
              alt="Reach out today"
              width={1210}
              height={169}
              className="hidden h-auto w-full md:block dark:md:hidden"
              priority
            />
            <Image
              src="https://alignui.com/images/blocks/footer-6-text-dark.svg"
              alt="Reach out today"
              width={1210}
              height={169}
              className="hidden h-auto w-full dark:md:block"
              priority
            />
            <Link href="/" className="text-foreground group text-title-h5 flex items-center gap-2 font-[550]">
              Schedule a call
              <RiArrowRightUpLongLine className="size-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="flex w-full flex-col items-start gap-8">
            <Divider.Root />

            <div className="flex w-full flex-col items-start gap-8 lg:flex-row lg:justify-end">
              <div className="flex w-full flex-col items-start gap-3 lg:flex-1">
                <div className="text-label-sm text-foreground-soft">Catalyst</div>
                {contactInfo.map((item) => (
                  <div key={item.text} className="flex items-start gap-2">
                    <item.icon className="text-foreground-soft size-5 shrink-0" />
                    <span className="text-paragraph-sm text-muted-foreground">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-row items-start gap-8 lg:flex-col lg:gap-3">
                {footerLinks.map((link) => (
                  <Link key={link.label} href={link.href} className="text-paragraph-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <Divider.Root />

            <p className="text-label-xs text-foreground-soft w-full lg:text-center">2025 AlignUI © All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

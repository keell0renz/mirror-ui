"use client";

import * as React from "react";
import { RiDoorLockFill, RiMailLine } from "@remixicon/react";

import * as Divider from "@/components/ui/divider";
import * as FancyButton from "@/components/ui/fancy-button";
import * as Input from "@/components/ui/input";
import * as Label from "@/components/ui/label";
import * as LinkButton from "@/components/ui/link-button";
import { cn } from "@/lib/utils/cn";

export default function BlockAuthCard() {
  return (
    <div className="rounded-20 bg-card flex w-full max-w-[440px] flex-col gap-6 p-5 md:p-8">
      <div className="flex flex-col items-center gap-2">
        {/* icon */}
        <div
          className={cn(
            "relative flex size-[68px] shrink-0 items-center justify-center rounded-full backdrop-blur-xl md:size-24",
            // bg
            "before:absolute before:inset-0 before:rounded-full",
            "before:bg-gradient-to-b before:from-neutral-500 before:to-transparent before:opacity-10",
          )}
        >
          <div className="bg-card shadow-regular-xs ring-border relative z-10 flex size-12 items-center justify-center rounded-full ring-1 ring-inset md:size-16">
            <RiDoorLockFill className="text-muted-foreground size-6 md:size-8" />
          </div>
        </div>

        <div className="space-y-1 text-center">
          <div className="text-title-h6 text-foreground md:text-title-h5">Reset Password</div>
          <div className="text-paragraph-sm text-muted-foreground md:text-paragraph-md">Enter your email to reset your password.</div>
        </div>
      </div>

      <Divider.Root />

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <Label.Root htmlFor="email">
            Email Address <Label.Asterisk />
          </Label.Root>
          <Input.Root>
            <Input.Wrapper>
              <Input.Icon as={RiMailLine} />
              <Input.Input id="email" type="email" placeholder="hello@alignui.com" required />
            </Input.Wrapper>
          </Input.Root>
        </div>
      </div>

      <FancyButton.Root variant="primary" size="medium">
        Reset Password
      </FancyButton.Root>

      <div className="text-paragraph-sm text-muted-foreground flex flex-col items-center gap-1 text-center">
        Don’t have access anymore?
        <LinkButton.Root variant="black" size="medium" underline>
          Try another method
        </LinkButton.Root>
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { RiMailCheckFill } from "@remixicon/react";

import * as DigitInput from "@/components/ui/digit-input";
import * as Divider from "@/components/ui/divider";
import * as FancyButton from "@/components/ui/fancy-button";
import * as LinkButton from "@/components/ui/link-button";
import { cn } from "@/lib/utils/cn";

export default function BlockAuthCard() {
  const [digitInputValue, setDigitInputValue] = React.useState("");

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
            <RiMailCheckFill className="text-muted-foreground size-6 md:size-8" />
          </div>
        </div>

        <div className="space-y-1 text-center">
          <div className="text-title-h6 text-foreground md:text-title-h5">Enter Verification Code</div>
          <div className="text-paragraph-sm text-muted-foreground md:text-paragraph-md">
            We’ve sent a code to <span className="text-foreground font-medium">arthur@alignui.com</span>
          </div>
        </div>
      </div>

      <Divider.Root />

      <DigitInput.Root numInputs={4} onChange={(value) => setDigitInputValue(value)} value={digitInputValue} />

      <FancyButton.Root variant="primary" size="medium">
        Submit Code
      </FancyButton.Root>

      <div className="text-paragraph-sm text-muted-foreground flex flex-col items-center gap-1 text-center">
        Experiencing issues receiving the code?
        <LinkButton.Root variant="black" size="medium" underline>
          Resend code
        </LinkButton.Root>
      </div>
    </div>
  );
}

// AlignUI DigitInput v0.0.0

import * as React from "react";
import OtpInput, { type OTPInputProps } from "react-otp-input";

import { cn } from "@/lib/utils/cn";

type OtpOptions = Omit<OTPInputProps, "renderInput">;

type DigitInputProps = {
  className?: string;
  disabled?: boolean;
  hasError?: boolean;
} & OtpOptions;

function DigitInput({ className, disabled, hasError, ...rest }: DigitInputProps) {
  return (
    <OtpInput
      containerStyle={cn("flex w-full items-center gap-2.5", className)}
      skipDefaultStyles
      renderInput={(inputProps) => <DigitInputSlot disabled={disabled} hasError={hasError} {...inputProps} />}
      {...rest}
    />
  );
}
DigitInput.displayName = "DigitInput";

const DigitInputSlot = React.forwardRef<
  React.ComponentRef<"input">,
  React.ComponentPropsWithoutRef<"input"> & {
    hasError?: boolean;
  }
>(({ className, hasError, ...rest }, forwardedRef) => {
  return (
    <input
      ref={forwardedRef}
      inputMode="numeric"
      className={cn(
        "rounded-10 bg-card text-title-h5 text-foreground shadow-regular-xs ring-border h-16 w-full min-w-0 text-center ring-1 outline-none ring-inset",
        // never show number-stepper spinners (defensive — OTP uses inputType=tel)
        "[appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
        "transition duration-200 ease-out",
        // hover
        "hover:bg-muted hover:shadow-none hover:ring-transparent",
        // focus
        "focus:shadow-button-important-focus focus:ring-ring focus:outline-none",
        // selection
        "selection:bg-none",
        // disabled
        "disabled:bg-muted disabled:text-foreground-disabled disabled:shadow-none disabled:ring-transparent",
        {
          "ring-error-base hover:ring-error-base focus:ring-error-base focus:shadow-button-error-focus": hasError,
        },
        className,
      )}
      {...rest}
    />
  );
});
DigitInputSlot.displayName = "DigitInputSlot";

export { DigitInput as Root };

// AlignUI FileUpload v0.0.0

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils/cn";
import { type PolymorphicComponentProps } from "@/components/ui/utils/polymorphic";

const FileUpload = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement> & {
    asChild?: boolean;
  }
>(({ className, asChild, ...rest }, forwardedRef) => {
  const Component = asChild ? Slot : "label";

  return (
    <Component
      ref={forwardedRef}
      className={cn(
        "border-stroke-sub-300 bg-card flex w-full cursor-pointer flex-col items-center gap-5 rounded-xl border border-dashed p-8 text-center",
        "transition duration-200 ease-out",
        // hover
        "hover:bg-muted",
        className,
      )}
      {...rest}
    />
  );
});
FileUpload.displayName = "FileUpload";

const FileUploadButton = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    asChild?: boolean;
  }
>(({ className, asChild, ...rest }, forwardedRef) => {
  const Component = asChild ? Slot : "div";

  return (
    <Component
      ref={forwardedRef}
      className={cn(
        "bg-card text-label-sm text-muted-foreground inline-flex h-8 items-center justify-center gap-2.5 rounded-lg px-2.5 whitespace-nowrap",
        "ring-border pointer-events-none ring-1 ring-inset",
        className,
      )}
      {...rest}
    />
  );
});
FileUploadButton.displayName = "FileUploadButton";

function FileUploadIcon<T extends React.ElementType>({ className, as, ...rest }: PolymorphicComponentProps<T>) {
  const Component = as || "div";

  return <Component className={cn("text-muted-foreground size-6", className)} {...rest} />;
}

export { FileUpload as Root, FileUploadButton as Button, FileUploadIcon as Icon };

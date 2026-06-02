// AlignUI Modal v0.0.0

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { RiCloseLine, type RemixiconComponentType } from "@remixicon/react";

import * as CompactButton from "@/components/ui/compact-button";
import { cn } from "@/lib/utils/cn";

const ModalRoot = DialogPrimitive.Root;
const ModalTrigger = DialogPrimitive.Trigger;
const ModalClose = DialogPrimitive.Close;
const ModalPortal = DialogPrimitive.Portal;

const ModalOverlay = React.forwardRef<React.ComponentRef<typeof DialogPrimitive.Overlay>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>>(
  ({ className, ...rest }, forwardedRef) => {
    return (
      <DialogPrimitive.Overlay
        ref={forwardedRef}
        className={cn(
          // base
          "bg-overlay fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto p-4 backdrop-blur-[10px]",
          // animation
          "scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-out data-[state=open]:scale-100 data-[state=open]:opacity-100",
          className,
        )}
        {...rest}
      />
    );
  },
);
ModalOverlay.displayName = "ModalOverlay";

const ModalContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    overlayClassName?: string;
    showClose?: boolean;
  }
>(({ className, overlayClassName, children, showClose = true, ...rest }, forwardedRef) => {
  return (
    <ModalPortal>
      <ModalOverlay className={overlayClassName}>
        <DialogPrimitive.Content
          ref={forwardedRef}
          className={cn(
            "mirror-ui",

            // base
            "relative w-full max-w-[400px]",
            "rounded-20 bg-card shadow-regular-md",
            // focus
            "focus:outline-none",
            // animation
            "scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-out data-[state=open]:scale-100 data-[state=open]:opacity-100",
            className,
          )}
          {...rest}
        >
          {children}
          {showClose && (
            <ModalClose asChild>
              <CompactButton.Root variant="ghost" size="large" className="absolute top-4 right-4">
                <CompactButton.Icon as={RiCloseLine} />
              </CompactButton.Root>
            </ModalClose>
          )}
        </DialogPrimitive.Content>
      </ModalOverlay>
    </ModalPortal>
  );
});
ModalContent.displayName = "ModalContent";

function ModalHeader({
  className,
  children,
  icon: Icon,
  title,
  description,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  icon?: RemixiconComponentType;
  title?: string;
  description?: string;
}) {
  return (
    <div className={cn("flex items-start gap-3.5 px-5 pt-5 pr-14 pb-2", className)} {...rest}>
      {Icon && (
        <div className="bg-card ring-border flex size-10 shrink-0 items-center justify-center rounded-full ring-1 ring-inset">
          <Icon className="text-muted-foreground size-5" />
        </div>
      )}
      {/* Title + description always stack in a content column — whether supplied via the
          title/description props or as <Modal.Title>/<Modal.Description> children. */}
      <div className="min-w-0 flex-1 space-y-1">
        {children ?? (
          <>
            {title && <ModalTitle>{title}</ModalTitle>}
            {description && <ModalDescription>{description}</ModalDescription>}
          </>
        )}
      </div>
    </div>
  );
}
ModalHeader.displayName = "ModalHeader";

const ModalTitle = React.forwardRef<React.ComponentRef<typeof DialogPrimitive.Title>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>>(
  ({ className, ...rest }, forwardedRef) => {
    return <DialogPrimitive.Title ref={forwardedRef} className={cn("text-label-md text-foreground", className)} {...rest} />;
  },
);
ModalTitle.displayName = "ModalTitle";

const ModalDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...rest }, forwardedRef) => {
  return <DialogPrimitive.Description ref={forwardedRef} className={cn("text-paragraph-sm text-muted-foreground", className)} {...rest} />;
});
ModalDescription.displayName = "ModalDescription";

function ModalBody({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  // pt-2 (not p-5) so the body sits a normal paragraph-gap below the header
  // description instead of stacking both paddings into a large void.
  return <div className={cn("px-5 pt-2 pb-5", className)} {...rest} />;
}
ModalBody.displayName = "ModalBody";

function ModalFooter({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  // Single surface (no contrasting band) — a hairline separator alone divides the
  // body from the footer, the conventional quiet modal footer.
  return <div className={cn("border-border flex items-center justify-between gap-3 border-t px-5 py-4", className)} {...rest} />;
}

ModalFooter.displayName = "ModalFooter";

export {
  ModalRoot as Root,
  ModalTrigger as Trigger,
  ModalClose as Close,
  ModalPortal as Portal,
  ModalOverlay as Overlay,
  ModalContent as Content,
  ModalHeader as Header,
  ModalTitle as Title,
  ModalDescription as Description,
  ModalBody as Body,
  ModalFooter as Footer,
};

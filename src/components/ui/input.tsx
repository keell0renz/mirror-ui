// AlignUI Input v0.0.0

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import type { PolymorphicComponentProps } from "@/components/ui/utils/polymorphic";
import { recursiveCloneChildren } from "@/components/ui/utils/recursive-clone-children";
import { tv, type VariantProps } from "@/components/ui/utils/tv";

const INPUT_ROOT_NAME = "InputRoot";
const INPUT_WRAPPER_NAME = "InputWrapper";
const INPUT_EL_NAME = "InputEl";
const INPUT_ICON_NAME = "InputIcon";
const INPUT_AFFIX_NAME = "InputAffixButton";
const INPUT_INLINE_AFFIX_NAME = "InputInlineAffixButton";

export const inputVariants = tv({
  slots: {
    root: [
      // base
      "group relative flex w-full overflow-hidden bg-card text-foreground shadow-regular-xs",
      "transition duration-200 ease-out",
      "divide-x divide-stroke-soft-200",
      // before
      "before:absolute before:inset-0 before:ring-1 before:ring-inset before:ring-border",
      "before:pointer-events-none before:rounded-[inherit]",
      "before:transition before:duration-200 before:ease-out",
      // hover
      "hover:shadow-none",
      // focus — quiet: keep the resting border, no bright ring/glow
      "has-[input:focus]:shadow-none has-[input:focus]:before:ring-border",
      // disabled
      "has-[input:disabled]:shadow-none has-[input:disabled]:before:ring-transparent",
    ],
    wrapper: [
      // base
      "group/input-wrapper flex w-full cursor-text items-center bg-card",
      "transition duration-200 ease-out",
      // hover
      "hover:[&:not(&:has(input:focus))]:bg-muted",
      // disabled
      "has-[input:disabled]:pointer-events-none has-[input:disabled]:bg-muted",
    ],
    input: [
      // base
      "w-full bg-transparent bg-none text-paragraph-sm text-foreground outline-none",
      "transition duration-200 ease-out",
      // placeholder
      "placeholder:select-none placeholder:text-foreground-soft placeholder:transition placeholder:duration-200 placeholder:ease-out",
      // hover placeholder
      "group-hover/input-wrapper:placeholder:text-muted-foreground",
      // focus
      "focus:outline-none",
      // focus placeholder
      "group-has-[input:focus]:placeholder:text-muted-foreground",
      // disabled
      "disabled:text-foreground-disabled disabled:placeholder:text-foreground-disabled",
    ],
    icon: [
      // base
      "flex size-5 shrink-0 select-none items-center justify-center",
      "transition duration-200 ease-out",
      // placeholder state
      "group-has-[:placeholder-shown]:text-foreground-soft",
      // filled state
      "text-muted-foreground",
      // hover
      "group-has-[:placeholder-shown]:group-hover/input-wrapper:text-muted-foreground",
      // focus
      "group-has-[:placeholder-shown]:group-has-[input:focus]/input-wrapper:text-muted-foreground",
      // disabled
      "group-has-[input:disabled]/input-wrapper:text-foreground-disabled",
    ],
    affix: [
      // base
      "shrink-0 bg-card text-paragraph-sm text-muted-foreground",
      "flex items-center justify-center truncate",
      "transition duration-200 ease-out",
      // placeholder state
      "group-has-[:placeholder-shown]:text-foreground-soft",
      // focus state
      "group-has-[:placeholder-shown]:group-has-[input:focus]:text-muted-foreground",
    ],
    inlineAffix: [
      // base
      "text-paragraph-sm text-muted-foreground",
      // placeholder state
      "group-has-[:placeholder-shown]:text-foreground-soft",
      // focus state
      "group-has-[:placeholder-shown]:group-has-[input:focus]:text-muted-foreground",
    ],
  },
  variants: {
    size: {
      medium: {
        root: "rounded-10",
        wrapper: "gap-2 px-3",
        input: "h-10",
      },
      small: {
        root: "rounded-lg",
        wrapper: "gap-2 px-2.5",
        input: "h-9",
      },
      xsmall: {
        root: "rounded-lg",
        wrapper: "gap-1.5 px-2",
        input: "h-8",
      },
    },
    hasError: {
      true: {
        root: [
          // base
          "before:ring-error-base",
          // base
          "hover:before:ring-error-base hover:[&:not(&:has(input:focus)):has(>:only-child)]:before:ring-error-base",
          // focus — keep the meaningful red border, drop the bright glow
          "has-[input:focus]:shadow-none has-[input:focus]:before:ring-error-base",
        ],
      },
      false: {
        root: [
          // hover
          "hover:[&:not(:has(input:focus)):has(>:only-child)]:before:ring-transparent",
        ],
      },
    },
  },
  compoundVariants: [
    //#region affix
    {
      size: "medium",
      class: {
        affix: "px-3",
      },
    },
    {
      size: ["small", "xsmall"],
      class: {
        affix: "px-2.5",
      },
    },
    //#endregion
  ],
  defaultVariants: {
    size: "medium",
  },
});

type InputSharedProps = VariantProps<typeof inputVariants>;

function InputRoot({
  className,
  children,
  size,
  hasError,
  asChild,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> &
  InputSharedProps & {
    asChild?: boolean;
  }) {
  const uniqueId = React.useId();
  const Component = asChild ? Slot : "div";

  const { root } = inputVariants({
    size,
    hasError,
  });

  const sharedProps: InputSharedProps = {
    size,
    hasError,
  };

  const extendedChildren = recursiveCloneChildren(
    children as React.ReactElement[],
    sharedProps,
    [INPUT_WRAPPER_NAME, INPUT_EL_NAME, INPUT_ICON_NAME, INPUT_AFFIX_NAME, INPUT_INLINE_AFFIX_NAME],
    uniqueId,
    asChild,
  );

  return (
    <Component className={root({ class: className })} {...rest}>
      {extendedChildren}
    </Component>
  );
}
InputRoot.displayName = INPUT_ROOT_NAME;

function InputWrapper({
  className,
  children,
  size,
  hasError,
  asChild,
  ...rest
}: React.HTMLAttributes<HTMLLabelElement> &
  InputSharedProps & {
    asChild?: boolean;
  }) {
  const Component = asChild ? Slot : "label";

  const { wrapper } = inputVariants({
    size,
    hasError,
  });

  return (
    <Component className={wrapper({ class: className })} {...rest}>
      {children}
    </Component>
  );
}
InputWrapper.displayName = INPUT_WRAPPER_NAME;

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> &
    InputSharedProps & {
      asChild?: boolean;
    }
>(({ className, type = "text", size, hasError, asChild, ...rest }, forwardedRef) => {
  const Component = asChild ? Slot : "input";

  const { input } = inputVariants({
    size,
    hasError,
  });

  return <Component type={type} className={input({ class: className })} ref={forwardedRef} {...rest} />;
});
Input.displayName = INPUT_EL_NAME;

function InputIcon<T extends React.ElementType = "div">({ size, hasError, as, className, ...rest }: PolymorphicComponentProps<T, InputSharedProps>) {
  const Component = as || "div";
  const { icon } = inputVariants({ size, hasError });

  return <Component className={icon({ class: className })} {...rest} />;
}
InputIcon.displayName = INPUT_ICON_NAME;

function InputAffix({ className, children, size, hasError, ...rest }: React.HTMLAttributes<HTMLDivElement> & InputSharedProps) {
  const { affix } = inputVariants({
    size,
    hasError,
  });

  return (
    <div className={affix({ class: className })} {...rest}>
      {children}
    </div>
  );
}
InputAffix.displayName = INPUT_AFFIX_NAME;

function InputInlineAffix({ className, children, size, hasError, ...rest }: React.HTMLAttributes<HTMLSpanElement> & InputSharedProps) {
  const { inlineAffix } = inputVariants({
    size,
    hasError,
  });

  return (
    <span className={inlineAffix({ class: className })} {...rest}>
      {children}
    </span>
  );
}
InputInlineAffix.displayName = INPUT_INLINE_AFFIX_NAME;

export { InputRoot as Root, InputWrapper as Wrapper, Input, InputIcon as Icon, InputAffix as Affix, InputInlineAffix as InlineAffix };

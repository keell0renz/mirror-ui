// mirror-ui — AuthCardStage
// Gray-stage carded wrapper that places any auth card on a bg-muted stage
// and bumps its shadow to shadow-regular-md. Eliminates the 8 carded wrapper
// files in the old auth-card directory.

import * as React from "react";

import { cn } from "@/lib/utils/cn";

export type AuthCardStageProps = React.HTMLAttributes<HTMLDivElement>;

function AuthCardStageRoot({ className, children, ...rest }: AuthCardStageProps) {
  return (
    <div className={cn("bg-muted flex w-full items-center justify-center rounded-3xl p-8 sm:p-12", "[&>*]:!shadow-regular-md", className)} {...rest}>
      {children}
    </div>
  );
}
AuthCardStageRoot.displayName = "AuthCardStage";

export { AuthCardStageRoot as Root };

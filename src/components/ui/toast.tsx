// mirror-ui — Toast
// Dependency-free ephemeral feedback. A ToastProvider holds the queue + a fixed
// viewport; useToast() pushes/dismisses. Each toast is a bg-popover card with a
// tone icon, auto-dismiss timer, and a CSS slide/fade enter+exit (no extra keyframes).
// Dot-namespace: Provider / Viewport / Toast (item) + useToast hook.

"use client";

import * as React from "react";
import { RiCheckboxCircleFill, RiCloseLine, RiErrorWarningFill, RiInformationFill, RiSparklingFill, RiAlertFill } from "@remixicon/react";

import * as LinkButton from "@/components/ui/link-button";
import { cn } from "@/lib/utils/cn";

export type ToastTone = "default" | "info" | "success" | "warning" | "error" | "feature";

export interface ToastOptions {
  title?: string;
  description?: string;
  tone?: ToastTone;
  /** ms before auto-dismiss; 0 disables. Default 4000. */
  duration?: number;
  action?: { label: string; onAction: () => void };
}

interface ToastRecord extends ToastOptions {
  id: string;
  open: boolean;
}

interface ToastContextValue {
  toast: (opts: ToastOptions) => string;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    // invariant: useToast must be called inside <Toast.Provider>
    throw new Error("useToast must be used within Toast.Provider");
  }
  return ctx;
}

const TONE_ICON: Record<ToastTone, { Icon: React.ComponentType<{ className?: string }>; color: string }> = {
  default: { Icon: RiInformationFill, color: "text-foreground-soft" },
  info: { Icon: RiInformationFill, color: "text-information-base" },
  success: { Icon: RiCheckboxCircleFill, color: "text-success-base" },
  warning: { Icon: RiAlertFill, color: "text-warning-base" },
  error: { Icon: RiErrorWarningFill, color: "text-error-base" },
  feature: { Icon: RiSparklingFill, color: "text-feature-base" },
};

function ToastItem({ record, onDismiss }: { record: ToastRecord; onDismiss: (id: string) => void }) {
  const { Icon, color } = TONE_ICON[record.tone ?? "default"];
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "mirror-ui pointer-events-auto w-[360px] max-w-[calc(100vw-2rem)]",
        "bg-popover shadow-regular-md flex items-start gap-3 rounded-2xl p-4",
        "transition-all duration-200 ease-out",
        record.open ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-[calc(100%+1.5rem)] opacity-0",
      )}
    >
      <Icon className={cn("mt-0.5 size-5 shrink-0", color)} />
      <div className="min-w-0 flex-1 space-y-1">
        {record.title && <div className="text-label-sm text-foreground">{record.title}</div>}
        {record.description && <div className="text-paragraph-sm text-muted-foreground">{record.description}</div>}
        {record.action && (
          <div className="pt-1">
            <LinkButton.Root variant="primary" size="small" underline onClick={record.action.onAction}>
              {record.action.label}
            </LinkButton.Root>
          </div>
        )}
      </div>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => onDismiss(record.id)}
        className="text-foreground-soft hover:text-foreground -mr-1 shrink-0 cursor-pointer rounded transition-colors duration-150 outline-none"
      >
        <RiCloseLine className="size-5" />
      </button>
    </div>
  );
}

function ToastViewport({ records, onDismiss }: { records: ToastRecord[]; onDismiss: (id: string) => void }) {
  return (
    <div className="mirror-ui pointer-events-none fixed right-4 bottom-4 z-[100] flex flex-col gap-3">
      {records.map((r) => (
        <ToastItem key={r.id} record={r} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
ToastViewport.displayName = "Toast.Viewport";

let counter = 0;

function ToastProvider({ children }: { children: React.ReactNode }) {
  const [records, setRecords] = React.useState<ToastRecord[]>([]);
  const timers = React.useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const remove = React.useCallback((id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const dismiss = React.useCallback(
    (id: string) => {
      setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, open: false } : r)));
      // remove after the exit transition
      timers.current[id] = setTimeout(() => remove(id), 220);
    },
    [remove],
  );

  const toast = React.useCallback(
    (opts: ToastOptions) => {
      counter += 1;
      const id = `toast-${counter}`;
      setRecords((prev) => [...prev, { ...opts, id, open: false }]);
      // flip to open on the next frame so the enter transition runs
      requestAnimationFrame(() => setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, open: true } : r))));
      const duration = opts.duration ?? 4000;
      if (duration > 0) timers.current[id] = setTimeout(() => dismiss(id), duration);
      return id;
    },
    [dismiss],
  );

  React.useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(clearTimeout);
  }, []);

  const value = React.useMemo<ToastContextValue>(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport records={records} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}
ToastProvider.displayName = "Toast.Provider";

export { ToastProvider as Provider, ToastViewport as Viewport, ToastItem as Toast };

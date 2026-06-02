"use client";

import * as React from "react";

function IconFlash(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M13 10H20L11 23V14H4L13 1V10Z" />
    </svg>
  );
}

function IconPlus(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" />
    </svg>
  );
}

function IconChevronDown(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z" />
    </svg>
  );
}

function IconArrowUp(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M13.0001 7.82843V20H11.0001V7.82843L5.63614 13.1924L4.22192 11.7782L12.0001 4L19.7783 11.7782L18.3641 13.1924L13.0001 7.82843Z" />
    </svg>
  );
}

function IconAttachment(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M14.8287 7.75737L9.1718 13.4142C8.78127 13.8047 8.78127 14.4379 9.1718 14.8284C9.56232 15.219 10.1955 15.219 10.586 14.8284L16.2429 9.17158C17.4144 8.00001 17.4144 6.10052 16.2429 4.92894C15.0713 3.75737 13.1718 3.75737 12.0002 4.92894L6.34337 10.5858C4.39075 12.5384 4.39075 15.7042 6.34337 17.6569C8.29599 19.6095 11.4618 19.6095 13.4144 17.6569L19.0713 12L20.4855 13.4142L14.8287 19.0711C12.095 21.8047 7.66283 21.8047 4.92916 19.0711C2.19549 16.3374 2.19549 11.9053 4.92916 9.17158L10.586 3.51473C12.5386 1.56211 15.7045 1.56211 17.6571 3.51473C19.6097 5.46735 19.6097 8.63317 17.6571 10.5858L12.0002 16.2427C10.8287 17.4142 8.92916 17.4142 7.75759 16.2427C6.58601 15.0711 6.58601 13.1716 7.75759 12L13.4144 6.34316L14.8287 7.75737Z" />
    </svg>
  );
}

function IconClose(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z" />
    </svg>
  );
}

export type Composer01Props = {
  withUpgrade?: boolean;
  placeholder?: string;
  onSubmit?: (value: string, file: File | null) => void;
};

export default function BlockAiChatComposerWithUpgrade({ withUpgrade = true, placeholder = "How can I help you today?", onSubmit }: Composer01Props) {
  const [value, setValue] = React.useState("");
  const [file, setFile] = React.useState<File | null>(null);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const taRef = React.useRef<HTMLTextAreaElement | null>(null);
  const fileRef = React.useRef<HTMLInputElement | null>(null);
  const menuRef = React.useRef<HTMLDivElement | null>(null);

  const canSend = value.trim().length > 0 || file !== null;

  React.useEffect(() => {
    if (!menuOpen) return;
    function onDoc(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [menuOpen]);

  function autosize(el: HTMLTextAreaElement) {
    el.style.height = "0px";
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
  }

  function handleSubmit() {
    if (!canSend) return;
    onSubmit?.(value, file);
    setValue("");
    setFile(null);
    if (taRef.current) autosize(taRef.current);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSubmit();
    }
  }

  return (
    <div className={withUpgrade ? "bg-muted lg:rounded-20 w-full rounded-[16px] p-0.25 lg:w-175" : "w-full lg:w-175"}>
      {withUpgrade && (
        <div className="flex items-center gap-1 px-2.5 py-2 lg:px-3 lg:py-2.5">
          <div className="text-foreground-soft flex items-center gap-1 text-xs font-medium">
            <IconFlash className="size-4" />
            Access premium models &amp; features
          </div>
          <div className="text-foreground-disabled text-xs font-medium">∙</div>
          <a className="text-muted-foreground text-xs font-medium hover:underline" href="#">
            Upgrade
          </a>
        </div>
      )}

      <div
        onClick={() => taRef.current?.focus()}
        className="bg-card shadow-complex-2 flex cursor-text flex-col gap-2 rounded-[15px] p-2.5 transition-all duration-200 lg:rounded-[19px] lg:p-3"
      >
        {file && (
          <div className="flex flex-wrap gap-2">
            <div className="bg-muted border-border flex items-center gap-2 rounded-xl border py-1.5 pr-2 pl-2">
              <div className="bg-card flex size-7 items-center justify-center rounded-full">
                <IconAttachment className="text-muted-foreground size-4" />
              </div>
              <div className="flex flex-col">
                <div className="text-foreground tracking-spacing-tiny-2 max-w-[180px] truncate text-xs font-medium">{file.name}</div>
                <div className="text-foreground-soft text-[10px] font-medium uppercase">{(file.name.split(".").pop() || "FILE").slice(0, 4)}</div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="text-foreground-soft hover:text-foreground hover:bg-card inline-flex size-5 items-center justify-center rounded-md transition-colors duration-200"
                aria-label="Remove attachment"
              >
                <IconClose className="size-3.5" />
              </button>
            </div>
          </div>
        )}

        <div className="relative">
          {value.length === 0 && (
            <span className="text-foreground-soft tracking-spacing-tiny-2 pointer-events-none absolute top-0 left-1 z-20 pt-2.5 text-[14px] leading-5 duration-200 lg:pt-3.5 lg:text-[15px] lg:leading-6">
              {placeholder}
            </span>
          )}
          <textarea
            ref={taRef}
            value={value}
            rows={1}
            onChange={(e) => {
              setValue(e.target.value);
              autosize(e.currentTarget);
            }}
            onKeyDown={handleKeyDown}
            className="text-foreground tracking-spacing-tiny-2 caret-text-strong-950 relative z-30 block max-h-40 min-h-6 w-full resize-none overflow-y-auto border-0 bg-transparent pt-2.5 pl-1 text-[14px] leading-5 outline-none focus:border-0 focus:ring-0 focus:outline-none lg:pt-3.5 lg:pb-6 lg:text-[15px] lg:leading-6"
            style={{ border: "none", outline: "none", boxShadow: "none" }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen((o) => !o);
                }}
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                className={
                  "group inline-flex size-7 cursor-pointer items-center justify-center rounded-lg p-0 transition duration-200 outline-none " +
                  (menuOpen ? "bg-primary" : "bg-muted hover:bg-muted")
                }
              >
                <IconPlus className={"size-5 duration-200 " + (menuOpen ? "text-bg-white-0" : "text-foreground-soft group-hover:text-muted-foreground")} />
              </button>
              {menuOpen && (
                <div role="dialog" className="bg-card shadow-complex absolute bottom-9 left-0 z-50 min-w-55 rounded-2xl p-1.5">
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenuOpen(false);
                        fileRef.current?.click();
                      }}
                      className="text-muted-foreground group/menu-item hover:bg-muted hover:text-foreground flex h-auto cursor-pointer items-center justify-start gap-1.5 rounded-lg p-1.5 text-xs font-medium transition duration-200"
                    >
                      <IconAttachment className="text-foreground-soft group-hover/menu-item:text-muted-foreground size-4" />
                      Upload image or file
                    </button>
                  </div>
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null;
                  setFile(f);
                }}
              />
            </div>
            <button
              type="button"
              className="text-muted-foreground bg-muted hover:bg-accent hover:text-muted-foreground tracking-spacing-tiny-2 hidden h-7 cursor-pointer items-center gap-1 rounded-lg px-2 text-sm font-medium transition duration-200 outline-none lg:flex"
            >
              GPT-4
              <IconChevronDown className="text-foreground-soft size-5" />
            </button>
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSend}
            className={
              "group inline-flex size-7 cursor-pointer items-center justify-center rounded-lg p-0 transition duration-200 outline-none " +
              (canSend ? "bg-primary hover:bg-primary" : "bg-muted hover:bg-muted disabled:cursor-not-allowed")
            }
          >
            <IconArrowUp
              className={
                "size-5 duration-200 " + (canSend ? "text-bg-white-0 group-hover:text-bg-white-0" : "text-foreground-soft group-hover:text-muted-foreground")
              }
            />
          </button>
        </div>
      </div>
    </div>
  );
}

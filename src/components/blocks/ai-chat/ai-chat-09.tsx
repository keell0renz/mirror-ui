"use client";

import * as React from "react";

function IconChevronDown(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z" />
    </svg>
  );
}

function IconMoreVertical(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M12 3C11.175 3 10.5 3.675 10.5 4.5C10.5 5.325 11.175 6 12 6C12.825 6 13.5 5.325 13.5 4.5C13.5 3.675 12.825 3 12 3ZM12 18C11.175 18 10.5 18.675 10.5 19.5C10.5 20.325 11.175 21 12 21C12.825 21 13.5 20.325 13.5 19.5C13.5 18.675 12.825 18 12 18ZM12 10.5C11.175 10.5 10.5 11.175 10.5 12C10.5 12.825 11.175 13.5 12 13.5C12.825 13.5 13.5 12.825 13.5 12C13.5 11.175 12.825 10.5 12 10.5Z" />
    </svg>
  );
}

export default function BlockAiChatHeader({ category = "Design help", title = "Typography discussion" }: { category?: string; title?: string }) {
  return (
    <header className="flex w-full items-center justify-between px-5 py-4">
      <div className="flex items-center gap-1">
        <h1 className="text-foreground-soft tracking-spacing-tiny-2 text-sm">{category}</h1>
        <span className="text-foreground-soft tracking-spacing-tiny-2 text-sm">/</span>
        <span className="text-muted-foreground tracking-spacing-tiny-2 text-sm">{title}</span>
        <button
          type="button"
          className="bg-card hover:bg-muted inline-flex size-5 cursor-pointer items-center justify-center rounded-md p-0 transition-all duration-200 outline-none"
          aria-label="Chat menu"
        >
          <IconChevronDown className="text-foreground-soft hover:text-muted-foreground size-5" />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="bg-card hover:bg-muted inline-flex size-7 cursor-pointer items-center justify-center rounded-md p-0 transition-all duration-200 outline-none"
          aria-label="More options"
        >
          <IconMoreVertical className="text-foreground-soft hover:text-muted-foreground size-5" />
        </button>
      </div>
    </header>
  );
}

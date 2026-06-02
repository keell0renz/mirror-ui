"use client";

import * as React from "react";

export default function BlockAiChatUserMessage() {
  return (
    <div className="flex w-full max-w-175 flex-col">
      <div className="flex justify-end">
        <div className="flex flex-col gap-1.5">
          <div className="bg-accent max-w-md rounded-[14px] rounded-br-[8px] px-3.5 py-2.5">
            <div className="text-foreground lg:tracking-spacing-tiny-3 tracking-spacing-tiny-2 text-[14px] leading-5 lg:text-[15px] lg:leading-6">
              Hey Spectrum, I have a question for you.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

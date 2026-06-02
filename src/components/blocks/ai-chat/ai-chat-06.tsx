"use client";

import * as React from "react";

export default function BlockAiChatImageAttachment() {
  return (
    <div className="flex w-full max-w-175 flex-col">
      <div className="flex justify-end">
        <div
          aria-label="User uploaded image"
          className="size-37 rounded-2xl"
          style={{
            backgroundImage:
              "radial-gradient(at 30% 30%, #e9e2ff 0%, transparent 60%), radial-gradient(at 70% 65%, #ffd8b8 0%, transparent 55%), radial-gradient(at 50% 80%, #b8d5ff 0%, transparent 60%), linear-gradient(135deg, #f5f7ff, #ffe9d6)",
          }}
        />
      </div>
    </div>
  );
}

"use client";

import * as React from "react";

import BlockAiChatComposerWithUpgrade from "./ai-chat-01";
import BlockAiChatHeader from "./ai-chat-09";
import BlockAiChatConversation from "./ai-chat-07";

export default function BlockAiChatLayout() {
  return (
    <div className="bg-card lg:border-border relative flex h-[760px] w-full flex-col lg:rounded-3xl lg:border">
      <BlockAiChatHeader />
      <div className="flex flex-1 flex-col items-center overflow-y-auto px-5">
        <BlockAiChatConversation />
      </div>
      <div className="flex flex-col items-center gap-2 px-5 pb-4">
        <BlockAiChatComposerWithUpgrade />
        <p className="text-foreground-soft text-xs">
          AI can make mistakes - please <span className="text-muted-foreground font-medium">double-check</span>
        </p>
      </div>
    </div>
  );
}

// Demo fixture data for ChatThread showcase — co-located per convention.

import type { ChatThreadMessage } from "../_shared/types";

const TODAY = new Date().toISOString();
const YESTERDAY = new Date(Date.now() - 86_400_000).toISOString();

export const DEMO_MESSAGES_EMPTY: ChatThreadMessage[] = [];

export const DEMO_MESSAGES_POPULATED: ChatThreadMessage[] = [
  {
    id: "1",
    role: "user",
    status: "complete",
    content: "Hey Spectrum, I have a question for you.",
    timestamp: YESTERDAY,
  },
  {
    id: "2",
    role: "assistant",
    status: "complete",
    content: "Of course, I'm listening, how can I help you?",
    timestamp: YESTERDAY,
    avatarFallback: "AI",
  },
  {
    id: "3",
    role: "user",
    status: "complete",
    content: "What's the difference between serif and sans-serif fonts?",
    timestamp: TODAY,
  },
  {
    id: "4",
    role: "assistant",
    status: "complete",
    content: "Serif fonts have strokes (Times New Roman); sans-serif are clean (Arial). Serif feels traditional for print, sans-serif modern for screens.",
    timestamp: TODAY,
    avatarFallback: "AI",
  },
];

export const DEMO_MESSAGES_WITH_STREAMING: ChatThreadMessage[] = [
  ...DEMO_MESSAGES_POPULATED.slice(0, 4),
  {
    id: "5",
    role: "user",
    status: "complete",
    content: "Can you give me more examples?",
    timestamp: TODAY,
  },
  {
    id: "6",
    role: "assistant",
    status: "streaming",
    content: "Sure! Some popular serif fonts include Georgia, Garamond, and Times New Roman",
    timestamp: TODAY,
    avatarFallback: "AI",
  },
];

export const DEMO_MESSAGES_WITH_TYPING: ChatThreadMessage[] = [
  ...DEMO_MESSAGES_POPULATED.slice(0, 4),
  {
    id: "7",
    role: "user",
    status: "complete",
    content: "And what about web fonts?",
    timestamp: TODAY,
  },
  {
    id: "8",
    role: "assistant",
    status: "typing",
    content: "",
    timestamp: TODAY,
    avatarFallback: "AI",
  },
];

export const DEMO_MESSAGES_WITH_ERROR: ChatThreadMessage[] = [
  ...DEMO_MESSAGES_POPULATED.slice(0, 2),
  {
    id: "9",
    role: "assistant",
    status: "error",
    content: "",
    timestamp: TODAY,
    avatarFallback: "AI",
  },
];

export type DemoThreadState = "empty" | "populated" | "streaming" | "typing" | "error";

export const DEMO_THREAD_STATES: DemoThreadState[] = ["empty", "populated", "streaming", "typing", "error"];

export const DEMO_THREAD_STATE_LABELS: Record<DemoThreadState, string> = {
  empty: "Empty thread",
  populated: "Populated",
  streaming: "Last message streaming",
  typing: "Last message typing",
  error: "Message error",
};

export const DEMO_THREAD_MESSAGES: Record<DemoThreadState, ChatThreadMessage[]> = {
  empty: DEMO_MESSAGES_EMPTY,
  populated: DEMO_MESSAGES_POPULATED,
  streaming: DEMO_MESSAGES_WITH_STREAMING,
  typing: DEMO_MESSAGES_WITH_TYPING,
  error: DEMO_MESSAGES_WITH_ERROR,
};

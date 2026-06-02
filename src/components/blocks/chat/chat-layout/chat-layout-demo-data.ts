// Demo fixture data for ChatLayout showcase — co-located per convention.

import type { ChatThreadMessage } from "../_shared/types";

export type DemoLayoutState = "empty" | "thread" | "thread-streaming" | "thread-typing" | "no-header" | "rate-limited";

export const DEMO_LAYOUT_STATES: DemoLayoutState[] = ["empty", "thread", "thread-streaming", "thread-typing", "no-header", "rate-limited"];

export const DEMO_LAYOUT_STATE_LABELS: Record<DemoLayoutState, string> = {
  empty: "Empty state",
  thread: "Thread",
  "thread-streaming": "Thread — streaming",
  "thread-typing": "Thread — typing",
  "no-header": "No header",
  "rate-limited": "Rate limited",
};

const TODAY = new Date().toISOString();

const BASE_MESSAGES: ChatThreadMessage[] = [
  {
    id: "m1",
    role: "user",
    status: "complete",
    content: "Hey, can you help me with typography?",
    timestamp: TODAY,
  },
  {
    id: "m2",
    role: "assistant",
    status: "complete",
    content: "Of course! What would you like to know?",
    timestamp: TODAY,
    avatarFallback: "AI",
  },
];

export const DEMO_LAYOUT_MESSAGES: Record<DemoLayoutState, ChatThreadMessage[]> = {
  empty: [],
  thread: [
    ...BASE_MESSAGES,
    {
      id: "m3",
      role: "user",
      status: "complete",
      content: "What's the difference between serif and sans-serif fonts?",
      timestamp: TODAY,
    },
    {
      id: "m4",
      role: "assistant",
      status: "complete",
      content:
        "Serif fonts have strokes at the ends of letter strokes (e.g. Times New Roman). Sans-serif fonts are clean without these strokes (e.g. Arial, Helvetica).",
      timestamp: TODAY,
      avatarFallback: "AI",
    },
  ],
  "thread-streaming": [
    ...BASE_MESSAGES,
    {
      id: "m5",
      role: "assistant",
      status: "streaming",
      content: "Great question! Serif fonts have those small decorative strokes",
      timestamp: TODAY,
      avatarFallback: "AI",
    },
  ],
  "thread-typing": [
    ...BASE_MESSAGES,
    {
      id: "m6",
      role: "assistant",
      status: "typing",
      content: "",
      timestamp: TODAY,
      avatarFallback: "AI",
    },
  ],
  "no-header": BASE_MESSAGES,
  "rate-limited": BASE_MESSAGES,
};

export const DEMO_LAYOUT_RATE_LIMIT_DATE = () => new Date(Date.now() + 90 * 1000); // 90 seconds from now

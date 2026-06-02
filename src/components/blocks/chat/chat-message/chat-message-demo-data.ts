// Demo fixture data for ChatMessage showcase — co-located per convention.

import type { ChatMessageRole, ChatMessageStatus } from "../_shared/types";

export type DemoMessageState =
  | "user-text"
  | "user-file"
  | "user-image"
  | "assistant-complete"
  | "assistant-streaming"
  | "assistant-typing"
  | "assistant-stopped"
  | "assistant-error"
  | "assistant-copied"
  | "assistant-thumb-up";

export const DEMO_MESSAGE_STATES: DemoMessageState[] = [
  "user-text",
  "user-file",
  "user-image",
  "assistant-complete",
  "assistant-streaming",
  "assistant-typing",
  "assistant-stopped",
  "assistant-error",
  "assistant-copied",
  "assistant-thumb-up",
];

export const DEMO_MESSAGE_STATE_LABELS: Record<DemoMessageState, string> = {
  "user-text": "User — text",
  "user-file": "User — file attachment",
  "user-image": "User — image attachment",
  "assistant-complete": "Assistant — complete",
  "assistant-streaming": "Assistant — streaming",
  "assistant-typing": "Assistant — typing",
  "assistant-stopped": "Assistant — stopped",
  "assistant-error": "Assistant — error",
  "assistant-copied": "Assistant — copied",
  "assistant-thumb-up": "Assistant — thumb up active",
};

export type DemoMessageSpec = {
  role: ChatMessageRole;
  status: ChatMessageStatus;
  contentType?: "text" | "file" | "image";
  content?: string;
  fileName?: string;
  imageSrc?: string;
  copyState?: "idle" | "copied";
  thumbUpActive?: boolean;
  showAvatar?: boolean;
};

export const DEMO_MESSAGE_SPECS: Record<DemoMessageState, DemoMessageSpec> = {
  "user-text": {
    role: "user",
    status: "complete",
    contentType: "text",
    content: "Hey Spectrum, I have a question for you.",
    showAvatar: false,
  },
  "user-file": {
    role: "user",
    status: "complete",
    contentType: "file",
    fileName: "license-agreement.pdf",
    showAvatar: false,
  },
  "user-image": {
    role: "user",
    status: "complete",
    contentType: "image",
    showAvatar: false,
  },
  "assistant-complete": {
    role: "assistant",
    status: "complete",
    contentType: "text",
    content: "Of course, I'm listening, how can I help you?",
    showAvatar: true,
  },
  "assistant-streaming": {
    role: "assistant",
    status: "streaming",
    contentType: "text",
    content: "I'm thinking about this carefully",
    showAvatar: true,
  },
  "assistant-typing": {
    role: "assistant",
    status: "typing",
    showAvatar: true,
  },
  "assistant-stopped": {
    role: "assistant",
    status: "stopped",
    contentType: "text",
    content: "I was in the middle of answering when I was stopped.",
    showAvatar: true,
  },
  "assistant-error": {
    role: "assistant",
    status: "error",
    contentType: "text",
    content: "",
    showAvatar: true,
  },
  "assistant-copied": {
    role: "assistant",
    status: "complete",
    contentType: "text",
    content: "Here is the text you wanted to copy.",
    copyState: "copied",
    showAvatar: true,
  },
  "assistant-thumb-up": {
    role: "assistant",
    status: "complete",
    contentType: "text",
    content: "This answer was marked as helpful.",
    thumbUpActive: true,
    showAvatar: true,
  },
};

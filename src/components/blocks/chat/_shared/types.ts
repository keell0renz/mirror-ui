// mirror-ui — Chat shared types
// These types are shared across ChatComposer, ChatMessage, ChatThread, ChatLayout.

export type ChatMessageRole = "user" | "assistant";

export type ChatMessageStatus = "complete" | "streaming" | "typing" | "stopped" | "error";

export type AttachmentItem = {
  id: string;
  name: string;
  /** File extension in upper-case, e.g. "PDF" */
  ext: string;
  /** Object URL or remote URL for images */
  url?: string;
  type: "file" | "image";
  /** uploading = in flight; error = failed upload */
  uploadStatus?: "uploading" | "error";
};

export type ChatThreadMessage = {
  id: string;
  role: ChatMessageRole;
  status: ChatMessageStatus;
  content: string;
  contentType?: "text" | "file" | "image";
  attachments?: AttachmentItem[];
  /** ISO date string for date-divider grouping */
  timestamp?: string;
  /** Avatar src for assistant; omit for user */
  avatarSrc?: string;
  /** Avatar fallback initials for assistant */
  avatarFallback?: string;
};

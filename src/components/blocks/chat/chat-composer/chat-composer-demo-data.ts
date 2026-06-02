// Demo fixture data for ChatComposer showcase — co-located per convention.

import type { AttachmentItem } from "../_shared/types";

export const DEMO_MODELS = ["GPT-4o", "GPT-4", "GPT-3.5", "Claude 3.5"];

export const DEMO_ATTACHMENT_FILE: AttachmentItem = {
  id: "att-1",
  name: "license-agreement.pdf",
  ext: "PDF",
  type: "file",
};

export const DEMO_ATTACHMENT_IMAGE: AttachmentItem = {
  id: "att-2",
  name: "screenshot.png",
  ext: "PNG",
  type: "image",
};

export const DEMO_ATTACHMENT_UPLOADING: AttachmentItem = {
  id: "att-3",
  name: "large-file.zip",
  ext: "ZIP",
  type: "file",
  uploadStatus: "uploading",
};

export const DEMO_ATTACHMENT_ERROR: AttachmentItem = {
  id: "att-4",
  name: "failed-upload.pdf",
  ext: "PDF",
  type: "file",
  uploadStatus: "error",
};

export const DEMO_COMPOSER_STATES = [
  "idle-empty",
  "has-content",
  "has-attachments",
  "uploading",
  "upload-error",
  "submitting",
  "streaming",
  "send-disabled",
  "upgrade",
] as const;

export type DemoComposerState = (typeof DEMO_COMPOSER_STATES)[number];

export const DEMO_COMPOSER_STATE_LABELS: Record<DemoComposerState, string> = {
  "idle-empty": "Idle (empty)",
  "has-content": "Has content",
  "has-attachments": "Has attachments",
  uploading: "Attachment uploading",
  "upload-error": "Attachment error",
  submitting: "Submitting",
  streaming: "Streaming (stop btn)",
  "send-disabled": "Send disabled",
  upgrade: "Upgrade banner",
};

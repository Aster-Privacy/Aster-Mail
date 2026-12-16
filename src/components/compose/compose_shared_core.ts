//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type {
  DraftType,
  DraftAttachmentData,
} from "@/services/api/multi_drafts";
import type { TranslationKey } from "@/lib/i18n/types";
import type { MailPriority } from "@/services/mail_priority";

import { purify_outgoing_html } from "@/lib/html_sanitizer_compose";
import {
  app_hour12,
  app_locale,
  calendar_day_diff,
  get_display_time_zone,
} from "@/utils/date_format";
import { is_email_shape } from "@/lib/email_shape";
import {
  is_known_placeholder_pixel,
  is_placeholder_pixel,
} from "@/lib/placeholder_pixel";

export interface ComposeToolbarState {
  scheduled_time: Date | null;
  is_scheduling: boolean;
  has_recipients: boolean;
  is_sending?: boolean;
  is_loading_attachments?: boolean;
  handle_scheduled_send: () => void;
  handle_send: () => void;
  is_mac: boolean;
  schedule_picker_element: React.ReactNode;
  expiration_picker_element: React.ReactNode;
  template_picker_element: React.ReactNode;
  active_formats: Set<string>;
  exec_format_command: (command: string) => void;
  trigger_file_select: () => void;
  draft_status: DraftStatus;
  last_saved_time: Date | null;
  handle_show_delete_confirm: (() => void) | null;
  editor?: import("@/hooks/use_editor").UseEditorReturn;
  is_plain_text_mode?: boolean;
  toggle_plain_text_mode?: () => void;
  priority?: MailPriority;
  set_priority?: (priority: MailPriority) => void;
  has_external_recipients?: boolean;
  pgp_enabled?: boolean;
  pgp_override?: boolean | null;
  toggle_pgp?: () => void;
}

export interface Attachment {
  id: string;
  name: string;
  size: string;
  size_bytes: number;
  mime_type: string;
  data: ArrayBuffer;
  content_id?: string;
  is_inline?: boolean;
  client_generated?: boolean;
}

export interface InlineImage {
  id: string;
  cid: string;
  data: ArrayBuffer;
  mime_type: string;
  filename: string;
}

export const MAX_INLINE_IMAGES = 20;
export const MAX_INLINE_IMAGE_SIZE = 5 * 1024 * 1024;
export const MAX_TOTAL_INLINE_SIZE = 10 * 1024 * 1024;

export interface RecipientsState {
  to: string[];
  cc: string[];
  bcc: string[];
}

export interface InputsState {
  to: string;
  cc: string;
  bcc: string;
}

export interface VisibilityState {
  cc: boolean;
  bcc: boolean;
}

export type DraftStatus = "idle" | "saving" | "saved" | "error";

export type RecipientsAction =
  | { type: "ADD"; field: keyof RecipientsState; email: string }
  | { type: "REMOVE"; field: keyof RecipientsState; email: string }
  | { type: "REMOVE_LAST"; field: keyof RecipientsState }
  | { type: "SET"; field: keyof RecipientsState; emails: string[] }
  | {
      type: "REPLACE";
      field: keyof RecipientsState;
      from: string;
      email: string;
    }
  | {
      type: "MOVE";
      from: keyof RecipientsState;
      to: keyof RecipientsState;
      email: string;
    }
  | { type: "RESET" };

export interface EditDraftData {
  id: string;
  version: number;
  draft_type: DraftType;
  reply_to_id?: string;
  rfc_message_id?: string;
  forward_from_id?: string;
  thread_token?: string;
  to_recipients: string[];
  cc_recipients: string[];
  bcc_recipients: string[];
  subject: string;
  message: string;
  from_email?: string;
  thread_addresses?: string[];
  expires_at?: string;
  expiry_password?: string;
  updated_at: string;
  attachments?: DraftAttachmentData[];
  is_restored_send?: boolean;
  is_plain_text?: boolean;
  restore_key?: string;
  restore_owner?: string;
}

export interface DraftRefData {
  recipients: RecipientsState;
  subject: string;
  message: string;
  is_plain_text?: boolean;
  from_email?: string;
}

export {
  get_max_attachment_size,
  get_max_total_attachments_size,
} from "@/services/attachment_limits";
export const EVENT_DISPATCH_DELAY_MS = 100;
export const INITIAL_CONTENT_DELAY_MS = 0;
export const get_aster_footer = (
  t?: (key: TranslationKey, params?: Record<string, string | number>) => string,
  show_branding?: boolean,
): string => {
  if (show_branding === false) return "";
  const secured = t ? t("common.secured_by_aster_mail") : "Secured by";

  return `<br><br>${secured} <a href="https://astermail.org" target="_blank" rel="noopener noreferrer">Aster Mail</a>`;
};
export const INITIAL_RECIPIENTS: RecipientsState = { to: [], cc: [], bcc: [] };
export const INITIAL_INPUTS: InputsState = { to: "", cc: "", bcc: "" };
export const INITIAL_VISIBILITY: VisibilityState = { cc: false, bcc: false };

export function generate_attachment_id(): string {
  return `att_${crypto.randomUUID()}`;
}

export function get_file_icon_color(mime_type: string): {
  bg: string;
  border: string;
  text: string;
} {
  if (mime_type.startsWith("image/")) {
    return {
      bg: "rgba(168, 85, 247, 0.1)",
      border: "rgba(168, 85, 247, 0.3)",
      text: "#a855f7",
    };
  }
  if (mime_type.startsWith("video/")) {
    return {
      bg: "rgba(236, 72, 153, 0.1)",
      border: "rgba(236, 72, 153, 0.3)",
      text: "#ec4899",
    };
  }
  if (mime_type.startsWith("audio/")) {
    return {
      bg: "rgba(14, 165, 233, 0.1)",
      border: "rgba(14, 165, 233, 0.3)",
      text: "#0ea5e9",
    };
  }
  if (mime_type === "application/pdf") {
    return {
      bg: "rgba(239, 68, 68, 0.1)",
      border: "rgba(239, 68, 68, 0.3)",
      text: "var(--color-danger)",
    };
  }
  if (
    mime_type.includes("spreadsheet") ||
    mime_type.includes("excel") ||
    mime_type === "text/csv"
  ) {
    return {
      bg: "rgba(34, 197, 94, 0.1)",
      border: "rgba(34, 197, 94, 0.3)",
      text: "var(--color-success)",
    };
  }
  if (mime_type.includes("word") || mime_type.includes("document")) {
    return {
      bg: "color-mix(in srgb, var(--accent-color) 10%, transparent)",
      border: "color-mix(in srgb, var(--accent-color) 30%, transparent)",
      text: "var(--color-info)",
    };
  }
  if (mime_type.includes("presentation") || mime_type.includes("powerpoint")) {
    return {
      bg: "rgba(249, 115, 22, 0.1)",
      border: "rgba(249, 115, 22, 0.3)",
      text: "#f97316",
    };
  }
  if (mime_type.includes("zip") || mime_type.includes("compressed")) {
    return {
      bg: "rgba(234, 179, 8, 0.1)",
      border: "rgba(234, 179, 8, 0.3)",
      text: "#eab308",
    };
  }

  return {
    bg: "rgba(107, 114, 128, 0.1)",
    border: "rgba(107, 114, 128, 0.3)",
    text: "#6b7280",
  };
}

function dedupe_recipients(emails: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const email of emails) {
    const normalized = email.trim().toLowerCase();

    if (!normalized || seen.has(normalized)) continue;

    seen.add(normalized);
    result.push(email);
  }

  return result;
}

export function recipients_reducer(
  state: RecipientsState,
  action: RecipientsAction,
): RecipientsState {
  switch (action.type) {
    case "ADD": {
      const wanted = action.email.toLowerCase();
      const already_present = (["to", "cc", "bcc"] as const).some((field) =>
        state[field].some((e) => e.toLowerCase() === wanted),
      );

      if (already_present) return state;

      return {
        ...state,
        [action.field]: [...state[action.field], action.email],
      };
    }
    case "REMOVE":
      return {
        ...state,
        [action.field]: state[action.field].filter((e) => e !== action.email),
      };
    case "REMOVE_LAST":
      return { ...state, [action.field]: state[action.field].slice(0, -1) };
    case "SET":
      return { ...state, [action.field]: dedupe_recipients(action.emails) };
    case "REPLACE": {
      const source = state[action.field];
      const index = source.indexOf(action.from);

      if (index === -1) return state;

      const wanted = action.email.trim().toLowerCase();
      const taken = (["to", "cc", "bcc"] as const).some((field) =>
        state[field].some(
          (e, i) =>
            !(field === action.field && i === index) &&
            e.toLowerCase() === wanted,
        ),
      );
      const next = taken
        ? source.filter((_, i) => i !== index)
        : source.map((e, i) => (i === index ? action.email : e));

      return { ...state, [action.field]: next };
    }
    case "MOVE": {
      if (action.from === action.to) return state;
      if (!state[action.from].includes(action.email)) return state;

      const wanted = action.email.toLowerCase();
      const target_has = state[action.to].some(
        (e) => e.toLowerCase() === wanted,
      );

      return {
        ...state,
        [action.from]: state[action.from].filter((e) => e !== action.email),
        [action.to]: target_has
          ? state[action.to]
          : [...state[action.to], action.email],
      };
    }
    case "RESET":
      return { to: [], cc: [], bcc: [] };
  }
}

export function extract_inline_images(html: string): {
  processed_html: string;
  images: InlineImage[];
} {
  const doc = new DOMParser().parseFromString(
    purify_outgoing_html(html),
    "text/html",
  );
  const imgs = doc.querySelectorAll("img[src^='data:']");
  const extracted: InlineImage[] = [];
  let total_size = 0;

  for (const img of Array.from(imgs)) {
    if (extracted.length >= MAX_INLINE_IMAGES) break;

    const src = img.getAttribute("src") || "";
    const match = src.match(/^data:(image\/[a-z+]+);base64,(.+)$/i);

    if (!match) continue;

    const mime_type = match[1];
    const b64_data = match[2];

    if (mime_type === "image/svg+xml") continue;

    const binary = atob(b64_data);

    if (binary.length === 0) {
      img.remove();
      continue;
    }

    const buffer = new ArrayBuffer(binary.length);
    const view = new Uint8Array(buffer);

    for (let i = 0; i < binary.length; i++) {
      view[i] = binary.charCodeAt(i);
    }

    if (
      is_known_placeholder_pixel(view) ||
      (img.closest("blockquote, .aster_quote") && is_placeholder_pixel(view))
    ) {
      img.remove();
      continue;
    }

    if (buffer.byteLength > MAX_INLINE_IMAGE_SIZE) continue;
    if (total_size + buffer.byteLength > MAX_TOTAL_INLINE_SIZE) continue;

    total_size += buffer.byteLength;

    const cid = `img_${crypto.randomUUID()}@astermail.org`;
    const ext = mime_type.split("/")[1] || "png";
    const original_name = img.getAttribute("data-filename");
    const filename = original_name || `inline_${extracted.length + 1}.${ext}`;

    extracted.push({
      id: crypto.randomUUID(),
      cid,
      data: buffer,
      mime_type,
      filename,
    });

    img.setAttribute("src", `cid:${cid}`);
  }

  return {
    processed_html: doc.body.innerHTML,
    images: extracted,
  };
}

export const is_valid_email = (email: string): boolean => is_email_shape(email);

export function format_last_saved(
  saved_time: Date,
  t?: (key: TranslationKey, params?: Record<string, string | number>) => string,
): string {
  const now = new Date();
  const is_today = calendar_day_diff(saved_time, now) === 0;

  const time_str = saved_time.toLocaleTimeString(app_locale(), {
    hour: "numeric",
    hour12: app_hour12(),
    minute: "2-digit",
    timeZone: get_display_time_zone(),
  });

  if (is_today) {
    return t
      ? t("common.saved_at_time", { time: time_str })
      : `Saved at ${time_str}`;
  }

  const date_str = saved_time.toLocaleDateString(app_locale(), {
    month: "short",
    day: "numeric",
    timeZone: get_display_time_zone(),
  });

  return t
    ? t("common.saved_on_date", { date: date_str })
    : `Saved ${date_str}`;
}

export const get_domain_from_email = (email: string): string => {
  const parts = email.split("@");

  return parts.length === 2 ? parts[1].toLowerCase() : "";
};

//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const preferences = vi.hoisted(() => ({ force_dark_mode_emails: false }));

const detail = vi.hoisted(() => ({
  email_id: "a",
  email: null as Record<string, unknown> | null,
  mail_item: null as Record<string, unknown> | null,
  thread_messages: [] as unknown[],
  current_user_email: "me@example.com",
  is_loading: false,
  can_go_newer: false,
  can_go_older: false,
  email_list: [],
  current_email_index: 0,
  preferences: { conversation_grouping: true, low_network_mode: false },
}));

vi.mock("react-router-dom", () => ({
  useNavigate: () => vi.fn(),
  useLocation: () => ({ state: null }),
}));
vi.mock("@/components/email/hooks/use_email_detail", () => ({
  use_email_detail: () => detail,
  preload_email_detail: vi.fn(),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences, update_preference: vi.fn() }),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/auth_context", () => ({ use_auth_safe: () => null }));
vi.mock("@/components/email/use_spam_confirm", () => ({
  use_spam_confirm: () => ({
    request_spam: vi.fn(),
    spam_confirm_dialog: null,
  }),
}));
vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => ({ sender_options: [] }),
}));
vi.mock("@/hooks/use_email_actions", () => ({ use_email_actions: () => ({}) }));
vi.mock("@/hooks/use_email_list", () => ({
  remove_email_from_view_cache: vi.fn(),
}));
vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_email_detail: () => "" }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/hooks/use_snooze", () => ({ use_snooze: () => ({}) }));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));
vi.mock("@/components/compose/compose_shared", () => ({
  get_aster_footer: () => "",
}));
vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: vi.fn(),
}));
vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  emit_mail_item_updated: vi.fn(),
}));
vi.mock("@/services/read_intent", () => ({ get_read_intent: () => null }));
vi.mock("@/services/user_opened_mail", () => ({
  current_opened_mail_scope: () => 0,
}));
vi.mock("@/native/haptic_feedback", () => ({ haptic_impact: vi.fn() }));
vi.mock("@/services/api/blocked_senders", () => ({ block_sender: vi.fn() }));
vi.mock("@/services/lockdown_store", () => ({
  is_lockdown_enabled: () => false,
  LOCKDOWN_CHANGED_EVENT: "lockdown-changed",
}));
vi.mock("@/lib/aster_footer_strip", () => ({
  strip_aster_footers_html: (html: string) => html,
}));
vi.mock("@/utils/copy_text", () => ({ copy_text_or_throw: vi.fn() }));
vi.mock("@/components/email/build_reply_recipient", () => ({
  build_reply_recipient_for_message: vi.fn(),
}));
vi.mock("@/components/email/build_reply_from_address", () => ({
  build_received_from_address: vi.fn(),
}));
vi.mock("@/utils/delivered_to", () => ({
  resolve_received_on_address: vi.fn(),
}));
vi.mock("@/lib/reply_subject", () => ({ build_reply_subject: vi.fn() }));
vi.mock("@/lib/reply_defaults", () => ({
  reply_includes_quoted_by_default: () => true,
  resolve_reply_prefix: () => "Re:",
}));
vi.mock("@/utils/date_format", async (import_original) => ({
  ...(await import_original<typeof import("@/utils/date_format")>()),
  app_locale: () => "en",
}));
vi.mock("@/lib/reply_references", () => ({
  resolve_reply_references: vi.fn(),
}));
vi.mock("@/lib/html_sanitizer_compose", () => ({
  sanitize_outgoing_html: (html: string) => html,
}));
vi.mock("@/lib/forward_css_inliner", () => ({
  inline_email_css: (html: string) => html,
}));

import { use_mobile_mail_detail } from "./use_mobile_mail_detail";

import { is_spam_reportable } from "@/lib/utils";

let current: ReturnType<typeof use_mobile_mail_detail>;
const container = document.createElement("div");
let root: ReturnType<typeof createRoot>;

function Detail() {
  current = use_mobile_mail_detail();

  return null;
}

function open_email(sender_identity?: "unverified" | "mismatch") {
  detail.email = {
    id: "a",
    sender: "Aster",
    sender_email: "noreply@astermail.org",
    subject: "Subject",
    body: "Body",
    timestamp: "2026-01-01T00:00:00.000Z",
    is_read: true,
    is_starred: false,
    to: [],
    sender_identity,
  };
  detail.mail_item = {
    id: "a",
    item_type: "received",
    system_origin: true,
    is_external: false,
  };
  root = createRoot(container);
  act(() => root.render(<Detail />));
}

beforeEach(() => {
  detail.email_id = "a";
  detail.thread_messages = [];
});

afterEach(() => {
  act(() => root.unmount());
  detail.email = null;
  detail.mail_item = null;
});

describe("mobile detail fallback message carries the sender notice", () => {
  it("keeps a doubted system sender reportable before the thread loads", () => {
    open_email("unverified");
    const shown = current.display_messages[0];
    const last = current.get_last_message();

    expect(shown.sender_identity).toBe("unverified");
    expect(last?.sender_identity).toBe("unverified");
    expect(is_spam_reportable(shown)).toBe(true);
    expect(last && is_spam_reportable(last)).toBe(true);
  });

  it("keeps a confirmed system sender out of spam actions", () => {
    open_email();
    const shown = current.display_messages[0];

    expect(shown.sender_identity).toBeUndefined();
    expect(is_spam_reportable(shown)).toBe(false);
    expect(is_spam_reportable(current.get_last_message() ?? {})).toBe(false);
  });
});

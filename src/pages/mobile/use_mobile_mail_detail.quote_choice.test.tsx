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
import type { DecryptedThreadMessage } from "@/types/thread";

import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const preferences = vi.hoisted(() => ({ force_dark_mode_emails: false }));

function message(id: string): DecryptedThreadMessage {
  return {
    id,
    item_type: "received",
    sender_name: "Sender",
    sender_email: "sender@example.com",
    subject: "Subject",
    body: "<p>Earlier words</p>",
    timestamp: "2026-01-01T00:00:00.000Z",
    is_read: true,
    is_starred: false,
    is_deleted: false,
    is_external: false,
  } as DecryptedThreadMessage;
}

const detail = vi.hoisted(() => ({
  email_id: "a",
  email: null,
  mail_item: null,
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
  use_date_format: () => ({
    format_email_detail: () => "",
    format_exact_datetime: () => "",
  }),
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
  build_reply_recipient_for_message: () => ({
    recipient_name: "Sender",
    recipient_email: "sender@example.com",
  }),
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

import { forward_source_to_load } from "@/components/compose/compose_draft_helpers";
import {
  clear_quote_basis,
  mark_body_shown,
  record_quote_basis,
} from "@/services/quote_basis_store";
import { RATCHET_PENDING_SENTINEL } from "@/utils/email_crypto";
import {
  settle_quote_choice,
  subscribe_quote_choice,
  type QuoteChoice,
} from "@/services/quote_choice_request";

let current: ReturnType<typeof use_mobile_mail_detail>;
let root: ReturnType<typeof createRoot>;
let answer: QuoteChoice = "cancel";
let unsubscribe: () => void = () => undefined;
const asked = vi.fn();
const composed: string[] = [];

function Detail() {
  current = use_mobile_mail_detail();

  return null;
}

function on_compose(event: Event) {
  composed.push(JSON.stringify((event as CustomEvent).detail));
}

async function compose(mode: "reply" | "forward") {
  await act(async () => {
    current.dispatch_compose(message("a"), mode);
  });
}

beforeEach(() => {
  clear_quote_basis();
  asked.mockClear();
  composed.length = 0;
  detail.thread_messages = [message("a")];
  unsubscribe = subscribe_quote_choice((request) => {
    asked(request.kind);
    settle_quote_choice(request, answer);
  });
  window.addEventListener("aster:mobile-compose", on_compose);
  root = createRoot(document.createElement("div"));
  act(() => root.render(<Detail />));
});

afterEach(() => {
  act(() => root.unmount());
  window.removeEventListener("aster:mobile-compose", on_compose);
  unsubscribe();
});

describe("mobile reply and forward text", () => {
  it("quotes ordinary mail without asking", async () => {
    record_quote_basis("a", { kind: "open" });
    await compose("reply");
    await compose("forward");

    expect(asked).not.toHaveBeenCalled();
    expect(composed).toHaveLength(2);
    for (const entry of composed) expect(entry).toContain("Earlier words");
  });

  it("asks before it forwards an encrypted message", async () => {
    record_quote_basis("a", {
      kind: "pgp",
      signed_by: "sender@example.com",
    });
    answer = "cancel";
    await compose("forward");
    expect(asked).toHaveBeenCalledWith("text");
    expect(composed).toHaveLength(0);

    answer = "leave_out";
    await compose("forward");
    expect(composed).toHaveLength(1);
    expect(composed[0]).not.toContain("Earlier words");

    answer = "include";
    await compose("forward");
    expect(composed[1]).toContain("Earlier words");
  });

  it("quotes a shown encrypted message back to its signer", async () => {
    record_quote_basis("a", {
      kind: "pgp",
      signed_by: "sender@example.com",
    });
    const release = mark_body_shown("a");

    await compose("reply");
    release();

    expect(asked).not.toHaveBeenCalled();
    expect(composed[0]).toContain("Earlier words");
  });

  it("leaves the original files out with the text", async () => {
    record_quote_basis("a", {
      kind: "pgp",
      signed_by: "sender@example.com",
    });
    answer = "leave_out";
    await compose("forward");
    answer = "include";
    await compose("forward");

    const [left_out, included] = composed.map((entry) => JSON.parse(entry));

    expect(forward_source_to_load({ ...left_out, id: "" })).toBeUndefined();
    expect(forward_source_to_load({ ...included, id: "" })).toBe("a");
  });

  it("never quotes a message that did not open", async () => {
    const unopened = {
      ...message("a"),
      body: RATCHET_PENDING_SENTINEL,
    } as DecryptedThreadMessage;

    answer = "include";
    await act(async () => current.dispatch_compose(unopened, "reply"));
    expect(asked).not.toHaveBeenCalled();
    await act(async () => current.dispatch_compose(unopened, "forward"));

    expect(composed).toHaveLength(2);
    for (const entry of composed) {
      expect(entry).not.toContain("ASTER_RATCHET_PENDING");
    }
    expect(composed[0]).not.toContain("aster_quote");
    expect(forward_source_to_load({ ...JSON.parse(composed[1]), id: "" })).toBe(
      "a",
    );
  });
});

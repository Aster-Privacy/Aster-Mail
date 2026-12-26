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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { InlineReplySection } from "./inline_reply_section";

const h = vi.hoisted(() => ({ spellcheck: true }));

vi.mock("@/hooks/use_compose_spellcheck", () => ({
  use_compose_spellcheck: () => h.spellcheck,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: vi.fn(),
  update_draft: vi.fn(),
  delete_draft: vi.fn(() => Promise.resolve({ data: true })),
}));

vi.mock("@/services/mail_actions", () => ({
  send_reply: vi.fn(),
  cancel_mail_action: vi.fn(),
  send_mail_now: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ key: "vault" }),
}));

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children?: unknown }) => children as never,
  motion: new Proxy(
    {},
    {
      get:
        () =>
        ({ children, ...rest }: { children?: unknown }) => (
          <div {...(rest as object)}>{children as never}</div>
        ),
    },
  ),
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: ({ children, ...rest }: { children?: unknown }) => (
    <button {...(rest as object)}>{children as never}</button>
  ),
}));

vi.mock("@heroicons/react/20/solid", () => ({
  XMarkIcon: () => <span />,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => <span />,
}));

vi.mock("@/components/compose/emoji_picker", () => ({
  default: () => <span />,
}));

vi.mock("@/components/ui/spinner", () => ({ Spinner: () => <span /> }));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@astermail.org", display_name: "Me" } }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { signature_mode: "off" } }),
}));

vi.mock("@/contexts/signatures_context", () => ({
  use_signatures: () => ({
    default_signature: null,
    get_formatted_signature: () => "",
  }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));

vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  emit_thread_reply_sent: vi.fn(),
}));

vi.mock("@/components/compose/send_lock", () => ({
  build_send_fingerprint: () => "fingerprint",
  forget_send: vi.fn(),
  is_duplicate_send: () => false,
  record_send: vi.fn(),
}));

vi.mock("@/components/compose/compose_shared", () => ({
  get_aster_footer: () => "",
}));

vi.mock("@/components/compose/compose_draft_helpers", () => ({
  build_badge_html: () => "",
  draft_data_to_attachments: () => [],
}));

vi.mock("@/services/api/user", () => ({
  fetch_my_badges: vi.fn(() => Promise.resolve({ data: [] })),
}));

vi.mock("@/stores/my_badge_prefs_store", () => ({
  use_my_badge_prefs: () => ({ inline_reply_badge_id: null }),
}));

vi.mock("@/lib/reply_subject", () => ({
  build_reply_subject: (subject: string) => subject,
}));

vi.mock("@/lib/ignore_error", () => ({ ignore_error: vi.fn() }));

vi.mock("@/utils/ime", () => ({ is_composing: () => false }));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("InlineReplySection spell checking", () => {
  let container: HTMLDivElement;
  let root: Root;

  const render_section = async () => {
    await act(async () => {
      root.render(
        <InlineReplySection
          body="original body"
          email_id="email_1"
          is_visible={true}
          on_close={vi.fn()}
          on_reply_sent={vi.fn()}
          sender_email="them@example.com"
          sender_name="Them"
          subject="Subject"
          thread_token="thread_1"
          timestamp={new Date().toISOString()}
        />,
      );
    });
  };

  beforeEach(() => {
    h.spellcheck = true;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it("checks spelling in the reply text by default", async () => {
    await render_section();

    const textarea = container.querySelector("textarea");

    expect(textarea?.getAttribute("spellcheck")).toBe("true");
  });

  it("stops checking spelling when the user turns it off", async () => {
    h.spellcheck = false;
    await render_section();

    const textarea = container.querySelector("textarea");

    expect(textarea?.getAttribute("spellcheck")).toBe("false");
  });
});

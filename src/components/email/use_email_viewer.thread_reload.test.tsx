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
import { describe, it, expect, vi, beforeEach } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({
  get_mail_item: vi.fn(),
  fetch_thread: vi.fn(),
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: async () => ({
    subject: "Start minimized",
    body_text: "Second message",
    from: { name: "Nikola", email: "nikola@example.com" },
    to: [],
    sent_at: "2026-11-30T15:37:00.000Z",
  }),
}));

vi.mock("@/services/thread_service", () => ({
  fetch_and_decrypt_thread_messages: h.fetch_thread,
  fetch_and_decrypt_virtual_group: vi.fn(async () => []),
  resolve_reaction_emojis: vi.fn(async () => []),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  are_keys_ready: () => true,
  on_keys_ready: (callback: () => void) => {
    callback();

    return () => {};
  },
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_from_memory: () => null,
  get_passphrase_bytes: () => null,
  wait_for_keys_ready: async () => true,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => null,
}));

vi.mock("@/services/api/mail", () => ({
  get_mail_item: h.get_mail_item,
}));

vi.mock("@/components/email/hooks/preload_cache", () => ({
  await_preloaded_email: async () => null,
  delete_preloaded_email: vi.fn(),
  get_preloaded_email: () => null,
  is_preloaded_email_fresh: () => true,
}));

const translate = (key: string) => key;
const preferences = {
  conversation_grouping: true,
  mark_as_read_delay: "never",
};
const user = { email: "me@astermail.org" };

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: translate, language: "en" }),
}));

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({
    format_email_detail: () => "",
    format_exact_datetime: () => "",
    format_email_list: () => "",
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: null, is_feature_locked: () => false }),
}));

vi.mock("@/components/email/email_viewer_actions", () => ({
  use_email_viewer_actions: () => ({}),
}));

vi.mock("@/services/api/request_cache", () => ({
  request_cache: { clear: vi.fn(), invalidate: vi.fn() },
}));

vi.mock("@/hooks/use_mail_stats", () => ({ adjust_stats_unread: vi.fn() }));

const { use_email_viewer } =
  await import("@/components/email/use_email_viewer");

type View = ReturnType<typeof use_email_viewer>;

function render_hook(): { view: () => View; root: Root } {
  let latest!: View;

  function Harness() {
    latest = use_email_viewer({ email_id: "m2", on_dismiss: vi.fn() });

    return null;
  }

  const container = document.createElement("div");
  let root!: Root;

  act(() => {
    root = createRoot(container);
    root.render(createElement(Harness));
  });

  return { view: () => latest, root };
}

async function flush(): Promise<void> {
  for (let turn = 0; turn < 4; turn += 1) {
    await act(async () => {
      await Promise.resolve();
      await new Promise((r) => setTimeout(r, 0));
    });
  }
}

function row(id: string, sender: string, timestamp: string) {
  return {
    id,
    item_type: "received",
    sender_name: sender,
    sender_email: `${sender.toLowerCase()}@example.com`,
    subject: "Start minimized",
    body: `Body of ${id}`,
    timestamp,
    is_read: true,
    is_starred: false,
    is_deleted: false,
    is_external: true,
  };
}

function unavailable(id: string, timestamp: string) {
  return {
    ...row(id, "Unknown", timestamp),
    sender_email: "",
    body: "",
    payload_unavailable: true,
  };
}

const first_at = "2026-11-29T11:36:00.000Z";
const second_at = "2026-11-30T15:37:00.000Z";

function loaded_thread() {
  return {
    messages: [row("m1", "Me", first_at), row("m2", "Nikola", second_at)],
  };
}

function good_item() {
  return {
    data: {
      id: "m2",
      item_type: "received",
      encrypted_envelope: "cipher",
      envelope_nonce: "nonce",
      thread_token: "thread-1",
      thread_message_count: 2,
      created_at: second_at,
      is_read: true,
      is_external: true,
    },
  };
}

function senders(view: View): string[] {
  return view.thread_messages.map((message) => message.sender_name);
}

describe("the reading pane reloading an open conversation", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    h.get_mail_item.mockReset();
    h.fetch_thread.mockReset();
    h.get_mail_item.mockImplementation(async () => good_item());
    h.fetch_thread.mockImplementation(async () => loaded_thread());
  });

  it("keeps the loaded rows when a reload cannot fetch their bodies", async () => {
    const { view, root } = render_hook();

    await flush();
    expect(senders(view())).toEqual(["Me", "Nikola"]);

    h.fetch_thread.mockImplementation(async () => ({
      messages: [unavailable("m1", first_at), unavailable("m2", second_at)],
    }));
    act(() => view().retry_load());
    await flush();

    expect(senders(view())).toEqual(["Me", "Nikola"]);

    act(() => root.unmount());
  });

  it("keeps a saved reply with the message it answers", async () => {
    const { view, root } = render_hook();

    await flush();
    act(() =>
      view().handle_draft_saved({
        id: "draft_1",
        version: 1,
        reply_to_id: "m1",
        content: {
          to_recipients: ["sam@example.com"],
          cc_recipients: [],
          bcc_recipients: [],
          subject: "Re: Plans",
          message: "<p>My reply</p>",
        },
      }),
    );

    expect(view().thread_draft?.reply_to_id).toBe("m1");

    act(() => root.unmount());
  });

  it("keeps the loaded rows when a reload returns no rows", async () => {
    const { view, root } = render_hook();

    await flush();

    h.fetch_thread.mockImplementation(async () => ({ messages: [] }));
    act(() => view().retry_load());
    await flush();

    expect(senders(view())).toEqual(["Me", "Nikola"]);

    act(() => root.unmount());
  });

  it("does not clear the conversation on the reload after a failed reload", async () => {
    const { view, root } = render_hook();

    await flush();

    h.get_mail_item.mockImplementation(async () => ({
      data: { ...good_item().data, payload_unavailable: true },
    }));
    act(() => view().retry_load());
    await flush();

    h.get_mail_item.mockImplementation(() => new Promise(() => {}));
    act(() => view().retry_load());
    await flush();

    expect(senders(view())).toEqual(["Me", "Nikola"]);
    expect(view().is_loading).toBe(false);

    act(() => root.unmount());
  });
});

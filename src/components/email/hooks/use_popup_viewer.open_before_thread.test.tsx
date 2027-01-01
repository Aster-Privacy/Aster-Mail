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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const THREAD = "thread-popup-open-first";
const THREAD_SIZE = 10;
const OPENED = `m${THREAD_SIZE - 1}`;

type Deferred<T> = {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (reason: unknown) => void;
};

function deferred<T>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });

  return { promise, resolve, reject };
}

const h = vi.hoisted(() => ({
  thread_requests: 0,
  envelope_decrypts_done: 0,
  decrypt_gate: null as Promise<void> | null,
  thread_response: null as Promise<unknown> | null,
  has_thread: true,
  mark_as_read_delay: "never" as string,
  opened_is_read: true,
  read_updates: [] as string[],
  item_error: null as string | null,
  preloaded: null as Record<string, unknown> | null,
}));

function timestamp(index: number): string {
  return new Date(Date.UTC(2026, 8, 1) + index * 60_000).toISOString();
}

function server_message(index: number) {
  return {
    id: `m${index}`,
    item_type: "received",
    encrypted_envelope: `env-${index}`,
    envelope_nonce: `nonce-${index}`,
    encrypted_metadata: `meta-${index}`,
    metadata_nonce: `meta-nonce-${index}`,
    metadata_version: 1,
    message_ts: timestamp(index),
    created_at: timestamp(index),
    is_external: false,
  };
}

function thread_payload() {
  return {
    data: {
      thread: { thread_token: THREAD },
      messages: Array.from({ length: THREAD_SIZE }, (_, i) =>
        server_message(i),
      ),
    },
    error: null,
  };
}

vi.mock("@/services/sync_client", () => ({
  CATCH_UP_WHILE_LIVE_MS: 180_000,
  sync_client: { is_connected: () => true },
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: async (encrypted: string) => {
    if (h.decrypt_gate) await h.decrypt_gate;
    h.envelope_decrypts_done += 1;
    const index = Number(encrypted.replace("env-", ""));

    return {
      from: { name: "Sender", email: "sender@example.org" },
      to: [{ name: "Me", email: "me@astermail.org" }],
      cc: [],
      bcc: [],
      subject: "Weekly update",
      body_text: `Message number ${index}`,
      raw_headers: [],
      sent_at: timestamp(index),
    };
  },
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: async () => ({
    is_read: h.opened_is_read,
    is_starred: false,
  }),
  update_item_metadata: async (id: string) => {
    h.read_updates.push(id);

    return { success: true };
  },
}));

vi.mock("@/components/email/shared/build_email_from_envelope", () => ({
  process_envelope_body: async (envelope: { body_text: string }) => ({
    body_text: envelope.body_text,
    safe_html: "",
    unsubscribe_info: undefined,
  }),
  build_preview_text: (text: string) => text,
  build_single_thread_message: (
    item: { id: string; created_at: string },
    _envelope: unknown,
    body_text: string,
  ) => ({
    id: item.id,
    item_type: "received",
    sender_name: "Sender",
    sender_email: "sender@example.org",
    subject: "Weekly update",
    body: body_text,
    timestamp: item.created_at,
    is_read: h.opened_is_read,
    is_starred: false,
    is_deleted: false,
    is_external: false,
  }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  are_keys_ready: () => true,
  on_keys_ready: () => () => {},
  on_vault_cleared: () => () => {},
  get_vault_from_memory: () => null,
  get_passphrase_bytes: () => null,
  wait_for_keys_ready: async () => true,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => null,
}));

vi.mock("@/services/api/mail", () => ({
  get_mail_item: async (id: string) => ({
    data: h.item_error
      ? undefined
      : {
          ...server_message(Number(id.slice(1))),
          thread_token: h.has_thread ? THREAD : undefined,
          thread_message_count: h.has_thread ? THREAD_SIZE : 1,
          labels: [],
        },
    error: h.item_error,
  }),
  get_thread_messages: async () => {
    h.thread_requests += 1;

    return h.thread_response ?? thread_payload();
  },
  list_mail_items: async () => ({ data: null, error: "unused" }),
  create_thread: async () => ({ data: null, error: "unused" }),
  link_mail_to_thread: async () => ({ data: null, error: "unused" }),
}));

vi.mock("@/hooks/mark_conversation_read", () => ({
  mark_conversation_read: vi.fn(),
}));

vi.mock("@/services/api/multi_drafts", () => ({
  get_draft_by_thread: async () => ({ data: null, error: null }),
}));

vi.mock("@/components/email/hooks/preload_cache", () => ({
  await_preloaded_email: async () => h.preloaded,
}));

vi.mock("@/components/email/use_email_viewer", () => ({
  REPLY_ARRIVAL_POLL_DELAYS_MS: [],
}));

vi.mock("@/components/email/hooks/popup_viewer_drag", () => ({
  use_popup_drag_resize: () => ({}),
}));

vi.mock("@/components/email/hooks/popup_viewer_actions", () => ({
  use_popup_viewer_actions: () => ({}),
}));

vi.mock("@/services/read_intent", () => ({
  get_read_intent: () => undefined,
  claim_auto_read: () => 1,
  peek_read_ticket: () => 1,
  is_read_ticket_current: () => true,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({
    format_email_detail: () => "",
    format_exact_datetime: () => "",
    format_email_popup: () => "",
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      conversation_grouping: true,
      mark_as_read_delay: h.mark_as_read_delay,
    },
  }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@astermail.org" } }),
}));

vi.mock("@/hooks/use_mail_stats", () => ({ adjust_stats_unread: vi.fn() }));

vi.mock("@/components/email/banners/verification_code_card", () => ({
  VerificationCodeCard: () => null,
}));
vi.mock("@/components/email/banners/calendar_invite_card", () => ({
  CalendarInviteCard: () => null,
}));
vi.mock("@/components/email/popup/popup_email_header", () => ({
  PopupEmailHeader: () => null,
}));
vi.mock("@/components/email/thread_message_block", () => ({
  ThreadMessagesList: (props: { default_expanded_id: string }) =>
    props.default_expanded_id,
}));
vi.mock("@/hooks/use_unsubscribed_senders", () => ({
  use_unsubscribed_senders: () => ({ is_unsubscribed: () => false }),
}));

const { MAIL_EVENTS } = await import("@/hooks/mail_events");
const { use_popup_viewer } =
  await import("@/components/email/hooks/use_popup_viewer");

type View = {
  error: string | null;
  shown: boolean;
  verdict: string | undefined;
  messages: DecryptedThreadMessage[];
  pending: number;
  draft_source?: string;
  save_draft?: ReturnType<typeof use_popup_viewer>["handle_draft_saved"];
};

let root: Root | null = null;

function render_popup(): () => View {
  let latest: View = {
    error: null,
    shown: false,
    verdict: undefined,
    messages: [],
    pending: 0,
  };

  function Harness() {
    const view = use_popup_viewer({
      email_id: OPENED,
      on_close: () => {},
    } as Parameters<typeof use_popup_viewer>[0]);

    latest = {
      error: view.error,
      shown: !!view.email,
      verdict: view.email?.sender_verification,
      messages: view.thread_messages,
      pending: view.pending_thread_count,
      draft_source: view.thread_draft?.reply_to_id,
      save_draft: view.handle_draft_saved,
    };

    return null;
  }

  act(() => {
    root = createRoot(document.createElement("div"));
    root.render(createElement(Harness));
  });

  return () => latest;
}

async function settle(): Promise<void> {
  await act(async () => {
    for (let i = 0; i < 20; i++) await Promise.resolve();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

describe("opening a threaded message in the popup", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    h.thread_requests = 0;
    h.envelope_decrypts_done = 0;
    h.decrypt_gate = null;
    h.thread_response = null;
    h.has_thread = true;
    h.mark_as_read_delay = "never";
    h.opened_is_read = true;
    h.read_updates = [];
    h.item_error = null;
    h.preloaded = null;
  });

  afterEach(() => {
    const mounted = root;

    root = null;
    if (mounted) act(() => mounted.unmount());
  });

  it("never exposes the previous popup while switching messages", async () => {
    const frames: (string | undefined)[][] = [];

    function Harness({ id }: { id: string }) {
      const view = use_popup_viewer({
        email_id: id,
        on_close: () => {},
      } as Parameters<typeof use_popup_viewer>[0]);

      frames.push([
        view.email?.id,
        view.mail_item?.id,
        view.thread_messages[0]?.id,
      ]);

      return null;
    }

    h.has_thread = false;
    act(() => {
      root = createRoot(document.createElement("div"));
      root.render(createElement(Harness, { id: OPENED }));
    });
    await settle();
    expect(frames.at(-1)).toEqual([OPENED, OPENED, OPENED]);

    frames.length = 0;
    act(() => root!.render(createElement(Harness, { id: "m8" })));
    expect(frames[0]).toEqual([undefined, undefined, undefined]);
    await settle();
    expect(frames.at(-1)).toEqual(["m8", "m8", "m8"]);
  });

  it("keeps a reply saved late out of the next message", async () => {
    let view!: ReturnType<typeof use_popup_viewer>;

    function Harness({ id }: { id: string }) {
      view = use_popup_viewer({
        email_id: id,
        on_close: () => {},
      } as Parameters<typeof use_popup_viewer>[0]);

      return null;
    }

    const draft = {
      id: "draft_1",
      version: 1,
      reply_to_id: OPENED,
      content: {
        to_recipients: ["sam@example.com"],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "Re: Plans",
        message: "<p>My reply</p>",
      },
    };

    h.has_thread = false;
    act(() => {
      root = createRoot(document.createElement("div"));
      root.render(createElement(Harness, { id: OPENED }));
    });
    await settle();
    const save_late = view.handle_draft_saved;

    act(() => root!.render(createElement(Harness, { id: "m8" })));
    await settle();
    act(() => save_late(draft));
    expect(view.thread_draft).toBeNull();

    act(() => view.handle_draft_saved({ ...draft, reply_to_id: "m8" }));
    expect(view.thread_draft?.reply_to_id).toBe("m8");
  });

  it("opens the selected older message in the popup", async () => {
    const { PopupEmailBody } = await import("../popup/popup_email_body");
    const host = document.createElement("div");
    const props = {
      email: { id: "m2", subject: "Meeting" },
      thread_messages: [{ id: "m2" }, { id: "m3" }],
      external_content_state: { report: null },
    } as Parameters<typeof PopupEmailBody>[0];

    act(() => {
      root = createRoot(host);
      root.render(createElement(PopupEmailBody, props));
    });
    expect(host.textContent).toBe("m2");
  });

  it("shows the opened message while the thread request is still pending", async () => {
    const thread = deferred<unknown>();

    h.thread_response = thread.promise;
    const view = render_popup();

    await settle();

    expect(h.thread_requests).toBe(1);
    expect(view().shown).toBe(true);
    expect(view().messages.map((m) => m.id)).toEqual([OPENED]);
    expect(view().messages[0].body).toBe(`Message number ${THREAD_SIZE - 1}`);
    expect(view().pending).toBe(THREAD_SIZE - 1);

    thread.resolve(thread_payload());
    await settle();

    expect(h.thread_requests).toBe(1);
    expect(view().pending).toBe(0);
    expect(view().messages).toHaveLength(THREAD_SIZE);
    expect(view().messages.at(-1)?.id).toBe(OPENED);
  });

  it("shows the preloaded signature result with the message", async () => {
    h.preloaded = {
      mail_item: { ...server_message(THREAD_SIZE - 1), labels: [] },
      email: {
        id: OPENED,
        sender: "Sender",
        sender_email: "sender@example.org",
        subject: "Weekly update",
        preview: "",
        is_read: true,
        is_starred: false,
        body: "Signed words",
        to: [],
        cc: [],
        bcc: [],
        sender_verification: "invalid",
      },
      thread_messages: [],
    };
    const view = render_popup();

    await settle();

    expect(view().shown).toBe(true);
    expect(view().verdict).toBe("invalid");
  });

  it("asks for the thread before the opened message has finished decrypting", async () => {
    const gate = deferred<void>();

    h.decrypt_gate = gate.promise;
    const view = render_popup();

    await settle();

    expect(h.envelope_decrypts_done).toBe(0);
    expect(h.thread_requests).toBe(1);

    h.decrypt_gate = null;
    gate.resolve();
    await settle();

    expect(h.thread_requests).toBe(1);
    expect(view().messages).toHaveLength(THREAD_SIZE);
  });

  it("keeps the opened message on screen when the thread request fails", async () => {
    const thread = deferred<unknown>();

    h.thread_response = thread.promise;
    const view = render_popup();

    await settle();
    thread.reject(new Error("network down"));
    await settle();

    expect(h.thread_requests).toBe(1);
    expect(view().error).toBeNull();
    expect(view().pending).toBe(0);
    expect(view().messages.map((m) => m.id)).toEqual([OPENED]);
  });

  it("stops waiting for the thread when a refresh finds the message has none", async () => {
    const thread = deferred<unknown>();

    h.thread_response = thread.promise;
    const view = render_popup();

    await settle();
    expect(view().pending).toBe(THREAD_SIZE - 1);

    h.has_thread = false;
    act(() => {
      window.dispatchEvent(new Event(MAIL_EVENTS.REFRESH_REQUESTED));
    });
    await settle();

    expect(view().pending).toBe(0);
    expect(view().messages.map((m) => m.id)).toEqual([OPENED]);
  });

  it("keeps the conversation when refreshes of the open message fail", async () => {
    const view = render_popup();

    await settle();
    expect(view().messages).toHaveLength(THREAD_SIZE);

    h.item_error = "service unavailable";
    for (let turn = 0; turn < 2; turn += 1) {
      act(() => {
        window.dispatchEvent(new Event(MAIL_EVENTS.REFRESH_REQUESTED));
      });
      await settle();

      expect(view().error).toBeNull();
      expect(view().shown).toBe(true);
      expect(view().messages).toHaveLength(THREAD_SIZE);
    }
  });

  it("keeps the conversation when a refresh returns no thread rows", async () => {
    const view = render_popup();

    await settle();

    h.thread_response = Promise.resolve({
      data: { thread: { thread_token: THREAD }, messages: [] },
      error: null,
    });
    act(() => {
      window.dispatchEvent(new Event(MAIL_EVENTS.REFRESH_REQUESTED));
    });
    await settle();

    expect(view().messages).toHaveLength(THREAD_SIZE);
  });

  it("keeps a saved reply with the message it answers", async () => {
    const view = render_popup();

    await settle();
    act(() =>
      view().save_draft?.({
        id: "draft_1",
        version: 1,
        reply_to_id: "m2",
        content: {
          to_recipients: ["sam@example.com"],
          cc_recipients: [],
          bcc_recipients: [],
          subject: "Re: Plans",
          message: "<p>My reply</p>",
        },
      }),
    );

    expect(OPENED).not.toBe("m2");
    expect(view().draft_source).toBe("m2");
  });

  it("marks the opened message read once, when it is shown", async () => {
    const thread = deferred<unknown>();

    h.mark_as_read_delay = "immediate";
    h.opened_is_read = false;
    h.thread_response = thread.promise;
    const view = render_popup();

    await settle();

    expect(view().messages.map((m) => m.id)).toEqual([OPENED]);
    expect(h.read_updates).toEqual([OPENED]);

    thread.resolve(thread_payload());
    await settle();

    expect(view().messages).toHaveLength(THREAD_SIZE);
    expect(h.read_updates).toEqual([OPENED]);
  });

  it("does not mark anything read when auto mark-read is off", async () => {
    h.opened_is_read = false;
    const view = render_popup();

    await settle();

    expect(view().messages).toHaveLength(THREAD_SIZE);
    expect(h.read_updates).toEqual([]);
  });
});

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
import { createElement, act, useEffect } from "react";
import { createRoot, type Root } from "react-dom/client";

const THREAD = "thread-detail-missing-item";
const THREAD_SIZE = 10;
const OPENED = `m${THREAD_SIZE - 1}`;

const h = vi.hoisted(() => ({
  thread_requests: 0,
  envelope_decrypts_done: 0,
  decrypt_gate: null as Promise<void> | null,
  thread_response: null as Promise<unknown> | null,
  mail_item_error: null as string | null,
  mail_item_code: undefined as string | undefined,
  mail_item_status: undefined as number | undefined,
  mail_item_gate: null as Promise<void> | null,
  mail_item_failures_left: Number.POSITIVE_INFINITY,
  mail_item_requests: 0,
  payload_unavailable_left: 0,
  envelope_opens: true,
  preview_prefetches: [] as string[],
  navigate: null as unknown as ReturnType<typeof vi.fn>,
  has_thread: true,
  group_response: null as unknown,
  mark_as_read_delay: "never" as string,
  opened_is_read: true,
  read_updates: [] as string[],
  t: (key: string) => key,
  folders_state: { state: { folders: [] } },
  user: { email: "me@astermail.org" },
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

vi.mock("react-router-dom", () => ({
  useParams: () => ({ email_id: OPENED }),
  useNavigate: () => h.navigate,
}));

vi.mock("@/services/sync_client", () => ({
  CATCH_UP_WHILE_LIVE_MS: 180_000,
  sync_client: { is_connected: () => true },
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: async (encrypted: string) => {
    if (h.decrypt_gate) await h.decrypt_gate;
    h.envelope_decrypts_done += 1;
    if (!h.envelope_opens) return null;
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
  get_mail_item: async (id: string) => {
    h.mail_item_requests += 1;
    if (h.mail_item_gate) await h.mail_item_gate;

    const is_unavailable = h.payload_unavailable_left > 0;

    if (is_unavailable) h.payload_unavailable_left -= 1;

    return h.mail_item_error && h.mail_item_failures_left-- > 0
      ? {
          data: null,
          error: h.mail_item_error,
          code: h.mail_item_code,
          status: h.mail_item_status,
        }
      : {
          data: {
            ...server_message(Number(id.slice(1))),
            thread_token: h.has_thread ? THREAD : undefined,
            thread_message_count: h.has_thread ? THREAD_SIZE : 1,
            labels: [],
            folders: [],
            ...(is_unavailable
              ? {
                  payload_unavailable: true,
                  encrypted_envelope: undefined,
                  envelope_nonce: undefined,
                }
              : {}),
          },
          error: null,
        };
  },
  get_thread_messages: async () => {
    h.thread_requests += 1;

    return h.thread_response ?? thread_payload();
  },
  list_mail_items: async () =>
    h.group_response ?? { data: null, error: "unused" },
  create_thread: async () => ({ data: null, error: "unused" }),
  link_mail_to_thread: async () => ({ data: null, error: "unused" }),
}));

vi.mock("@/hooks/mark_conversation_read", () => ({
  mark_conversation_read: vi.fn(),
}));

vi.mock("@/services/api/multi_drafts", () => ({
  get_draft: async () => ({ data: null, error: null }),
  get_draft_by_thread: async () => ({ data: null, error: null }),
}));

vi.mock("@/components/email/hooks/preload_cache", () => ({
  peek_preloaded_email: () => undefined,
  claim_in_flight_preload: () => undefined,
  get_preload_in_flight: () => new Map(),
  preload_email_detail: vi.fn(),
}));

vi.mock("@/components/email/hooks/email_detail_actions", () => ({
  use_email_detail_actions: () => ({}),
}));

vi.mock("@/components/compose/compose_manager", () => ({
  use_compose_manager: () => ({
    instances: [],
    open_compose: vi.fn(),
    close_compose: vi.fn(),
    toggle_minimize: vi.fn(),
  }),
}));

vi.mock("@/hooks/use_folders", () => ({
  use_folders: () => h.folders_state,
  get_cached_folders: () => [],
}));

vi.mock("@/hooks/use_document_title", () => ({
  use_document_title: () => {},
}));

vi.mock("@/hooks/use_thread_decrypt_hold", () => ({
  use_thread_decrypt_hold: () => {},
}));

vi.mock("@/services/attachment_meta_cache", () => ({
  prefetch_attachment_meta: async () => {},
}));

vi.mock("@/services/attachment_preview_cache", () => ({
  prefetch_attachment_previews: async (id: string) => {
    h.preview_prefetches.push(id);
  },
}));

vi.mock("@/services/read_intent", () => ({
  get_read_intent: () => undefined,
  claim_auto_read: () => 1,
  peek_read_ticket: () => 1,
  is_read_ticket_current: () => true,
}));

vi.mock("@/services/user_opened_mail", () => ({
  current_opened_mail_scope: () => 0,
  on_user_opened_mail: vi.fn(),
  revert_user_opened_mail: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: h.t, language: "en" }),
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
    update_preference: vi.fn(),
    save_now: vi.fn(),
  }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: h.user, vault: null }),
}));

vi.mock("@/hooks/use_mail_stats", () => ({ adjust_stats_unread: vi.fn() }));

const { use_email_detail_load } =
  await import("@/components/email/hooks/use_email_detail_load");

const { api_client } = await import("@/services/api/client");

type View = {
  retry_load?: () => void;
  leave_failed_email?: () => void;
  is_loading: boolean;
  error: string | null;
  messages: DecryptedThreadMessage[];
  pending: number;
};

let root: Root | null = null;

function render_detail(): () => View {
  let latest: View = {
    is_loading: true,
    error: null,
    messages: [],
    pending: 0,
  };

  function Harness() {
    const view = use_email_detail_load();
    const { fetch_email } = view;

    useEffect(() => {
      void fetch_email();
    }, [fetch_email]);

    latest = {
      retry_load: view.retry_load,
      leave_failed_email: view.leave_failed_email,
      is_loading: view.is_loading,
      error: view.error,
      messages: view.thread_messages,
      pending: view.pending_thread_count,
    };

    return null;
  }

  act(() => {
    root = createRoot(document.createElement("div"));
    root.render(createElement(Harness));
  });

  return () => latest;
}

async function advance(ms: number): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

async function settle(): Promise<void> {
  await act(async () => {
    for (let i = 0; i < 20; i++) await Promise.resolve();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

describe("opening a message that no longer exists", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    h.navigate = vi.fn();
    h.thread_requests = 0;
    h.envelope_decrypts_done = 0;
    h.decrypt_gate = null;
    h.thread_response = null;
    h.has_thread = true;
    h.group_response = null;
    h.mail_item_error = null;
    h.mail_item_code = undefined;
    h.mail_item_status = undefined;
    h.mail_item_gate = null;
    h.mail_item_failures_left = Number.POSITIVE_INFINITY;
    h.mail_item_requests = 0;
    h.payload_unavailable_left = 0;
    h.envelope_opens = true;
    h.preview_prefetches = [];
    sessionStorage.removeItem("astermail_email_nav");
  });

  afterEach(() => {
    act(() => root?.unmount());
    root = null;
    vi.useRealTimers();
  });

  it("leaves the page quietly when the server reports the message is gone", async () => {
    vi.useFakeTimers();
    h.mail_item_error = "Not found";
    h.mail_item_code = "NOT_FOUND";
    h.mail_item_status = 404;

    const view = render_detail();

    await advance(3_000);

    expect(view().error).toBeNull();
    expect(view().is_loading).toBe(false);
    expect(h.navigate).toHaveBeenCalledWith("/", { replace: true });
  });

  it("shows the error for a failure that a retry can't fix", async () => {
    h.mail_item_error = "Refused";
    h.mail_item_code = "FORBIDDEN";
    h.mail_item_status = 403;

    const view = render_detail();

    await settle();

    expect(view().error).toBe("Refused");
    expect(h.mail_item_requests).toBe(1);
    expect(h.navigate).not.toHaveBeenCalled();
  });

  it("opens the message by itself after a short server failure", async () => {
    vi.useFakeTimers();
    h.mail_item_error = "Server error";
    h.mail_item_code = "SERVER_ERROR";
    h.mail_item_status = 500;
    h.mail_item_failures_left = 2;

    const view = render_detail();

    await advance(100);
    expect(view().error).toBeNull();
    expect(view().is_loading).toBe(true);

    await advance(6_000);
    expect(view().error).toBeNull();
    expect(view().messages.length).toBeGreaterThan(0);
    expect(h.mail_item_requests).toBe(3);
  });

  it("stops retrying after a bounded number of attempts and retries on request", async () => {
    vi.useFakeTimers();
    h.mail_item_error = "Server error";
    h.mail_item_code = "SERVER_ERROR";
    h.mail_item_status = 500;

    const view = render_detail();

    await advance(120_000);
    expect(view().error).toBe("Server error");
    expect(view().is_loading).toBe(false);
    expect(h.mail_item_requests).toBe(3);
    expect(h.navigate).not.toHaveBeenCalled();

    h.mail_item_error = null;
    act(() => view().retry_load?.());
    await advance(100);
    expect(view().error).toBeNull();
    expect(view().messages.length).toBeGreaterThan(0);
  });

  it("opens a message that is reported missing only once", async () => {
    vi.useFakeTimers();
    h.mail_item_error = "Not found";
    h.mail_item_code = "NOT_FOUND";
    h.mail_item_status = 404;
    h.mail_item_failures_left = 1;

    const view = render_detail();

    await advance(3_000);
    expect(h.navigate).not.toHaveBeenCalled();
    expect(view().error).toBeNull();
    expect(view().messages.length).toBeGreaterThan(0);
  });

  it("asks again when the message body is not available yet", async () => {
    vi.useFakeTimers();
    h.payload_unavailable_left = 1;

    const view = render_detail();

    await advance(3_000);
    expect(view().error).toBeNull();
    expect(view().messages.length).toBeGreaterThan(0);
  });

  it("prepares attachment previews once the message opens", async () => {
    const view = render_detail();

    await settle();

    expect(view().messages.length).toBeGreaterThan(0);
    expect(h.preview_prefetches).toContain(OPENED);
  });

  it("prepares no attachment previews for a message that does not open", async () => {
    h.envelope_opens = false;
    render_detail();

    await settle();

    expect(h.envelope_decrypts_done).toBeGreaterThan(0);
    expect(h.preview_prefetches).toEqual([]);
  });

  it("does not count the session check at start-up against the message", async () => {
    vi.useFakeTimers();

    let confirm_session: (confirmed: boolean) => void = () => {};
    let answer: () => void = () => {};

    void api_client.hold_requests_until(
      new Promise<boolean>((resolve) => {
        confirm_session = resolve;
      }),
    );
    h.mail_item_gate = new Promise<void>((resolve) => {
      answer = resolve;
    });

    const view = render_detail();

    await advance(17_000);
    expect(view().error).toBeNull();
    expect(view().is_loading).toBe(true);

    confirm_session(true);
    await advance(1_000);
    answer();
    await advance(100);
    expect(view().error).toBeNull();
    expect(view().messages.length).toBeGreaterThan(0);
  });

  it("shows a message that arrives after the load deadline", async () => {
    vi.useFakeTimers();

    let answer: () => void = () => {};

    h.mail_item_gate = new Promise<void>((resolve) => {
      answer = resolve;
    });

    const view = render_detail();

    await advance(16_000);
    expect(view().error).toBe("common.failed_to_load_email");

    answer();
    await advance(100);
    expect(view().error).toBeNull();
    expect(view().messages.length).toBeGreaterThan(0);
  });

  it("goes to the inbox when there is no earlier page to go back to", async () => {
    h.mail_item_error = "Refused";
    h.mail_item_code = "FORBIDDEN";
    window.history.replaceState({ idx: 0 }, "");

    const view = render_detail();

    await settle();
    view().leave_failed_email?.();
    expect(h.navigate).toHaveBeenCalledWith("/", { replace: true });

    window.history.replaceState({ idx: 2 }, "");
    view().leave_failed_email?.();
    expect(h.navigate).toHaveBeenLastCalledWith(-1);
  });
});

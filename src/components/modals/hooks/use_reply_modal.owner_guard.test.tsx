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
import type { UseReplyModalProps } from "./reply_modal_types";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { record_quote_basis } from "@/services/quote_basis_store";
import { seed_known_preferences } from "@/tests/known_preferences";

const mocks = vi.hoisted(() => ({
  create_draft: vi.fn(),
  update_draft: vi.fn(),
  delete_thread_draft: vi.fn(),
  send_reply: vi.fn(),
  send_via_external_account: vi.fn(),
  undo_add: vi.fn(),
  toast: vi.fn(),
  schedule: vi.fn(),
  embed_images: vi.fn(async (html: string) => html),
  live: "account-a" as string | null,
  sender_state: {
    options: [] as unknown[],
    resolved: null as unknown,
  },
}));

const stable = vi.hoisted(() => ({
  t: (key: string) => key,
  preferences: {
    signature_mode: "off",
    show_aster_branding: false,
    show_badges_in_signature: false,
    undo_send_enabled: true,
    undo_send_seconds: 10,
    undo_send_period: "seconds",
    auto_save_recent_recipients: false,
    signature_placement: "below",
    require_encryption: false,
  },
  auth: {
    user: {
      id: "account-a",
      email: "me@astermail.org",
      username: "me",
      display_name: "Me",
    },
    vault: { key: "vault" },
  },
  signatures: {
    default_signature: null,
    get_formatted_signature: () => "",
    resolve_signature: () => null,
    is_loading: false,
    signatures: [],
  },
  ghost: { is_ghost_enabled: false },
  editor_change: { current: (_html: string) => undefined as void },
  editor: {
    format_state: { active_formats: new Set<string>() },
    is_mac: false,
    exec_format: () => undefined,
    insert_text: () => undefined,
    flush_input: () => false,
  },
}));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: mocks.create_draft,
  update_draft: mocks.update_draft,
  delete_thread_draft: mocks.delete_thread_draft,
}));

vi.mock("@/services/mail_actions", () => ({
  send_reply: mocks.send_reply,
  build_reply_recipients: (params: { original: { sender_email: string } }) => ({
    to: [params.original.sender_email],
    cc: [],
  }),
}));

vi.mock("@/services/api/external_accounts", () => ({
  send_via_external_account: mocks.send_via_external_account,
}));

vi.mock("@/hooks/use_undo_send", () => ({
  undo_send_manager: { add: mocks.undo_add },
  store_pending_send_payload: vi.fn(),
}));

vi.mock("@/services/send_queue", () => ({
  get_undo_send_delay_ms: () => 10_000,
}));

vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  emit_email_sent: vi.fn(),
  emit_thread_reply_optimistic: vi.fn(),
  emit_thread_reply_sent: vi.fn(),
  emit_thread_reply_cancelled: vi.fn(),
  emit_scheduled_changed: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ key: "vault" }),
  wait_for_keys_ready: () => Promise.resolve(),
  are_keys_ready: () => true,
}));

vi.mock("@/services/api/csrf", () => ({ has_csrf_token: () => true }));

vi.mock("@/services/api/client", () => ({
  api_client: {
    refresh_session: () => Promise.resolve(),
    get_expected_user_id: () => mocks.live,
  },
}));

vi.mock("@/hooks/use_draggable_modal", () => ({
  use_draggable_modal: () => ({
    handle_drag_start: () => undefined,
    get_position_style: () => ({}),
  }),
}));

vi.mock("@/hooks/use_editor", () => ({
  use_editor: (options: { on_change: (html: string) => void }) => {
    stable.editor_change.current = options.on_change;

    return stable.editor;
  },
}));

vi.mock("@/contexts/auth_context", () => ({ use_auth: () => stable.auth }));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: stable.preferences }),
}));

vi.mock("@/contexts/signatures_context", () => ({
  use_signatures: () => stable.signatures,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: stable.t }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: mocks.toast,
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));

vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => ({
    sender_options: mocks.sender_state.options,
    loading: false,
  }),
  is_signature_bindable_sender_type: () => false,
}));

vi.mock("@/hooks/use_ghost_mode", () => ({
  use_ghost_mode: () => stable.ghost,
}));

vi.mock("@/hooks/use_ghost_sender_binding", () => ({
  use_ghost_sender_binding: (
    _ghost: unknown,
    _sender: unknown,
    set_sender: (sender: unknown) => void,
  ) => set_sender,
}));

vi.mock("@/lib/preferred_sender", () => ({
  get_preferred_sender_id: () => null,
  set_preferred_sender_id: () => undefined,
  subscribe_preferred_sender: () => () => undefined,
}));

vi.mock("@/hooks/use_preferred_sender_ready", () => ({
  use_preferred_sender_ready: () => true,
}));

vi.mock("@/components/compose/resolve_from_sender", async (import_original) => {
  const original =
    await import_original<
      typeof import("@/components/compose/resolve_from_sender")
    >();

  return {
    resolve_from_sender: (
      input: Parameters<typeof original.resolve_from_sender>[0],
    ) => mocks.sender_state.resolved ?? original.resolve_from_sender(input),
  };
});

vi.mock("@/services/api/contacts", () => ({
  list_contacts: () => new Promise(() => undefined),
  decrypt_contacts: () => Promise.resolve([]),
}));

vi.mock("@/lib/html_sanitizer", () => ({
  sanitize_html: (html: string) => ({ html }),
  sanitize_outgoing_html: (html: string) => html,
  repair_comment_markup: (html: string) => html,
}));

vi.mock("@/lib/forward_css_inliner", () => ({
  inline_email_css: (html: string) => html,
}));

vi.mock("@/services/scheduled_send_gate", () => ({
  check_scheduled_send: vi.fn(async () => ({
    proceed: true,
    post_quantum_grant: undefined,
  })),
}));

vi.mock("@/services/thread_service", () => ({
  get_or_create_thread_token: vi.fn(
    async (_email_id: string, existing?: string) => existing ?? "thread_new",
  ),
}));

vi.mock("@/services/lockdown_store", () => ({
  is_any_lockdown_active: () => false,
}));

vi.mock("@/hooks/use_plan_limits", () => {
  const plan = { limits: null, is_feature_locked: () => false };

  return { use_plan_limits: () => plan };
});

vi.mock("@/services/api/user", () => ({
  fetch_my_badges: () => Promise.resolve({ data: [] }),
}));

vi.mock("@/stores/my_badge_prefs_store", () => ({
  use_my_badge_prefs: () => null,
}));

vi.mock("@/components/compose/compose_draft_helpers", () => ({
  attachments_to_draft_data: () => [],
  build_badge_html: () => "",
  draft_data_to_attachments: () => [],
}));

vi.mock("@/lib/overlay_layer_stack", () => ({
  use_escape_layer: () => undefined,
}));

vi.mock("@/lib/contact_trash", () => ({ is_contact_trashed: () => false }));
vi.mock("@/hooks/use_suggestion_contacts", () => ({
  use_suggestion_contacts: () => [],
}));

vi.mock("@/components/compose/compose_shared", () => ({
  EVENT_DISPATCH_DELAY_MS: 100,
  generate_attachment_id: () => "attachment",
  get_aster_footer: () => "",
  recipients_reducer: (
    state: { to: string[]; cc: string[]; bcc: string[] },
    action: { type: string; field: "to" | "cc" | "bcc"; emails?: string[] },
  ) =>
    action.type === "SET"
      ? { ...state, [action.field]: action.emails ?? [] }
      : state,
}));

vi.mock("@/components/compose/send_lock", () => ({
  SEND_LOCK_STALL_MS: 60_000,
  can_acquire_send_lock: (lock: { held: boolean }) => !lock.held,
  is_repeat_send: () => false,
  build_send_fingerprint: () => "fingerprint",
  is_duplicate_send: () => false,
  record_send: () => undefined,
  forget_send: () => undefined,
}));

vi.mock("@/components/email/build_reply_from_address", () => ({
  is_reply_from_mismatch: () => false,
  is_reply_from_undetermined: () => false,
  resolve_own_recipient_address: () => undefined,
}));

vi.mock("@/services/contacts_auto_save", () => ({
  auto_save_recipients_to_contacts: () => Promise.resolve(),
}));

vi.mock("@/services/api/scheduled", () => ({
  create_scheduled_email: mocks.schedule,
}));

vi.mock("@/services/attachment_limits", () => ({
  MAX_ATTACHMENTS_PER_SEND: 20,
  ensure_attachment_limits: () => Promise.resolve(),
  get_max_attachment_size: () => 1,
  get_max_total_attachments_size: () => 1,
}));

vi.mock("@/services/attachment_rejection", () => ({
  describe_oversized_file: () => ({ message: "" }),
  describe_too_many_attachments: () => "",
  describe_would_exceed_total: () => "",
  prompt_attachment_upgrade: () => undefined,
}));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  prepare_external_attachments: (attachments: unknown[]) => attachments,
}));

vi.mock("@/lib/quoted_inline_images", async (import_original) => ({
  ...(await import_original<typeof import("@/lib/quoted_inline_images")>()),
  embed_quoted_cid_images: mocks.embed_images,
}));

vi.mock("@/lib/ignore_error", () => ({ ignore_error: () => undefined }));

const { use_reply_modal } = await import("./use_reply_modal");
const { begin_account_transition, register_account_count_source } =
  await import("@/services/compose_owner");
const { record_field_lock_statuses } =
  await import("@/services/recipient_lock_state");
const { get_translations_async } = await import("@/lib/i18n/translations");
const { apply_sending_status, reset_sending_state } =
  await import("@/services/sending_state");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type HookResult = ReturnType<typeof use_reply_modal>;

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let latest: HookResult | null = null;

function Harness(props: UseReplyModalProps) {
  latest = use_reply_modal(props);

  return null;
}

function base_props(overrides: Partial<UseReplyModalProps> = {}) {
  return {
    is_open: true,
    on_close: vi.fn(),
    recipient_name: "Sam",
    recipient_email: "sam@example.com",
    original_subject: "Plans",
    original_body: "<p>older text</p>",
    original_timestamp: "2026-09-01T10:00:00.000Z",
    reply_all: false,
    thread_token: "thread_1",
    original_email_id: "email_1",
    is_external: false,
    on_draft_saved: vi.fn(),
    existing_draft: null,
    ...overrides,
  };
}

async function render_hook(props: UseReplyModalProps) {
  await act(async () => {
    root!.render(<Harness {...props} />);
  });
}

async function type_reply(text: string) {
  await act(async () => {
    stable.editor_change.current(text);
  });
}

function queued_send_result() {
  return {
    success: true,
    queued_id: "queue_1",
    thread_token: "thread_1",
    is_server_queued: true,
  };
}

async function notice(key: "send_now_other_account" | "send_kept_as_draft") {
  return (await get_translations_async("en")).common[key];
}

function choose_linked_sender() {
  const option = {
    id: "linked-1",
    type: "external",
    email: "me@outside.example",
    address_hash: "account-token",
    is_enabled: true,
  };

  mocks.sender_state.options = [option];
  mocks.sender_state.resolved = { option };
}

let end_transition: (() => void) | null = null;

beforeEach(() => {
  seed_known_preferences();
  record_quote_basis("email_1", { kind: "open" });
});

describe("reply modal sends stay with the account that opened them", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mocks.create_draft.mockReset();
    mocks.update_draft.mockReset();
    mocks.delete_thread_draft.mockReset();
    mocks.delete_thread_draft.mockResolvedValue({ data: { success: true } });
    mocks.send_reply.mockReset();
    mocks.send_via_external_account.mockReset();
    mocks.undo_add.mockReset();
    mocks.toast.mockReset();
    mocks.schedule.mockReset();
    mocks.schedule.mockResolvedValue({ data: { id: "scheduled_1" } });
    mocks.sender_state.options = [];
    mocks.sender_state.resolved = null;
    stable.preferences.require_encryption = false;
    mocks.live = "account-a";
    register_account_count_source(() => 2);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    latest = null;
  });

  afterEach(async () => {
    await act(async () => root?.unmount());
    container?.remove();
    root = null;
    container = null;
    end_transition?.();
    end_transition = null;
    register_account_count_source(() => 0);
    vi.useRealTimers();
  });

  it("refuses a reply once another account is live and keeps the text", async () => {
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    mocks.live = "account-b";
    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_reply).not.toHaveBeenCalled();
    expect(mocks.undo_add).not.toHaveBeenCalled();
    expect(mocks.delete_thread_draft).not.toHaveBeenCalled();
    expect(props.on_close).not.toHaveBeenCalled();
    expect(mocks.toast).toHaveBeenCalledWith(
      await notice("send_now_other_account"),
      "info",
    );
  });

  it("hands over the locks shown at the click while quoted images load", async () => {
    let finish_images: (html: string) => void = () => undefined;

    mocks.embed_images.mockImplementationOnce(
      () =>
        new Promise<string>((resolve) => {
          finish_images = resolve;
        }),
    );
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(base_props());
    await type_reply("<p>See you on Friday</p>");
    await act(async () => latest!.set_include_quoted(true));
    record_field_lock_statuses(latest!.lock_scope, "to", [
      ["sam@example.com", { status: "encrypted", internal: true }],
    ]);

    let sending: Promise<unknown> = Promise.resolve();

    await act(async () => {
      sending = Promise.resolve(latest!.handle_send());
    });
    expect(mocks.send_reply).not.toHaveBeenCalled();
    record_field_lock_statuses(latest!.lock_scope, "to", [
      ["sam@example.com", { status: "unknown", internal: false }],
    ]);
    await act(async () => {
      finish_images("<p>older text</p>");
      await sending;
    });

    expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    expect(mocks.send_reply.mock.calls[0][0]).toMatchObject({
      shown_locked: ["sam@example.com"],
    });
  });

  it("refuses a reply while the account is switching", async () => {
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    end_transition = begin_account_transition();
    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_reply).not.toHaveBeenCalled();
    expect(props.on_close).not.toHaveBeenCalled();
    expect(mocks.toast).toHaveBeenCalledWith(
      await notice("send_kept_as_draft"),
      "info",
    );
  });

  it("refuses a scheduled reply while the account is switching", async () => {
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    await act(async () => {
      latest!.set_scheduled_time(new Date("2027-01-01T10:00:00.000Z"));
    });
    end_transition = begin_account_transition();
    await act(async () => {
      await latest!.handle_scheduled_send();
    });

    expect(mocks.schedule).not.toHaveBeenCalled();
    expect(mocks.delete_thread_draft).not.toHaveBeenCalled();
    expect(props.on_close).not.toHaveBeenCalled();
  });

  it("hands the opening account to the send and the undo hold", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(base_props());
    await type_reply("<p>See you on Friday</p>");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_reply.mock.calls[0][0].owner_account_id).toBe(
      "account-a",
    );
    expect(mocks.undo_add).toHaveBeenCalledWith(
      expect.objectContaining({ owner_account_id: "account-a" }),
    );
  });

  it("skips the reply autosave once another account is live", async () => {
    mocks.create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    await render_hook(base_props());
    await type_reply("<p>Draft text</p>");
    mocks.live = "account-b";
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });

    expect(mocks.create_draft).not.toHaveBeenCalled();
    expect(mocks.update_draft).not.toHaveBeenCalled();
  });

  it("skips the reply autosave while the account is switching", async () => {
    mocks.create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    await render_hook(base_props());
    await type_reply("<p>Draft text</p>");
    end_transition = begin_account_transition();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });

    expect(mocks.create_draft).not.toHaveBeenCalled();
  });

  it("binds the reply autosave to the opening account", async () => {
    mocks.create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    await render_hook(base_props());
    await type_reply("<p>Draft text</p>");
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(mocks.create_draft.mock.calls[0][6]).toBe("account-a");
  });

  it("does not keep a failed reply in another account", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    mocks.create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    await render_hook(base_props());
    await type_reply("<p>See you on Friday</p>");
    await act(async () => {
      await latest!.handle_send();
    });
    mocks.create_draft.mockClear();
    mocks.live = "account-b";
    await act(async () => {
      mocks.send_reply.mock.calls[0][1].on_error("failed");
      await vi.advanceTimersByTimeAsync(10);
    });

    expect(mocks.create_draft).not.toHaveBeenCalled();
  });

  it("keeps a failed reply under the opening account", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    mocks.create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    await render_hook(base_props());
    await type_reply("<p>See you on Friday</p>");
    await act(async () => {
      await latest!.handle_send();
    });
    mocks.create_draft.mockClear();
    await act(async () => {
      mocks.send_reply.mock.calls[0][1].on_error("failed");
      await vi.advanceTimersByTimeAsync(10);
    });

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(mocks.create_draft.mock.calls[0][6]).toBe("account-a");
  });

  it.each([
    ["encryption is required", true, null, null],
    ["a password is set", false, null, "secret"],
    ["an expiry is set", false, new Date("2027-01-01T10:00:00.000Z"), null],
  ])(
    "does not reply through a linked account when %s",
    async (_name, required, expires_at, password) => {
      choose_linked_sender();
      stable.preferences.require_encryption = required;
      const props = base_props();

      await render_hook(props);
      await type_reply("<p>See you on Friday</p>");
      await act(async () => {
        latest!.set_expires_at(expires_at);
        latest!.set_expiry_password(password);
      });
      await act(async () => {
        await latest!.handle_send();
      });

      expect(mocks.send_via_external_account).not.toHaveBeenCalled();
      expect(mocks.send_reply).not.toHaveBeenCalled();
      expect(props.on_close).not.toHaveBeenCalled();
      expect(mocks.toast).toHaveBeenCalledWith(
        "common.connected_account_no_protection",
        "error",
      );
    },
  );

  it("replies through a linked account when no protection is chosen", async () => {
    choose_linked_sender();
    mocks.send_via_external_account.mockResolvedValue({ data: {} });
    await render_hook(base_props());
    await type_reply("<p>See you on Friday</p>");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_via_external_account).toHaveBeenCalledTimes(1);
  });

  it("keeps a reply open while sending is limited", async () => {
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    apply_sending_status({ sending_limited: true });
    await act(async () => {
      await latest!.handle_send();
    });
    await act(async () => {
      latest!.set_scheduled_time(new Date("2027-01-01T10:00:00.000Z"));
    });
    await act(async () => {
      await latest!.handle_scheduled_send();
    });
    reset_sending_state();

    expect(mocks.send_reply).not.toHaveBeenCalled();
    expect(mocks.send_via_external_account).not.toHaveBeenCalled();
    expect(mocks.schedule).not.toHaveBeenCalled();
    expect(mocks.undo_add).not.toHaveBeenCalled();
    expect(mocks.delete_thread_draft).not.toHaveBeenCalled();
    expect(props.on_close).not.toHaveBeenCalled();
  });
});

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
import type {
  DraftOptionsBlock,
  DraftSendOptions,
} from "@/services/draft_send_options";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { build_photo, exif_segment } from "@/lib/__fixtures__/jpeg_photo";
import {
  clear_quote_basis,
  mark_body_shown,
  record_plain_quote_basis,
  record_quote_basis,
} from "@/services/quote_basis_store";
import { RATCHET_PENDING_SENTINEL } from "@/utils/email_crypto";
import { seed_known_preferences } from "@/tests/known_preferences";

const mocks = vi.hoisted(() => ({
  create_draft: vi.fn(),
  update_draft: vi.fn(),
  get_draft: vi.fn(),
  delete_thread_draft: vi.fn(),
  send_reply: vi.fn(),
  send_via_external_account: vi.fn(),
  undo_add: vi.fn(),
  draft_files: [] as unknown[],
  is_from_mismatch: false,
  live_account: null as string | null,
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
    strip_exif_on_compose: true,
  },
  auth: {
    user: { email: "me@astermail.org", username: "me", display_name: "Me" },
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
    flush_input: vi.fn(() => false),
  },
}));

const { find_missing, recall, open_options, clear_options, settle_options } =
  vi.hoisted(() => ({
    find_missing: vi.fn(),
    recall: vi.fn(),
    open_options: vi.fn(),
    clear_options: vi.fn(),
    settle_options: vi.fn(),
  }));

vi.mock("@/services/draft_options_record", () => ({
  find_missing_draft_options: find_missing,
  open_draft_options: open_options,
  recall_draft_options: recall,
  clear_draft_options: clear_options,
  settle_saved_draft_options: settle_options,
  note_draft_options_saved: vi.fn(),
  forget_draft_options: vi.fn(),
}));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: mocks.create_draft,
  update_draft: mocks.update_draft,
  get_draft: mocks.get_draft,
  delete_thread_draft: mocks.delete_thread_draft,
}));

vi.mock("@/services/mail_actions", async (import_original) => ({
  send_reply: mocks.send_reply,
  build_reply_recipients: (
    await import_original<typeof import("@/services/mail_actions")>()
  ).build_reply_recipients,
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
    get_expected_user_id: () => mocks.live_account,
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

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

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
  LOCKDOWN_CHANGED_EVENT: "astermail:lockdown-changed",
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
  draft_data_to_attachments: () => mocks.draft_files,
}));

vi.mock("@/lib/overlay_layer_stack", () => ({
  use_escape_layer: () => undefined,
}));

vi.mock("@/lib/contact_trash", () => ({ is_contact_trashed: () => false }));
vi.mock("@/hooks/use_suggestion_contacts", () => ({
  use_suggestion_contacts: () => [],
}));

vi.mock("@/components/compose/compose_shared", async () => {
  const core = await vi.importActual<
    typeof import("@/components/compose/compose_shared_core")
  >("@/components/compose/compose_shared_core");

  return {
    EVENT_DISPATCH_DELAY_MS: 100,
    generate_attachment_id: () => "attachment",
    get_aster_footer: () => "",
    is_valid_email: core.is_valid_email,
    recipients_reducer: core.recipients_reducer,
  };
});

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
  is_reply_from_mismatch: () => mocks.is_from_mismatch,
  is_reply_from_undetermined: () => false,
  resolve_own_recipient_address: () => undefined,
}));

vi.mock("@/services/contacts_auto_save", () => ({
  auto_save_recipients_to_contacts: () => Promise.resolve(),
}));

vi.mock("@/services/api/scheduled", () => ({
  create_scheduled_email: vi.fn(),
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

vi.mock("@/lib/ignore_error", () => ({ ignore_error: () => undefined }));

const open_stored_message = vi.hoisted(() => vi.fn());

vi.mock("@/services/forward_as_attachment", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/forward_as_attachment")
  >()),
  open_stored_message,
}));

const { use_reply_modal } = await import("./use_reply_modal");
const { set_draft_origin_prompt_handler } =
  await import("@/services/draft_origin");
const { set_draft_options_prompt_handler } =
  await import("@/services/draft_options_consent");
const { find_draft_replacement } =
  await import("@/services/draft_replacements");
const { store_pending_send_payload } = await import("@/hooks/use_undo_send");
const { editor_plain_text, escaped_html_to_plain_text } =
  await import("@/hooks/editor_utils");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type HookResult = ReturnType<typeof use_reply_modal>;

interface Deferred<T> {
  promise: Promise<T>;
  resolve: (value: T) => void;
}

function deferred<T>(): Deferred<T> {
  let resolve: (value: T) => void = () => undefined;
  const promise = new Promise<T>((done) => {
    resolve = done;
  });

  return { promise, resolve };
}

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

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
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

const NO_KINDS = { expiry: false, password: false };
const PASSWORD_ONLY = { expiry: false, password: true };

beforeEach(() => {
  seed_known_preferences();
  record_quote_basis("email_1", { kind: "open" });
  record_quote_basis("email_2", { kind: "open" });
  find_missing.mockReset();
  find_missing.mockResolvedValue(NO_KINDS);
  recall.mockReset();
  recall.mockReturnValue({ missing: NO_KINDS, is_complete: false });
  stable.editor.flush_input.mockReset();
  stable.editor.flush_input.mockReturnValue(false);
  open_options.mockReset();
  open_options.mockResolvedValue(NO_KINDS);
  clear_options.mockReset();
  settle_options.mockReset();
  set_draft_options_prompt_handler(null);
});

describe("reply modal drafts around a send", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mocks.create_draft.mockReset();
    mocks.update_draft.mockReset();
    mocks.delete_thread_draft.mockReset();
    mocks.delete_thread_draft.mockResolvedValue({ data: { success: true } });
    mocks.send_reply.mockReset();
    mocks.send_via_external_account.mockReset();
    mocks.undo_add.mockReset();
    mocks.sender_state.options = [];
    mocks.draft_files = [];
    mocks.is_from_mismatch = false;
    mocks.live_account = null;
    mocks.sender_state.resolved = null;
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
    vi.useRealTimers();
  });

  const bcc_draft_props = () =>
    base_props({
      existing_draft: {
        id: "draft_bcc",
        version: 1,
        reply_to_id: "email_1",
        content: {
          to_recipients: ["sam@example.com"],
          cc_recipients: [],
          bcc_recipients: ["archive@example.com"],
          subject: "Re: Plans",
          message: "<p>See you</p>",
        },
      },
    });

  const saved_subject_props = (subject: string) => {
    const props = bcc_draft_props();

    props.existing_draft!.content.subject = subject;

    return props;
  };

  async function edit_subject(subject: string) {
    await act(async () => {
      latest!.set_is_editing_subject(true);
      latest!.set_edited_subject(subject);
    });
  }

  const options_draft_props = (options: DraftSendOptions) => {
    const props = bcc_draft_props();

    Object.assign(props.existing_draft!.content, options);

    return props;
  };

  it("restores the password of a reply draft and asks before sending", async () => {
    await render_hook(options_draft_props({ message_password: "swordfish" }));
    await type_reply("<p>See you</p>");

    expect(latest!.expiry_password).toBe("swordfish");

    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_reply).not.toHaveBeenCalled();
    expect(latest!.error_message).toBe("common.reply_password_unsupported");
  });

  it("does not send a reply draft once its expiry passed", async () => {
    const message_expires_at = new Date(Date.now() - 60_000).toISOString();

    await render_hook(options_draft_props({ message_expires_at }));
    await type_reply("<p>See you</p>");

    expect(latest!.expires_at?.toISOString()).toBe(message_expires_at);

    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_reply).not.toHaveBeenCalled();
    expect(latest!.error_message).toBe("common.message_expiry_passed");
  });

  it("autosaves a reply draft when only its expiry changes", async () => {
    const expires_at = new Date(Date.now() + 86_400_000);

    mocks.update_draft.mockResolvedValue({
      data: { id: "draft_bcc", version: 2 },
    });
    await render_hook(options_draft_props({ message_password: "swordfish" }));
    await type_reply("<p>See you</p>");
    await advance(1_600);
    mocks.update_draft.mockClear();
    await act(async () => latest!.set_expires_at(expires_at));
    await advance(1_600);

    expect(mocks.update_draft).toHaveBeenCalledTimes(1);
    expect(mocks.update_draft.mock.calls[0][1]).toMatchObject({
      message_expires_at: expires_at.toISOString(),
      message_password: "swordfish",
    });
  });

  it.each([[true], [false]])(
    "says when a reply draft lost its expiry or password elsewhere: %s",
    async (missing) => {
      const { show_toast } = await import("@/components/toast/simple_toast");
      const notice = ["common.draft_options_missing", "warning", 8000];

      vi.mocked(show_toast).mockClear();
      open_options.mockResolvedValue(missing ? PASSWORD_ONLY : NO_KINDS);
      await render_hook(options_draft_props({}));
      await advance(0);

      expect(open_options).toHaveBeenCalledTimes(1);
      expect(open_options.mock.calls[0].slice(0, 2)).toEqual(["draft_bcc", {}]);
      if (missing) expect(show_toast).toHaveBeenCalledWith(...notice);
      else expect(show_toast).not.toHaveBeenCalledWith(...notice);
    },
  );

  it("hands the password of an opened reply draft to the record", async () => {
    await render_hook(options_draft_props({ message_password: "swordfish" }));

    expect(open_options.mock.calls[0].slice(0, 2)).toEqual([
      "draft_bcc",
      { expiry_password: "swordfish" },
    ]);
  });

  it("shows no notice once the reply closed", async () => {
    const { show_toast } = await import("@/components/toast/simple_toast");
    const lookup = deferred<typeof PASSWORD_ONLY>();
    const props = options_draft_props({});

    vi.mocked(show_toast).mockClear();
    open_options.mockReturnValue(lookup.promise);
    await render_hook(props);
    await render_hook({ ...props, is_open: false });
    await act(async () => lookup.resolve(PASSWORD_ONLY));

    expect(open_options).toHaveBeenCalledTimes(1);
    expect(show_toast).not.toHaveBeenCalledWith(
      "common.draft_options_missing",
      "warning",
      8000,
    );
  });

  it("does not send when the expiry passes while the person decides", async () => {
    const message_expires_at = new Date(Date.now() + 30_000).toISOString();
    const prompt = vi.fn(async () => {
      vi.setSystemTime(Date.now() + 60_000);

      return true;
    });

    set_draft_options_prompt_handler(prompt);
    find_missing.mockResolvedValue(PASSWORD_ONLY);
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(options_draft_props({ message_expires_at }));
    await type_reply("<p>See you</p>");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(mocks.send_reply).not.toHaveBeenCalled();
    expect(latest!.error_message).toBe("common.message_expiry_passed");
  });

  it("asks before a reply is sent without its recorded password", async () => {
    const prompt = vi.fn(async () => false);

    set_draft_options_prompt_handler(prompt);
    find_missing.mockResolvedValue(PASSWORD_ONLY);
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(options_draft_props({}));
    await type_reply("<p>See you</p>");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(prompt).toHaveBeenCalledWith(PASSWORD_ONLY);
    expect(mocks.send_reply).not.toHaveBeenCalled();
    expect(clear_options).not.toHaveBeenCalled();

    prompt.mockResolvedValue(true);
    await act(async () => {
      await latest!.handle_send();
    });

    expect(prompt).toHaveBeenCalledTimes(2);
    expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    expect(clear_options).not.toHaveBeenCalled();
  });

  it.each(["cc", "bcc"] as const)(
    "does not repeat an address typed in %s that is already in To",
    async (field) => {
      mocks.send_reply.mockResolvedValue(queued_send_result());
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await act(async () =>
        latest!.set_inputs((prev) => ({ ...prev, [field]: "Sam@example.com" })),
      );
      await act(async () => {
        await latest!.handle_send();
      });

      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
      expect(mocks.send_reply.mock.calls[0][0]).toMatchObject({
        cc_recipients: [],
        bcc_recipients: ["archive@example.com"],
      });
    },
  );

  it("sends a reply draft with nothing recorded without asking", async () => {
    const prompt = vi.fn(async () => false);

    set_draft_options_prompt_handler(prompt);
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(options_draft_props({}));
    await type_reply("<p>See you</p>");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(prompt).not.toHaveBeenCalled();
    expect(mocks.send_reply).toHaveBeenCalledTimes(1);
  });

  describe("while the recorded options are looked up", () => {
    let lookup = deferred<typeof NO_KINDS>();

    beforeEach(() => {
      lookup = deferred<typeof NO_KINDS>();
      find_missing.mockImplementation(() => lookup.promise);
      mocks.send_reply.mockResolvedValue(queued_send_result());
    });

    const press_send = () =>
      act(async () => {
        void latest!.handle_send();
        await vi.advanceTimersByTimeAsync(0);
      });

    const finish = (missing = NO_KINDS) =>
      act(async () => {
        lookup.resolve(missing);
        await vi.advanceTimersByTimeAsync(0);
      });

    it("sends once when Send is pressed twice", async () => {
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await press_send();
      await press_send();

      expect(latest!.is_sending).toBe(true);

      await finish();

      expect(find_missing).toHaveBeenCalledTimes(1);
      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    });

    it("does not send once the reply closed", async () => {
      const props = options_draft_props({});

      mocks.update_draft.mockResolvedValue({
        data: { id: "draft_bcc", version: 2 },
      });
      await render_hook(props);
      await type_reply("<p>See you</p>");
      await press_send();
      await render_hook({ ...props, is_open: false });
      await finish();

      expect(mocks.send_reply).not.toHaveBeenCalled();
    });

    const expect_sent_once = (text: string) => {
      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
      expect(JSON.stringify(mocks.send_reply.mock.calls[0][0])).toContain(text);
    };

    it("checks and sends the newest text when it changes meanwhile", async () => {
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await press_send();
      await type_reply("<p>See you on Friday</p>");
      await finish();

      expect(find_missing).toHaveBeenCalledTimes(2);
      expect_sent_once("See you on Friday");
    });

    it("sends text that the editor received during the wait", async () => {
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await press_send();
      stable.editor.flush_input.mockImplementationOnce(() => {
        stable.editor_change.current("<p>See you on Friday</p>");

        return true;
      });
      await finish();

      expect(find_missing).toHaveBeenCalledTimes(2);
      expect_sent_once("See you on Friday");
    });

    const type_cc = (address: string) =>
      act(async () => latest!.set_inputs((prev) => ({ ...prev, cc: address })));

    it("sends to an address typed meanwhile", async () => {
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await press_send();
      await type_cc("bob@example.com");
      await finish();

      expect(find_missing).toHaveBeenCalledTimes(2);
      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
      expect(mocks.send_reply.mock.calls[0][0].cc_recipients).toContain(
        "bob@example.com",
      );
    });

    it("stops when an address typed meanwhile is not valid", async () => {
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await press_send();
      await type_cc("bob@exam");
      await finish();

      expect(find_missing).toHaveBeenCalledTimes(1);
      expect(mocks.send_reply).not.toHaveBeenCalled();
      expect(latest!.is_sending).toBe(false);
      expect(latest!.inputs.cc).toBe("bob@exam");
      expect(latest!.error_message).toBe("common.please_enter_valid_email");
    });

    it("stops and says so when the text changes twice", async () => {
      const { show_toast } = await import("@/components/toast/simple_toast");

      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await press_send();
      await type_reply("<p>See you on Friday</p>");

      const first_lookup = lookup;

      lookup = deferred<typeof NO_KINDS>();
      await act(async () => {
        first_lookup.resolve(NO_KINDS);
        await vi.advanceTimersByTimeAsync(0);
      });
      await type_reply("<p>See you on Monday</p>");
      await finish();

      expect(find_missing).toHaveBeenCalledTimes(2);
      expect(mocks.send_reply).not.toHaveBeenCalled();
      expect(latest!.is_sending).toBe(false);
      expect(show_toast).toHaveBeenLastCalledWith(
        "common.message_changed_before_send",
        "info",
      );
    });

    it("asks once when the text changes before the person agrees", async () => {
      const prompt = vi.fn(async () => true);

      set_draft_options_prompt_handler(prompt);
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await press_send();
      await type_reply("<p>See you on Friday</p>");
      await finish(PASSWORD_ONLY);

      expect(prompt).toHaveBeenCalledTimes(1);
      expect_sent_once("See you on Friday");
    });

    it("keeps the accepted From address when it sends changed text", async () => {
      mocks.is_from_mismatch = true;
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await press_send();

      expect(latest!.from_mismatch.open).toBe(true);
      expect(find_missing).not.toHaveBeenCalled();

      await act(async () => {
        latest!.from_mismatch.on_send_anyway();
        await vi.advanceTimersByTimeAsync(0);
      });
      await type_reply("<p>See you on Friday</p>");
      await finish();

      expect(latest!.from_mismatch.open).toBe(false);
      expect_sent_once("See you on Friday");
    });

    it("does not send changed text once another account is live", async () => {
      mocks.live_account = "account-a";
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await press_send();
      await type_reply("<p>See you on Friday</p>");
      mocks.live_account = "account-b";
      await finish();

      expect(find_missing).toHaveBeenCalledTimes(1);
      expect(mocks.send_reply).not.toHaveBeenCalled();
    });

    it("does not schedule a reply that is being sent", async () => {
      const { create_scheduled_email } =
        await import("@/services/api/scheduled");

      vi.mocked(create_scheduled_email).mockClear();
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      await act(async () =>
        latest!.set_scheduled_time(new Date(Date.now() + 86_400_000)),
      );
      await press_send();
      await act(async () => {
        await latest!.handle_scheduled_send();
      });
      await finish();

      expect(create_scheduled_email).not.toHaveBeenCalled();
      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    });

    it("sends text that the editor still held when Send was pressed", async () => {
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you</p>");
      stable.editor.flush_input.mockImplementationOnce(() => {
        stable.editor_change.current("<p>See you on Friday</p>");

        return true;
      });
      await press_send();
      await finish();

      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
      expect(JSON.stringify(mocks.send_reply.mock.calls[0][0])).toContain(
        "See you on Friday",
      );
    });

    it("still saves the draft after Cancel, and can be sent again", async () => {
      const prompt = vi.fn(async () => false);

      set_draft_options_prompt_handler(prompt);
      mocks.update_draft.mockResolvedValue({
        data: { id: "draft_bcc", version: 2 },
      });
      await render_hook(options_draft_props({}));
      await type_reply("<p>See you soon</p>");
      await press_send();
      await finish(PASSWORD_ONLY);

      expect(prompt).toHaveBeenCalledTimes(1);
      expect(mocks.send_reply).not.toHaveBeenCalled();
      expect(latest!.is_sending).toBe(false);

      await advance(1_600);
      expect(mocks.update_draft).toHaveBeenCalledTimes(1);

      prompt.mockResolvedValue(true);
      await press_send();

      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    });
  });

  it("sends a reply without a lookup when this session knows its options", async () => {
    recall.mockReturnValue({ missing: NO_KINDS, is_complete: true });
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(options_draft_props({}));
    await type_reply("<p>See you</p>");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(find_missing).not.toHaveBeenCalled();
    expect(stable.editor.flush_input).not.toHaveBeenCalled();
    expect(mocks.send_reply).toHaveBeenCalledTimes(1);
  });

  it.each([[false], [true]])(
    "holds a reply draft that is not confirmed as yours, scheduled: %s",
    async (is_scheduled) => {
      const { create_scheduled_email } =
        await import("@/services/api/scheduled");
      const origin_prompt = vi.fn(async () => false);
      const sent = is_scheduled
        ? vi.mocked(create_scheduled_email)
        : mocks.send_reply;

      vi.mocked(create_scheduled_email).mockReset();
      vi.mocked(create_scheduled_email).mockResolvedValue({
        data: { id: "scheduled_origin" },
      } as never);
      mocks.send_reply.mockResolvedValue(queued_send_result());
      set_draft_origin_prompt_handler(origin_prompt);
      await render_hook(
        options_draft_props({ unknown_fields: { legacy_unverified: true } }),
      );
      await type_reply("<p>See you</p>");
      if (is_scheduled) {
        await act(async () =>
          latest!.set_scheduled_time(new Date(Date.now() + 86_400_000)),
        );
      }
      const press = () =>
        act(async () => {
          await (is_scheduled
            ? latest!.handle_scheduled_send()
            : latest!.handle_send());
        });

      await press();

      expect(origin_prompt).toHaveBeenCalledWith({
        to: ["sam@example.com"],
        cc: [],
        bcc: ["archive@example.com"],
        from: expect.any(String),
        files: [],
      });
      expect(sent).not.toHaveBeenCalled();

      origin_prompt.mockResolvedValue(true);
      await press();

      expect(sent).toHaveBeenCalledTimes(1);
      set_draft_origin_prompt_handler(null);
    },
  );

  it("asks before a reply is scheduled without its recorded password", async () => {
    const { create_scheduled_email } = await import("@/services/api/scheduled");
    const prompt = vi.fn(async () => false);

    vi.mocked(create_scheduled_email).mockReset();
    vi.mocked(create_scheduled_email).mockResolvedValue({
      data: { id: "scheduled_options" },
    } as never);

    set_draft_options_prompt_handler(prompt);
    find_missing.mockResolvedValue(PASSWORD_ONLY);
    await render_hook(options_draft_props({}));
    await type_reply("<p>See you</p>");
    await act(async () =>
      latest!.set_scheduled_time(new Date(Date.now() + 86_400_000)),
    );
    await act(async () => {
      await latest!.handle_scheduled_send();
    });

    expect(prompt).toHaveBeenCalledWith(PASSWORD_ONLY);
    expect(create_scheduled_email).not.toHaveBeenCalled();

    prompt.mockResolvedValue(true);
    await act(async () => {
      await latest!.handle_scheduled_send();
    });

    expect(create_scheduled_email).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["never had a password", {}, NO_KINDS],
    [
      "had its password removed",
      { message_password: "swordfish" },
      PASSWORD_ONLY,
    ],
  ])(
    "reports what this window knew when a reply %s",
    async (_label, options, known) => {
      mocks.update_draft.mockResolvedValue({
        data: { id: "draft_bcc", version: 2 },
      });
      await render_hook(options_draft_props(options));
      await act(async () => latest!.set_expiry_password(null));
      await type_reply("<p>See you soon</p>");
      await advance(1_600);

      expect(settle_options).toHaveBeenCalledTimes(1);
      expect(settle_options.mock.calls[0][0]).toMatchObject({
        draft_id: "draft_bcc",
        known,
        saved: NO_KINDS,
      });
    },
  );

  describe("with fields that travel with the draft", () => {
    const scheduled_at = "2099-04-01T09:00:00.000Z";
    const BOTH = { expiry: true, password: true };
    const carried_props = (draft_options: DraftOptionsBlock) =>
      options_draft_props({
        draft_options,
        unknown_fields: { other_field: "kept" },
      });

    it("holds a send until the person confirms", async () => {
      const prompt = vi.fn(async () => false);

      set_draft_options_prompt_handler(prompt);
      mocks.send_reply.mockResolvedValue(queued_send_result());
      await render_hook(carried_props({ unresolved: ["newer_entry"] }));
      await type_reply("<p>See you</p>");
      await act(async () => {
        await latest!.handle_send();
      });

      expect(prompt).toHaveBeenCalledWith(BOTH);
      expect(mocks.send_reply).not.toHaveBeenCalled();

      prompt.mockResolvedValue(true);
      await act(async () => {
        await latest!.handle_send();
      });

      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    });

    it.each([
      ["alone", ["attachments_missing"], NO_KINDS],
      ["with options", ["options_unavailable", "attachments_missing"], BOTH],
    ])(
      "holds a send with missing files %s",
      async (_label, unresolved, kinds) => {
        const prompt = vi.fn(async () => false);

        set_draft_options_prompt_handler(prompt);
        mocks.send_reply.mockResolvedValue(queued_send_result());
        mocks.update_draft.mockResolvedValue({
          data: { id: "draft_bcc", version: 2 },
        });
        await render_hook(carried_props({ unresolved }));
        await type_reply("<p>See you</p>");
        await act(async () => {
          await latest!.handle_send();
        });

        expect(prompt.mock.calls).toEqual([[{ ...kinds, attachments: true }]]);
        expect(mocks.send_reply).not.toHaveBeenCalled();

        await type_reply("<p>See you soon</p>");
        await advance(1_600);
        expect(mocks.update_draft.mock.calls.at(-1)?.[1]).toMatchObject({
          message: "<p>See you soon</p>",
          draft_options: { unresolved },
        });

        prompt.mockResolvedValue(true);
        await act(async () => {
          await latest!.handle_send();
        });

        expect(prompt).toHaveBeenCalledTimes(2);
        expect(mocks.send_reply).toHaveBeenCalledTimes(1);
      },
    );

    it("holds a scheduled send with missing files", async () => {
      const { create_scheduled_email } =
        await import("@/services/api/scheduled");
      const prompt = vi.fn(async () => false);

      vi.mocked(create_scheduled_email).mockReset();
      set_draft_options_prompt_handler(prompt);
      await render_hook(
        carried_props({ scheduled_at, unresolved: ["attachments_missing"] }),
      );
      await type_reply("<p>See you</p>");
      await act(async () => {
        await latest!.handle_scheduled_send();
      });

      expect(prompt).toHaveBeenCalledWith({ ...NO_KINDS, attachments: true });
      expect(create_scheduled_email).not.toHaveBeenCalled();
    });

    it("saves the entry for missing files when an option changes", async () => {
      mocks.update_draft.mockResolvedValue({
        data: { id: "draft_bcc", version: 2 },
      });
      await render_hook(
        carried_props({
          unresolved: ["password_missing", "attachments_missing"],
        }),
      );
      await act(async () => latest!.set_expiry_password(null));
      await type_reply("<p>See you soon</p>");
      await advance(1_600);

      expect(mocks.update_draft.mock.calls.at(-1)?.[1].draft_options).toEqual({
        unresolved: ["attachments_missing"],
      });
    });

    it("holds a scheduled send", async () => {
      const { create_scheduled_email } =
        await import("@/services/api/scheduled");
      const prompt = vi.fn(async () => false);

      vi.mocked(create_scheduled_email).mockReset();
      set_draft_options_prompt_handler(prompt);
      await render_hook(
        carried_props({ scheduled_at, unresolved: ["options_unavailable"] }),
      );
      await type_reply("<p>See you</p>");
      expect(latest!.scheduled_time?.toISOString()).toBe(scheduled_at);
      await act(async () => {
        await latest!.handle_scheduled_send();
      });

      expect(prompt).toHaveBeenCalledWith(BOTH);
      expect(create_scheduled_email).not.toHaveBeenCalled();
    });

    it("saves every field again and clears the entry of a changed option", async () => {
      mocks.update_draft.mockResolvedValue({
        data: { id: "draft_bcc", version: 2 },
      });
      await render_hook(
        carried_props({
          other_option: 1,
          force_pgp: true,
          scheduled_at,
          unresolved: ["expiry_unusable", "password_missing"],
        }),
      );
      await act(async () => latest!.set_expiry_password(null));
      await type_reply("<p>See you soon</p>");
      await advance(1_600);

      expect(mocks.update_draft.mock.calls.at(-1)?.[1]).toMatchObject({
        draft_options: {
          other_option: 1,
          force_pgp: true,
          scheduled_at,
          unresolved: ["expiry_unusable"],
        },
        unknown_fields: { other_field: "kept" },
      });
    });

    it("hands the padlock to the send", async () => {
      mocks.send_reply.mockResolvedValue(queued_send_result());
      await render_hook(carried_props({ force_pgp: true }));
      await type_reply("<p>See you</p>");
      await act(async () => {
        await latest!.handle_send();
      });

      expect(mocks.send_reply.mock.calls[0][0]).toMatchObject({
        force_pgp: true,
      });
    });

    it.each([
      [true, "outside"],
      [false, "outside"],
      [true, "Aster"],
      [false, "Aster"],
    ])(
      "sends from a connected account only without a chosen padlock (%s, %s recipients)",
      async (is_locked, recipients) => {
        const { show_toast } = await import("@/components/toast/simple_toast");
        const external = {
          id: "external_1",
          email: "me@elsewhere.example",
          type: "external",
          is_enabled: true,
          address_hash: "hash_1",
        };
        const refusal = ["common.connected_account_no_protection", "error"];

        vi.mocked(show_toast).mockClear();
        mocks.sender_state.options = [external];
        mocks.sender_state.resolved = { option: external };
        mocks.send_via_external_account.mockReset();
        mocks.send_via_external_account.mockResolvedValue({ data: {} });
        const props = carried_props(is_locked ? { force_pgp: true } : {});

        if (recipients === "Aster") {
          Object.assign(props.existing_draft!.content, {
            to_recipients: ["sam@astermail.org"],
            bcc_recipients: [],
          });
        }
        await render_hook(props);
        await type_reply("<p>See you</p>");
        await act(async () => {
          await latest!.handle_send();
        });

        expect(mocks.send_via_external_account).toHaveBeenCalledTimes(
          is_locked ? 0 : 1,
        );
        expect(mocks.send_reply).not.toHaveBeenCalled();
        if (is_locked) expect(show_toast).toHaveBeenCalledWith(...refusal);
        else expect(show_toast).not.toHaveBeenCalledWith(...refusal);
      },
    );

    it("keeps the padlock until the person turns it off", async () => {
      mocks.send_reply.mockResolvedValue(queued_send_result());
      mocks.update_draft.mockResolvedValue({
        data: { id: "draft_bcc", version: 2 },
      });
      await render_hook(carried_props({ other_option: 1, force_pgp: true }));
      await type_reply("<p>See you</p>");

      expect(latest!.pgp_override).toBe(true);

      await act(async () => latest!.toggle_pgp());
      await advance(1_600);

      expect(latest!.pgp_override).toBeNull();
      expect(mocks.update_draft.mock.calls.at(-1)?.[1].draft_options).toEqual({
        other_option: 1,
      });

      await act(async () => {
        await latest!.handle_send();
      });

      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
      expect(mocks.send_reply.mock.calls[0][0].force_pgp).toBeUndefined();
    });
  });

  it("hands the old id over when a reply draft is created again", async () => {
    mocks.update_draft.mockResolvedValue({
      error: "not found",
      code: "NOT_FOUND",
    });
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_2", version: 1 },
    });
    await render_hook(options_draft_props({}));
    await type_reply("<p>See you soon</p>");
    await advance(1_600);
    await advance(1_600);

    expect(settle_options.mock.calls[0][0]).toMatchObject({
      draft_id: "draft_2",
      previous_id: "draft_bcc",
    });
  });

  it("keeps the expiry in the draft of a reply that fails to send", async () => {
    const expires_at = new Date(Date.now() + 86_400_000);
    let fail: (error: string) => void = () => undefined;

    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_2", version: 1 },
    });
    mocks.send_reply.mockImplementation(
      async (_params, callbacks: { on_error: (error: string) => void }) => {
        fail = callbacks.on_error;

        return queued_send_result();
      },
    );
    await render_hook(base_props());
    await type_reply("<p>Thanks!</p>");
    await act(async () => latest!.set_expires_at(expires_at));
    await act(async () => {
      await latest!.handle_send();
    });
    expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    await act(async () => fail("failed"));
    await advance(0);

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(mocks.create_draft.mock.calls[0][0]).toMatchObject({
      message_expires_at: expires_at.toISOString(),
    });
  });

  it("cleans photos in a reply draft when it opens", async () => {
    const source = build_photo({ before_scan: exif_segment(1) });
    const clean = build_photo({});

    mocks.draft_files = [
      {
        id: "file_1",
        name: "beach.jpg",
        size: "1 KB",
        size_bytes: source.byteLength,
        mime_type: "image/jpeg",
        data: source.buffer,
      },
    ];

    const props = bcc_draft_props();

    props.existing_draft!.content.attachments = [];
    await render_hook(props);

    expect(latest!.attachments).toHaveLength(1);
    expect(Array.from(new Uint8Array(latest!.attachments[0].data))).toEqual(
      Array.from(clean),
    );
    expect(latest!.attachments[0].size_bytes).toBe(clean.byteLength);
  });

  describe("when the thread draft loads before the signatures do", () => {
    const late_file = {
      id: "file_1",
      name: "agenda.pdf",
      size: "4 B",
      size_bytes: 4,
      mime_type: "application/pdf",
      data: new Uint8Array([1, 2, 3, 4]).buffer,
    };
    const late_props = (opened: UseReplyModalProps) => {
      const existing_draft = bcc_draft_props().existing_draft!;

      existing_draft.id = "draft_late";
      existing_draft.version = 4;
      existing_draft.content.attachments = [
        {
          id: "file_1",
          name: "agenda.pdf",
          size: "4 B",
          size_bytes: 4,
          mime_type: "application/pdf",
          data_base64: "AQIDBA==",
        },
      ];

      return { ...opened, existing_draft };
    };

    async function finish_loading(props: UseReplyModalProps) {
      mocks.draft_files = [late_file];
      await render_hook(props);
      stable.signatures.is_loading = false;
      await render_hook({ ...props });
      await advance(0);
    }

    beforeEach(() => {
      stable.preferences.signature_mode = "auto";
      stable.signatures.is_loading = true;
      mocks.send_reply.mockResolvedValue(queued_send_result());
      mocks.create_draft.mockResolvedValue({
        data: { id: "draft_own", version: 1 },
      });
      mocks.update_draft.mockResolvedValue({
        data: { id: "draft_late", version: 5 },
      });
    });

    afterEach(() => {
      stable.preferences.signature_mode = "off";
      stable.signatures.is_loading = false;
    });

    it("restores its files, id and version", async () => {
      const opened = base_props();

      await render_hook(opened);
      await finish_loading(late_props(opened));

      expect(latest!.attachments.map((file) => file.id)).toEqual(["file_1"]);

      await type_reply("<p>See you there</p>");
      await advance(1_600);

      expect(mocks.create_draft).not.toHaveBeenCalled();
      expect(mocks.update_draft).toHaveBeenCalledTimes(1);
      expect(mocks.update_draft.mock.calls[0][0]).toBe("draft_late");
      expect(mocks.update_draft.mock.calls[0][2]).toBe(4);

      await act(async () => {
        await latest!.handle_send();
      });

      expect(mocks.send_reply).toHaveBeenCalledTimes(1);
      expect(mocks.send_reply.mock.calls[0][0].attachments).toHaveLength(1);
    });

    it("holds the send while a file is missing", async () => {
      const prompt = vi.fn(async () => false);
      const opened = base_props();
      const props = late_props(opened);

      set_draft_options_prompt_handler(prompt);
      props.existing_draft.content.draft_options = {
        unresolved: ["attachments_missing"],
      };
      await render_hook(opened);
      await finish_loading(props);
      await type_reply("<p>See you there</p>");
      await act(async () => {
        await latest!.handle_send();
      });

      expect(prompt).toHaveBeenCalledTimes(1);
      expect(mocks.send_reply).not.toHaveBeenCalled();
    });

    it("keeps a reply that already has its own draft apart", async () => {
      const opened = base_props();

      await render_hook(opened);
      await edit_subject("Dinner");
      await advance(1_600);

      expect(mocks.create_draft).toHaveBeenCalledTimes(1);

      await finish_loading(late_props(opened));

      expect(latest!.attachments).toEqual([]);

      await type_reply("<p>See you there</p>");
      await advance(1_600);

      expect(mocks.create_draft).toHaveBeenCalledTimes(1);
      expect(mocks.update_draft).toHaveBeenCalled();
      expect(
        mocks.update_draft.mock.calls.every(([id]) => id === "draft_own"),
      ).toBe(true);
    });

    const sender = (id: string, email: string) => ({
      id,
      email,
      type: "alias",
      is_enabled: true,
    });

    const addressed_props = (opened: UseReplyModalProps) => {
      const props = late_props(opened);

      Object.assign(props.existing_draft.content, {
        to_recipients: ["carol@example.com"],
        cc_recipients: ["dana@example.com"],
        from_email: "other@astermail.org",
        message_password: "swordfish",
        message_expires_at: "2099-01-01T10:00:00.000Z",
      });
      mocks.sender_state.options = [
        sender("alias_me", "me@astermail.org"),
        sender("alias_other", "other@astermail.org"),
      ];

      return props;
    };

    it.each(["added", "typed"])(
      "keeps recipients %s before it arrives and restores the rest",
      async (change) => {
        const opened = base_props({ reply_from_address: "me@astermail.org" });
        const props = addressed_props(opened);

        await render_hook(opened);
        await act(async () => {
          if (change === "added") {
            latest!.dispatch_recipients({
              type: "ADD",
              field: "to",
              email: "bob@example.com",
            });
          } else {
            latest!.set_inputs((prev) => ({ ...prev, to: "bob@example.com" }));
          }
        });

        const recipients = latest!.recipients;
        const inputs = latest!.inputs;
        const element = document.createElement("div");

        Object.assign(latest!.message_editor_ref, { current: element });
        await finish_loading(props);

        expect(latest!.recipients).toEqual(recipients);
        expect(latest!.inputs).toEqual(inputs);
        expect(latest!.selected_sender?.email).toBe("other@astermail.org");
        expect(element.textContent).toBe("See you");
        expect(latest!.draft_id).toBe("draft_late");
        expect(latest!.attachments.map((file) => file.id)).toEqual(["file_1"]);
        expect(latest!.expiry_password).toBe("swordfish");
        expect(latest!.expires_at?.toISOString()).toBe(
          "2099-01-01T10:00:00.000Z",
        );
      },
    );

    it("keeps a sender chosen before it arrives", async () => {
      const opened = base_props({ reply_from_address: "me@astermail.org" });
      const props = addressed_props(opened);

      await render_hook(opened);
      await act(async () =>
        latest!.set_selected_sender(
          sender("alias_me", "me@astermail.org") as Parameters<
            HookResult["set_selected_sender"]
          >[0],
        ),
      );
      await finish_loading(props);

      expect(latest!.draft_id).toBe("draft_late");
      expect(latest!.selected_sender?.email).toBe("me@astermail.org");
    });

    it("takes no recipients or sender from a draft it does not open", async () => {
      const opened = base_props({ reply_from_address: "me@astermail.org" });
      const props = addressed_props(opened);

      await render_hook(opened);
      await edit_subject("Dinner");
      await advance(1_600);
      await finish_loading(props);

      expect(latest!.draft_id).toBe("draft_own");
      expect(latest!.recipients).toEqual({
        to: ["sam@example.com"],
        cc: [],
        bcc: [],
      });
      expect(latest!.selected_sender?.email).toBe("me@astermail.org");
    });

    it("gives an untouched reply the recipients and sender it saved", async () => {
      const opened = base_props({ reply_from_address: "me@astermail.org" });
      const props = addressed_props(opened);

      await render_hook(opened);
      await finish_loading(props);

      expect(latest!.recipients).toEqual({
        to: ["carol@example.com"],
        cc: ["dana@example.com"],
        bcc: ["archive@example.com"],
      });
      expect(latest!.selected_sender?.email).toBe("other@astermail.org");
    });

    it("keeps edited recipients when sender aliases finish loading", async () => {
      const opened = base_props({
        reply_all: true,
        original_to: ["team@astermail.org", "dana@example.com"],
      });

      await render_hook(opened);
      await act(async () => {
        latest!.dispatch_recipients({
          type: "ADD",
          field: "to",
          email: "bob@example.com",
        });
      });

      expect(latest!.recipients.to).toContain("team@astermail.org");

      mocks.sender_state.options = [sender("alias_team", "team@astermail.org")];
      await render_hook({ ...opened });

      expect(latest!.recipients.to).toContain("dana@example.com");
      expect(latest!.recipients.to).toContain("bob@example.com");
    });
  });

  it("leaves the subject to the default when the user does not edit it", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(base_props());
    await type_reply("<p>See you</p>");

    expect(latest!.subject_value).toBe("mail.reply_subject_prefix Plans");
    expect(latest!.is_editing_subject).toBe(false);
    expect(latest!.subject_override).toBeNull();

    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_reply.mock.calls[0][0]).not.toHaveProperty("subject");
  });

  it("sends an edited subject in the same thread and keeps it for undo", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(
      base_props({ original_rfc_message_id: "<original@example.com>" }),
    );
    await type_reply("<p>See you</p>");
    await edit_subject("Dinner");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_reply.mock.calls[0][0]).toMatchObject({
      subject: "Dinner",
      thread_token: "thread_1",
      in_reply_to: "<original@example.com>",
    });
    expect(store_pending_send_payload).toHaveBeenLastCalledWith(
      "queue_1",
      expect.objectContaining({ subject: "Dinner" }),
    );
    expect(mocks.undo_add).toHaveBeenLastCalledWith(
      expect.objectContaining({ subject: "Dinner" }),
    );
  });

  it("returns to the original subject after a reset", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(base_props());
    await type_reply("<p>See you</p>");
    await edit_subject("Dinner");
    await act(async () => latest!.reset_subject());

    expect(latest!.subject_value).toBe("mail.reply_subject_prefix Plans");
    expect(latest!.is_editing_subject).toBe(true);

    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_reply.mock.calls[0][0]).not.toHaveProperty("subject");
  });

  it("keeps an edited subject when switching to reply all", async () => {
    const props = base_props();

    await render_hook(props);
    await edit_subject("Dinner");
    await render_hook({ ...props, reply_all: true });

    expect(latest!.reply_subject).toBe("Dinner");
  });

  it("starts the next reply with its own subject", async () => {
    await render_hook(base_props());
    await edit_subject("Dinner");
    await render_hook(
      base_props({ original_email_id: "email_2", original_subject: "Rent" }),
    );

    expect(latest!.subject_value).toBe("mail.reply_subject_prefix Rent");
    expect(latest!.is_editing_subject).toBe(false);
  });

  it("autosaves a subject change on its own", async () => {
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_s", version: 1 },
    });
    await render_hook(base_props());
    await edit_subject("Dinner");
    await advance(1_600);

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(mocks.create_draft.mock.calls[0][0].subject).toBe("Dinner");

    await advance(5_000);
    expect(mocks.update_draft).not.toHaveBeenCalled();
  });

  it("saves the original subject again after a reset", async () => {
    mocks.update_draft.mockResolvedValue({
      data: { id: "draft_bcc", version: 2 },
    });
    await render_hook(saved_subject_props("Dinner"));
    await type_reply("<p>See you</p>");
    await advance(1_600);
    mocks.update_draft.mockClear();
    await act(async () => latest!.reset_subject());
    await advance(1_600);

    expect(mocks.update_draft).toHaveBeenCalledTimes(1);
    expect(mocks.update_draft.mock.calls[0][1].subject).toBe(
      "mail.reply_subject_prefix Plans",
    );
  });

  it("saves an edited subject when the composer closes", async () => {
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_s", version: 1 },
    });
    const props = base_props();

    await render_hook(props);
    await edit_subject("Dinner");
    await render_hook({ ...props, is_open: false });
    await advance(0);

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(mocks.create_draft.mock.calls[0][0].subject).toBe("Dinner");
  });

  it.each(["Plans", "Dinner", ""])(
    "reopens a draft with its saved subject %j",
    async (subject) => {
      mocks.send_reply.mockResolvedValue(queued_send_result());
      await render_hook(saved_subject_props(subject));
      await advance(100);

      expect(latest!.subject_value).toBe(subject);
      expect(latest!.is_editing_subject).toBe(true);

      await type_reply("<p>See you</p>");
      await act(async () => {
        await latest!.handle_send();
      });

      expect(mocks.send_reply.mock.calls[0][0].subject).toBe(subject);
    },
  );

  it("schedules a reply with the edited subject", async () => {
    const { create_scheduled_email } = await import("@/services/api/scheduled");
    vi.mocked(create_scheduled_email).mockResolvedValue({
      data: { id: "scheduled_subject" },
    } as never);
    await render_hook(base_props());
    await type_reply("<p>See you</p>");
    await edit_subject("Dinner");
    await act(async () => {
      latest!.set_scheduled_time(new Date("2027-01-01T10:00:00.000Z"));
    });
    await act(async () => {
      await latest!.handle_scheduled_send();
    });

    expect(create_scheduled_email).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.objectContaining({ subject: "Dinner", thread_id: "thread_1" }),
      expect.anything(),
    );
  });

  it("sends the edited subject from a connected account", async () => {
    const external = {
      id: "external_1",
      email: "me@elsewhere.example",
      type: "external",
      is_enabled: true,
      address_hash: "hash_1",
    };

    mocks.sender_state.options = [external];
    mocks.sender_state.resolved = { option: external };
    mocks.send_via_external_account.mockResolvedValue({ data: {} });
    await render_hook(base_props());
    await type_reply("<p>See you</p>");
    await edit_subject("Dinner");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_via_external_account.mock.calls[0]).toContain("Dinner");
  });

  it("keeps the edited subject in the draft of a failed reply", async () => {
    const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);

    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_f", version: 1 },
    });
    await render_hook(base_props());
    await type_reply("<p>See you</p>");
    await edit_subject("Dinner");
    mocks.create_draft.mockClear();
    await act(async () => {
      await latest!.handle_send();
    });
    online.mockRestore();

    expect(mocks.create_draft).toHaveBeenCalled();
    expect(mocks.create_draft.mock.calls.at(-1)![0].subject).toBe("Dinner");
  });

  describe("reply draft recipients", () => {
    beforeEach(() => {
      mocks.create_draft.mockResolvedValue({
        data: { id: "draft_1", version: 1 },
      });
      mocks.send_reply.mockResolvedValue(queued_send_result());
    });

    async function reopen(props: UseReplyModalProps) {
      const saved = vi.mocked(props.on_draft_saved!).mock.calls[0][0];

      await render_hook({ ...props, is_open: false });
      await render_hook({ ...props, existing_draft: saved });
      await attach_editor();
    }

    async function add_lee() {
      await act(async () => {
        latest!.dispatch_recipients({
          type: "ADD",
          field: "to",
          email: "lee@example.com",
        });
      });
    }

    it.each(["before", "after"])(
      "sends only to the replacement added %s autosave",
      async (when) => {
        const props = base_props();

        await render_hook(props);
        expect(latest!.recipients.to).toEqual(["sam@example.com"]);
        await type_reply("<p>See you</p>");
        await act(async () => {
          latest!.dispatch_recipients({
            type: "REMOVE",
            field: "to",
            email: "sam@example.com",
          });
        });
        if (when === "before") await add_lee();
        await advance(1_600);

        const saved_to = when === "before" ? ["lee@example.com"] : [];

        expect(mocks.create_draft.mock.calls[0][0].to_recipients).toEqual(
          saved_to,
        );
        await reopen(props);
        expect(latest!.recipients.to).toEqual(saved_to);
        if (when === "after") await add_lee();
        await act(async () => {
          await latest!.handle_send();
        });
        expect(mocks.send_reply.mock.calls[0][0].to_recipients).toEqual([
          "lee@example.com",
        ]);
        expect(mocks.undo_add.mock.calls[0][0].to).toEqual(["lee@example.com"]);
      },
    );

    it("keeps cleared To, Cc and Bcc when reopening Reply All", async () => {
      const props = base_props({
        reply_all: true,
        original_cc: ["dana@example.com"],
      });

      await render_hook(props);
      expect(latest!.recipients.to).toEqual(["sam@example.com"]);
      expect(latest!.recipients.cc).toEqual(["dana@example.com"]);
      await type_reply("<p>See you</p>");
      await act(async () => {
        latest!.dispatch_recipients({
          type: "ADD",
          field: "bcc",
          email: "archive@example.com",
        });
      });
      await act(async () => {
        for (const field of ["to", "cc", "bcc"] as const) {
          latest!.dispatch_recipients({ type: "REMOVE_LAST", field });
        }
      });
      await advance(1_600);
      expect(mocks.create_draft.mock.calls[0][0]).toMatchObject({
        to_recipients: [],
        cc_recipients: [],
        bcc_recipients: [],
      });
      await reopen(props);
      expect(latest!.recipients).toEqual({ to: [], cc: [], bcc: [] });
    });

    it("restores saved Cc and Bcc even when To is empty", async () => {
      const props = bcc_draft_props();

      props.existing_draft!.content.to_recipients = [];
      props.existing_draft!.content.cc_recipients = ["dana@example.com"];
      await render_hook(props);
      expect(latest!.recipients).toEqual({
        to: [],
        cc: ["dana@example.com"],
        bcc: ["archive@example.com"],
      });
    });
  });

  it("preserves saved Bcc recipients when editing a reply from the thread", async () => {
    mocks.update_draft.mockResolvedValue({
      data: { id: "draft_bcc", version: 2 },
    });
    await render_hook(bcc_draft_props());
    await type_reply("<p>See you on Friday</p>");
    await advance(1_600);

    expect(mocks.update_draft.mock.calls[0][1].bcc_recipients).toEqual([
      "archive@example.com",
    ]);
    expect(latest!.recipients.bcc).toEqual(["archive@example.com"]);
    expect(latest!.show_bcc).toBe(true);
  });

  it("saves Bcc recipient changes even when the reply body is unchanged", async () => {
    mocks.update_draft.mockResolvedValue({
      data: { id: "draft_bcc", version: 2 },
    });
    await render_hook(bcc_draft_props());
    await type_reply("<p>See you</p>");
    await advance(1_600);
    mocks.update_draft.mockClear();

    await act(async () => {
      latest!.dispatch_recipients({ type: "SET", field: "bcc", emails: [] });
    });
    await advance(1_600);

    expect(mocks.update_draft).toHaveBeenCalledTimes(1);
    expect(mocks.update_draft.mock.calls[0][1].bcc_recipients).toEqual([]);
  });

  it("carries saved Bcc recipients through sending and undo", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(bcc_draft_props());
    await type_reply("<p>See you on Friday</p>");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_reply.mock.calls[0][0].bcc_recipients).toEqual([
      "archive@example.com",
    ]);
    expect(mocks.undo_add).toHaveBeenCalledWith(
      expect.objectContaining({
        bcc: ["archive@example.com"],
      }),
    );
  });

  it("does not carry Bcc from a closed draft into a new reply", async () => {
    const props = bcc_draft_props();
    await render_hook(props);
    expect(latest!.recipients.bcc).toEqual(["archive@example.com"]);
    await render_hook({ ...props, is_open: false });
    await render_hook(base_props({ original_email_id: "email_2" }));
    expect(latest!.recipients.bcc).toEqual([]);
    expect(latest!.show_bcc).toBe(false);
  });

  it("keeps a draft's Bcc when sender aliases finish loading", async () => {
    const props = bcc_draft_props();
    await render_hook(props);
    mocks.sender_state.options = [
      {
        id: "alias",
        email: "alias@astermail.org",
        type: "alias",
        is_enabled: true,
      },
    ];
    await render_hook(props);
    expect(latest!.recipients.bcc).toEqual(["archive@example.com"]);
  });

  it("preserves Bcc when scheduling a saved reply", async () => {
    const { create_scheduled_email } = await import("@/services/api/scheduled");
    vi.mocked(create_scheduled_email).mockResolvedValue({
      data: { id: "scheduled_bcc" },
    } as never);
    await render_hook(bcc_draft_props());
    await type_reply("<p>See you on Friday</p>");
    await act(async () => {
      latest!.set_scheduled_time(new Date("2027-01-01T10:00:00.000Z"));
    });
    await act(async () => {
      await latest!.handle_scheduled_send();
    });
    expect(create_scheduled_email).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.objectContaining({ bcc_recipients: ["archive@example.com"] }),
      expect.anything(),
    );
  });

  it("keeps an open Bcc field when the first saved draft comes back", async () => {
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_new", version: 1 },
    });
    const props = base_props();

    await render_hook(props);
    await act(async () => {
      latest!.set_show_bcc(true);
    });
    await type_reply("<p>See you on Friday</p>");
    await advance(1_600);

    const saved = vi.mocked(props.on_draft_saved).mock.calls[0][0];

    await act(async () => {
      latest!.set_inputs((prev) => ({ ...prev, bcc: "archive@exam" }));
    });
    await render_hook({
      ...props,
      existing_draft: { ...saved, reply_to_id: "email_1" },
    });

    expect(latest!.show_bcc).toBe(true);
    expect(latest!.inputs.bcc).toBe("archive@exam");
    expect(latest!.recipients.to).toEqual(["sam@example.com"]);
  });

  it("deletes a draft whose create lands after the send", async () => {
    const create = deferred<unknown>();

    mocks.create_draft.mockReturnValue(create.promise);
    mocks.send_reply.mockResolvedValue(queued_send_result());
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    await advance(1_600);

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);

    await act(async () => {
      await latest!.handle_send();
    });

    await act(async () => {
      create.resolve({ data: { id: "late_draft", version: 1 } });
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(mocks.delete_thread_draft).toHaveBeenCalledWith(
      "late_draft",
      "thread_1",
    );
    expect(props.on_draft_saved).not.toHaveBeenCalled();
    expect(latest!.draft_id).toBeNull();
  });

  it("waits for an in-flight draft update before deleting the draft", async () => {
    const update = deferred<unknown>();

    mocks.update_draft.mockReturnValue(update.promise);
    mocks.send_reply.mockResolvedValue(queued_send_result());
    const props = base_props({
      existing_draft: {
        id: "draft_1",
        version: 1,
        reply_to_id: "email_1",
        content: {
          to_recipients: ["sam@example.com"],
          cc_recipients: [],
          bcc_recipients: [],
          subject: "Re: Plans",
          message: "<p>See you</p>",
        },
      },
    });

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    await advance(1_600);

    expect(mocks.update_draft).toHaveBeenCalledTimes(1);

    await act(async () => {
      await latest!.handle_send();
    });
    await advance(0);

    expect(mocks.delete_thread_draft).not.toHaveBeenCalled();

    await act(async () => {
      update.resolve({ data: { id: "draft_1", version: 2 } });
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(mocks.delete_thread_draft).toHaveBeenCalledTimes(1);
    expect(mocks.delete_thread_draft).toHaveBeenCalledWith(
      "draft_1",
      "thread_1",
    );
    expect(props.on_draft_saved).not.toHaveBeenCalled();
  });

  it("creates a new draft when the saved draft no longer exists", async () => {
    mocks.update_draft.mockResolvedValue({
      error: "missing",
      code: "NOT_FOUND",
    });
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_2", version: 1 },
    });
    const props = base_props({
      existing_draft: {
        id: "draft_1",
        version: 3,
        reply_to_id: "email_1",
        content: {
          to_recipients: ["sam@example.com"],
          cc_recipients: [],
          bcc_recipients: [],
          subject: "Re: Plans",
          message: "<p>See you</p>",
        },
      },
    });

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    await advance(1_600);

    expect(mocks.update_draft).toHaveBeenCalledTimes(1);
    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(latest!.draft_id).toBe("draft_2");
    expect(find_draft_replacement("draft_1")).toBe("draft_2");
    expect(latest!.draft_status).toBe("saved");
    expect(props.on_draft_saved).toHaveBeenCalledWith(
      expect.objectContaining({ id: "draft_2", version: 1 }),
    );
  });

  const missing_draft_props = (id: string) => {
    const props = bcc_draft_props();

    props.existing_draft!.id = id;

    return props;
  };

  it("records the replacement when recreating a missing draft fails once", async () => {
    mocks.update_draft.mockResolvedValue({
      error: "missing",
      code: "NOT_FOUND",
    });
    mocks.create_draft
      .mockResolvedValueOnce({ error: "offline" })
      .mockResolvedValue({ data: { id: "draft_retry_new", version: 1 } });

    await render_hook(missing_draft_props("draft_retry_old"));
    await type_reply("<p>See you on Friday</p>");
    await advance(1_600);

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(find_draft_replacement("draft_retry_old")).toBeUndefined();

    await type_reply("<p>See you on Friday at 10</p>");
    await advance(1_600);

    expect(mocks.create_draft).toHaveBeenCalledTimes(2);
    expect(latest!.draft_id).toBe("draft_retry_new");
    expect(find_draft_replacement("draft_retry_old")).toBe("draft_retry_new");
  });

  it("does not link a missing draft to a reply in another thread", async () => {
    mocks.update_draft.mockResolvedValue({
      error: "missing",
      code: "NOT_FOUND",
    });
    mocks.create_draft
      .mockResolvedValueOnce({ error: "offline" })
      .mockResolvedValue({ data: { id: "draft_other", version: 1 } });

    await render_hook(missing_draft_props("draft_left"));
    await type_reply("<p>See you on Friday</p>");
    await advance(1_600);

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);

    await render_hook(
      base_props({ original_email_id: "email_2", thread_token: "thread_2" }),
    );
    await type_reply("<p>Rent is paid</p>");
    await advance(1_600);

    expect(latest!.draft_id).toBe("draft_other");
    expect(find_draft_replacement("draft_left")).toBeUndefined();
  });

  it("saves a new draft when the stored one changed elsewhere", async () => {
    mocks.update_draft.mockResolvedValue({
      error: "conflict",
      code: "CONFLICT",
    });
    mocks.get_draft.mockResolvedValue({
      data: {
        id: "draft_1",
        version: 5,
        content: {
          to_recipients: ["sam@example.com"],
          cc_recipients: [],
          bcc_recipients: [],
          subject: "Re: Plans",
          message: "<p>From the other device</p>",
        },
      },
    });
    mocks.create_draft.mockResolvedValue({
      data: { id: "copy_1", version: 1 },
    });
    const props = base_props({
      existing_draft: {
        id: "draft_1",
        version: 3,
        reply_to_id: "email_1",
        content: {
          to_recipients: ["sam@example.com"],
          cc_recipients: [],
          bcc_recipients: [],
          subject: "Re: Plans",
          message: "<p>See you</p>",
        },
      },
    });

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    await advance(1_600);
    await act(async () => {
      await vi.waitFor(() =>
        expect(mocks.create_draft).toHaveBeenCalledTimes(1),
      );
    });

    expect(mocks.update_draft).toHaveBeenCalledTimes(1);
    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(latest!.draft_id).toBe("copy_1");
    expect(latest!.draft_status).toBe("saved");
  });

  it("does not autosave while a send is in flight", async () => {
    const send = deferred<unknown>();

    mocks.send_reply.mockReturnValue(send.promise);
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    await advance(500);

    let sending: Promise<void> = Promise.resolve();

    await act(async () => {
      sending = latest!.handle_send();
    });
    await advance(5_000);

    expect(mocks.create_draft).not.toHaveBeenCalled();

    await act(async () => {
      send.resolve(queued_send_result());
      await sending;
    });
    await advance(5_000);

    expect(mocks.create_draft).not.toHaveBeenCalled();
    expect(mocks.update_draft).not.toHaveBeenCalled();
  });

  it("does not save a draft when the composer closes after an external send", async () => {
    const external = {
      id: "external_1",
      email: "me@elsewhere.example",
      type: "external",
      is_enabled: true,
      address_hash: "hash_1",
    };

    mocks.sender_state.options = [external];
    mocks.sender_state.resolved = { option: external };
    mocks.send_via_external_account.mockResolvedValue({ data: {} });
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");

    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_via_external_account).toHaveBeenCalledTimes(1);
    expect(props.on_close).toHaveBeenCalled();

    await render_hook({ ...props, is_open: false });
    await advance(5_000);

    expect(mocks.create_draft).not.toHaveBeenCalled();
    expect(mocks.update_draft).not.toHaveBeenCalled();
  });
  it("sends a pasted image from a connected account as an inline part", async () => {
    const external = {
      id: "external_1",
      email: "me@elsewhere.example",
      type: "external",
      is_enabled: true,
      address_hash: "hash_1",
    };

    mocks.sender_state.options = [external];
    mocks.sender_state.resolved = { option: external };
    mocks.send_via_external_account.mockResolvedValue({ data: {} });

    await render_hook(base_props());
    await type_reply('<p>Look</p><img src="data:image/png;base64,AQID">');

    await act(async () => {
      await latest!.handle_send();
    });

    expect(mocks.send_via_external_account).toHaveBeenCalledTimes(1);
    const call = mocks.send_via_external_account.mock.calls[0];
    const body = call[5] as string;
    const attachments = call[6] as {
      content_id?: string;
      is_inline?: boolean;
    }[];

    expect(body).not.toContain("data:image");
    expect(attachments).toHaveLength(1);
    expect(attachments[0].is_inline).toBe(true);
    expect(body).toContain(`cid:${attachments[0].content_id}`);
  });

  it("sends visible text after switching a formatted reply to plain text", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(base_props());
    const element = document.createElement("div");

    element.innerHTML = "<b>Meet at 10</b>";
    Object.assign(latest!.message_editor_ref, { current: element });
    await type_reply(element.innerHTML);
    await act(async () => latest!.toggle_plain_text_mode());

    expect(latest!.reply_message).toBe("Meet at 10");
    expect(element.querySelector("b")).toBeNull();
    await act(async () => {
      await latest!.handle_send();
    });
    expect(mocks.send_reply.mock.calls[0][0].message).toContain("Meet at 10");
    expect(mocks.send_reply.mock.calls[0][0].message).not.toContain(
      "&lt;b&gt;",
    );
  });

  it("leaves the quote out when the source of the original is not known", async () => {
    clear_quote_basis();
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(base_props());
    await type_reply("Sounds good");

    expect(latest!.quote_withheld).toBe(true);
    await act(async () => {
      await latest!.handle_send();
    });
    expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    expect(mocks.send_reply.mock.calls[0][0].message).not.toContain(
      "older text",
    );
  });

  async function settle_original() {
    await act(async () => {
      await vi.dynamicImportSettled();
    });
  }

  it("quotes a message once it is confirmed", async () => {
    clear_quote_basis();
    record_plain_quote_basis("email_1", "unauthenticated");
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(base_props());
    await type_reply("Sounds good");
    expect(latest!.quote_withheld).toBe(true);

    await act(async () => record_plain_quote_basis("email_1", "open"));
    expect(latest!.quote_withheld).toBe(false);
    expect(latest!.include_quoted).toBe(true);
    await act(async () => {
      await latest!.handle_send();
    });
    expect(mocks.send_reply.mock.calls[0][0].message).toContain("older text");
  });

  it("keeps text the person added when the message is confirmed", async () => {
    clear_quote_basis();
    record_plain_quote_basis("email_1", "unauthenticated");
    await render_hook(base_props());
    await act(async () => latest!.set_include_quoted(true));
    expect(latest!.include_quoted).toBe(true);

    await act(async () => record_plain_quote_basis("email_1", "open"));
    expect(latest!.include_quoted).toBe(true);
    expect(latest!.quote_withheld).toBe(false);
  });

  it("never quotes the placeholder of a message that did not open", async () => {
    clear_quote_basis();
    record_plain_quote_basis("email_1", "unread");
    open_stored_message.mockReset();
    open_stored_message.mockResolvedValue(null);
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(base_props({ original_body: RATCHET_PENDING_SENTINEL }));
    await settle_original();
    await type_reply("Sounds good");
    expect(latest!.quote_unavailable).toBe(true);
    await act(async () => latest!.set_include_quoted(true));
    expect(latest!.include_quoted).toBe(false);

    await act(async () => {
      await latest!.handle_send();
    });
    expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    expect(mocks.send_reply.mock.calls[0][0].message).not.toContain(
      "ASTER_RATCHET_PENDING",
    );
  });

  it("loads the original once the message opens", async () => {
    clear_quote_basis();
    record_plain_quote_basis("email_1", "unread");
    open_stored_message.mockReset();
    open_stored_message.mockResolvedValue(null);
    await render_hook(base_props({ original_body: RATCHET_PENDING_SENTINEL }));
    await settle_original();
    expect(latest!.quote_unavailable).toBe(true);

    open_stored_message.mockResolvedValue({
      item: {},
      envelope: { body_text: "opened later" },
    });
    await act(async () => record_plain_quote_basis("email_1", "open"));
    await settle_original();
    expect(latest!.quote_unavailable).toBe(false);
    expect(latest!.include_quoted).toBe(true);
    expect(latest!.original_body).toBe("opened later");
  });

  it("quotes an encrypted message only while its signer is the one recipient", async () => {
    clear_quote_basis();
    record_quote_basis("email_1", {
      kind: "pgp",
      signed_by: "sam@example.com",
    });
    const release = mark_body_shown("email_1");

    await render_hook(base_props());
    expect(latest!.include_quoted).toBe(true);
    await act(async () => {
      latest!.dispatch_recipients({
        type: "SET",
        field: "cc",
        emails: ["later@example.com"],
      });
    });
    expect(latest!.include_quoted).toBe(false);
    expect(latest!.quote_withheld).toBe(true);
    await act(async () => latest!.set_include_quoted(true));
    expect(latest!.include_quoted).toBe(true);
    release();
  });

  it.each([
    [
      "formatted",
      '<p>My reply</p><div class="aster_quote"><blockquote class="aster_quote_body"><p>older text</p></blockquote></div>',
      false,
    ],
    ["plain", "My reply<br><br>&gt; older text", true],
  ])(
    "asks again for a reopened %s reply whose quote has no header",
    async (_kind, message, is_plain_text) => {
      clear_quote_basis();
      record_quote_basis("email_1", { kind: "unproven" });
      mocks.send_reply.mockResolvedValue(queued_send_result());
      await render_hook(
        base_props({
          existing_draft: {
            id: "draft_1",
            version: 1,
            reply_to_id: "email_1",
            content: {
              to_recipients: ["sam@example.com"],
              cc_recipients: [],
              bcc_recipients: [],
              subject: "Re: Plans",
              message,
              is_plain_text,
            },
          },
        }),
      );
      const element = document.createElement("div");

      element.innerText = "";
      Object.assign(latest!.message_editor_ref, { current: element });
      await advance(0);

      expect(latest!.quote_inlined).toBe(true);
      expect(latest!.quote_withheld).toBe(false);
      expect(latest!.quote_needs_confirmation).toBe(true);

      await act(async () => latest!.confirm_quote());
      expect(latest!.quote_needs_confirmation).toBe(false);
      await act(async () => {
        latest!.dispatch_recipients({
          type: "SET",
          field: "cc",
          emails: ["later@example.com"],
        });
      });
      expect(latest!.quote_needs_confirmation).toBe(true);
      await act(async () => {
        await latest!.handle_send();
      });
      expect(mocks.send_reply).not.toHaveBeenCalled();
    },
  );

  const wrapped_quote = (text: string) =>
    `<p>My reply</p><div class="aster_quote"><blockquote class="aster_quote_body"><p>${text}</p></blockquote></div>`;

  async function attach_editor() {
    const element = document.createElement("div");

    element.innerText = "";
    Object.assign(latest!.message_editor_ref, { current: element });
    await advance(0);
  }

  async function add_later_recipient() {
    await act(async () => {
      latest!.dispatch_recipients({
        type: "SET",
        field: "cc",
        emails: ["later@example.com"],
      });
    });
  }

  function reopened_props(message: string, reply_to_id?: string) {
    return base_props({
      existing_draft: {
        id: "draft_1",
        version: 1,
        reply_to_id,
        content: {
          to_recipients: ["sam@example.com"],
          cc_recipients: [],
          bcc_recipients: [],
          subject: "Re: Plans",
          message,
        },
      },
    });
  }

  it("keeps a saved reply with the message it answers when it is reopened", async () => {
    clear_quote_basis();
    record_quote_basis("email_1", { kind: "open" });
    record_quote_basis("email_2", { kind: "unproven" });
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_1", version: 1 },
    });
    mocks.send_reply.mockResolvedValue(queued_send_result());

    const props = base_props({
      original_email_id: "email_2",
      original_body: "<p>words of the second message</p>",
    });

    await render_hook(props);
    await attach_editor();
    await act(async () => latest!.set_include_quoted(true));
    await act(async () => latest!.inline_quoted_text());
    await advance(1_600);

    expect(props.on_draft_saved).toHaveBeenCalledWith(
      expect.objectContaining({ id: "draft_1", reply_to_id: "email_2" }),
    );
    const saved = vi.mocked(props.on_draft_saved!).mock.calls.at(-1)![0];

    expect(saved.content.message).toContain("words of the second message");
    await act(async () => root!.unmount());
    root = createRoot(container!);
    await render_hook({ ...props, existing_draft: saved });
    await attach_editor();
    await add_later_recipient();

    expect(latest!.quote_inlined).toBe(true);
    expect(latest!.quote_needs_confirmation).toBe(true);
    await act(async () => {
      await latest!.handle_send();
    });
    expect(mocks.send_reply).not.toHaveBeenCalled();
  });

  it.each([
    ["is saved under another message", "email_1"],
    ["names no message", undefined],
  ])("asks when a reopened quote %s", async (_kind, reply_to_id) => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(
      reopened_props(wrapped_quote("words of the second message"), reply_to_id),
    );
    await attach_editor();

    expect(latest!.quote_needs_confirmation).toBe(true);
    await act(async () => {
      await latest!.handle_send();
    });
    expect(mocks.send_reply).not.toHaveBeenCalled();

    await act(async () => latest!.confirm_quote());
    expect(latest!.quote_needs_confirmation).toBe(false);
    await add_later_recipient();
    expect(latest!.quote_needs_confirmation).toBe(true);
  });

  it("does not ask when a reopened quote belongs to its message", async () => {
    await render_hook(reopened_props(wrapped_quote("older text"), "email_1"));
    await attach_editor();
    await add_later_recipient();

    expect(latest!.quote_inlined).toBe(true);
    expect(latest!.quote_needs_confirmation).toBe(false);
  });

  it("does not ask when the reply is written between the quoted lines", async () => {
    await render_hook(
      reopened_props(
        '<div class="aster_quote"><div class="aster_quote_attr">mail.reply_quote_header</div><blockquote class="aster_quote_body"><p>older text</p><p>Friday works for me</p></blockquote></div>',
        "email_1",
      ),
    );
    await attach_editor();

    expect(latest!.quote_inlined).toBe(true);
    expect(latest!.quote_needs_confirmation).toBe(false);
  });

  it("sends a plain text reply with the original quoted as text", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(
      base_props({ original_body: "<p>older <b>text</b></p><p>more</p>" }),
    );
    const element = document.createElement("div");

    Object.assign(latest!.message_editor_ref, { current: element });
    await act(async () => latest!.toggle_plain_text_mode());
    element.textContent = "Sounds good";
    await type_reply(element.innerText);
    await act(async () => {
      await latest!.handle_send();
    });

    const params = mocks.send_reply.mock.calls[0][0];

    expect(params.is_plain_text).toBe(true);
    expect(params.message).toContain("&gt; older text<br>&gt; more");
    expect(params.message).not.toContain("<blockquote");
    expect(params.message).not.toContain("<b>");
  });

  it("stores a plain reply's undo copy as plain text with the quote", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    vi.mocked(store_pending_send_payload).mockClear();
    await render_hook(
      base_props({ original_body: "<p>older <b>text</b></p><p>more</p>" }),
    );
    const element = document.createElement("div");
    const typed = 'Use <project> & "quotes"\n\n  indented\tline';

    Object.assign(latest!.message_editor_ref, { current: element });
    await act(async () => latest!.toggle_plain_text_mode());
    element.textContent = typed;
    await type_reply(typed);
    await act(async () => {
      await latest!.handle_send();
    });

    const payload = vi.mocked(store_pending_send_payload).mock.calls[0][1];
    const restored = escaped_html_to_plain_text(payload.body);

    expect(payload.is_plain_text).toBe(true);
    expect(payload.restore_verbatim).toBe(true);
    expect(payload.body).not.toContain("<div");
    expect(restored).toBe(
      `${typed}\n\nmail.reply_quote_header\n\n> older text\n> more`,
    );
  });

  it("keeps the html quote and no plain flag for a rich reply", async () => {
    mocks.send_reply.mockResolvedValue(queued_send_result());
    await render_hook(base_props());
    await type_reply("Sounds good");
    await act(async () => {
      await latest!.handle_send();
    });

    const params = mocks.send_reply.mock.calls[0][0];

    expect(params.is_plain_text).toBeFalsy();
    expect(params.message).toContain("<blockquote");
  });

  it("keeps literal markup and line breaks when switching back to rich text", async () => {
    await render_hook(base_props());
    const element = document.createElement("div");

    Object.assign(latest!.message_editor_ref, { current: element });
    await act(async () => latest!.toggle_plain_text_mode());
    element.textContent = "Use <project> & check\nThen restart.";
    await type_reply(element.innerText);
    await act(async () => latest!.toggle_plain_text_mode());

    expect(latest!.is_plain_text_mode).toBe(false);
    expect(latest!.reply_message).toBe(
      "Use &lt;project&gt; &amp; check<br>Then restart.",
    );
    expect(element.querySelector("project")).toBeNull();
    expect(element.querySelectorAll("br")).toHaveLength(1);
  });

  it("selects the catch-all delivery address and preserves it in a draft", async () => {
    const primary = {
      id: "primary",
      email: "me@astermail.org",
      type: "primary",
      is_enabled: true,
    };
    const received = {
      id: "catch-all-d1-shopping",
      email: "shopping@my.example",
      type: "domain",
      is_enabled: true,
      is_catch_all: true,
    };

    mocks.sender_state.options = [primary, received];
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_1", version: 1 },
    });
    await render_hook(
      base_props({
        reply_from_address: received.email,
        original_to: ["deals@lists.example"],
      }),
    );
    expect(latest!.selected_sender?.email).toBe(received.email);
    await type_reply("<p>Thanks!</p>");
    await advance(1600);
    expect(mocks.create_draft.mock.calls[0][0].from_email).toBe(received.email);
  });

  it("keeps a saved address in To ahead of a catch-all delivery address", async () => {
    const primary = {
      id: "primary",
      email: "me@astermail.org",
      type: "primary",
      is_enabled: true,
    };
    const received = {
      id: "catch-all-d1-shopping",
      email: "shopping@my.example",
      type: "domain",
      is_enabled: true,
      is_catch_all: true,
    };

    mocks.sender_state.options = [primary, received];
    await render_hook(
      base_props({
        reply_from_address: received.email,
        original_to: [primary.email],
      }),
    );
    expect(latest!.selected_sender?.email).toBe(primary.email);
  });

  it.each([{ is_catch_all: true }, { is_catch_all: false }])(
    "keeps a reply refused after the undo window as a draft: %j",
    async ({ is_catch_all }) => {
      const { show_toast } = await import("@/components/toast/simple_toast");
      const sender = {
        id: is_catch_all ? "catch-all-d1-shopping" : "domain-a1",
        email: "shopping@my.example",
        type: "domain",
        is_enabled: true,
        address_hash: is_catch_all ? undefined : "hash_1",
        is_catch_all,
      };
      let fail: (error: string) => void = () => undefined;

      vi.mocked(show_toast).mockClear();
      mocks.sender_state.options = [sender];
      mocks.create_draft.mockResolvedValue({
        data: { id: "draft_2", version: 1 },
      });
      mocks.send_reply.mockImplementation(
        async (_params, callbacks: { on_error: (error: string) => void }) => {
          fail = callbacks.on_error;

          return queued_send_result();
        },
      );
      const props = base_props({ reply_from_address: sender.email });

      await render_hook(props);
      await type_reply("<p>Thanks!</p>");
      await act(async () => {
        await latest!.handle_send();
      });
      expect(props.on_close).toHaveBeenCalled();
      expect(mocks.send_reply.mock.calls[0][0]).toEqual(
        expect.objectContaining({
          sender_email: sender.email,
          sender_alias_hash: sender.address_hash,
        }),
      );
      expect(mocks.undo_add).toHaveBeenCalledWith(
        expect.objectContaining({ sender_email: sender.email }),
      );
      await act(async () => fail("Sender not allowed"));
      await advance(0);

      expect(mocks.create_draft).toHaveBeenCalledTimes(1);
      expect(mocks.create_draft.mock.calls[0][0]).toEqual(
        expect.objectContaining({
          from_email: sender.email,
          message: "<p>Thanks!</p>",
          to_recipients: ["sam@example.com"],
        }),
      );
      expect(mocks.create_draft.mock.calls[0].slice(2)).toEqual([
        "reply",
        "email_1",
        undefined,
        "thread_1",
        null,
      ]);
      expect(show_toast).toHaveBeenCalledWith(
        "Sender not allowed",
        "error",
        10000,
      );
      expect(show_toast).not.toHaveBeenCalledWith(
        "common.failed_to_save",
        "error",
      );
    },
  );

  async function send_and_capture_callbacks() {
    const callbacks: {
      on_complete?: (sent_id?: string) => void;
      on_error?: (error: string) => void;
    } = {};

    mocks.send_reply.mockImplementation(async (_params, given) => {
      Object.assign(callbacks, given);

      return queued_send_result();
    });
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>See you on Friday</p>");
    await act(async () => {
      await latest!.handle_send();
    });
    expect(props.on_close).toHaveBeenCalled();
    mocks.create_draft.mockClear();

    return callbacks;
  }

  it("puts a failed reply from the primary address back in its thread's drafts", async () => {
    const { show_toast } = await import("@/components/toast/simple_toast");

    vi.mocked(show_toast).mockClear();
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_2", version: 1 },
    });
    const callbacks = await send_and_capture_callbacks();

    await act(async () => callbacks.on_error!(""));
    await advance(0);

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(mocks.create_draft.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        message: "<p>See you on Friday</p>",
        subject: "mail.reply_subject_prefix Plans",
        to_recipients: ["sam@example.com"],
        cc_recipients: [],
      }),
    );
    expect(mocks.create_draft.mock.calls[0].slice(2)).toEqual([
      "reply",
      "email_1",
      undefined,
      "thread_1",
      null,
    ]);
    expect(show_toast).toHaveBeenCalledWith(
      "common.failed_to_send_reply",
      "error",
      10000,
    );
  });

  it("says so when a failed reply cannot be saved as a draft", async () => {
    const { show_toast } = await import("@/components/toast/simple_toast");

    vi.mocked(show_toast).mockClear();
    mocks.create_draft.mockResolvedValue({ error: "offline" });
    const callbacks = await send_and_capture_callbacks();

    await act(async () => callbacks.on_error!("Server unavailable"));
    await advance(0);

    expect(mocks.create_draft).toHaveBeenCalledTimes(1);
    expect(show_toast).toHaveBeenCalledWith("common.failed_to_save", "error");
  });

  it("does not create a draft when a queued reply sends", async () => {
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_2", version: 1 },
    });
    const callbacks = await send_and_capture_callbacks();

    await act(async () => callbacks.on_complete!("sent_1"));
    await advance(5_000);

    expect(mocks.create_draft).not.toHaveBeenCalled();
  });

  async function track_pending_replies() {
    const events = await import("@/hooks/mail_events");
    const store = await import("@/hooks/pending_reply_messages");

    store.reset_pending_reply_messages();
    vi.mocked(events.emit_thread_reply_optimistic).mockReset();
    vi.mocked(events.emit_thread_reply_optimistic).mockImplementation(
      (detail) => store.add_pending_reply_message(detail),
    );
    vi.mocked(events.emit_thread_reply_cancelled).mockReset();
    vi.mocked(events.emit_thread_reply_cancelled).mockImplementation((detail) =>
      store.remove_pending_reply_message(detail.optimistic_id),
    );

    return { events, store };
  }

  function last_reply_id(events: typeof import("@/hooks/mail_events")) {
    const calls = vi.mocked(events.emit_thread_reply_optimistic).mock.calls;

    return calls[calls.length - 1]?.[0].optimistic_id;
  }

  type SendCallbacks = {
    on_complete: (sent_id?: string) => void;
    on_cancel: () => void;
    on_error?: (error: string) => void;
    on_dispatch?: (thread_token: string | undefined) => void;
  };

  it("sends against the current reply target when the original message changed", async () => {
    const { events } = await track_pending_replies();
    const in_flight = deferred<ReturnType<typeof queued_send_result>>();

    mocks.send_reply.mockImplementation(
      async (_params: unknown, given: SendCallbacks) => {
        given.on_dispatch?.("thread_1");

        return in_flight.promise;
      },
    );

    await render_hook({ ...base_props(), reply_target_id: "email_2" });
    await type_reply("<p>Signed copy attached</p>");
    await act(async () => {
      void latest!.handle_send();
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(
      vi.mocked(events.emit_thread_reply_optimistic).mock.calls[0][0],
    ).toMatchObject({ original_email_id: "email_2" });
    expect(mocks.send_reply.mock.calls[0][0]).toMatchObject({
      original_email_id: "email_2",
    });

    await act(async () => {
      in_flight.resolve(queued_send_result());
      await vi.advanceTimersByTimeAsync(0);
    });
  });

  it("shows a reply in its thread while its attachments are still encrypting", async () => {
    const { events, store } = await track_pending_replies();
    const in_flight = deferred<ReturnType<typeof queued_send_result>>();

    mocks.send_reply.mockImplementation(
      async (_params: unknown, given: SendCallbacks) => {
        given.on_dispatch?.("thread_1");

        return in_flight.promise;
      },
    );
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>Signed copy attached</p>");
    await act(async () => {
      void latest!.handle_send();
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(events.emit_thread_reply_optimistic).toHaveBeenCalledTimes(1);
    expect(
      vi.mocked(events.emit_thread_reply_optimistic).mock.calls[0][0],
    ).toMatchObject({ thread_token: "thread_1", original_email_id: "email_1" });
    expect(props.on_close).toHaveBeenCalled();
    expect(store.get_pending_reply_status(last_reply_id(events))).toMatchObject(
      { phase: "sending" },
    );

    await act(async () => {
      in_flight.resolve(queued_send_result());
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(events.emit_thread_reply_optimistic).toHaveBeenCalledTimes(1);
    expect(mocks.undo_add.mock.calls[0][0]).toMatchObject({
      optimistic_id: last_reply_id(events),
      thread_token: "thread_1",
    });
  });

  it("keeps a reply that fails after you leave as failed, and sends it again on retry", async () => {
    const { events, store } = await track_pending_replies();

    mocks.create_draft.mockResolvedValue({ data: { id: "kept", version: 1 } });
    mocks.send_reply.mockImplementationOnce(
      async (_params: unknown, given: SendCallbacks) => {
        given.on_dispatch?.("thread_1");
        given.on_error?.("Server unavailable");

        return { success: false, error: "Server unavailable" };
      },
    );
    await render_hook(base_props());
    await type_reply("<p>Signed copy attached</p>");
    await act(async () => {
      await latest!.handle_send();
    });
    await advance(0);

    const reply_id = last_reply_id(events);

    expect(events.emit_thread_reply_cancelled).not.toHaveBeenCalled();
    expect(store.get_pending_reply_status(reply_id)).toMatchObject({
      phase: "failed",
      error: "Server unavailable",
      can_retry: true,
    });

    let retry_callbacks: SendCallbacks | null = null;

    mocks.send_reply.mockImplementationOnce(
      async (params: { thread_token?: string }, given: SendCallbacks) => {
        retry_callbacks = given;
        expect(params.thread_token).toBe("thread_1");
        given.on_dispatch?.("thread_1");

        return queued_send_result();
      },
    );
    await act(async () => {
      expect(store.retry_pending_reply(reply_id!)).toBe(true);
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(mocks.send_reply).toHaveBeenCalledTimes(2);
    expect(store.get_pending_reply_status(reply_id)).toMatchObject({
      phase: "sending",
    });
    expect(events.emit_thread_reply_optimistic).toHaveBeenCalledTimes(1);

    await act(async () => retry_callbacks!.on_complete("sent_1"));

    expect(events.emit_thread_reply_sent).toHaveBeenCalledWith(
      expect.objectContaining({ optimistic_id: reply_id }),
    );
  });

  it("keeps the padlock when a failed reply is sent again", async () => {
    const { events, store } = await track_pending_replies();

    mocks.create_draft.mockResolvedValue({ data: { id: "kept", version: 1 } });
    mocks.send_reply.mockImplementationOnce(
      async (_params: unknown, given: SendCallbacks) => {
        given.on_dispatch?.("thread_1");
        given.on_error?.("Server unavailable");

        return { success: false, error: "Server unavailable" };
      },
    );
    await render_hook(base_props());
    await type_reply("<p>Signed copy attached</p>");
    await act(async () => latest!.toggle_pgp());
    await act(async () => {
      await latest!.handle_send();
    });
    await advance(0);

    mocks.send_reply.mockResolvedValueOnce(queued_send_result());
    await act(async () => {
      expect(store.retry_pending_reply(last_reply_id(events)!)).toBe(true);
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(mocks.send_reply).toHaveBeenCalledTimes(2);
    expect(
      mocks.send_reply.mock.calls.map(([params]) => params.force_pgp),
    ).toEqual([true, true]);
  });

  it("holds a reply sent while offline and sends it when the connection returns", async () => {
    const { events, store } = await track_pending_replies();
    const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);

    mocks.send_reply.mockImplementation(
      async (_params: unknown, given: SendCallbacks) => {
        given.on_dispatch?.("thread_1");

        return queued_send_result();
      },
    );
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>Signed copy attached</p>");
    await act(async () => {
      await latest!.handle_send();
    });

    const reply_id = last_reply_id(events);

    expect(mocks.send_reply).not.toHaveBeenCalled();
    expect(props.on_close).toHaveBeenCalled();
    expect(store.get_pending_reply_status(reply_id)).toMatchObject({
      phase: "offline",
    });

    online.mockReturnValue(true);
    await act(async () => {
      window.dispatchEvent(new Event("online"));
      await vi.advanceTimersByTimeAsync(0);
    });
    online.mockRestore();

    expect(mocks.send_reply).toHaveBeenCalledTimes(1);
    expect(store.get_pending_reply_status(reply_id)).toMatchObject({
      phase: "sending",
    });
  });

  it("drops the thread copy and keeps the composer when you decline a send prompt", async () => {
    const { events, store } = await track_pending_replies();

    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_kept", version: 1 },
    });
    mocks.send_reply.mockImplementation(
      async (_params: unknown, given: SendCallbacks) => {
        given.on_cancel();

        return { success: false };
      },
    );
    const props = base_props();

    await render_hook(props);
    await type_reply("<p>Signed copy attached</p>");
    await act(async () => {
      await latest!.handle_send();
    });

    expect(events.emit_thread_reply_optimistic).not.toHaveBeenCalled();
    expect(props.on_close).not.toHaveBeenCalled();
    expect(store.get_pending_reply_entries("thread_1", "email_1")).toEqual([]);
  });

  it("schedules a catch-all reply with the literal From and no address hash", async () => {
    const { create_scheduled_email } = await import("@/services/api/scheduled");
    const sender = {
      id: "catch-all-d1-shopping",
      email: "shopping@my.example",
      type: "domain",
      is_enabled: true,
      is_catch_all: true,
    };

    vi.mocked(create_scheduled_email).mockResolvedValue({
      data: { id: "s1", scheduled_at: "x", success: true },
    } as never);
    mocks.sender_state.options = [sender];
    await render_hook(base_props({ reply_from_address: sender.email }));
    await type_reply("<p>Thanks!</p>");
    await act(async () =>
      latest!.set_scheduled_time(new Date("2030-01-01T09:00:00.000Z")),
    );
    await act(async () => {
      await latest!.handle_scheduled_send();
    });

    expect(create_scheduled_email).toHaveBeenCalledWith(
      stable.auth.vault,
      expect.objectContaining({ from: { name: "", email: sender.email } }),
      expect.objectContaining({
        sender_email: sender.email,
        post_quantum_grant: undefined,
      }),
    );
  });

  it("schedules a reply from a saved alias with its From and address hash", async () => {
    const { create_scheduled_email } = await import("@/services/api/scheduled");
    const sender = {
      id: "alias-1",
      email: "orders@alias.example",
      type: "alias",
      is_enabled: true,
      address_hash: "hash-1",
    };

    vi.mocked(create_scheduled_email).mockResolvedValue({
      data: { id: "s2", scheduled_at: "x", success: true },
    } as never);
    mocks.sender_state.options = [sender];
    await render_hook(base_props({ reply_from_address: sender.email }));
    await type_reply("<p>Thanks!</p>");
    await act(async () =>
      latest!.set_scheduled_time(new Date("2030-01-01T09:00:00.000Z")),
    );
    await act(async () => {
      await latest!.handle_scheduled_send();
    });

    expect(create_scheduled_email).toHaveBeenCalledWith(
      stable.auth.vault,
      expect.objectContaining({ from: { name: "", email: sender.email } }),
      expect.objectContaining({
        sender_alias_hash: "hash-1",
        sender_email: sender.email,
        post_quantum_grant: undefined,
      }),
    );
  });

  it("refuses to schedule a reply from a connected account", async () => {
    const { create_scheduled_email } = await import("@/services/api/scheduled");
    const sender = {
      id: "account-1",
      email: "me@connected.example",
      type: "external",
      is_enabled: true,
      address_hash: "account-token",
    };

    vi.mocked(create_scheduled_email).mockClear();
    vi.mocked(create_scheduled_email).mockResolvedValue({
      data: { id: "s4", scheduled_at: "x", success: true },
    } as never);
    mocks.sender_state.options = [sender];
    await render_hook(base_props({ reply_from_address: sender.email }));
    await type_reply("<p>Thanks!</p>");
    await act(async () =>
      latest!.set_scheduled_time(new Date("2030-01-01T09:00:00.000Z")),
    );
    await act(async () => {
      await latest!.handle_scheduled_send();
    });

    expect(create_scheduled_email).not.toHaveBeenCalled();
    expect(latest!.error_message).toBe("common.scheduled_connected_account");
  });

  it("schedules a reply that stays in the original thread", async () => {
    const { create_scheduled_email } = await import("@/services/api/scheduled");

    vi.mocked(create_scheduled_email).mockClear();
    vi.mocked(create_scheduled_email).mockResolvedValue({
      data: { id: "s3", scheduled_at: "x", success: true },
    } as never);
    await render_hook(
      base_props({ original_rfc_message_id: "<original@example.com>" }),
    );
    await type_reply("<p>Thanks!</p>");
    await act(async () =>
      latest!.set_scheduled_time(new Date("2030-01-01T09:00:00.000Z")),
    );
    await act(async () => {
      await latest!.handle_scheduled_send();
    });

    const content = vi.mocked(create_scheduled_email).mock.calls[0][1];

    expect(content.in_reply_to).toBe("<original@example.com>");
    expect(content.thread_id).toBe("thread_1");
    expect(content.from).toBeUndefined();
  });

  it("restores the draft sender ahead of the delivery address", async () => {
    const received = {
      id: "catch-all-d1-shopping",
      email: "shopping@my.example",
      type: "domain",
      is_enabled: true,
      is_catch_all: true,
    };
    const restored = {
      ...received,
      id: "catch-all-d1-billing",
      email: "billing@my.example",
    };

    mocks.sender_state.options = [received, restored];
    await render_hook(
      base_props({
        reply_from_address: received.email,
        existing_draft: {
          id: "draft_1",
          version: 1,
          reply_to_id: "email_1",
          content: {
            to_recipients: ["sam@example.com"],
            cc_recipients: [],
            bcc_recipients: [],
            subject: "Re: Plans",
            message: "<p>Thanks!</p>",
            from_email: restored.email,
          },
        },
      }),
    );
    expect(latest!.selected_sender?.email).toBe(restored.email);
  });
  it("saves a manual sender change even when the reply text is unchanged", async () => {
    const received = {
      id: "catch-all-d1-shopping",
      email: "shopping@my.example",
      type: "domain",
      is_enabled: true,
      is_catch_all: true,
    };
    const primary = {
      id: "primary",
      email: "me@astermail.org",
      type: "primary",
      is_enabled: true,
    };

    mocks.sender_state.options = [primary, received];
    mocks.create_draft.mockResolvedValue({
      data: { id: "draft_1", version: 1 },
    });
    mocks.update_draft.mockResolvedValue({
      data: { id: "draft_1", version: 2 },
    });
    await render_hook(base_props({ reply_from_address: received.email }));
    await type_reply("<p>Thanks!</p>");
    await advance(1600);
    await act(async () =>
      latest!.set_selected_sender(
        primary as Parameters<HookResult["set_selected_sender"]>[0],
      ),
    );
    await advance(1600);
    expect(latest!.selected_sender?.email).toBe(primary.email);
    expect(mocks.update_draft.mock.calls.at(-1)![1].from_email).toBe(
      primary.email,
    );
  });

  describe("plain text drafts", () => {
    const typed =
      "Use <project> & \"quotes\" 'here'\n\n  indented\ttab\n&amp; stays";
    const stored =
      "Use &lt;project&gt; &amp; &quot;quotes&quot; &#039;here&#039;<br><br>  indented\ttab<br>&amp;amp; stays";

    async function type_plain(text: string) {
      await advance(0);
      const element = document.createElement("div");

      Object.assign(latest!.message_editor_ref, { current: element });
      await act(async () => latest!.toggle_plain_text_mode());
      element.textContent = text;
      await type_reply(text);

      return element;
    }

    it("saves the typed text escaped with line breaks, like the compose window", async () => {
      mocks.create_draft.mockResolvedValue({
        data: { id: "draft_1", version: 1 },
      });
      await render_hook(base_props());
      await type_plain(typed);
      await advance(1_600);

      expect(mocks.create_draft).toHaveBeenCalledTimes(1);
      expect(mocks.create_draft.mock.calls[0][0]).toMatchObject({
        message: stored,
        is_plain_text: true,
      });
    });

    it("reopens a saved plain draft in plain mode with the text as typed", async () => {
      mocks.create_draft.mockResolvedValue({
        data: { id: "draft_1", version: 1 },
      });
      await render_hook(base_props());
      await type_plain(typed);
      await advance(1_600);

      const saved = mocks.create_draft.mock.calls[0][0];

      await act(async () => root!.unmount());
      root = createRoot(container!);
      mocks.create_draft.mockClear();
      await render_hook(
        base_props({
          existing_draft: {
            id: "draft_1",
            version: 1,
            reply_to_id: "email_1",
            content: saved,
          },
        }),
      );
      const element = document.createElement("div");

      element.textContent = "";
      Object.assign(latest!.message_editor_ref, { current: element });
      await advance(0);

      expect(latest!.is_plain_text_mode).toBe(true);
      expect(editor_plain_text(element)).toBe(typed);
      expect(latest!.reply_message).toBe(typed);

      await advance(1_600);

      expect(mocks.create_draft).not.toHaveBeenCalled();
      expect(mocks.update_draft).not.toHaveBeenCalled();

      mocks.update_draft.mockResolvedValue({ data: { version: 2 } });
      await type_reply(`${typed}\nmore`);
      await advance(1_600);

      expect(mocks.update_draft.mock.calls[0][1]).toMatchObject({
        message: `${stored}<br>more`,
        is_plain_text: true,
      });
    });

    it("keeps a rich draft's html and leaves it unmarked", async () => {
      mocks.create_draft.mockResolvedValue({
        data: { id: "draft_1", version: 1 },
      });
      await render_hook(base_props());
      await type_reply("<p>See <b>you</b></p>");
      await advance(1_600);

      expect(mocks.create_draft.mock.calls[0][0].message).toBe(
        "<p>See <b>you</b></p>",
      );
      expect(mocks.create_draft.mock.calls[0][0].is_plain_text).toBeUndefined();
    });

    it("saves a reply that fails after the send in the same encoding", async () => {
      mocks.create_draft.mockResolvedValue({
        data: { id: "kept", version: 1 },
      });
      mocks.send_reply.mockImplementation(
        async (
          _params: unknown,
          callbacks: { on_error: (error: string) => void },
        ) => {
          setTimeout(() => callbacks.on_error("failed"), 10);

          return queued_send_result();
        },
      );
      await render_hook(base_props());
      await type_plain(typed);
      await act(async () => {
        await latest!.handle_send();
      });
      mocks.create_draft.mockClear();
      await advance(20);

      expect(mocks.create_draft).toHaveBeenCalledTimes(1);
      expect(mocks.create_draft.mock.calls[0][0]).toMatchObject({
        message: stored,
        is_plain_text: true,
      });
    });
  });
});

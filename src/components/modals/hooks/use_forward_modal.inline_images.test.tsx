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
import type { UseForwardModalProps } from "./use_forward_modal/helpers";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { api_client } from "@/services/api/client";
import {
  clear_decrypted_mime_attachments,
  set_decrypted_mime_attachments,
} from "@/services/decrypted_mime_attachments";
import { check_scheduled_send } from "@/services/scheduled_send_gate";
import {
  clear_quote_basis,
  record_plain_quote_basis,
  record_quote_basis,
} from "@/services/quote_basis_store";
import { RATCHET_PENDING_SENTINEL } from "@/utils/email_crypto";
import { seed_known_preferences } from "@/tests/known_preferences";

const mocks = vi.hoisted(() => ({
  send_forward: vi.fn(),
  send_via_external_account: vi.fn(),
  undo_add: vi.fn(),
  store_payload: vi.fn(),
  schedule: vi.fn(),
  save_failed: vi.fn(),
  discard_failed: vi.fn(),
  sender_state: {
    options: [] as unknown[],
    resolved: null as unknown,
  },
  extra_rows: [] as unknown[],
  list_response: null as unknown,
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
  },
}));

vi.mock("@/services/mail_actions", () => ({
  send_forward: mocks.send_forward,
}));

vi.mock("@/services/api/external_accounts", () => ({
  send_via_external_account: mocks.send_via_external_account,
}));

vi.mock("@/hooks/use_undo_send", () => ({
  undo_send_manager: { add: mocks.undo_add },
  store_pending_send_payload: mocks.store_payload,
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

vi.mock("@/components/compose/resolve_from_sender", () => ({
  resolve_from_sender: () => mocks.sender_state.resolved,
}));

vi.mock("@/lib/html_sanitizer", () => ({
  sanitize_html: (html: string) => ({ html }),
  sanitize_outgoing_html: (html: string) => html,
  repair_comment_markup: (html: string) => html,
}));

vi.mock("@/lib/forward_css_inliner", () => ({
  inline_email_css: (html: string) => html,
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

vi.mock("@/components/compose/compose_shared", async (import_original) => ({
  ...(await import_original<
    typeof import("@/components/compose/compose_shared")
  >()),
  get_aster_footer: () => "",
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

vi.mock("@/services/contacts_auto_save", () => ({
  auto_save_recipients_to_contacts: () => Promise.resolve(),
}));

vi.mock("@/services/scheduled_send_gate", () => ({
  check_scheduled_send: vi.fn(async () => ({
    proceed: true,
    post_quantum_grant: undefined,
  })),
}));

vi.mock("@/services/api/scheduled", () => ({
  create_scheduled_email: mocks.schedule,
}));

vi.mock("@/services/attachment_limits", () => ({
  MAX_ATTACHMENTS_PER_SEND: 20,
  ensure_attachment_limits: () => Promise.resolve(),
  get_max_attachment_size: () => 1_000_000,
  get_max_total_attachments_size: () => 1_000_000,
}));

vi.mock("@/services/attachment_rejection", () => ({
  describe_oversized_file: () => ({ message: "" }),
  describe_too_many_attachments: () => "too_many",
  describe_would_exceed_total: () => "",
  prompt_attachment_upgrade: () => undefined,
}));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  prepare_external_attachments: (attachments: unknown[]) => attachments,
  decrypt_attachment_meta: (encrypted_meta: string) =>
    Promise.resolve(JSON.parse(encrypted_meta)),
  decrypt_attachment_data: (encrypted_data: string) =>
    Promise.resolve(Uint8Array.from(JSON.parse(encrypted_data)).buffer),
}));

vi.mock("@/services/crypto/inbound_attachment_keys", () => ({
  listed_attachment_rows: <T extends { mail_item_id: string }>(
    rows: T[],
    mail_item_id: string,
  ) => rows.filter((row) => row.mail_item_id === mail_item_id),
  has_sealed_attachment_manifest: () => false,
  is_opened_without_attachment_list: () => false,
}));

vi.mock("@/lib/ignore_error", () => ({ ignore_error: () => undefined }));

const open_stored_message = vi.hoisted(() => vi.fn());

vi.mock("@/services/forward_as_attachment", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/forward_as_attachment")
  >()),
  open_stored_message,
}));

vi.mock("@/services/api/attachments", () => ({
  list_attachments: () =>
    Promise.resolve(
      mocks.list_response ?? {
        data: {
          attachments: [
            stored_row(0, "inline_1.png", "image/png", pasted_cid, [0, 0, 0]),
            stored_row(1, "report.pdf", "application/pdf", undefined, [1, 2]),
            ...mocks.extra_rows,
          ],
        },
      },
    ),
}));
vi.mock("@/components/compose/compose_failed_send_draft", () => ({
  save_failed_send_as_draft: mocks.save_failed,
  discard_failed_send_draft: mocks.discard_failed,
}));
vi.mock("@/services/forward_store", () => ({
  get_forward_mail_id: () => null,
  get_forward_from_candidates: () => [],
  clear_forward_mail_id: vi.fn(),
}));
const origin = vi.hoisted(() => ({ is_flagged: false }));

vi.mock("@/services/draft_origin", async (import_original) => ({
  ...(await import_original<typeof import("@/services/draft_origin")>()),
  is_unconfirmed_draft: () => origin.is_flagged,
}));
const { use_forward_modal } = await import("./use_forward_modal/hook");
const { set_draft_origin_prompt_handler } =
  await import("@/services/draft_origin");
const { set_draft_options_prompt_handler } =
  await import("@/services/draft_options_consent");
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { clear_sent_file_lists, record_sent_file_list } = await import(
  "@/services/crypto/sent_file_list"
);

const pasted_cid = "img_11111111-2222-3333-4444-555555555555@astermail.org";
const embedded_body = '<p>Hi</p><img src="data:image/png;base64,AAAA">';

function stored_row(
  seq_num: number,
  filename: string,
  content_type: string,
  content_id: string | undefined,
  bytes: number[],
) {
  return {
    mail_item_id: "mail_1",
    seq_num,
    encrypted_meta: JSON.stringify({ filename, content_type, content_id }),
    meta_nonce: "nonce",
    encrypted_data: JSON.stringify(bytes),
    data_nonce: "nonce",
  };
}

let latest: ReturnType<typeof use_forward_modal>;
let root: Root;
let container: HTMLDivElement;

function Harness(props: UseForwardModalProps) {
  latest = use_forward_modal(props);

  return <div ref={latest.message_editor_ref} />;
}

async function open_forward(email_body: string) {
  await act(async () => {
    root.render(
      <Harness
        is_open
        email_body={email_body}
        email_subject="Plans"
        email_timestamp="2026-09-01T10:00:00Z"
        is_external={false}
        on_close={vi.fn()}
        original_mail_id="mail_1"
        sender_email="sam@example.com"
        sender_name="Sam"
      />,
    );
    await vi.advanceTimersByTimeAsync(0);
  });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0);
  });
}

beforeEach(() => {
  seed_known_preferences();
  clear_quote_basis();
  record_quote_basis("mail_1", { kind: "open" });
});

describe("forwarding a message with images pasted into the body", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    mocks.sender_state.options = [];
    mocks.sender_state.resolved = null;
    mocks.extra_rows = [];
    mocks.list_response = null;
    mocks.send_forward.mockResolvedValue({
      success: true,
      queued_id: "queue_1",
      is_server_queued: true,
    });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.useRealTimers();
  });

  it("attaches only the files the quoted body does not already show", async () => {
    await open_forward(embedded_body);

    expect(latest.attachments.map((a) => a.name)).toEqual(["report.pdf"]);
  });

  it.each([
    ["leaves out a file the sent list does not match", "sent_key", []],
    ["keeps a file the sent list matches", "row_key", ["notes.txt"]],
  ])("%s", async (_name, listed_key, expected) => {
    mocks.list_response = {
      data: {
        attachments: [
          {
            ...stored_row(0, "notes.txt", "text/plain", undefined, [1]),
            encrypted_meta: JSON.stringify({
              filename: "notes.txt",
              content_type: "text/plain",
              session_key: "row_key",
            }),
          },
        ],
      },
    };
    record_sent_file_list("mail_1", {
      sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
      attachment_manifest: [{ seq: 0, key: listed_key }],
    });

    await open_forward(embedded_body);

    expect(latest.attachments.map((a) => a.name)).toEqual(expected);
    expect(latest.attachment_error).toBe(
      expected.length ? null : "common.forward_attachments_changed",
    );
    clear_sent_file_lists();
  });

  it("does not ask the server to copy the originals again", async () => {
    await open_forward(embedded_body);
    await act(async () => {
      latest.dispatch_recipients({
        type: "SET",
        field: "to",
        emails: ["reader@example.com"],
      });
    });
    await act(async () => {
      await latest.handle_forward();
    });

    expect(
      mocks.send_forward.mock.calls[0][0].forward_original_mail_id,
    ).toBeUndefined();
  });

  it("sends pasted images from a connected account as inline parts", async () => {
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
    await open_forward(embedded_body);
    await act(async () => {
      latest.dispatch_recipients({
        type: "SET",
        field: "to",
        emails: ["reader@example.com"],
      });
    });
    await act(async () => {
      await latest.handle_forward();
    });

    expect(mocks.send_via_external_account).toHaveBeenCalledTimes(1);
    const call = mocks.send_via_external_account.mock.calls[0];
    const body = call[5] as string;
    const attachments = call[6] as {
      name: string;
      content_id?: string;
      is_inline?: boolean;
    }[];
    const inline = attachments.filter((a) => a.is_inline);

    expect(body).not.toContain("data:image");
    expect(inline).toHaveLength(1);
    expect(body).toContain(`cid:${inline[0].content_id}`);
    expect(attachments.map((a) => a.name)).toContain("report.pdf");
  });

  it("leaves out a file of another message", async () => {
    mocks.extra_rows = [
      {
        ...stored_row(2, "other.pdf", "application/pdf", undefined, [3]),
        mail_item_id: "mail_other",
      },
    ];
    await open_forward("<p>Hi</p>");

    expect(latest.attachments.map((a) => a.name)).toEqual([
      "inline_1.png",
      "report.pdf",
    ]);
  });

  it("keeps every file when the quoted body shows none of them", async () => {
    await open_forward("<p>Hi</p>");

    expect(latest.attachments.map((a) => a.name)).toEqual([
      "inline_1.png",
      "report.pdf",
    ]);
  });

  describe("when a file did not load", () => {
    const prompt = vi.fn();
    const unread_row = {
      ...stored_row(2, "plan.pdf", "application/pdf", undefined, []),
      encrypted_data: "unreadable",
    };
    const held = { draft_options: { unresolved: ["attachments_missing"] } };

    const open_with_recipient = async () => {
      await open_forward("<p>Hi</p>");
      await act(async () => {
        latest.dispatch_recipients({
          type: "SET",
          field: "to",
          emails: ["reader@example.com"],
        });
      });
    };

    beforeEach(() => {
      prompt.mockReset();
      prompt.mockResolvedValue(false);
      set_draft_options_prompt_handler(prompt);
      mocks.save_failed.mockResolvedValue({ saved: true, draft: null });
    });

    afterEach(() => {
      origin.is_flagged = false;
      set_draft_options_prompt_handler(null);
      set_draft_origin_prompt_handler(null);
    });

    it("holds the forward until the person confirms", async () => {
      mocks.extra_rows = [unread_row];
      await open_with_recipient();
      await act(async () => {
        await latest.handle_forward();
      });

      expect(prompt.mock.calls).toEqual([
        [
          {
            expiry: false,
            password: false,
            attachments: true,
            missing_files: { names: ["plan.pdf"], count: 1 },
          },
        ],
      ]);
      expect(mocks.send_forward).not.toHaveBeenCalled();

      prompt.mockResolvedValue(true);
      await act(async () => {
        await latest.handle_forward();
      });

      expect(prompt).toHaveBeenCalledTimes(2);
      expect(mocks.send_forward).toHaveBeenCalledTimes(1);
      expect(mocks.store_payload.mock.calls[0][1]).toMatchObject(held);
    });

    it.each([
      ["the list is refused", { error: "offline" }],
      [
        "no file opens",
        { data: { attachments: [{ ...unread_row, encrypted_meta: "" }] } },
      ],
    ])("asks when %s", async (_label, response) => {
      mocks.list_response = response;
      await open_with_recipient();
      await act(async () => {
        await latest.handle_forward();
      });

      expect(prompt).toHaveBeenCalledTimes(1);
      expect(prompt.mock.calls[0][0].attachments).toBe(true);
      expect(mocks.send_forward).not.toHaveBeenCalled();
    });

    it.each([[false], [true]])(
      "holds a forward that is not confirmed as yours, scheduled: %s",
      async (is_scheduled) => {
        const origin_prompt = vi.fn(async () => false);
        const sent = is_scheduled ? mocks.schedule : mocks.send_forward;
        const press = () =>
          act(async () => {
            await (is_scheduled
              ? latest.handle_scheduled_send()
              : latest.handle_forward());
          });

        origin.is_flagged = true;
        set_draft_origin_prompt_handler(origin_prompt);
        mocks.schedule.mockResolvedValue({ data: { id: "scheduled_1" } });
        if (is_scheduled) mocks.list_response = { data: { attachments: [] } };
        await open_with_recipient();
        if (is_scheduled) {
          await act(async () =>
            latest.set_scheduled_time(new Date(Date.now() + 86_400_000)),
          );
        }
        await press();

        expect(origin_prompt).toHaveBeenCalledTimes(1);
        expect(sent).not.toHaveBeenCalled();

        origin_prompt.mockResolvedValue(true);
        await press();

        expect(sent).toHaveBeenCalledTimes(1);
      },
    );

    it("does not ask when every file loads", async () => {
      await open_with_recipient();
      await act(async () => {
        await latest.handle_forward();
      });

      expect(prompt).not.toHaveBeenCalled();
      expect(mocks.send_forward).toHaveBeenCalledTimes(1);
    });

    it("keeps the entry in the draft of a failed schedule", async () => {
      mocks.list_response = { data: { attachments: [unread_row] } };
      mocks.schedule.mockResolvedValue({ error: "offline" });
      prompt.mockResolvedValue(true);
      await open_with_recipient();
      await act(async () =>
        latest.set_scheduled_time(new Date(Date.now() + 86_400_000)),
      );
      await act(async () => {
        await latest.handle_scheduled_send();
      });

      expect(prompt).toHaveBeenCalledTimes(1);
      expect(mocks.schedule).toHaveBeenCalledTimes(1);
      expect(mocks.save_failed.mock.calls[0][2]).toMatchObject(held);
    });
  });
});

describe("forwarding a message whose text is left out", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    mocks.sender_state.options = [];
    mocks.sender_state.resolved = null;
    mocks.extra_rows = [];
    mocks.list_response = null;
    mocks.send_forward.mockResolvedValue({
      success: true,
      queued_id: "queue_1",
      is_server_queued: true,
    });
    record_quote_basis("mail_1", { kind: "unproven" });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  async function include() {
    await act(async () => {
      latest.include_quote();
      await vi.advanceTimersByTimeAsync(0);
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
  }

  async function address_and_send() {
    await act(async () => {
      latest.dispatch_recipients({
        type: "SET",
        field: "to",
        emails: ["reader@example.com"],
      });
    });
    await act(async () => {
      await latest.handle_forward();
    });
  }

  it("names the original files without attaching them", async () => {
    await open_forward("<p>Hi</p>");

    expect(latest.quote_withheld).toBe(true);
    expect(latest.attachments).toEqual([]);
    expect(latest.withheld_attachment_names).toEqual([
      "inline_1.png",
      "report.pdf",
    ]);
  });

  it("does not ask the server to add the original files", async () => {
    await open_forward("<p>Hi</p>");
    await address_and_send();

    expect(mocks.send_forward).toHaveBeenCalledTimes(1);
    expect(
      mocks.send_forward.mock.calls[0][0].forward_original_mail_id,
    ).toBeUndefined();
    expect(mocks.send_forward.mock.calls[0][0].attachments ?? []).toEqual([]);
  });

  it("attaches the original files with the text", async () => {
    await open_forward("<p>Hi</p>");
    await include();

    expect(latest.quote_withheld).toBe(false);
    expect(latest.withheld_attachment_names).toEqual([]);
    expect(latest.attachments.map((a) => a.name)).toEqual([
      "inline_1.png",
      "report.pdf",
    ]);
  });

  it("takes the files out again and keeps edits per account", async () => {
    clear_quote_basis();
    const live = vi.spyOn(api_client, "get_expected_user_id");

    live.mockReturnValue("account_b");
    record_quote_basis("mail_1", { kind: "open" });
    await open_forward("<p>Hi</p>");
    await act(async () => latest.update_forward_content("<p>Edited</p>"));
    await act(async () => {
      clear_quote_basis("account_a");
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(latest.get_forward_content()).toBe("<p>Edited</p>");
    expect(latest.attachments).toHaveLength(2);

    await act(async () => {
      record_quote_basis("mail_1", { kind: "unproven" });
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(latest.attachments).toEqual([]);
  });

  it("schedules the text that was chosen when the check began", async () => {
    let finish_check: () => void = () => undefined;

    vi.mocked(check_scheduled_send).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish_check = () =>
            resolve({ proceed: true, post_quantum_grant: undefined });
        }),
    );
    mocks.schedule.mockResolvedValue({ data: {} });
    await open_forward("<p>Original text</p>");
    await act(async () => {
      latest.dispatch_recipients({
        type: "SET",
        field: "to",
        emails: ["reader@example.com", "second@example.com"],
      });
      latest.set_scheduled_time(new Date("2027-01-01T10:00:00Z"));
    });

    let scheduling: Promise<void> = Promise.resolve();

    await act(async () => {
      scheduling = latest.handle_scheduled_send();
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(check_scheduled_send).toHaveBeenCalledTimes(1);
    expect(mocks.schedule).not.toHaveBeenCalled();
    await act(async () => {
      latest.dispatch_recipients({
        type: "SET",
        field: "to",
        emails: ["reader@example.com"],
      });
    });
    await include();
    expect(latest.get_forward_content()).toContain("Original text");
    expect(latest.attachments).toHaveLength(2);
    await act(async () => {
      finish_check();
      await scheduling;
    });

    expect(mocks.schedule).toHaveBeenCalledTimes(1);
    const scheduled = mocks.schedule.mock.calls[0][1];

    expect(scheduled.to_recipients).toEqual([
      "reader@example.com",
      "second@example.com",
    ]);
    expect(scheduled.body).toContain("sam@example.com");
    expect(scheduled.body).not.toContain("Original text");
  });

  it("sends the files when the text did not open", async () => {
    clear_quote_basis();
    record_plain_quote_basis("mail_1", "unread");
    open_stored_message.mockReset();
    open_stored_message.mockResolvedValue(null);
    await open_forward(RATCHET_PENDING_SENTINEL);
    expect(latest.quote_withheld).toBe(true);
    await include();
    await act(async () => {
      await vi.dynamicImportSettled();
    });

    expect(latest.quote_unavailable).toBe(true);
    expect(latest.attachments).toHaveLength(2);
    expect(latest.get_forward_content()).not.toContain("ASTER_RATCHET_PENDING");
    await address_and_send();
    expect(mocks.send_forward).not.toHaveBeenCalled();
    await act(async () => latest.confirm_quote());
    await act(async () => {
      await latest.handle_forward();
    });

    expect(mocks.send_forward).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(mocks.send_forward.mock.calls[0][0])).not.toContain(
      "ASTER_RATCHET_PENDING",
    );
  });

  it("adds the text to an edited forward once the message opens", async () => {
    clear_quote_basis();
    record_plain_quote_basis("mail_1", "unread");
    open_stored_message.mockReset();
    open_stored_message.mockResolvedValue(null);
    await open_forward(RATCHET_PENDING_SENTINEL);
    await include();
    await act(async () => {
      await vi.dynamicImportSettled();
    });
    await act(async () => latest.update_forward_content("<p>Edited</p>"));
    open_stored_message.mockResolvedValue({
      item: {},
      envelope: { body_text: "opened later" },
    });
    await act(async () => record_plain_quote_basis("mail_1", "open"));
    await act(async () => {
      await vi.dynamicImportSettled();
    });

    expect(latest.quote_unavailable).toBe(false);
    expect(latest.get_forward_content()).toContain("<p>Edited</p>");
    expect(latest.get_forward_content()).toContain("opened later");
  });

  it("keeps edits to included text when the message is confirmed", async () => {
    clear_quote_basis();
    record_plain_quote_basis("mail_1", "unauthenticated");
    await open_forward("<p>Hi</p>");
    await include();
    await act(async () => latest.update_forward_content("<p>Edited</p>"));
    await act(async () => {
      record_plain_quote_basis("mail_1", "open");
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(latest.get_forward_content()).toBe("<p>Edited</p>");
    expect(latest.quote_withheld).toBe(false);
    expect(latest.attachments).toHaveLength(2);
  });

  describe("when the files are inside PGP/MIME mail", () => {
    const invoice = {
      filename: "invoice.pdf",
      content_type: "application/pdf",
      is_inline: false,
      data: new Uint8Array([37, 80, 68, 70]),
    };
    const chart = {
      filename: "chart.png",
      content_type: "image/png",
      content_id: "chart@example.com",
      is_inline: true,
      data: new Uint8Array([1, 2, 3]),
    };
    const chart_url = "data:image/png;base64,AQID";
    const wrapper_rows = [
      stored_row(
        0,
        "version.txt",
        "application/pgp-encrypted",
        undefined,
        Array.from(new TextEncoder().encode("Version: 1")),
      ),
      stored_row(
        1,
        "encrypted.asc",
        "application/octet-stream",
        undefined,
        Array.from(new TextEncoder().encode("-----BEGIN PGP MESSAGE-----")),
      ),
    ];
    const allow_quote = () => {
      clear_quote_basis();
      record_quote_basis("mail_1", { kind: "open" });
    };
    const use_connected_account = () => {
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
    };

    beforeEach(() => {
      mocks.list_response = { data: { attachments: [] } };
      set_decrypted_mime_attachments("mail_1", [invoice], "tag");
    });

    afterEach(() => clear_decrypted_mime_attachments());

    it.each([
      ["the server lists no files", []],
      ["the server lists the PGP wrapper parts", wrapper_rows],
    ])("forwards the decrypted file when %s", async (_label, attachments) => {
      mocks.list_response = { data: { attachments } };
      await open_forward("<p>See invoice</p>");

      expect(latest.withheld_attachment_names).toEqual(["invoice.pdf"]);
      expect(latest.attachments).toEqual([]);

      await include();
      expect(latest.attachments.map((a) => a.name)).toEqual(["invoice.pdf"]);

      await address_and_send();
      await act(async () => latest.confirm_quote());
      await act(async () => {
        await latest.handle_forward();
      });

      expect(mocks.send_forward).toHaveBeenCalledTimes(1);
      const sent = mocks.send_forward.mock.calls[0][0];

      expect(sent.prebuilt_content).toContain("See invoice");
      expect(
        sent.attachments.map((a: { name: string; data: ArrayBuffer }) => [
          a.name,
          Array.from(new Uint8Array(a.data)),
        ]),
      ).toEqual([["invoice.pdf", [37, 80, 68, 70]]]);
      expect(sent.forward_original_mail_id).toBeUndefined();
    });

    it("sends no file until the original is included", async () => {
      await open_forward("<p>See invoice</p>");
      await address_and_send();

      expect(mocks.send_forward).toHaveBeenCalledTimes(1);
      const sent = mocks.send_forward.mock.calls[0][0];

      expect(sent.attachments).toBeUndefined();
      expect(sent.forward_original_mail_id).toBeUndefined();
      expect(sent.prebuilt_content).not.toContain("See invoice");
    });

    it("shows a decrypted inline image in the forwarded text", async () => {
      allow_quote();
      set_decrypted_mime_attachments("mail_1", [chart, invoice], "tag");
      await open_forward('<p>Hi</p><img src="cid:chart@example.com">');
      await address_and_send();

      const sent = mocks.send_forward.mock.calls[0][0];

      expect(sent.prebuilt_content).toContain(`src="${chart_url}"`);
      expect(sent.prebuilt_content).not.toContain("cid:");
      expect(sent.attachments.map((a: { name: string }) => a.name)).toEqual([
        "invoice.pdf",
      ]);
      expect(sent.forward_original_mail_id).toBeUndefined();
    });

    it("does not attach an inline image the text already shows", async () => {
      allow_quote();
      set_decrypted_mime_attachments("mail_1", [chart], "tag");
      await open_forward(`<p>Hi</p><img src="${chart_url}">`);
      await address_and_send();

      const sent = mocks.send_forward.mock.calls[0][0];

      expect(sent.attachments).toBeUndefined();
      expect(sent.forward_original_mail_id).toBeUndefined();
    });

    it("names a decrypted file that is too large to send", async () => {
      allow_quote();
      set_decrypted_mime_attachments(
        "mail_1",
        [
          { ...invoice, filename: "big.pdf", data: new Uint8Array(1_000_001) },
          invoice,
        ],
        "tag",
      );
      const prompt = vi.fn().mockResolvedValue(false);

      set_draft_options_prompt_handler(prompt);
      await open_forward("<p>Hi</p>");
      await address_and_send();
      set_draft_options_prompt_handler(null);

      expect(latest.attachments.map((a) => a.name)).toEqual(["invoice.pdf"]);
      expect(latest.attachment_error).toBe(
        "common.forward_attachments_unavailable",
      );
      expect(prompt.mock.calls[0][0].missing_files).toEqual({
        names: ["big.pdf"],
        count: 1,
      });
      expect(mocks.send_forward).not.toHaveBeenCalled();
    });

    it("sends the decrypted file from a connected account", async () => {
      allow_quote();
      set_decrypted_mime_attachments("mail_1", [chart, invoice], "tag");
      mocks.list_response = { data: { attachments: wrapper_rows } };
      use_connected_account();
      await open_forward('<p>Hi</p><img src="cid:chart@example.com">');
      await address_and_send();

      expect(mocks.send_via_external_account).toHaveBeenCalledTimes(1);
      const call = mocks.send_via_external_account.mock.calls[0];
      const files = call[6] as {
        name: string;
        content_id?: string;
        is_inline?: boolean;
      }[];
      const inline = files.filter((a) => a.is_inline);

      expect(files.filter((a) => !a.is_inline).map((a) => a.name)).toEqual([
        "invoice.pdf",
      ]);
      expect(inline).toHaveLength(1);
      expect(call[5]).toContain(`cid:${inline[0].content_id}`);
    });

    it("does not schedule a forward without the decrypted file", async () => {
      allow_quote();
      await open_forward("<p>Hi</p>");
      await act(async () => {
        latest.dispatch_recipients({
          type: "SET",
          field: "to",
          emails: ["reader@example.com"],
        });
        latest.set_scheduled_time(new Date("2027-01-01T10:00:00Z"));
      });
      await act(async () => {
        await latest.handle_scheduled_send();
      });

      expect(latest.error_message).toBe("common.scheduled_no_attachments");
      expect(mocks.schedule).not.toHaveBeenCalled();
    });

    describe("when no file is inside", () => {
      beforeEach(() => {
        clear_decrypted_mime_attachments();
        record_quote_basis("mail_1", { kind: "pgp", signed_by: null });
      });

      it("leaves out the wrapper parts and the server copy", async () => {
        mocks.list_response = { data: { attachments: wrapper_rows } };
        await open_forward("<p>Only text</p>");

        expect(latest.quote_withheld).toBe(true);
        expect(latest.withheld_attachment_names).toEqual([]);

        await include();
        expect(latest.attachments).toEqual([]);

        await address_and_send();
        await act(async () => latest.confirm_quote());
        await act(async () => {
          await latest.handle_forward();
        });

        const sent = mocks.send_forward.mock.calls[0][0];

        expect(sent.prebuilt_content).toContain("Only text");
        expect(sent.attachments).toBeUndefined();
        expect(sent.forward_original_mail_id).toBeUndefined();
      });

      it("keeps a file that only shares a wrapper name", async () => {
        const notes = {
          ...stored_row(
            2,
            "version.txt",
            "text/plain",
            undefined,
            Array.from(new TextEncoder().encode("Release 4")),
          ),
          size_bytes: 9,
        };

        mocks.list_response = {
          data: { attachments: [...wrapper_rows, notes] },
        };
        await open_forward("<p>Only text</p>");
        expect(latest.withheld_attachment_names).toEqual(["version.txt"]);

        await include();
        expect(latest.attachments.map((a) => [a.name, a.size_bytes])).toEqual([
          ["version.txt", 9],
        ]);
      });
    });

    it("keeps the same files on mail that was not decrypted", async () => {
      clear_decrypted_mime_attachments();
      allow_quote();
      mocks.list_response = { data: { attachments: wrapper_rows } };
      await open_forward("<p>Hi</p>");

      expect(latest.attachments.map((a) => a.name)).toEqual([
        "version.txt",
        "encrypted.asc",
      ]);
    });

    describe("when files were added before the original", () => {
      const add_files = async (files: File[]) => {
        await act(async () => {
          const adding = latest.handle_files_drop(files);

          await vi.advanceTimersByTimeAsync(0);
          await adding;
        });
        expect(latest.attachments).toHaveLength(files.length);
      };
      const small_files = (count: number) =>
        Array.from(
          { length: count },
          (_, index) =>
            new File(["a"], `mine_${index}.txt`, { type: "text/plain" }),
        );
      const stored_invoice = stored_row(
        0,
        "invoice.pdf",
        "application/pdf",
        undefined,
        [37, 80, 68, 70],
      );

      it.each([
        ["decrypted", [invoice], []],
        ["stored", [], [stored_invoice]],
      ])(
        "counts them toward the total size of %s files",
        async (_label, parts, attachments) => {
          set_decrypted_mime_attachments("mail_1", parts, "tag");
          mocks.list_response = { data: { attachments } };
          await open_forward("<p>See invoice</p>");
          await add_files([
            new File([new Uint8Array(999_998)], "mine.txt", {
              type: "text/plain",
            }),
          ]);
          await include();

          expect(latest.attachments.map((a) => a.name)).toEqual(["mine.txt"]);
          expect(latest.attachment_error).toBe(
            "common.forward_attachments_unavailable",
          );
        },
      );

      it("counts them toward the number of files", async () => {
        set_decrypted_mime_attachments(
          "mail_1",
          [invoice, { ...invoice, filename: "second.pdf" }, chart],
          "tag",
        );
        await open_forward("<p>See invoice</p>");
        await add_files(small_files(19));
        await include();

        const names = latest.attachments.map((a) => a.name);

        expect(names.slice(0, 2)).toEqual(["invoice.pdf", "chart.png"]);
        expect(names).toHaveLength(21);
        expect(names).not.toContain("second.pdf");
        expect(latest.attachment_error).toBe(
          "common.forward_attachments_unavailable",
        );
      });

      it.each(["Aster", "connected"])(
        "counts inline images that no longer fit in the text from a %s account",
        async (account) => {
          const charts = Array.from({ length: 22 }, (_, index) => ({
            ...chart,
            filename: `chart_${index}.png`,
            content_id: `chart_${index}@example.com`,
          }));
          const prompt = vi.fn().mockResolvedValue(true);

          set_draft_options_prompt_handler(prompt);
          set_decrypted_mime_attachments("mail_1", charts, "tag");
          if (account === "connected") use_connected_account();
          await open_forward(
            charts
              .map(({ content_id }) => `<img src="cid:${content_id}">`)
              .join(""),
          );
          await add_files(small_files(19));
          await include();
          await address_and_send();
          await act(async () => latest.confirm_quote());
          await act(async () => {
            await latest.handle_forward();
          });
          set_draft_options_prompt_handler(null);

          const files = (
            account === "connected"
              ? mocks.send_via_external_account.mock.calls[0][6]
              : mocks.send_forward.mock.calls[0][0].attachments
          ).filter((a: { is_inline?: boolean }) => !a.is_inline);

          expect(files.map((a: { name: string }) => a.name)).toEqual([
            "chart_20.png",
            ...small_files(19).map((file) => file.name),
          ]);
          expect(prompt.mock.calls[0][0].missing_files).toEqual({
            names: ["chart_21.png"],
            count: 1,
          });
        },
      );

      it.each(["Aster", "connected"])(
        "stops a send that ends up over the limit from a %s account",
        async (account) => {
          allow_quote();
          if (account === "connected") use_connected_account();
          await open_forward("<p>Hi</p>");
          const add_before_load = latest.handle_files_drop;

          await act(async () => {
            const adding = add_before_load(small_files(19));

            await vi.advanceTimersByTimeAsync(0);
            await adding;
          });
          await act(async () => {
            const adding = add_before_load([
              new File(["b"], "late.txt", { type: "text/plain" }),
            ]);

            await vi.advanceTimersByTimeAsync(0);
            await adding;
          });
          expect(latest.attachments).toHaveLength(21);
          await address_and_send();

          expect(latest.error_message).toBe("too_many");
          expect(latest.is_sending).toBe(false);
          expect(mocks.send_forward).not.toHaveBeenCalled();
          expect(mocks.send_via_external_account).not.toHaveBeenCalled();
        },
      );

      it("keeps them beside the original when everything fits", async () => {
        await open_forward("<p>See invoice</p>");
        await add_files(small_files(2));
        await include();

        expect(latest.attachments.map((a) => a.name)).toEqual([
          "invoice.pdf",
          "mine_0.txt",
          "mine_1.txt",
        ]);
        expect(latest.attachment_error).toBeNull();
      });
    });
  });
});

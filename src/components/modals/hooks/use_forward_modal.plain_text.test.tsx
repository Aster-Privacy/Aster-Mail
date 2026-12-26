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

import {
  clear_quote_basis,
  record_quote_basis,
} from "@/services/quote_basis_store";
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
  prepare_external_attachments: () => [],
}));

vi.mock("@/lib/ignore_error", () => ({ ignore_error: () => undefined }));

vi.mock("@/services/api/attachments", () => ({
  list_attachments: () => Promise.resolve({ data: [] }),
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
const { use_forward_modal } = await import("./use_forward_modal/hook");
const { escaped_html_to_plain_text } = await import("@/hooks/editor_utils");
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let latest: ReturnType<typeof use_forward_modal>;
let root: Root;
let container: HTMLDivElement;
function Harness(props: UseForwardModalProps) {
  latest = use_forward_modal(props);
  return <div ref={latest.message_editor_ref} />;
}
async function setup(text: string, plain = true) {
  await act(async () => {
    root.render(
      <Harness
        is_open
        on_close={vi.fn()}
        sender_name="Sam"
        sender_email="sam@example.com"
        email_subject="Plans"
        email_body="<p>Original message</p>"
        email_timestamp="2026-09-01T10:00:00Z"
        is_external={false}
        original_mail_id="mail_1"
      />,
    );
    await vi.advanceTimersByTimeAsync(0);
  });
  await act(async () => {
    latest.dispatch_recipients({
      type: "SET",
      field: "to",
      emails: ["reader@example.com"],
    });
    if (plain) latest.toggle_plain_text_mode();
  });
  await act(async () => {
    stable.editor_change.current(text);
    if (plain) {
      latest.message_editor_ref.current!.textContent = text;
    } else latest.message_editor_ref.current!.innerHTML = text;
  });
}
const plain_comment = "Use <project> & check\nThen restart.";
const html_comment = "Use &lt;project&gt; &amp; check<br>Then restart.";
beforeEach(() => {
  seed_known_preferences();
  record_quote_basis("mail_1", { kind: "open" });
});

describe("forward comment send formatting", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    mocks.sender_state.options = [];
    mocks.sender_state.resolved = null;
    mocks.send_forward.mockResolvedValue({
      success: true,
      queued_id: "queue_1",
      is_server_queued: true,
    });
    mocks.schedule.mockResolvedValue({ data: {} });
    mocks.send_via_external_account.mockResolvedValue({ data: {} });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });
  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.useRealTimers();
  });
  it("escapes plain text and preserves line breaks for send and undo recovery", async () => {
    await setup(plain_comment);
    await act(async () => {
      await latest.handle_forward();
    });
    expect(mocks.send_forward).toHaveBeenCalledTimes(1);
    expect(mocks.send_forward.mock.calls[0][0].message).toBe(html_comment);
    const payload = mocks.store_payload.mock.calls[0][1];

    expect(payload.is_plain_text).toBe(true);
    expect(payload.body).not.toContain("<p>");
    expect(payload.body.startsWith(html_comment + "<br><br>")).toBe(true);
    const restored = escaped_html_to_plain_text(payload.body);

    expect(restored).not.toBeNull();
    expect(restored!.startsWith(plain_comment + "\n\n")).toBe(true);
    expect(restored).toContain("Original message");
  });
  it("keeps the html body and no plain flag in a rich forward's undo payload", async () => {
    await setup(html_comment, false);
    await act(async () => {
      await latest.handle_forward();
    });
    const payload = mocks.store_payload.mock.calls[0][1];

    expect(payload.is_plain_text).toBeUndefined();
    expect(payload.body).toContain(html_comment + "<br><br>");
    expect(payload.body).toContain("<p>Original message</p>");
  });
  it("marks a plain text forward so its mime has no html part", async () => {
    await setup(plain_comment);
    await act(async () => {
      await latest.handle_forward();
    });
    expect(mocks.send_forward.mock.calls[0][0].is_plain_text).toBe(true);
  });
  it("does not mark a rich text forward as plain", async () => {
    await setup(html_comment, false);
    await act(async () => {
      await latest.handle_forward();
    });
    expect(mocks.send_forward.mock.calls[0][0].is_plain_text).toBeFalsy();
  });
  it("preserves plain text when sending through an external account", async () => {
    const external = {
      id: "external_1",
      email: "me@elsewhere.example",
      type: "external",
      is_enabled: true,
      address_hash: "hash_1",
    };
    mocks.sender_state.options = [external];
    await setup(plain_comment);
    await act(async () =>
      latest.set_selected_sender(
        external as Parameters<typeof latest.set_selected_sender>[0],
      ),
    );
    await act(async () => {
      await latest.handle_forward();
    });
    expect(mocks.send_via_external_account.mock.calls[0][5]).toContain(
      html_comment + "<br><br>",
    );
  });
  it("preserves plain text when scheduling a forward", async () => {
    await setup(plain_comment);
    await act(async () =>
      latest.set_scheduled_time(new Date("2027-01-01T10:00:00Z")),
    );
    await act(async () => {
      await latest.handle_scheduled_send();
    });
    expect(mocks.schedule.mock.calls[0][1].body).toContain(
      html_comment + "<br><br>",
    );
  });
  it("schedules a forward from a saved alias with its From", async () => {
    const alias = {
      id: "alias-1",
      email: "orders@alias.example",
      type: "alias",
      is_enabled: true,
      address_hash: "hash-1",
    };

    await setup(plain_comment);
    await act(async () => latest.set_selected_sender(alias as never));
    await act(async () =>
      latest.set_scheduled_time(new Date("2027-01-01T10:00:00Z")),
    );
    await act(async () => {
      await latest.handle_scheduled_send();
    });
    expect(mocks.schedule.mock.calls[0][1].from).toEqual({
      name: "",
      email: alias.email,
    });
    expect(mocks.schedule.mock.calls[0][2].sender_alias_hash).toBe("hash-1");
  });
  it("refuses to schedule a forward from a connected account", async () => {
    const account = {
      id: "account-1",
      email: "me@connected.example",
      type: "external",
      is_enabled: true,
      address_hash: "account-token",
    };

    await setup(plain_comment);
    await act(async () => latest.set_selected_sender(account as never));
    await act(async () =>
      latest.set_scheduled_time(new Date("2027-01-01T10:00:00Z")),
    );
    await act(async () => {
      await latest.handle_scheduled_send();
    });
    expect(mocks.schedule).not.toHaveBeenCalled();
    expect(latest.error_message).toBe("common.scheduled_connected_account");
  });
  it("keeps formatted HTML when rich text mode is used", async () => {
    await setup("<b>Meet at 10</b>", false);
    await act(async () => {
      await latest.handle_forward();
    });
    expect(mocks.send_forward.mock.calls[0][0].message).toBe(
      "<b>Meet at 10</b>",
    );
  });
  it("converts existing formatting before sending in plain text mode", async () => {
    await setup("<b>Meet at 10</b>", false);
    await act(async () => latest.toggle_plain_text_mode());
    expect(latest.forward_message).toBe("Meet at 10");
    await act(async () => {
      await latest.handle_forward();
    });
    expect(mocks.send_forward.mock.calls[0][0].message).toBe("Meet at 10");
  });
  it("escapes literal markup when switching plain text back to rich text", async () => {
    await setup(plain_comment);
    await act(async () => latest.toggle_plain_text_mode());
    expect(latest.forward_message).toBe(html_comment);
    expect(
      latest.message_editor_ref.current!.querySelector("project"),
    ).toBeNull();
    await act(async () => {
      await latest.handle_forward();
    });
    expect(mocks.send_forward.mock.calls[0][0].message).toBe(html_comment);
  });
});

describe("forward that fails after the undo window", () => {
  let fail: (error: string) => void = () => undefined;
  let complete: (sent_id?: string) => void = () => undefined;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    mocks.sender_state.options = [];
    mocks.sender_state.resolved = null;
    mocks.save_failed.mockResolvedValue({
      saved: true,
      draft: { id: "draft_1", version: 2 },
    });
    mocks.send_forward.mockImplementation(
      async (
        _params,
        callbacks: {
          on_complete: (sent_id?: string) => void;
          on_error: (error: string) => void;
        },
      ) => {
        fail = callbacks.on_error;
        complete = callbacks.on_complete;

        return { success: true, queued_id: "queue_1", is_server_queued: true };
      },
    );
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });
  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.useRealTimers();
  });

  async function forward_then(outcome: () => void) {
    await setup("<b>Meet at 10</b>", false);
    await act(async () => {
      await latest.handle_forward();
    });
    await act(async () => outcome());
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
  }

  it("saves the forward as a draft and shows an error", async () => {
    const { show_toast } = await import("@/components/toast/simple_toast");

    await forward_then(() => fail("Server unavailable"));

    expect(mocks.save_failed).toHaveBeenCalledTimes(1);
    const [, vault, failed, kept, edit] = mocks.save_failed.mock.calls[0];

    expect(vault).toBe(stable.auth.vault);
    expect(failed).toEqual(
      expect.objectContaining({
        to: ["reader@example.com"],
        cc: [],
        bcc: [],
        subject: "mail.forward_subject_prefix Plans",
      }),
    );
    expect(failed.body).toContain("<b>Meet at 10</b><br><br>");
    expect(failed.body).toContain("<p>Original message</p>");
    expect(kept).toBeNull();
    expect(edit).toEqual(expect.objectContaining({ draft_type: "forward" }));
    expect(show_toast).toHaveBeenCalledWith(
      "Server unavailable",
      "error",
      10000,
    );
    expect(show_toast).not.toHaveBeenCalledWith(
      "common.failed_to_save",
      "error",
    );
  });

  it("says so when the failed forward cannot be saved", async () => {
    const { show_toast } = await import("@/components/toast/simple_toast");

    mocks.save_failed.mockResolvedValue({ saved: false, draft: null });
    await forward_then(() => fail(""));

    expect(show_toast).toHaveBeenCalledWith(
      "common.failed_to_forward",
      "error",
      10000,
    );
    expect(show_toast).toHaveBeenCalledWith("common.failed_to_save", "error");
  });

  it("does not save a draft when the forward sends", async () => {
    await forward_then(() => complete("sent_1"));

    expect(mocks.save_failed).not.toHaveBeenCalled();
  });
});

describe("forward refused before it is handed off", () => {
  const refused = "errors.sender_address_refused";

  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    mocks.sender_state.options = [];
    mocks.sender_state.resolved = null;
    mocks.save_failed.mockResolvedValue({
      saved: true,
      draft: { id: "draft_1", version: 2 },
    });
    mocks.discard_failed.mockResolvedValue(true);
    mocks.send_forward.mockResolvedValue({ success: false, error: refused });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });
  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.useRealTimers();
  });

  async function forward_once() {
    await act(async () => {
      await latest.handle_forward();
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
  }

  it("saves the forward as a draft and keeps the error", async () => {
    const { show_toast } = await import("@/components/toast/simple_toast");

    await setup("<b>Meet at 10</b>", false);
    await forward_once();

    expect(latest.error_message).toBe(refused);
    expect(mocks.save_failed).toHaveBeenCalledTimes(1);
    const [, vault, failed, kept, edit] = mocks.save_failed.mock.calls[0];

    expect(vault).toBe(stable.auth.vault);
    expect(failed.to).toEqual(["reader@example.com"]);
    expect(failed.body).toContain("<b>Meet at 10</b><br><br>");
    expect(kept).toBeNull();
    expect(edit).toEqual(expect.objectContaining({ draft_type: "forward" }));
    expect(show_toast).not.toHaveBeenCalledWith(
      "common.failed_to_save",
      "error",
    );
  });

  it("updates the same draft when the forward is refused again", async () => {
    await setup("<b>Meet at 10</b>", false);
    await forward_once();
    await forward_once();

    expect(mocks.save_failed).toHaveBeenCalledTimes(2);
    expect(mocks.save_failed.mock.calls[1][3]).toEqual({
      id: "draft_1",
      version: 2,
    });
  });

  it("removes the saved draft once the forward sends", async () => {
    let complete: (sent_id?: string) => void = () => undefined;

    await setup("<b>Meet at 10</b>", false);
    await forward_once();
    mocks.send_forward.mockImplementation(
      async (_params, callbacks: { on_complete: (id?: string) => void }) => {
        complete = callbacks.on_complete;

        return { success: true, queued_id: "queue_1", is_server_queued: true };
      },
    );
    await forward_once();
    expect(mocks.discard_failed).not.toHaveBeenCalled();
    await act(async () => complete("sent_1"));

    expect(mocks.discard_failed).toHaveBeenCalledTimes(1);
    expect(mocks.discard_failed.mock.calls[0][1]).toEqual({
      id: "draft_1",
      version: 2,
    });
  });

  it("says so when the refused forward cannot be saved", async () => {
    const { show_toast } = await import("@/components/toast/simple_toast");

    mocks.save_failed.mockResolvedValue({ saved: false, draft: null });
    await setup("<b>Meet at 10</b>", false);
    await forward_once();

    expect(show_toast).toHaveBeenCalledWith("common.failed_to_save", "error");
  });

  it("does not save a draft when the forward is canceled", async () => {
    mocks.send_forward.mockResolvedValue({ success: false });
    await setup("<b>Meet at 10</b>", false);
    await forward_once();

    expect(mocks.save_failed).not.toHaveBeenCalled();
  });

  it("starts a new draft for the next forward", async () => {
    await setup("<b>Meet at 10</b>", false);
    await forward_once();
    await act(async () => {
      root.render(<div />);
    });
    await setup("<b>Second</b>", false);
    await forward_once();

    expect(mocks.save_failed).toHaveBeenCalledTimes(2);
    expect(mocks.save_failed.mock.calls[1][3]).toBeNull();
  });

  it("saves a refused scheduled forward and removes it once scheduled", async () => {
    await setup("<b>Meet at 10</b>", false);
    await act(async () =>
      latest.set_scheduled_time(new Date("2027-01-01T10:00:00Z")),
    );
    mocks.schedule.mockResolvedValueOnce({ error: refused });
    await act(async () => {
      await latest.handle_scheduled_send();
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(latest.error_message).toBe(refused);
    expect(mocks.save_failed).toHaveBeenCalledTimes(1);
    const [, , failed, kept, edit] = mocks.save_failed.mock.calls[0];

    expect(failed.subject).toBe("mail.forward_subject_prefix Plans");
    expect(failed.body).toContain("<b>Meet at 10</b><br><br>");
    expect(
      mocks.schedule.mock.calls[0][1].body.startsWith(failed.body),
    ).toBe(true);
    expect(kept).toBeNull();
    expect(edit).toEqual(expect.objectContaining({ draft_type: "forward" }));

    mocks.schedule.mockResolvedValueOnce({ data: {} });
    await act(async () => {
      await latest.handle_scheduled_send();
    });

    expect(mocks.save_failed).toHaveBeenCalledTimes(1);
    expect(mocks.discard_failed).toHaveBeenCalledTimes(1);
    expect(mocks.discard_failed.mock.calls[0][1]).toEqual({
      id: "draft_1",
      version: 2,
    });
  });
});

describe("forward of an encrypted message", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    clear_quote_basis();
    record_quote_basis("mail_1", {
      kind: "pgp",
      signed_by: "sam@example.com",
    });
    mocks.sender_state.options = [];
    mocks.sender_state.resolved = null;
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

  it("leaves the original text out until it is asked for", async () => {
    await setup(html_comment, false);
    expect(latest.quote_withheld).toBe(true);
    await act(async () => {
      await latest.handle_forward();
    });

    expect(mocks.send_forward).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(mocks.send_forward.mock.calls[0])).not.toContain(
      "Original message",
    );
    expect(mocks.store_payload.mock.calls[0][1].body).not.toContain(
      "Original message",
    );
  });

  it("adds the original text when the person includes it", async () => {
    await setup(html_comment, false);
    await act(async () => latest.include_quote());
    expect(latest.quote_withheld).toBe(false);
    expect(latest.quote_needs_confirmation).toBe(false);
    await act(async () => {
      await latest.handle_forward();
    });

    expect(mocks.store_payload.mock.calls[0][1].body).toContain(
      "Original message",
    );
  });

  it("asks again when a recipient is added after that", async () => {
    await setup(html_comment, false);
    await act(async () => latest.include_quote());
    await act(async () => {
      latest.dispatch_recipients({
        type: "SET",
        field: "cc",
        emails: ["later@example.com"],
      });
    });
    expect(latest.quote_needs_confirmation).toBe(true);
    await act(async () => {
      await latest.handle_forward();
    });
    expect(mocks.send_forward).not.toHaveBeenCalled();
    expect(latest.error_message).toBe("mail.quote_check_recipients");

    await act(async () => latest.confirm_quote());
    await act(async () => {
      await latest.handle_forward();
    });
    expect(mocks.send_forward).toHaveBeenCalledTimes(1);
  });
});

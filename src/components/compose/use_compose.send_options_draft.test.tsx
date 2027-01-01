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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { beforeEach, afterEach, describe, it, expect, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  preferences: {
    auto_save_drafts: true,
    compose_mode: "rich_text",
    signature_mode: "off",
    show_badges_in_signature: false,
    show_aster_branding: false,
    low_network_mode: false,
  } as Record<string, unknown>,
  save_draft: vi.fn(),
  delete_draft: vi.fn(),
  queued_email_id: null as string | null,
  handle_send: vi.fn(),
  toast: vi.fn(),
  open_options: vi.fn(),
  plan: {
    limits: {} as object | null,
    is_feature_locked: (_feature: string) => false as boolean,
  },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: mocks.preferences }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@astermail.org" }, vault: {} }),
}));
vi.mock("@/contexts/signatures_context", () => ({
  use_signatures: () => ({
    default_signature: null,
    get_formatted_signature: () => "",
    resolve_signature: () => null,
  }),
}));
vi.mock("@/stores/my_badge_prefs_store", () => ({
  use_my_badge_prefs: () => null,
}));
vi.mock("@/services/api/user", () => ({
  fetch_my_badges: async () => ({ data: [] }),
}));
vi.mock("@/hooks/use_suggestion_contacts", () => ({
  use_suggestion_contacts: () => [],
}));
vi.mock("@/services/api/recent_recipients", () => ({
  list_recent_recipients: async () => ({ data: null }),
  decrypt_recent_recipients: async () => [],
}));
vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => ({ sender_options: [], loading: false }),
  is_signature_bindable_sender_type: () => false,
}));
vi.mock("@/hooks/use_preferred_sender_ready", () => ({
  use_preferred_sender_ready: () => true,
}));
vi.mock("@/hooks/use_ghost_mode", () => ({
  use_ghost_mode: () => ({ is_ghost_enabled: false }),
}));
vi.mock("@/hooks/use_ghost_sender_binding", () => ({
  use_ghost_sender_binding: () => vi.fn(),
}));
vi.mock("@/services/recipient_classification", () => ({
  begin_recipient_classification_session: vi.fn(),
  is_internal_recipient: () => true,
  use_recipient_classification: vi.fn(),
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    load_context: () => "context-1",
    create_context: () => "context-1",
    set_context_owner: () => undefined,
    clear_context: vi.fn(),
    get_context: () => null,
    await_pending_save: async () => {},
    delete_draft: mocks.delete_draft,
    save_draft: mocks.save_draft,
  },
}));
vi.mock("@/components/compose/use_compose_send", () => ({
  use_compose_send: () => ({
    handle_send: mocks.handle_send,
    handle_scheduled_send: vi.fn(),
    is_sending: false,
    pgp_enabled: false,
    pgp_override: null,
    toggle_pgp: vi.fn(),
    queued_email_id: mocks.queued_email_id,
    set_queued_email_id: vi.fn(),
  }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => mocks.plan,
}));
vi.mock("@/services/forward_attachments", () => ({
  load_forward_attachments: async () => [],
}));
vi.mock("@/services/api/csrf", () => ({ has_csrf_token: () => true }));
vi.mock("@/services/draft_options_record", () => ({
  open_draft_options: mocks.open_options,
  settle_saved_draft_options: vi.fn(),
  clear_draft_options: vi.fn(),
  note_draft_options_saved: vi.fn(),
  forget_draft_options: vi.fn(),
}));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: mocks.toast,
}));

import { use_compose, type UseComposeReturn } from "./use_compose";
import { set_pending_send_stash } from "./pending_send_stash";

import type { EditDraftData } from "@/components/compose/compose_shared";

const expires_at = "2027-03-01T10:00:00.000Z";
const expiry_password = "swordfish-4821";

let root: Root;
let hook: UseComposeReturn;

interface ProbeProps {
  edit_draft: EditDraftData | null;
  init_trigger?: boolean | number;
}

function Probe({ edit_draft, init_trigger }: ProbeProps) {
  hook = use_compose({
    on_close: () => {},
    edit_draft,
    init_trigger,
    session_storage_key: "compose-options-draft",
  });

  return (
    <div
      ref={(el) => {
        (
          hook.message_textarea_ref as { current: HTMLDivElement | null }
        ).current = el;
      }}
      contentEditable
    />
  );
}

function saved_draft(overrides: Partial<EditDraftData> = {}): EditDraftData {
  return {
    id: "draft-1",
    version: 3,
    draft_type: "new",
    to_recipients: ["alice@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Notes",
    message: "Hello<br>there",
    updated_at: "2026-10-06T10:00:00.000Z",
    ...overrides,
  };
}

async function open(edit_draft: EditDraftData | null, init_trigger?: number) {
  await act(async () =>
    root.render(<Probe edit_draft={edit_draft} init_trigger={init_trigger} />),
  );
  await act(async () => {
    vi.advanceTimersByTime(10);
  });
}

async function wait_for_autosave() {
  await act(async () => {
    vi.advanceTimersByTime(1500);
  });
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2027-02-01T10:00:00.000Z"));
  mocks.save_draft.mockReset();
  mocks.save_draft.mockResolvedValue({ success: true, id: "draft-1" });
  mocks.delete_draft.mockReset();
  mocks.delete_draft.mockResolvedValue(true);
  mocks.queued_email_id = null;
  mocks.handle_send.mockReset();
  mocks.toast.mockReset();
  mocks.open_options.mockReset();
  mocks.open_options.mockResolvedValue({ expiry: false, password: false });
  mocks.plan = { limits: {}, is_feature_locked: () => false };
  mocks.preferences.compose_mode = "rich_text";
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
});

it("starts the next message with normal priority", async () => {
  await open(null);
  await act(async () => hook.set_priority("high"));
  expect(hook.priority).toBe("high");

  await act(async () => hook.reset_form());

  expect(hook.priority).toBe("normal");
});

describe("message expiry and password in a reopened draft", () => {
  it("restores both and sends as usual", async () => {
    await open(saved_draft({ expires_at, expiry_password }));

    expect(hook.expires_at?.toISOString()).toBe(expires_at);
    expect(hook.expiry_password).toBe(expiry_password);
    expect(mocks.toast).not.toHaveBeenCalled();

    await act(async () => hook.handle_send());

    expect(mocks.handle_send).toHaveBeenCalledTimes(1);
  });

  it("opens a draft without them as before", async () => {
    await open(saved_draft());

    expect(hook.expires_at).toBeNull();
    expect(hook.expiry_password).toBeNull();
    expect(mocks.toast).not.toHaveBeenCalled();

    await act(async () => hook.set_subject("Notes, edited"));
    await wait_for_autosave();

    const data = mocks.save_draft.mock.calls.at(-1)?.[1];

    expect(data.subject).toBe("Notes, edited");
    expect(data).not.toHaveProperty("message_expires_at");
    expect(data).not.toHaveProperty("message_password");
  });

  it("autosaves when only the expiry changes", async () => {
    await open(saved_draft());
    await wait_for_autosave();
    mocks.save_draft.mockClear();
    await act(async () => hook.set_expires_at(new Date(expires_at)));
    await wait_for_autosave();

    expect(mocks.save_draft).toHaveBeenCalledTimes(1);
    expect(mocks.save_draft.mock.calls[0][1]).toMatchObject({
      message_expires_at: expires_at,
    });
  });

  it("autosaves when only the password changes", async () => {
    await open(saved_draft());
    await wait_for_autosave();
    mocks.save_draft.mockClear();
    await act(async () => hook.set_expiry_password(expiry_password));
    await wait_for_autosave();

    expect(mocks.save_draft).toHaveBeenCalledTimes(1);
    expect(mocks.save_draft.mock.calls[0][1]).toMatchObject({
      message_password: expiry_password,
    });
  });

  it("autosaves the removal of both", async () => {
    await open(saved_draft({ expires_at, expiry_password }));
    await wait_for_autosave();
    mocks.save_draft.mockClear();
    await act(async () => {
      hook.set_expires_at(null);
      hook.set_expiry_password(null);
    });
    await wait_for_autosave();

    expect(mocks.save_draft).toHaveBeenCalledTimes(1);
    const data = mocks.save_draft.mock.calls[0][1];

    expect(data).not.toHaveProperty("message_expires_at");
    expect(data).not.toHaveProperty("message_password");
  });

  it("saves a change made right before the window closes", async () => {
    await open(saved_draft());
    await act(async () => hook.set_expiry_password(expiry_password));
    await act(async () => hook.handle_close());
    await act(async () => {
      await Promise.resolve();
    });

    expect(mocks.save_draft.mock.calls.at(-1)?.[1]).toMatchObject({
      message_password: expiry_password,
    });
  });
});

describe("a reopened draft that needs attention before it is sent", () => {
  it("keeps the values and shows a notice when the plan lacks the feature", async () => {
    mocks.plan = { limits: {}, is_feature_locked: () => true };
    await open(saved_draft({ expires_at, expiry_password }));

    expect(hook.expires_at?.toISOString()).toBe(expires_at);
    expect(hook.expiry_password).toBe(expiry_password);
    expect(mocks.toast).toHaveBeenCalledWith(
      "common.draft_options_need_upgrade",
      "warning",
      8000,
    );
  });

  it("does the same when the plan loads after the draft", async () => {
    const edit_draft = saved_draft({ expires_at, expiry_password });

    mocks.plan = { limits: null, is_feature_locked: () => false };
    await open(edit_draft);
    expect(mocks.toast).not.toHaveBeenCalled();

    mocks.plan = { limits: {}, is_feature_locked: () => true };
    await open(edit_draft);

    expect(hook.expires_at?.toISOString()).toBe(expires_at);
    expect(hook.expiry_password).toBe(expiry_password);
    expect(mocks.toast).toHaveBeenCalledWith(
      "common.draft_options_need_upgrade",
      "warning",
      8000,
    );
  });

  it("does not send once the expiry passed, and sends after it is removed", async () => {
    await open(
      saved_draft({ expires_at: "2027-01-01T10:00:00.000Z", expiry_password }),
    );

    expect(mocks.toast).toHaveBeenCalledWith(
      "common.message_expiry_passed",
      "warning",
      8000,
    );

    await act(async () => hook.handle_send());

    expect(mocks.handle_send).not.toHaveBeenCalled();
    expect(mocks.delete_draft).not.toHaveBeenCalled();
    expect(mocks.toast).toHaveBeenLastCalledWith(
      "common.message_expiry_passed",
      "error",
    );

    await act(async () => hook.set_expires_at(null));
    await act(async () => hook.handle_send());

    expect(mocks.handle_send).toHaveBeenCalledTimes(1);
    expect(hook.expiry_password).toBe(expiry_password);
  });
});

describe("a reopened draft that lost its expiry or password elsewhere", () => {
  it("shows a notice", async () => {
    mocks.open_options.mockResolvedValue({ expiry: true, password: true });
    await open(saved_draft());

    expect(mocks.open_options).toHaveBeenCalledTimes(1);
    expect(mocks.open_options.mock.calls[0][0]).toBe("draft-1");
    expect(mocks.toast).toHaveBeenCalledWith(
      "common.draft_options_missing",
      "warning",
      8000,
    );
  });

  it("is compared with what the draft holds now", async () => {
    await open(
      saved_draft({ expires_at, expiry_password, restore_owner: "account-a" }),
    );

    expect(mocks.open_options).toHaveBeenCalledWith(
      "draft-1",
      { expires_at, expiry_password },
      "account-a",
    );
    expect(mocks.toast).not.toHaveBeenCalled();
  });

  it.each([
    ["another draft is open", async () => open(saved_draft({ id: "d2" }), 2)],
    ["the window closed", async () => act(async () => root.unmount())],
  ])("shows no notice once %s", async (_label, leave) => {
    let answer: (missing: object) => void = () => undefined;

    mocks.open_options.mockReturnValueOnce(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );
    await open(saved_draft(), 1);
    await leave();
    await act(async () => answer({ expiry: true, password: true }));

    expect(mocks.toast).not.toHaveBeenCalled();
  });

  it("is not looked up for a new message", async () => {
    await open(null);

    expect(mocks.open_options).not.toHaveBeenCalled();
  });
});

describe("undo send in the open window", () => {
  it("brings both back when the undo carries no message", async () => {
    mocks.queued_email_id = "queued-1";
    await open(null);
    set_pending_send_stash("compose-options-draft", {
      to_recipients: ["alice@example.com"],
      cc_recipients: [],
      bcc_recipients: [],
      subject: "Notes",
      message: "Hello",
      expires_at,
      expiry_password,
    });

    await act(async () => {
      window.dispatchEvent(
        new CustomEvent("astermail:undo-send", {
          detail: { id: "queued-1", pending: {} },
        }),
      );
    });

    expect(hook.subject).toBe("Notes");
    expect(hook.expires_at?.toISOString()).toBe(expires_at);
    expect(hook.expiry_password).toBe(expiry_password);
  });

  it("brings back the expiry and the password", async () => {
    mocks.queued_email_id = "queued-1";
    await open(null);
    set_pending_send_stash("compose-options-draft", {
      to_recipients: ["alice@example.com"],
      cc_recipients: [],
      bcc_recipients: [],
      subject: "Notes",
      message: "Hello",
    });

    await act(async () => {
      window.dispatchEvent(
        new CustomEvent("astermail:undo-send", {
          detail: {
            id: "queued-1",
            pending: {},
            payload: { expires_at, expiry_password },
          },
        }),
      );
    });

    expect(hook.subject).toBe("Notes");
    expect(hook.expires_at?.toISOString()).toBe(expires_at);
    expect(hook.expiry_password).toBe(expiry_password);
  });
});

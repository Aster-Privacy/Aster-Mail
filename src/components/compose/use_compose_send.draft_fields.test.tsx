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
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import {
  afterAll,
  beforeEach,
  afterEach,
  describe,
  it,
  expect,
  vi,
} from "vitest";

const mocks = vi.hoisted(() => ({
  t: (key: string) => key,
  preferences: {
    encrypt_emails: false,
    auto_save_drafts: true,
    show_encryption_indicators: false,
  },
  user: { email: "me@astermail.org" },
  vault: {},
  send: vi.fn(),
  schedule: vi.fn(),
  schedule_gate: vi.fn(),
  toast: vi.fn(),
  save_draft: vi.fn(),
  context: {} as Record<string, unknown>,
  find_missing: vi.fn(),
  recall: vi.fn(),
  clear_options: vi.fn(),
  is_internal: false,
  RecipientLookupError: class extends Error {},
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: mocks.t }) }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: mocks.preferences }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: mocks.user, vault: mocks.vault }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: {}, is_feature_locked: () => false }),
}));
vi.mock("@/components/toast/simple_toast", () => ({
  TOAST_DURATION_DEFAULT_MS: 5_000,
  show_toast: mocks.toast,
}));
vi.mock("@/services/contacts_auto_save", () => ({
  auto_save_recipients_to_contacts: vi.fn(),
}));
vi.mock("@/services/api/contact_history", () => ({
  log_contact_activity: vi.fn(),
}));
vi.mock("@/services/thread_service", () => ({
  get_or_create_thread_token: vi.fn(),
}));
vi.mock("@/services/recipient_classification", () => ({
  RecipientLookupError: mocks.RecipientLookupError,
  classify_recipients: async () => {},
  is_internal_recipient: () => mocks.is_internal,
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    drop_queued_saves: vi.fn(),
    get_context: () => mocks.context,
    await_pending_save: async () => {},
    save_draft: mocks.save_draft,
    delete_draft: vi.fn(async () => true),
    clear_context: vi.fn(),
  },
}));
vi.mock("@/services/draft_options_record", () => ({
  find_missing_draft_options: mocks.find_missing,
  recall_draft_options: mocks.recall,
  clear_draft_options: mocks.clear_options,
  settle_saved_draft_options: vi.fn(),
  note_draft_options_saved: vi.fn(),
  forget_draft_options: vi.fn(),
}));
vi.mock("@/services/scheduled_send_gate", () => ({
  check_scheduled_send: mocks.schedule_gate,
}));
vi.mock("@/services/api/scheduled", () => ({
  create_scheduled_email: mocks.schedule,
}));
vi.mock("@/native/capacitor_bridge", () => ({
  get_network_status: async () => ({ connected: true }),
  is_native_platform: () => false,
}));
vi.mock("@/native/offline_queue", () => ({ enqueue_action: vi.fn() }));
vi.mock("@/services/crypto/envelope", () => ({ array_to_base64: vi.fn() }));
vi.mock("@/components/compose/compose_send_actions", () => ({
  execute_internal_send: mocks.send,
  execute_external_email_send: mocks.send,
  execute_external_account_email_send: mocks.send,
}));
vi.mock("@/services/key_trust_consent", () => ({
  ensure_external_key_trust: async () => true,
  settle_recipient_routes: async () => true,
}));
vi.mock("@/components/compose/compose_failed_send_draft", () => ({
  save_failed_send_as_draft: vi.fn(),
}));
vi.mock("@/services/post_quantum_consent", () => ({
  ensure_post_quantum_consent: async () => ({ proceed: true }),
}));
vi.mock("@/components/compose/expiry_plan_gate", () => ({
  find_locked_expiry_feature: () => null,
  prompt_expiry_upgrade: vi.fn(),
}));
import {
  use_compose_send,
  type UseComposeSendReturn,
  type UseComposeSendOptions,
} from "./use_compose_send";
import { reset_recent_sends } from "./send_lock";
import { EVENT_DISPATCH_DELAY_MS } from "./compose_shared_core";

import { set_draft_options_prompt_handler } from "@/services/draft_options_consent";
import { set_draft_origin_prompt_handler } from "@/services/draft_origin";
import {
  without_unresolved_options,
  type CarriedDraftFields,
} from "@/services/draft_send_options";
import { record_field_lock_statuses } from "@/services/recipient_lock_state";
import {
  PREFERENCES_CACHE_KEY,
  seed_known_preferences,
} from "@/tests/known_preferences";

const NO_KINDS = { expiry: false, password: false };
const BOTH = { expiry: true, password: true };
const prompt = vi.fn();

let root: Root;
let hook: UseComposeSendReturn;
let options: UseComposeSendOptions;
let fields: CarriedDraftFields;
const clear_unresolved = vi.fn((cleared?: string) => {
  fields = without_unresolved_options(fields, cleared);
});

function Probe() {
  hook = use_compose_send(options);

  return null;
}
async function render() {
  await act(async () => root.render(<Probe />));
}
beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-01T12:00:00Z"));
  reset_recent_sends();
  mocks.context = { id: "draft-1", version: 2, is_deleted: false };
  mocks.find_missing.mockReset();
  mocks.find_missing.mockResolvedValue(NO_KINDS);
  mocks.recall.mockReset();
  mocks.recall.mockReturnValue({ missing: NO_KINDS, is_complete: false });
  mocks.clear_options.mockReset();
  prompt.mockReset();
  prompt.mockResolvedValue(false);
  set_draft_options_prompt_handler(prompt);
  mocks.send.mockReset();
  mocks.send.mockResolvedValue(true);
  mocks.schedule.mockReset();
  mocks.schedule.mockResolvedValue({ data: { id: "scheduled-1" } });
  mocks.schedule_gate.mockReset();
  mocks.schedule_gate.mockResolvedValue({ proceed: true });
  mocks.toast.mockClear();
  mocks.is_internal = false;
  mocks.preferences.show_encryption_indicators = false;
  clear_unresolved.mockClear();
  fields = {
    draft_options: { other_option: 1, unresolved: ["options_unavailable"] },
    unknown_fields: { other_field: "kept" },
  };
  mocks.save_draft.mockReset();
  mocks.save_draft.mockResolvedValue({
    success: true,
    id: "draft-1",
    version: 3,
  });
  options = {
    recipients: { to: ["alice@example.com"], cc: [], bcc: [] },
    subject: "Report",
    message: "Hello",
    attachments: [],
    contacts: [],
    selected_sender: {
      id: "primary",
      type: "primary",
      email: "me@astermail.org",
      is_enabled: true,
    },
    has_external_recipients: true,
    expires_at: null,
    expiry_password: null,
    scheduled_time: null,
    current_draft_fields: () => fields,
    clear_unresolved,
    session_storage_key: "compose-test",
    on_close: vi.fn(),
    reset_form: vi.fn(),
    clear_all_errors: vi.fn(),
    set_is_scheduling: vi.fn(),
    is_sending_ref: { current: false },
    save_timer_ref: { current: null },
    draft_context_id_ref: { current: "context-1" },
  };
  root = createRoot(document.createElement("div"));
});
afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
});
afterAll(async () => {
  await new Promise((resolve) =>
    setTimeout(resolve, EVENT_DISPATCH_DELAY_MS * 2),
  );
});

const scheduled_time = new Date("2026-11-01T12:00:00.000Z");

function retry_action() {
  const call = mocks.toast.mock.calls.find((args) => args[3]);

  return call?.[3] as { label: string; on_click: () => void };
}

describe("a draft with an unresolved entry", () => {
  it.each([[["options_unavailable"]], [["newer_entry"]]])(
    "is held with %j until the person confirms",
    async (unresolved) => {
      fields = { draft_options: { unresolved } };
      await render();
      await act(async () => hook.handle_send());

      expect(prompt).toHaveBeenCalledWith(BOTH);
      expect(mocks.send).not.toHaveBeenCalled();
      expect(clear_unresolved).not.toHaveBeenCalled();
      expect(fields.draft_options?.unresolved).toEqual(unresolved);

      prompt.mockResolvedValue(true);
      await act(async () => hook.handle_send());

      expect(clear_unresolved).toHaveBeenCalledWith();
      expect(mocks.send).toHaveBeenCalledTimes(1);
    },
  );

  it("is held when it was never saved", async () => {
    mocks.context = { id: null, version: 0, is_deleted: false };
    await render();
    await act(async () => hook.handle_send());

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("is held when it is scheduled", async () => {
    options.scheduled_time = scheduled_time;
    await render();
    await act(async () => hook.handle_scheduled_send());

    expect(prompt).toHaveBeenCalledWith(BOTH);
    expect(mocks.schedule).not.toHaveBeenCalled();

    prompt.mockResolvedValue(true);
    await act(async () => hook.handle_scheduled_send());

    expect(mocks.schedule).toHaveBeenCalledTimes(1);
  });

  it("is held from Retry when an entry is back", async () => {
    prompt.mockResolvedValue(true);
    mocks.send.mockRejectedValueOnce(new mocks.RecipientLookupError("lookup"));
    await render();
    await act(async () => hook.handle_send());
    expect(mocks.send).toHaveBeenCalledTimes(1);

    fields = { draft_options: { unresolved: ["password_missing"] } };
    prompt.mockResolvedValue(false);
    await act(async () => retry_action().on_click());

    expect(prompt).toHaveBeenLastCalledWith({ expiry: false, password: true });
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });
});

describe("a draft with missing files", () => {
  const FILES = { ...NO_KINDS, attachments: true };

  beforeEach(() => {
    fields = {
      draft_options: { other_option: 1, unresolved: ["attachments_missing"] },
    };
  });

  it.each([[false], [true]])(
    "is held until the person confirms, scheduled: %s",
    async (is_scheduled) => {
      const sent = is_scheduled ? mocks.schedule : mocks.send;
      const press = () =>
        act(async () =>
          is_scheduled ? hook.handle_scheduled_send() : hook.handle_send(),
        );

      if (is_scheduled) options.scheduled_time = scheduled_time;
      await render();
      await press();

      expect(prompt.mock.calls).toEqual([[FILES]]);
      expect(sent).not.toHaveBeenCalled();
      expect(fields.draft_options?.unresolved).toEqual(["attachments_missing"]);

      prompt.mockResolvedValue(true);
      await press();

      expect(sent).toHaveBeenCalledTimes(1);
      expect(fields.draft_options).toEqual({ other_option: 1 });
    },
  );

  it("is still held after a file is added", async () => {
    await render();
    options = {
      ...options,
      attachments: [
        {
          id: "file-1",
          name: "notes.txt",
          size: "5 B",
          size_bytes: 5,
          mime_type: "text/plain",
          data: new ArrayBuffer(5),
        },
      ],
    };
    await render();
    await act(async () => hook.handle_send());

    expect(prompt.mock.calls).toEqual([[FILES]]);
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("asks about files and options together", async () => {
    const unresolved = ["password_missing", "attachments_missing"];

    fields = { draft_options: { unresolved } };
    await render();
    await act(async () => hook.handle_send());

    expect(prompt.mock.calls).toEqual([
      [{ expiry: false, password: true, attachments: true }],
    ]);
    expect(mocks.send).not.toHaveBeenCalled();
    expect(fields.draft_options?.unresolved).toEqual(unresolved);

    prompt.mockResolvedValue(true);
    await act(async () => hook.handle_send());

    expect(mocks.send).toHaveBeenCalledTimes(1);
    expect(fields.draft_options?.unresolved).toBeUndefined();
  });

  it("asks once when the text changes before the person agrees", async () => {
    prompt.mockImplementation(async () => {
      options = { ...options, message: "Hello again" };
      flushSync(() => root.render(<Probe />));

      return true;
    });
    await render();
    await act(async () => hook.handle_send());

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(mocks.send).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(mocks.send.mock.calls[0][1])).toContain(
      "Hello again",
    );
    expect(fields.draft_options?.unresolved).toBeUndefined();
  });

  it("stays held when only the options were confirmed", async () => {
    fields = { draft_options: { unresolved: ["password_missing"] } };
    prompt.mockImplementationOnce(async () => {
      fields = {
        draft_options: {
          unresolved: ["password_missing", "attachments_missing"],
        },
      };

      return true;
    });
    await render();
    await act(async () => hook.handle_send());

    expect(prompt).toHaveBeenCalledTimes(2);
    expect(prompt).toHaveBeenLastCalledWith(FILES);
    expect(mocks.send).not.toHaveBeenCalled();
    expect(fields.draft_options?.unresolved).toEqual(["attachments_missing"]);
  });
});

it("keeps the padlock, the schedule time and unknown fields when a send fails", async () => {
  fields = {
    draft_options: { other_option: 1 },
    unknown_fields: { other_field: "kept" },
  };
  options.scheduled_time = scheduled_time;
  options.pgp_state = [true, vi.fn()];
  mocks.send.mockResolvedValue(false);
  await render();
  await act(async () => hook.handle_send());

  expect(mocks.save_draft).toHaveBeenCalledTimes(1);
  expect(mocks.save_draft.mock.calls[0][1]).toMatchObject({
    draft_options: {
      other_option: 1,
      force_pgp: true,
      scheduled_at: scheduled_time.toISOString(),
    },
    unknown_fields: { other_field: "kept" },
  });
});

describe("a connected account sender", () => {
  beforeEach(() => {
    seed_known_preferences();
    fields = {};
    options.selected_sender = {
      id: "external_1",
      type: "external",
      email: "me@elsewhere.example",
      is_enabled: true,
    };
  });

  afterEach(() => localStorage.removeItem(PREFERENCES_CACHE_KEY));

  it.each([
    ["the lock indicators are off", false, null],
    ["the lock status has not loaded", true, null],
    ["the lock status is still being checked", true, "checking"],
    ["the recipient has no key", true, "transit"],
    ["the recipient has a key", true, "available"],
  ] as const)(
    "does not send with a chosen padlock when %s",
    async (_case, show_indicators, status) => {
      mocks.preferences.show_encryption_indicators = show_indicators;
      options.pgp_state = [true, vi.fn()];
      await render();

      if (status) {
        record_field_lock_statuses(hook.lock_scope, "to", [
          ["alice@example.com", { status, internal: false }],
        ]);
      }
      await act(async () => hook.handle_send());

      expect(mocks.send).not.toHaveBeenCalled();
      expect(mocks.toast).toHaveBeenLastCalledWith(
        "common.connected_account_no_protection",
        "error",
      );
    },
  );

  it.each([true, null])(
    "sends to Aster recipients only without a chosen padlock (%s)",
    async (pgp_override) => {
      mocks.is_internal = true;
      options.recipients = { to: ["sam@astermail.org"], cc: [], bcc: [] };
      options.has_external_recipients = false;
      options.pgp_state = [pgp_override, vi.fn()];
      await render();
      await act(async () => hook.handle_send());

      const refusal = ["common.connected_account_no_protection", "error"];

      expect(mocks.send).toHaveBeenCalledTimes(pgp_override ? 0 : 1);
      if (pgp_override) {
        expect(mocks.toast).toHaveBeenLastCalledWith(...refusal);
      } else {
        expect(mocks.toast).not.toHaveBeenCalledWith(...refusal);
      }
    },
  );

  it.each([false, true])(
    "still sends without a chosen padlock when indicators are %s",
    async (show_indicators) => {
      mocks.preferences.show_encryption_indicators = show_indicators;
      options.pgp_state = [null, vi.fn()];
      await render();
      await act(async () => hook.handle_send());

      expect(mocks.send).toHaveBeenCalledTimes(1);
      expect(mocks.toast).not.toHaveBeenCalledWith(
        "common.connected_account_no_protection",
        "error",
      );
    },
  );
});

it("does not schedule a draft whose stored time passed", async () => {
  const { check_scheduled_send } = await vi.importActual<
    typeof import("@/services/scheduled_send_gate")
  >("@/services/scheduled_send_gate");

  mocks.schedule_gate.mockImplementation(check_scheduled_send);
  fields = {};
  options.scheduled_time = new Date("2026-09-01T12:00:00.000Z");
  await render();
  await act(async () => hook.handle_scheduled_send());

  expect(mocks.schedule).not.toHaveBeenCalled();
  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenLastCalledWith(
    "mail_rules.snooze_needs_future",
    "error",
  );
});

describe("a draft that is not confirmed as yours", () => {
  const origin_prompt = vi.fn();
  const recipients = {
    to: ["alice@example.com"],
    cc: ["carol@example.com"],
    bcc: ["dave@example.com"],
  };

  beforeEach(() => {
    origin_prompt.mockReset();
    origin_prompt.mockResolvedValue(false);
    set_draft_origin_prompt_handler(origin_prompt);
    fields = { unknown_fields: { legacy_unverified: true } };
    options.recipients = recipients;
  });

  afterEach(() => set_draft_origin_prompt_handler(null));

  it.each([[false], [true]])(
    "is held until the person confirms every recipient, scheduled: %s",
    async (is_scheduled) => {
      const sent = is_scheduled ? mocks.schedule : mocks.send;
      const press = () =>
        act(async () =>
          is_scheduled ? hook.handle_scheduled_send() : hook.handle_send(),
        );

      if (is_scheduled) options.scheduled_time = scheduled_time;
      await render();
      await press();

      expect(origin_prompt).toHaveBeenCalledWith({
        from: "me@astermail.org",
        ...recipients,
        files: [],
      });
      expect(sent).not.toHaveBeenCalled();

      origin_prompt.mockResolvedValue(true);
      await press();

      expect(sent).toHaveBeenCalledTimes(1);
      expect(fields.unknown_fields).toEqual({ legacy_unverified: true });
    },
  );

  it("names the attached files", async () => {
    options.attachments = [
      {
        id: "file-1",
        name: "notes.txt",
        size: "5 B",
        size_bytes: 5,
        mime_type: "text/plain",
        data: new ArrayBuffer(5),
      },
    ];
    await render();
    await act(async () => hook.handle_send());

    expect(origin_prompt.mock.calls[0][0].files).toEqual(["notes.txt"]);
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it.each([["recipients"], ["files"], ["sender"]])(
    "asks again when the %s change while it is asking",
    async (changed) => {
      origin_prompt.mockImplementationOnce(async () => {
        if (changed === "recipients") {
          options.recipients = { ...recipients, bcc: ["erin@example.com"] };
        }
        if (changed === "files") {
          options.attachments = [
            {
              id: "file-2",
              name: "added.txt",
              size: "5 B",
              size_bytes: 5,
              mime_type: "text/plain",
              data: new ArrayBuffer(5),
            },
          ];
        }
        if (changed === "sender") {
          options.selected_sender = {
            id: "alias-1",
            email: "other@astermail.org",
            type: "alias",
          } as UseComposeSendOptions["selected_sender"];
        }
        flushSync(() => root.render(<Probe />));

        return true;
      });
      await render();
      await act(async () => hook.handle_send());

      expect(origin_prompt).toHaveBeenCalledTimes(2);
      expect(origin_prompt.mock.calls[1][0]).not.toEqual(
        origin_prompt.mock.calls[0][0],
      );
      expect(mocks.send).not.toHaveBeenCalled();
    },
  );

  it("stops when an address is typed while it is asking", async () => {
    origin_prompt.mockResolvedValue(true);
    options.flush_recipients = () => origin_prompt.mock.calls.length > 0;
    await render();
    await act(async () => hook.handle_send());

    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("is held again from Retry after a failed send", async () => {
    origin_prompt.mockResolvedValue(true);
    mocks.send.mockRejectedValueOnce(new mocks.RecipientLookupError("lookup"));
    await render();
    await act(async () => hook.handle_send());
    expect(mocks.send).toHaveBeenCalledTimes(1);

    origin_prompt.mockResolvedValue(false);
    await act(async () => retry_action().on_click());

    expect(origin_prompt).toHaveBeenCalledTimes(2);
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it.each([
    [false, true, 0],
    [true, false, 1],
    [true, true, 1],
  ])(
    "asks about the author first, then the options: %s then %s",
    async (author, without_options, options_asked) => {
      const order: string[] = [];

      fields = {
        draft_options: { unresolved: ["password_missing"] },
        unknown_fields: { legacy_unverified: true },
      };
      origin_prompt.mockImplementation(async () => {
        order.push("author");

        return author;
      });
      prompt.mockImplementation(async () => {
        order.push("options");

        return without_options;
      });
      await render();
      await act(async () => hook.handle_send());

      expect(order).toEqual(["author", "options"].slice(0, 1 + options_asked));
      expect(mocks.send).toHaveBeenCalledTimes(
        author && without_options ? 1 : 0,
      );
    },
  );

  it("is held when it has no saved copy", async () => {
    mocks.context = { id: null, version: 0, is_deleted: false };
    await render();
    await act(async () => hook.handle_send());

    expect(origin_prompt).toHaveBeenCalledTimes(1);
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("is held when nothing can ask", async () => {
    set_draft_origin_prompt_handler(null);
    await render();
    await act(async () => hook.handle_send());

    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("does not ask about an ordinary draft", async () => {
    fields = { unknown_fields: { other_field: "kept" } };
    await render();
    await act(async () => hook.handle_send());

    expect(origin_prompt).not.toHaveBeenCalled();
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });
});

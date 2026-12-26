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
import { beforeEach, afterEach, describe, it, expect, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  t: (key: string) => key,
  preferences: { encrypt_emails: false, auto_save_drafts: true },
  user: { email: "me@astermail.org" },
  vault: {},
  send: vi.fn(),
  schedule: vi.fn(),
  toast: vi.fn(),
  save_draft: vi.fn(),
  context: {} as Record<string, unknown>,
  find_missing: vi.fn(),
  recall: vi.fn(),
  clear_options: vi.fn(),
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
  show_toast: mocks.toast,
  TOAST_DURATION_DEFAULT_MS: 5000,
}));
vi.mock("@/hooks/mail_events", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/hooks/mail_events")>()),
  emit_scheduled_changed: vi.fn(),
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
  is_internal_recipient: () => false,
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
  check_scheduled_send: async () => ({ proceed: true }),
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

import { set_draft_options_prompt_handler } from "@/services/draft_options_consent";

const expires_at = new Date("2027-03-01T10:00:00.000Z");
const expiry_password = "swordfish-4821";
const NO_KINDS = { expiry: false, password: false };
const BOTH = { expiry: true, password: true };
const prompt = vi.fn();

let root: Root;
let hook: UseComposeSendReturn;
let options: UseComposeSendOptions;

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
  mocks.toast.mockClear();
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
    expires_at,
    expiry_password,
    scheduled_time: null,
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

const saved_options = {
  message_expires_at: "2027-03-01T10:00:00.000Z",
  message_password: expiry_password,
};

it("keeps the expiry and password in the draft saved during the undo delay", async () => {
  await render();
  await act(async () => hook.handle_send());
  expect(mocks.send).toHaveBeenCalledTimes(1);
  mocks.save_draft.mockClear();

  await act(async () => {
    await mocks.send.mock.calls[0][0].persist_unsent_draft({
      to: ["alice@example.com"],
      subject: "Report",
      body: "Hello",
    });
  });

  expect(mocks.save_draft).toHaveBeenCalledTimes(1);
  expect(mocks.save_draft.mock.calls[0][1]).toMatchObject({
    subject: "Report",
    ...saved_options,
  });
});

it("keeps the expiry and password in the draft when the send fails", async () => {
  mocks.send.mockResolvedValue(false);
  await render();
  await act(async () => hook.handle_send());

  expect(mocks.save_draft).toHaveBeenCalledTimes(1);
  expect(mocks.save_draft.mock.calls[0][1]).toMatchObject({
    subject: "Report",
    ...saved_options,
  });
});

it("adds neither field when a failed send had none", async () => {
  mocks.send.mockResolvedValue(false);
  options.expires_at = null;
  options.expiry_password = null;
  await render();
  await act(async () => hook.handle_send());

  const data = mocks.save_draft.mock.calls[0][1];

  expect(data).not.toHaveProperty("message_expires_at");
  expect(data).not.toHaveProperty("message_password");
});

function retry_action() {
  const call = mocks.toast.mock.calls.find((args) => args[3]);

  return call?.[3] as { label: string; on_click: () => void };
}

it("sends again from Retry while the expiry is still ahead", async () => {
  mocks.send.mockRejectedValueOnce(new mocks.RecipientLookupError("lookup"));
  await render();
  await act(async () => hook.handle_send());

  expect(retry_action().label).toBe("common.retry");
  await act(async () => retry_action().on_click());

  expect(mocks.send).toHaveBeenCalledTimes(2);
});

it("does not send from Retry once the expiry passed", async () => {
  mocks.send.mockRejectedValueOnce(new mocks.RecipientLookupError("lookup"));
  await render();
  await act(async () => hook.handle_send());

  vi.setSystemTime(new Date("2027-03-02T10:00:00Z"));
  await act(async () => retry_action().on_click());

  expect(mocks.send).toHaveBeenCalledTimes(1);
  expect(mocks.toast).toHaveBeenLastCalledWith(
    "common.message_expiry_passed",
    "error",
  );
});

it("sends from Retry to an address typed after the lookup failed", async () => {
  mocks.send.mockRejectedValueOnce(new mocks.RecipientLookupError("lookup"));
  await render();
  await act(async () => hook.handle_send());
  expect(JSON.stringify(mocks.send.mock.calls[0][1])).not.toContain(
    "bob@example.com",
  );

  options.flush_recipients = () => {
    options = {
      ...options,
      recipients: { ...options.recipients, cc: ["bob@example.com"] },
    };
    flushSync(() => root.render(<Probe />));

    return false;
  };

  const flush_input = vi.fn();

  options.flush_input = flush_input;
  await render();
  flush_input.mockClear();
  await act(async () => retry_action().on_click());

  expect(flush_input).toHaveBeenCalled();
  expect(mocks.send).toHaveBeenCalledTimes(2);
  expect(JSON.stringify(mocks.send.mock.calls[1][1])).toContain(
    "bob@example.com",
  );
});

it("does not send from Retry while a typed address is not valid", async () => {
  mocks.send.mockRejectedValueOnce(new mocks.RecipientLookupError("lookup"));
  await render();
  await act(async () => hook.handle_send());
  options.flush_recipients = vi.fn(() => true);
  await render();
  await act(async () => retry_action().on_click());

  expect(options.flush_recipients).toHaveBeenCalledTimes(1);
  expect(mocks.send).toHaveBeenCalledTimes(1);
});

describe("a draft whose recorded expiry or password is missing", () => {
  beforeEach(() => {
    options.expires_at = null;
    options.expiry_password = null;
    mocks.find_missing.mockResolvedValue(BOTH);
  });

  it("is not sent when the person cancels, and asks again next time", async () => {
    await render();
    await act(async () => hook.handle_send());
    await act(async () => hook.handle_send());

    expect(prompt).toHaveBeenCalledTimes(2);
    expect(prompt).toHaveBeenLastCalledWith(BOTH);
    expect(mocks.send).not.toHaveBeenCalled();
    expect(mocks.clear_options).not.toHaveBeenCalled();
  });

  it("is sent once the person agrees", async () => {
    prompt.mockResolvedValue(true);
    await render();
    await act(async () => hook.handle_send());

    expect(mocks.send).toHaveBeenCalledTimes(1);
    expect(mocks.clear_options).not.toHaveBeenCalled();
  });

  it("asks again when a send that was agreed to stops", async () => {
    prompt.mockResolvedValue(true);
    mocks.send.mockRejectedValueOnce(new mocks.RecipientLookupError("lookup"));
    await render();
    await act(async () => hook.handle_send());

    expect(mocks.clear_options).not.toHaveBeenCalled();

    prompt.mockResolvedValue(false);
    await act(async () => retry_action().on_click());

    expect(prompt).toHaveBeenCalledTimes(2);
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it("is sent without asking when the person removed them here", async () => {
    mocks.context.known_options = BOTH;
    await render();
    await act(async () => hook.handle_send());

    expect(prompt).not.toHaveBeenCalled();
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it("asks once when Send is pressed twice", async () => {
    let answer: (allow: boolean) => void = () => undefined;

    prompt.mockReturnValue(
      new Promise<boolean>((resolve) => {
        answer = resolve;
      }),
    );
    await render();
    await act(async () => {
      void hook.handle_send();
      void hook.handle_send();
    });
    await act(async () => answer(true));

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it("asks before Retry sends it", async () => {
    mocks.find_missing.mockResolvedValue(NO_KINDS);
    mocks.send.mockRejectedValueOnce(new mocks.RecipientLookupError("lookup"));
    await render();
    await act(async () => hook.handle_send());
    mocks.find_missing.mockResolvedValue(BOTH);
    await act(async () => retry_action().on_click());

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it("asks before it is scheduled", async () => {
    options.scheduled_time = new Date("2026-10-02T12:00:00Z");
    await render();
    await act(async () => hook.handle_scheduled_send());

    expect(prompt).toHaveBeenCalledWith(BOTH);
    expect(mocks.schedule).not.toHaveBeenCalled();
  });

  it("is scheduled once the person agrees", async () => {
    prompt.mockResolvedValue(true);
    options.scheduled_time = new Date("2026-10-02T12:00:00Z");
    await render();
    await act(async () => hook.handle_scheduled_send());

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(mocks.schedule).toHaveBeenCalledTimes(1);
  });
});

it("does not send when the expiry passes while the person decides", async () => {
  options.expires_at = new Date("2026-10-01T12:00:30Z");
  options.expiry_password = null;
  mocks.find_missing.mockResolvedValue({ expiry: false, password: true });
  prompt.mockImplementation(async () => {
    vi.setSystemTime(new Date("2026-10-01T12:01:00Z"));

    return true;
  });
  await render();
  await act(async () => hook.handle_send());

  expect(prompt).toHaveBeenCalledTimes(1);
  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenLastCalledWith(
    "common.message_expiry_passed",
    "error",
  );
});

it.each([
  ["asks if something was missing at open", BOTH, 0],
  ["sends an ordinary draft without asking", NO_KINDS, 1],
])("when the lookup fails, %s", async (_label, missing, sends) => {
  options.expires_at = null;
  options.expiry_password = null;
  mocks.find_missing.mockResolvedValue(null);
  mocks.recall.mockReturnValue({ missing, is_complete: false });
  await render();
  await act(async () => hook.handle_send());

  expect(prompt).toHaveBeenCalledTimes(1 - sends);
  expect(mocks.send).toHaveBeenCalledTimes(sends);
});

it("sends a saved draft with nothing recorded without asking", async () => {
  await render();
  await act(async () => hook.handle_send());

  expect(prompt).not.toHaveBeenCalled();
  expect(mocks.send).toHaveBeenCalledTimes(1);
});

it("looks nothing up for a message that was never saved", async () => {
  mocks.context.id = null;
  await render();
  await act(async () => hook.handle_send());

  expect(mocks.find_missing).not.toHaveBeenCalled();
  expect(mocks.send).toHaveBeenCalledTimes(1);
});

describe("while the recorded options are looked up", () => {
  type Kinds = typeof NO_KINDS;

  let finish_lookup: (missing: Kinds | null) => void = () => undefined;

  beforeEach(() => {
    options.expires_at = null;
    options.expiry_password = null;
    mocks.find_missing.mockImplementation(
      () =>
        new Promise<Kinds | null>((resolve) => {
          finish_lookup = resolve;
        }),
    );
  });

  const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

  async function press_send() {
    await act(async () => {
      void hook.handle_send();
      await settle();
    });
  }

  async function finish(missing: Kinds | null = NO_KINDS) {
    await act(async () => {
      finish_lookup(missing);
      await settle();
    });
  }

  it("shows the sending state and leaves the save lock open", async () => {
    await render();
    await press_send();

    expect(hook.is_sending).toBe(true);
    expect(options.is_sending_ref.current).toBe(false);

    await finish();
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it("does not send once the window closed", async () => {
    await render();
    await press_send();
    options.draft_context_id_ref.current = null;
    await finish();

    expect(mocks.send).not.toHaveBeenCalled();
    expect(hook.is_sending).toBe(false);
  });

  it("does not send after it unmounts", async () => {
    await render();
    await press_send();
    await act(async () => root.unmount());
    await finish();

    expect(mocks.send).not.toHaveBeenCalled();
    root = createRoot(document.createElement("div"));
  });

  async function change_message(message: string) {
    options = { ...options, message };
    await render();
  }

  function expect_sent_once(message: string) {
    expect(mocks.send).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(mocks.send.mock.calls[0][1])).toContain(message);
  }

  it("checks and sends the newest text when it changes meanwhile", async () => {
    await render();
    await press_send();
    await change_message("Hello again");
    await finish();

    expect(mocks.find_missing).toHaveBeenCalledTimes(2);
    expect(mocks.send).not.toHaveBeenCalled();

    await finish();

    expect_sent_once("Hello again");
    expect(prompt).not.toHaveBeenCalled();
  });

  it("stops and says so when the text changes twice", async () => {
    await render();
    await press_send();
    await change_message("Hello again");
    await finish();
    await change_message("Hello once more");
    await finish();

    expect(mocks.find_missing).toHaveBeenCalledTimes(2);
    expect(mocks.send).not.toHaveBeenCalled();
    expect(mocks.toast).toHaveBeenLastCalledWith(
      "common.message_changed_before_send",
      "info",
    );

    await press_send();
    await finish();

    expect_sent_once("Hello once more");
  });

  it("does not ask twice when the text changes before the answer", async () => {
    let answer: (allow: boolean) => void = () => undefined;

    prompt.mockImplementation(
      () =>
        new Promise<boolean>((resolve) => {
          answer = resolve;
        }),
    );
    await render();
    await press_send();
    await finish(BOTH);
    await change_message("Hello again");
    await act(async () => {
      answer(true);
      await settle();
    });
    await finish(BOTH);

    expect(prompt).toHaveBeenCalledTimes(1);
    expect_sent_once("Hello again");
  });

  it("does not send changed text once the person cancels", async () => {
    await render();
    await press_send();
    await change_message("Hello again");
    await finish(BOTH);

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(mocks.find_missing).toHaveBeenCalledTimes(1);
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("does not send changed text once the window closed", async () => {
    await render();
    await press_send();
    await change_message("Hello again");
    options.draft_context_id_ref.current = null;
    await finish();

    expect(mocks.find_missing).toHaveBeenCalledTimes(1);
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("repeats every check on the changed message", async () => {
    await render();
    await press_send();
    options = { ...options, expires_at: new Date("2026-10-01T11:00:00Z") };
    await render();
    await finish();

    expect(mocks.send).not.toHaveBeenCalled();
    expect(mocks.toast).toHaveBeenLastCalledWith(
      "common.message_expiry_passed",
      "error",
    );
  });

  it("schedules the newest text when it changes meanwhile", async () => {
    options.scheduled_time = new Date("2026-10-02T12:00:00Z");
    await render();
    await act(async () => {
      void hook.handle_scheduled_send();
      await settle();
    });
    await change_message("Hello again");
    await finish();

    expect(mocks.schedule).not.toHaveBeenCalled();

    await finish();

    expect(mocks.schedule).toHaveBeenCalledTimes(1);
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("sends the newest text from Retry", async () => {
    mocks.send.mockRejectedValueOnce(new mocks.RecipientLookupError("lookup"));
    await render();
    await press_send();
    await finish();
    mocks.send.mockClear();

    await act(async () => {
      retry_action().on_click();
      await settle();
    });
    await change_message("Hello again");
    await finish();
    await finish();

    expect_sent_once("Hello again");
  });

  it("sends text that the editor still held", async () => {
    options.flush_input = () => {
      options = { ...options, message: "Hello again" };
      flushSync(() => root.render(<Probe />));
    };
    await render();
    await press_send();
    await finish();
    await finish();

    expect_sent_once("Hello again");
  });

  it("sends to an address typed meanwhile", async () => {
    options.flush_recipients = () => {
      options = {
        ...options,
        recipients: { ...options.recipients, cc: ["bob@example.com"] },
      };
      flushSync(() => root.render(<Probe />));

      return false;
    };
    await render();
    await press_send();
    await finish();
    await finish();

    expect(mocks.find_missing).toHaveBeenCalledTimes(2);
    expect_sent_once("bob@example.com");
  });

  it("stops when an address typed meanwhile is not valid", async () => {
    options.flush_recipients = () => true;
    await render();
    await press_send();
    await finish();

    expect(mocks.find_missing).toHaveBeenCalledTimes(1);
    expect(mocks.send).not.toHaveBeenCalled();
    expect(hook.is_sending).toBe(false);
  });

  it("sends once when Send is pressed twice", async () => {
    await render();
    await press_send();
    await press_send();
    await finish();

    expect(mocks.find_missing).toHaveBeenCalledTimes(1);
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it("does not schedule a message that is being sent", async () => {
    options.scheduled_time = new Date("2026-10-02T12:00:00Z");
    await render();
    await press_send();
    await act(async () => hook.handle_scheduled_send());
    await finish();

    expect(mocks.schedule).not.toHaveBeenCalled();
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it("does not schedule once the window closed", async () => {
    options.scheduled_time = new Date("2026-10-02T12:00:00Z");
    await render();
    await act(async () => {
      void hook.handle_scheduled_send();
      await settle();
    });
    options.draft_context_id_ref.current = null;
    await finish();

    expect(mocks.schedule).not.toHaveBeenCalled();
    expect(options.set_is_scheduling).toHaveBeenLastCalledWith(false);
  });

  it("can be sent again after Cancel", async () => {
    let answer: (allow: boolean) => void = () => undefined;

    prompt.mockImplementation(
      () =>
        new Promise<boolean>((resolve) => {
          answer = resolve;
        }),
    );
    await render();
    await press_send();
    await finish(BOTH);

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(hook.is_sending).toBe(false);

    await act(async () => answer(false));
    expect(mocks.send).not.toHaveBeenCalled();

    await press_send();
    await finish(BOTH);
    await act(async () => {
      answer(true);
      await settle();
    });

    expect(prompt).toHaveBeenCalledTimes(2);
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });
});

describe("a draft whose options this session already knows", () => {
  beforeEach(() => {
    options.expires_at = null;
    options.expiry_password = null;
    mocks.recall.mockReturnValue({ missing: NO_KINDS, is_complete: true });
  });

  it("is sent without a lookup", async () => {
    await render();
    await act(async () => hook.handle_send());

    expect(mocks.find_missing).not.toHaveBeenCalled();
    expect(prompt).not.toHaveBeenCalled();
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it("is scheduled without a lookup", async () => {
    options.scheduled_time = new Date("2026-10-02T12:00:00Z");
    await render();
    await act(async () => hook.handle_scheduled_send());

    expect(mocks.find_missing).not.toHaveBeenCalled();
    expect(mocks.schedule).toHaveBeenCalledTimes(1);
  });
});

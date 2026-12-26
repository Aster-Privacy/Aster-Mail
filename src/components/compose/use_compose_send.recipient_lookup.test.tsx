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
import { beforeEach, afterEach, it, expect, vi } from "vitest";
const mocks = vi.hoisted(() => ({
  t: (key: string) => key,
  preferences: {
    encrypt_emails: false,
    require_encryption: false,
    show_encryption_indicators: false,
  },
  user: { email: "me@astermail.org" },
  vault: {},
  send: vi.fn(),
  schedule: vi.fn(),
  toast: vi.fn(),
  classify: vi.fn(),
  accepted: vi.fn(async (_email: string) => false),
  thread_token: vi.fn(async (): Promise<string | undefined> => undefined),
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
  TOAST_DURATION_DEFAULT_MS: 4000,
}));
vi.mock("@/services/contacts_auto_save", () => ({
  auto_save_recipients_to_contacts: vi.fn(),
}));
vi.mock("@/services/api/contact_history", () => ({
  log_contact_activity: vi.fn(),
}));
vi.mock("@/services/thread_service", () => ({
  get_or_create_thread_token: mocks.thread_token,
}));
vi.mock("@/services/recipient_classification", () => {
  class RecipientLookupError extends Error {
    constructor() {
      super("lookup failed");
    }
  }

  return {
    classify_recipients: mocks.classify,
    is_internal_recipient: () => false,
    RecipientLookupError,
  };
});
vi.mock("@/services/crypto/encrypted_drafts", () => ({ draft_manager: {} }));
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
  settle_recipient_routes: async () => {
    await mocks.classify();

    return true;
  },
}));
vi.mock("@/components/compose/compose_failed_send_draft", () => ({
  save_failed_send_as_draft: vi.fn(),
}));
vi.mock("@/services/crypto/hosted_contact_route", () => ({
  is_external_route_accepted: mocks.accepted,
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

import { RecipientLookupError } from "@/services/recipient_classification";
import { record_field_lock_statuses } from "@/services/recipient_lock_state";
import { seed_known_preferences } from "@/tests/known_preferences";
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
  seed_known_preferences();
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-01T12:00:00Z"));
  reset_recent_sends();
  mocks.preferences.require_encryption = false;
  mocks.preferences.show_encryption_indicators = false;
  mocks.send.mockReset();
  mocks.send.mockResolvedValue(true);
  mocks.schedule.mockReset();
  mocks.schedule.mockResolvedValue({ data: { id: "scheduled-1" } });
  mocks.toast.mockClear();
  mocks.classify.mockReset();
  mocks.accepted.mockReset();
  mocks.accepted.mockResolvedValue(false);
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
    has_external_recipients: false,
    expires_at: null,
    expiry_password: null,
    scheduled_time: null,
    session_storage_key: "compose-test",
    on_close: vi.fn(),
    reset_form: vi.fn(),
    clear_all_errors: vi.fn(),
    set_is_scheduling: vi.fn(),
    is_sending_ref: { current: false },
    save_timer_ref: { current: null },
    draft_context_id_ref: { current: null },
  };
  root = createRoot(document.createElement("div"));
});
afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
});

it("stops the send and offers a retry when recipients cannot be classified", async () => {
  mocks.classify.mockRejectedValueOnce(new RecipientLookupError());
  await render();
  await act(async () => hook.handle_send());

  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledWith(
    "lookup failed",
    "error",
    4000,
    expect.objectContaining({ label: "common.retry" }),
  );

  mocks.classify.mockResolvedValueOnce(new Map());
  const action = mocks.toast.mock.calls[0][3] as { on_click: () => void };

  await act(async () => {
    action.on_click();
  });

  expect(mocks.send).toHaveBeenCalledTimes(1);
});

it("does not retry from the toast after the composer closes", async () => {
  mocks.classify.mockRejectedValueOnce(new RecipientLookupError());
  await render();
  await act(async () => hook.handle_send());

  const action = mocks.toast.mock.calls[0][3] as { on_click: () => void };

  await act(async () => root.unmount());
  root = createRoot(document.createElement("div"));
  action.on_click();

  expect(mocks.classify).toHaveBeenCalledTimes(1);
  expect(mocks.send).not.toHaveBeenCalled();
});

const LINKED_SENDER = {
  id: "linked-1",
  type: "external" as const,
  email: "me@outside.example",
  address_hash: "account-token",
  is_enabled: true,
};

async function expect_linked_send_refused() {
  await render();
  await act(async () => hook.handle_send());

  expect(mocks.send).not.toHaveBeenCalled();
  expect(options.on_close).not.toHaveBeenCalled();
  expect(options.reset_form).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledTimes(1);
  expect(mocks.toast).toHaveBeenCalledWith(
    "common.connected_account_no_protection",
    "error",
  );
}

it("keeps a password-protected message open when a linked account is chosen", async () => {
  options.selected_sender = LINKED_SENDER;
  options.expiry_password = "secret";

  await expect_linked_send_refused();
});

it("keeps an expiring message open when a linked account is chosen", async () => {
  options.selected_sender = LINKED_SENDER;
  options.expires_at = new Date("2026-10-08T12:00:00Z");

  await expect_linked_send_refused();
});

it("keeps the message open when encryption is required and a linked account is chosen", async () => {
  options.selected_sender = LINKED_SENDER;
  mocks.preferences.require_encryption = true;

  await expect_linked_send_refused();
});

it("keeps the message open when the lock is turned on and a linked account is chosen", async () => {
  options.selected_sender = LINKED_SENDER;
  mocks.preferences.show_encryption_indicators = true;
  await render();
  record_field_lock_statuses(hook.lock_scope, "to", [
    ["alice@example.com", { status: "available", internal: false }],
  ]);
  await act(async () => hook.toggle_pgp());

  await expect_linked_send_refused();

  await act(async () => hook.toggle_pgp());
  await act(async () => hook.handle_send());

  expect(mocks.send).toHaveBeenCalledTimes(1);
});

it("holds a linked account send when the lock is chosen with nobody outside", async () => {
  options.selected_sender = LINKED_SENDER;
  mocks.preferences.show_encryption_indicators = true;
  await render();
  await act(async () => hook.toggle_pgp());
  await act(async () => hook.handle_send());

  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledWith(
    "common.connected_account_no_protection",
    "error",
  );
});

it("sends through a linked account when no protection is chosen", async () => {
  options.selected_sender = LINKED_SENDER;
  await render();
  await act(async () => hook.handle_send());

  expect(mocks.send).toHaveBeenCalledTimes(1);
  expect(mocks.toast).not.toHaveBeenCalledWith(
    "common.connected_account_no_protection",
    "error",
  );
});

async function send_to_moved_address(): Promise<unknown> {
  mocks.preferences.show_encryption_indicators = true;
  await render();
  record_field_lock_statuses(hook.lock_scope, "to", [
    ["alice@example.com", { status: "encrypted", internal: true }],
  ]);
  await act(async () => hook.handle_send());

  expect(mocks.send).toHaveBeenCalledTimes(1);

  return (mocks.send.mock.calls[0][1] as { pgp_recipients?: string[] })
    .pgp_recipients;
}

it("keeps the lock when an Aster address resolves as outside at send time", async () => {
  expect(await send_to_moved_address()).toEqual(["alice@example.com"]);
});

it("keeps the lock when the accepted route cannot be read", async () => {
  mocks.accepted.mockRejectedValue(new Error("unreadable"));

  expect(await send_to_moved_address()).toEqual(["alice@example.com"]);
});

it("sends without the lock once the outside route was accepted", async () => {
  mocks.accepted.mockResolvedValue(true);

  expect(await send_to_moved_address()).toEqual([]);
});

it("keeps the lock shown at the click while a reply draft looks up its thread", async () => {
  let finish_lookup: (token: string) => void = () => undefined;

  mocks.thread_token.mockImplementationOnce(
    () =>
      new Promise<string>((resolve) => {
        finish_lookup = resolve;
      }),
  );
  mocks.preferences.show_encryption_indicators = true;
  options.edit_draft = {
    id: "draft-1",
    version: 1,
    draft_type: "reply",
    reply_to_id: "email-1",
    to_recipients: ["alice@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Report",
    message: "Hello",
    updated_at: "2026-10-01T11:00:00Z",
  };
  await render();
  record_field_lock_statuses(hook.lock_scope, "to", [
    ["alice@example.com", { status: "encrypted", internal: true }],
  ]);

  let sending: Promise<unknown> = Promise.resolve();

  await act(async () => {
    sending = Promise.resolve(hook.handle_send());
    await vi.waitFor(() => expect(mocks.thread_token).toHaveBeenCalled());
  });
  expect(mocks.send).not.toHaveBeenCalled();
  record_field_lock_statuses(hook.lock_scope, "to", [
    ["alice@example.com", { status: "unknown", internal: false }],
  ]);
  await act(async () => {
    finish_lookup("thread-1");
    await sending;
  });

  expect(mocks.send).toHaveBeenCalledTimes(1);
  expect(mocks.send.mock.calls[0][1]).toMatchObject({
    pgp_recipients: ["alice@example.com"],
  });
});

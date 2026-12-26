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
  user: { email: "me@astermail.org" },
  vault: {},
  send: vi.fn(),
  toast: vi.fn(),
  key_trusted: false,
  consent: { proceed: true } as { proceed: boolean; blocked_by?: string },
  enqueue: vi.fn(),
  delete_draft: vi.fn(),
  clear_context: vi.fn(),
  saved_key: vi.fn(),
  encrypt_emails: false,
  save_draft: vi.fn(),
  drop_queued_saves: vi.fn(),
  require_encryption: false,
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: mocks.t }) }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      encrypt_emails: mocks.encrypt_emails,
      show_encryption_indicators: true,
      auto_save_drafts: true,
      require_encryption: mocks.require_encryption,
    },
    has_loaded_from_server: true,
  }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: mocks.user, vault: mocks.vault }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: {}, is_feature_locked: () => false }),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: mocks.toast }));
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
  classify_recipients: async () => {},
  is_internal_recipient: (email: string) => email.endsWith("@astermail.org"),
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    drop_queued_saves: mocks.drop_queued_saves,
    get_context: (id: string) => ({ id, version: 3, is_deleted: false }),
    await_pending_save: async () => undefined,
    save_draft: mocks.save_draft,
    delete_draft: mocks.delete_draft,
    clear_context: mocks.clear_context,
  },
}));
vi.mock("@/native/capacitor_bridge", () => ({
  get_network_status: async () => ({ connected: false }),
  is_native_platform: () => true,
}));
vi.mock("@/native/offline_queue", () => ({ enqueue_action: mocks.enqueue }));
vi.mock("@/services/crypto/envelope", () => ({ array_to_base64: vi.fn() }));
vi.mock("@/components/compose/compose_send_actions", () => ({
  execute_internal_send: mocks.send,
  execute_external_email_send: mocks.send,
  execute_external_account_email_send: mocks.send,
}));
vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  find_saved_recipient_key: mocks.saved_key,
}));
vi.mock("@/services/key_trust_consent", () => ({
  ensure_external_key_trust: async () => mocks.key_trusted,
  settle_recipient_routes: async () => true,
}));
vi.mock("@/components/compose/compose_failed_send_draft", () => ({
  save_failed_send_as_draft: vi.fn(),
}));
vi.mock("@/services/post_quantum_consent", () => ({
  ensure_post_quantum_consent: async () => mocks.consent,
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

import { get_active_translations } from "@/lib/i18n/translations";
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
  mocks.send.mockReset();
  mocks.send.mockResolvedValue(true);
  mocks.toast.mockClear();
  mocks.save_draft.mockReset();
  mocks.save_draft.mockResolvedValue({ success: true, id: "draft-1" });
  mocks.drop_queued_saves.mockClear();
  mocks.key_trusted = false;
  mocks.consent = { proceed: true };
  mocks.encrypt_emails = false;
  mocks.enqueue.mockReset();
  mocks.enqueue.mockResolvedValue("queued-1");
  mocks.delete_draft.mockReset();
  mocks.delete_draft.mockResolvedValue(true);
  mocks.clear_context.mockClear();
  mocks.saved_key.mockReset();
  mocks.saved_key.mockResolvedValue(null);
  mocks.require_encryption = false;
  options = {
    recipients: { to: ["bob@example.com"], cc: [], bcc: [] },
    subject: "Plans",
    message: "Latest edit typed just before Send",
    attachments: [],
    contacts: [],
    selected_sender: {
      id: "primary",
      type: "primary",
      email: "me@astermail.org",
      is_enabled: true,
    },
    has_external_recipients: true,
    expires_at: new Date("2026-10-08T12:00:00Z"),
    enable_offline_queue: true,
    expiry_password: null,
    scheduled_time: null,
    session_storage_key: "compose-test",
    on_close: vi.fn(),
    reset_form: vi.fn(),
    clear_all_errors: vi.fn(),
    set_is_scheduling: vi.fn(),
    is_sending_ref: { current: false },
    save_timer_ref: { current: setTimeout(() => undefined, 60_000) },
    draft_context_id_ref: { current: "draft-1" },
  };
  root = createRoot(document.createElement("div"));
});
afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
});

function encrypt_by_default() {
  mocks.encrypt_emails = true;
  seed_known_preferences({ require_encryption: false, encrypt_emails: true });
}

function save_key_for(address: string) {
  mocks.saved_key.mockImplementation(async (email: string) =>
    email === address
      ? { fingerprint: "AA", accepted_missing: false, unreadable: false }
      : null,
  );
}

async function send() {
  await act(async () => hook.handle_send());
}

function expect_kept(message: string) {
  expect(mocks.enqueue).not.toHaveBeenCalled();
  expect(mocks.delete_draft).not.toHaveBeenCalled();
  expect(options.on_close).not.toHaveBeenCalled();
  expect(options.reset_form).not.toHaveBeenCalled();
  expect(options.draft_context_id_ref.current).toBe("draft-1");
  expect(options.is_sending_ref.current).toBe(false);
  expect(hook.is_sending).toBe(false);
  expect(mocks.toast).toHaveBeenCalledWith(message, "error");
}

function expect_queued_once() {
  expect(mocks.enqueue).toHaveBeenCalledTimes(1);
  expect(mocks.enqueue.mock.calls[0][0]).toBe("send_email");
  expect(mocks.delete_draft).toHaveBeenCalledTimes(1);
  expect(options.on_close).toHaveBeenCalledTimes(1);
}

it("keeps an expiring message open offline when encryption is turned on", async () => {
  await render();
  await act(async () => hook.toggle_pgp());
  await send();
  expect_kept(get_active_translations().common.expiry_no_pgp);

  options.expires_at = null;
  await render();
  await send();
  expect_queued_once();
});

it("keeps an expiring message open offline for a saved key", async () => {
  encrypt_by_default();
  save_key_for("bob@example.com");
  await render();
  await send();
  expect_kept(get_active_translations().common.expiry_no_pgp);
});

it("keeps an expiring message open offline when a lock is shown", async () => {
  await render();
  record_field_lock_statuses(hook.lock_scope, "to", [
    ["bob@example.com", { status: "encrypted", internal: false }],
  ]);
  await send();
  expect_kept(get_active_translations().common.expiry_no_pgp);
});

it("keeps a mixed expiring message open offline for a saved key", async () => {
  encrypt_by_default();
  save_key_for("bob@example.com");
  options.recipients = {
    to: ["alice@astermail.org"],
    cc: ["bob@example.com"],
    bcc: [],
  };
  await render();
  await send();
  expect_kept(get_active_translations().common.expiry_no_pgp);
});

it("releases the send when a recipient can't be checked", async () => {
  encrypt_by_default();
  mocks.saved_key.mockImplementation(() => {
    throw new TypeError("unavailable");
  });
  await render();
  await send();
  expect_kept("common.failed_to_queue_offline");
});

it("queues an allowed expiring message once offline", async () => {
  await render();
  await send();
  expect_queued_once();
  expect(mocks.enqueue.mock.calls[0][1]).toMatchObject({
    to: ["bob@example.com"],
    expires_at: "2026-10-08T12:00:00.000Z",
  });
});

it("queues a message without an expiry for a saved key offline", async () => {
  encrypt_by_default();
  save_key_for("bob@example.com");
  options.expires_at = null;
  await render();
  await send();
  expect_queued_once();
});

it("queues an expiring message between Aster addresses offline", async () => {
  encrypt_by_default();
  options.has_external_recipients = false;
  options.recipients = { to: ["alice@astermail.org"], cc: [], bcc: [] };
  await render();
  await send();
  expect_queued_once();
});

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
  internal: false,
  save_draft: vi.fn(),
  drop_queued_saves: vi.fn(),
  require_encryption: false,
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: mocks.t }) }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      encrypt_emails: false,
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
  is_internal_recipient: () => mocks.internal,
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    drop_queued_saves: mocks.drop_queued_saves,
    get_context: (id: string) => ({ id, version: 3, is_deleted: false }),
    await_pending_save: async () => undefined,
    save_draft: mocks.save_draft,
  },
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
  mocks.internal = false;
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
    expires_at: null,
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

it("keeps the latest edits when the key trust prompt is declined", async () => {
  await render();
  await act(async () => hook.handle_send());
  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.drop_queued_saves).toHaveBeenCalledWith("draft-1");
  expect(mocks.save_draft).toHaveBeenCalledTimes(1);
  expect(mocks.save_draft.mock.calls[0][0]).toBe("draft-1");
  expect(mocks.save_draft.mock.calls[0][1]).toMatchObject({
    subject: "Plans",
    message: "Latest edit typed just before Send",
    to_recipients: ["bob@example.com"],
  });
});

it("keeps the latest edits when the encryption consent is declined", async () => {
  mocks.internal = true;
  options.has_external_recipients = false;
  options.recipients = { to: ["alice@astermail.org"], cc: [], bcc: [] };
  mocks.consent = { proceed: false };
  await render();
  await act(async () => hook.handle_send());
  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.save_draft).toHaveBeenCalledTimes(1);
  expect(mocks.save_draft.mock.calls[0][1]).toMatchObject({
    message: "Latest edit typed just before Send",
  });
});

it("keeps an expiring outside message as a draft under required encryption", async () => {
  mocks.key_trusted = true;
  mocks.require_encryption = true;
  options.expires_at = new Date("2026-10-08T12:00:00Z");
  await render();
  await act(async () => hook.handle_send());
  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledWith("common.expiry_no_pgp", "error");
  expect(mocks.save_draft).toHaveBeenCalledTimes(1);
});

it("still sends an expiring outside message without required encryption", async () => {
  mocks.key_trusted = true;
  options.expires_at = new Date("2026-10-08T12:00:00Z");
  await render();
  await act(async () => hook.handle_send());
  expect(mocks.send).toHaveBeenCalledTimes(1);
});

it("lets the same message be sent again after a declined prompt", async () => {
  await render();
  await act(async () => hook.handle_send());
  mocks.key_trusted = true;
  await act(async () => hook.handle_send());
  expect(mocks.send).toHaveBeenCalledTimes(1);
});

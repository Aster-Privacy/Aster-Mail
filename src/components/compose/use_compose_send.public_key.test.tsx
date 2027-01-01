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
  preferences: { encrypt_emails: false, attach_public_key: false },
  has_key: true,
  user: { email: "me@astermail.org" },
  vault: {},
  send: vi.fn(),
  schedule: vi.fn(),
  toast: vi.fn(),
}));
vi.mock("@/services/public_key_attachment", () => ({
  resolve_attach_public_key: async (
    choice: boolean | undefined,
    preference: boolean | undefined,
  ) => mocks.has_key && (choice ?? preference) === true,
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
  is_internal_recipient: () => true,
}));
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
import { format_datetime_hint } from "@/utils/date_format";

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
  mocks.user.email = "me@astermail.org";
  mocks.send.mockReset();
  mocks.send.mockResolvedValue(true);
  mocks.schedule.mockReset();
  mocks.schedule.mockResolvedValue({ data: { id: "scheduled-1" } });
  mocks.toast.mockClear();
  options = {
    recipients: { to: ["alice@astermail.org"], cc: [], bcc: [] },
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

it("sends the public key flag when the default setting is on", async () => {
  mocks.preferences.attach_public_key = true;
  await render();
  await act(async () => hook.handle_send());
  expect(mocks.send.mock.calls[0][1].attach_public_key).toBe(true);
});

it("lets the message turn the default off", async () => {
  mocks.preferences.attach_public_key = true;
  options.current_draft_fields = () => ({
    draft_options: { attach_public_key: false },
  });
  await render();
  await act(async () => hook.handle_send());
  expect(mocks.send.mock.calls[0][1].attach_public_key).toBeUndefined();
});

it("says when a scheduled email will be sent", async () => {
  mocks.preferences.attach_public_key = false;
  options.scheduled_time = new Date("2026-10-02T09:00:00Z");
  await render();
  await act(async () => hook.handle_scheduled_send());
  expect(mocks.schedule).toHaveBeenCalledTimes(1);
  expect(options.on_close).toHaveBeenCalledTimes(1);
  expect(mocks.toast.mock.calls).toEqual([
    [
      `mail.scheduled_for ${format_datetime_hint(options.scheduled_time, true)}`,
      "success",
    ],
  ]);
});

it("says that a scheduled email is sent without its priority", async () => {
  mocks.preferences.attach_public_key = false;
  options.scheduled_time = new Date("2026-10-02T09:00:00Z");
  options.priority = "high";
  await render();
  await act(async () => hook.handle_scheduled_send());
  expect(mocks.schedule).toHaveBeenCalledTimes(1);
  expect(mocks.toast.mock.calls).toContainEqual([
    "common.scheduled_no_priority",
    "info",
  ]);
});

it("does not say that a refused email is scheduled", async () => {
  mocks.schedule.mockResolvedValue({ error: "refused" });
  options.scheduled_time = new Date("2026-10-02T09:00:00Z");
  await render();
  await act(async () => hook.handle_scheduled_send());
  expect(options.on_close).not.toHaveBeenCalled();
  expect(
    mocks.toast.mock.calls.filter((call) => call[1] === "success"),
  ).toEqual([]);
});

it("sends without the flag when the sender has no key", async () => {
  mocks.preferences.attach_public_key = true;
  mocks.has_key = false;
  await render();
  await act(async () => hook.handle_send());
  expect(mocks.send).toHaveBeenCalledTimes(1);
  expect(mocks.send.mock.calls[0][1].attach_public_key).toBeUndefined();
  mocks.has_key = true;
});

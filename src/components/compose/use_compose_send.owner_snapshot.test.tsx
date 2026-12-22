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
  user: { email: "me@astermail.org" } as { email: string; id?: string },
  schedule: vi.fn(),
  delete_draft: vi.fn(),
  gate: vi.fn(),
  vault: {},
  send: vi.fn(),
  toast: vi.fn(),
  live: "account-a" as string | null,
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: mocks.t }) }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { encrypt_emails: false, auto_save_drafts: true },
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
  is_internal_recipient: () => false,
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    drop_queued_saves: vi.fn(),
    get_context: () => undefined,
    get_context_account: () => null,
    await_pending_save: async () => undefined,
    save_draft: vi.fn(),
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
  ensure_external_key_trust: async () => true,
  settle_recipient_routes: async () => true,
}));
vi.mock("@/components/compose/compose_failed_send_draft", () => ({
  save_failed_send_as_draft: vi.fn(),
}));
vi.mock("@/services/post_quantum_consent", () => ({
  ensure_post_quantum_consent: async () => ({ proceed: true }),
}));
vi.mock("@/services/api/scheduled", () => ({
  create_scheduled_email: mocks.schedule,
}));
vi.mock("@/services/api/multi_drafts", () => ({
  delete_draft: mocks.delete_draft,
}));
vi.mock("@/services/scheduled_send_gate", () => ({
  check_scheduled_send: mocks.gate,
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
import { api_client } from "@/services/api/client";
import {
  apply_sending_status,
  reset_sending_state,
} from "@/services/sending_state";
import {
  begin_account_transition,
  register_account_count_source,
} from "@/services/compose_owner";
import { get_translations_async } from "@/lib/i18n/translations";

let root: Root;
let hook: UseComposeSendReturn;
let options: UseComposeSendOptions;
let end_transition: (() => void) | null = null;

function Probe() {
  hook = use_compose_send(options);

  return null;
}

async function render() {
  await act(async () => root.render(<Probe />));
}

async function notice(key: "send_now_other_account" | "send_kept_as_draft") {
  return (await get_translations_async("en")).common[key];
}

function sent_owner(): string | null | undefined {
  const ctx = mocks.send.mock.calls[0]?.[0] as
    { send_owner?: string | null } | undefined;

  return ctx?.send_owner;
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  reset_recent_sends();
  reset_sending_state();
  vi.spyOn(api_client, "get").mockResolvedValue({ error: "offline" });
  mocks.send.mockReset();
  mocks.send.mockResolvedValue(true);
  mocks.toast.mockClear();
  mocks.schedule.mockReset();
  mocks.schedule.mockResolvedValue({ data: { id: "scheduled-1" } });
  mocks.delete_draft.mockReset();
  mocks.gate.mockReset();
  mocks.gate.mockResolvedValue({ proceed: true });
  mocks.user = { email: "me@astermail.org" };
  mocks.live = "account-a";
  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => mocks.live as string,
  );
  register_account_count_source(() => 2);
  options = {
    recipients: { to: ["bob@example.com"], cc: [], bcc: [] },
    subject: "Plans",
    message: "Body",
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
    save_timer_ref: { current: null },
    draft_context_id_ref: { current: null },
  };
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
  end_transition?.();
  end_transition = null;
  register_account_count_source(() => 0);
  vi.restoreAllMocks();
});

it("sends under the account that was live when the compose opened", async () => {
  await render();

  await act(async () => hook.handle_send());

  expect(mocks.send).toHaveBeenCalledTimes(1);
  expect(sent_owner()).toBe("account-a");
});

it("keeps the compose open while the account is switching", async () => {
  await render();
  end_transition = begin_account_transition();
  mocks.live = "account-b";

  await act(async () => hook.handle_send());

  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledWith(
    await notice("send_kept_as_draft"),
    "info",
  );
  expect(options.on_close).not.toHaveBeenCalled();
});

it("refuses to send from another account once the switch ends", async () => {
  await render();
  mocks.live = "account-b";

  await act(async () => hook.handle_send());

  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledWith(
    await notice("send_now_other_account"),
    "info",
  );
  expect(options.on_close).not.toHaveBeenCalled();
});

it("keeps the compose open when no account owns it yet", async () => {
  end_transition = begin_account_transition();
  await render();

  await act(async () => hook.handle_send());

  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledWith(
    await notice("send_kept_as_draft"),
    "info",
  );
  expect(options.on_close).not.toHaveBeenCalled();

  end_transition();
  end_transition = null;
  mocks.live = "account-b";
  await render();
  await act(async () => hook.handle_send());

  expect(mocks.send).toHaveBeenCalledTimes(1);
  expect(sent_owner()).toBe("account-b");
});

it("keeps the visible account as owner when a compose opens mid switch", async () => {
  mocks.user = { email: "me@astermail.org", id: "account-a" };
  mocks.live = "account-b";
  await render();

  await act(async () => hook.handle_send());

  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledWith(
    await notice("send_now_other_account"),
    "info",
  );
  expect(options.on_close).not.toHaveBeenCalled();
});

it("refuses a scheduled send while the account is switching", async () => {
  options = { ...options, scheduled_time: new Date(Date.now() + 3_600_000) };
  await render();
  end_transition = begin_account_transition();

  await act(async () => hook.handle_scheduled_send());

  expect(mocks.schedule).not.toHaveBeenCalled();
  expect(mocks.delete_draft).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledWith(
    await notice("send_kept_as_draft"),
    "info",
  );
  expect(options.on_close).not.toHaveBeenCalled();
});

it("checks the scheduled send owner again after the schedule check waits", async () => {
  options = { ...options, scheduled_time: new Date(Date.now() + 3_600_000) };
  mocks.gate.mockImplementationOnce(async () => {
    mocks.live = "account-b";

    return { proceed: true };
  });
  await render();

  await act(async () => hook.handle_scheduled_send());

  expect(mocks.gate).toHaveBeenCalledTimes(1);
  expect(mocks.schedule).not.toHaveBeenCalled();
  expect(mocks.delete_draft).not.toHaveBeenCalled();
  expect(mocks.toast).toHaveBeenCalledWith(
    await notice("send_now_other_account"),
    "info",
  );
  expect(options.on_close).not.toHaveBeenCalled();
});

it("schedules for the account that is still live", async () => {
  options = { ...options, scheduled_time: new Date(Date.now() + 3_600_000) };
  await render();

  await act(async () => hook.handle_scheduled_send());

  expect(mocks.schedule).toHaveBeenCalledTimes(1);
});

it("keeps the compose open and sends nothing while sending is limited", async () => {
  await render();
  apply_sending_status({ sending_limited: true });

  await act(async () => hook.handle_send());

  expect(mocks.send).not.toHaveBeenCalled();
  expect(mocks.delete_draft).not.toHaveBeenCalled();
  expect(options.on_close).not.toHaveBeenCalled();
  expect(options.reset_form).not.toHaveBeenCalled();

  apply_sending_status({ sending_limited: false });
  await act(async () => hook.handle_send());

  expect(mocks.send).toHaveBeenCalledTimes(1);
});

it("schedules nothing while sending is limited", async () => {
  options = { ...options, scheduled_time: new Date(Date.now() + 3_600_000) };
  await render();
  apply_sending_status({ sending_limited: true });

  await act(async () => hook.handle_scheduled_send());

  expect(mocks.schedule).not.toHaveBeenCalled();
  expect(mocks.delete_draft).not.toHaveBeenCalled();
  expect(options.on_close).not.toHaveBeenCalled();
});

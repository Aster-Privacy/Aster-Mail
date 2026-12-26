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
  send_internal: vi.fn(),
  send_external: vi.fn(),
  toast: vi.fn(),
  internal_answer: true,
  store: new Map<string, unknown>(),
  save_draft: vi.fn(),
  drop_queued_saves: vi.fn(),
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
vi.mock("@/services/api/keys", () => ({
  is_internal_email: (email: string) => email.endsWith("@astermail.org"),
  get_recipient_public_key: async () => ({
    data: { public_key: "key", internal: mocks.internal_answer },
  }),
  discover_external_keys_batch: async (emails: string[]) => ({
    data: emails.map((email) => ({
      email,
      found: true,
      public_key: "key",
      fingerprint_change: null,
    })),
  }),
}));
vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
}));
vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
}));
vi.mock("@/services/crypto/secure_memory", () => ({
  zero_uint8_array: () => undefined,
}));
vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({
    readKey: async () => ({ getFingerprint: () => "fingerprint" }),
  }),
}));
vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(mocks.store),
  encrypted_get: async (key: string) => mocks.store.get(key) ?? null,
  encrypted_set: async (key: string, value: unknown) => {
    mocks.store.set(key, value);
  },
  encrypted_delete: async (key: string) => {
    mocks.store.delete(key);
  },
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
  execute_internal_send: mocks.send_internal,
  execute_mixed_send: mocks.send_external,
  execute_external_email_send: mocks.send_external,
  execute_external_account_email_send: mocks.send_external,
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

import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import {
  check_and_pin_identity,
  check_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";
import { set_key_trust_prompt_handler } from "@/services/key_trust_consent";
import {
  begin_recipient_classification_session,
  clear_recipient_classification_cache,
} from "@/services/recipient_classification";

const contact = "dana@customer.example";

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
beforeEach(async () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-01T12:00:00Z"));
  reset_recent_sends();
  mocks.send_internal.mockReset();
  mocks.send_internal.mockResolvedValue(true);
  mocks.send_external.mockReset();
  mocks.send_external.mockResolvedValue(true);
  mocks.toast.mockClear();
  mocks.save_draft.mockReset();
  mocks.save_draft.mockResolvedValue({ success: true, id: "draft-1" });
  mocks.drop_queued_saves.mockClear();
  mocks.internal_answer = true;
  mocks.store.clear();
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_recipient_classification_cache();
  set_key_trust_prompt_handler(null);
  await check_owner_key_pin(contact, "key");
  await check_and_pin_identity(contact, btoa("identity-key-material"));
  mocks.internal_answer = false;
  begin_recipient_classification_session();
  options = {
    recipients: { to: [contact], cc: [], bcc: [] },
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

async function send_now() {
  await render();
  await act(async () => hook.handle_send());
}

it("does not send to a hosted contact reported as outside without a prompt handler", async () => {
  await send_now();
  expect(mocks.send_external).not.toHaveBeenCalled();
  expect(mocks.send_internal).not.toHaveBeenCalled();
  expect(mocks.save_draft).toHaveBeenCalledTimes(1);
});

it.each([
  ["single", [contact]],
  ["mixed", [contact, "alice@astermail.org"]],
])("keeps a %s message unsent when the user declines", async (_kind, to) => {
  const prompt = vi.fn(async () => false);
  options.recipients = { to, cc: [], bcc: [] };
  set_key_trust_prompt_handler(prompt);
  await send_now();
  expect(prompt).toHaveBeenCalledTimes(1);
  expect(mocks.send_external).not.toHaveBeenCalled();
  expect(mocks.send_internal).not.toHaveBeenCalled();
  expect(mocks.save_draft).toHaveBeenCalledTimes(1);
});

it("sends outside after the user agrees once", async () => {
  const prompt = vi.fn(async () => true);
  set_key_trust_prompt_handler(prompt);
  await send_now();
  expect(prompt).toHaveBeenCalledTimes(1);
  expect(mocks.send_external).toHaveBeenCalledTimes(1);
});

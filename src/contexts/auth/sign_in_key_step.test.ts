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
import type { EncryptedVault } from "@/services/crypto/key_manager_core";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

interface StoredUser {
  id: string;
  email: string;
}

const h = vi.hoisted(() => ({
  accounts: [] as { id: string; user: StoredUser; added_at: number }[],
  current: null as string | null,
  expected: null as string | null,
  steps: [] as string[],
  fail_store: false,
  handoff: null as Record<string, unknown> | null,
  navigate: () => undefined,
  t: (key: string) => key,
}));

const nothing = vi.hoisted(() => () => undefined);
const nothing_later = vi.hoisted(() => async () => undefined);

vi.mock("@/services/startup_list_prefetch", () => ({
  start_startup_list_prefetch: nothing,
}));
vi.mock("react-router-dom", () => ({ useNavigate: () => h.navigate }));
vi.mock("./session_passphrase", () => ({
  store_encrypted_vault: nothing,
  get_stored_encrypted_vault: () => null,
  clear_stored_encrypted_vault: nothing,
  store_session_passphrase: nothing_later,
  get_session_passphrase: async () => null,
  clear_session_passphrase: nothing_later,
  is_session_passphrase_pin_locked: () => false,
}));
vi.mock("./vault_decryption", () => ({
  decrypt_vault_with_lock: nothing_later,
  ensure_level2_storage: nothing,
  record_password_strength_from_input: nothing,
}));
vi.mock("./sibling_session_handoff", () => ({
  obtain_sibling_session: async () => h.handoff,
  resume_sibling_auto_sign_in: nothing,
  should_attempt_boot_handoff: () => h.handoff !== null,
}));
vi.mock("./purge_local_data", () => ({ purge_all_local_data: nothing_later }));
vi.mock("./auth_helpers", () => ({
  AUTH_VERIFY_TIMEOUT_MS: 1000,
  clear_account_scoped_caches: nothing_later,
  safe_log_error: nothing,
  with_timeout: async (promise: Promise<unknown>) => promise,
}));
vi.mock("./signed_out_account_caches", () => ({
  clear_signed_out_account_caches: nothing_later,
}));
vi.mock("./pending_sign_out", () => ({
  finish_pending_sign_out: nothing_later,
}));
vi.mock("./stale_local_vault_restore", () => ({
  restore_from_server_vault: nothing_later,
}));
vi.mock("./session_confirmation", () => ({
  begin_session_confirmation: nothing,
  end_session_confirmation: nothing,
  session_confirmed_for: () => true,
}));
vi.mock("./rolled_back_vault_notice", () => ({
  refuse_rolled_back_vault_with_notice: nothing,
}));
vi.mock("./shared_mailbox_startup", () => ({
  needs_shared_mailbox_sign_in: () => false,
  sign_in_to_shared_mailbox: async () => false,
}));
vi.mock("@/services/crypto/recovery_backup_refresh", () => ({
  check_recovery_backup_coverage: nothing_later,
}));
vi.mock("@/native/desktop_device_auth", () => ({
  init_desktop_device_auth: nothing_later,
  device_id_verified_for: () => false,
  forget_device_account: nothing_later,
}));
vi.mock("@/services/api/auth", () => ({
  verify_auth_status: async () => ({}),
  get_user_info: async () => ({}),
}));
vi.mock("@/services/pgp_rekey_service", () => ({
  rekey_pgp_if_needed: nothing_later,
}));
vi.mock("@/services/pgp_uid_service", () => ({
  republish_identity_with_new_address: nothing_later,
}));
vi.mock("@/services/shared_mailbox_session", () => ({
  sync_shared_mailbox_grants: nothing_later,
  clear_shared_mailbox_session: nothing_later,
  is_shared_session_trusted: async () => true,
}));
vi.mock("@/services/api/switch", () => ({
  get_account_limit: async () => ({}),
  link_account_device: async () => ({}),
  unlink_account_device: async () => ({}),
}));
vi.mock("@/services/sync_client", () => ({
  sync_client: { connect: nothing_later, disconnect: nothing },
}));
vi.mock("@/services/session_timeout_service", () => ({
  start_session_timeout: nothing,
  stop_session_timeout: nothing,
  clear_session_timeout_data: nothing,
}));
vi.mock("@/services/crypto/recovery_reencrypt", () => ({
  check_and_run_recovery_reencryption: nothing_later,
}));
vi.mock("@/hooks/mail_events", () => ({ emit_auth_ready: nothing }));
vi.mock("@/services/labels/ensure_defaults", () => ({
  ensure_default_labels: nothing_later,
}));
vi.mock("@/services/crypto/ensure_pgp_key_published", () => ({
  ensure_pgp_key_published: nothing_later,
}));
vi.mock("@/services/api/recovery_email", () => ({
  prime_server_recovery_email: nothing_later,
}));
vi.mock("@/services/routing/connection_store", () => ({
  connection_store: { sync_from_server: nothing_later },
}));
vi.mock("@/lib/preferred_sender", () => ({
  load_preferred_sender_from_server: nothing_later,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: nothing }));
vi.mock("@/lib/hard_redirect", () => ({ hard_redirect: nothing }));
vi.mock("@/lib/account_index_url", () => ({
  account_index_routing_enabled: () => false,
  app_pathname: () => "/",
}));
vi.mock("@/lib/tab_account", () => ({
  is_account_choice_required: () => false,
}));
vi.mock("@/services/app_lock_store", () => ({
  clear_app_lock_config: nothing,
  clear_session_unlock: nothing,
}));
vi.mock("@/services/app_lock_wrap", () => ({
  wait_for_app_unlock: nothing_later,
}));
vi.mock("@/services/app_lock_unlock", () => ({
  release_app_lock: nothing_later,
}));
vi.mock("@/services/category_index", () => ({
  delete_category_index_for_account: nothing_later,
}));
vi.mock("@/services/crypto/device_recovery_store", () => ({
  delete_user_device_snapshots: nothing_later,
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/services/current_identity", () => ({
  remember_current_user: nothing,
}));
vi.mock("@/services/crypto/login_proof", () => ({
  flush_pending_login_enrollment: nothing_later,
  seed_login_salt_record_from_session: nothing_later,
}));
vi.mock("@/services/account_manager", () => ({
  accounts_storage_failure: () => "none",
  accounts_storage_unreadable: () => false,
  initialize_accounts: async () => ({
    accounts: h.accounts,
    current_account_id: h.current,
  }),
  get_all_accounts: async () => [...h.accounts],
  get_current_account: async () =>
    h.accounts.find((account) => account.id === h.current) ?? null,
  add_account: async (user: StoredUser) => {
    h.steps.push("save_account");
    if (h.fail_store) return { success: false };
    if (!h.accounts.some((account) => account.id === user.id)) {
      h.accounts.push({ id: user.id, user, added_at: 1 });
    }
    h.current = user.id;

    return { success: true };
  },
  remove_account: nothing_later,
  switch_account: async () => null,
  update_account_user: nothing_later,
  update_account_tokens: nothing_later,
  update_account_device_id: nothing_later,
  device_id_claimed_by_other_account: async () => false,
  get_account_kind: async () => "personal",
}));
vi.mock("@/services/api/client", () => {
  const known: Record<string, unknown> = {
    set_expected_user_id: (user_id: string | null) => {
      h.expected = user_id;
    },
    get: async () => ({ error: "Resource not found", code: "NOT_FOUND" }),
    put: async () => ({ error: "Service unavailable", code: "SERVER_ERROR" }),
    post: async () => ({ data: {} }),
  };

  return {
    api_client: new Proxy(known, {
      get: (target, name) => target[String(name)] ?? nothing,
    }),
  };
});
vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: async () => false,
}));
vi.mock("@/services/crypto/memory_key_store", async (original) => {
  const actual =
    await original<typeof import("@/services/crypto/memory_key_store")>();

  return {
    ...actual,
    store_vault_in_memory: async (
      ...args: Parameters<typeof actual.store_vault_in_memory>
    ) => {
      h.steps.push("open_vault");
      await actual.store_vault_in_memory(...args);
    },
  };
});
vi.mock("@/services/crypto/storage_rotation/background", () => ({
  hold_vault_step: () => {
    let held = true;

    h.steps.push("hold");

    const end = (step: string) => () => {
      if (held) h.steps.push(step);
      held = false;
    };

    return { release: end("release"), abandon: end("abandon") };
  },
  prepare_storage_key_gate: () => h.steps.push("prepare"),
  run_storage_key_maintenance: async (passphrase: string) => {
    h.steps.push(`start ${h.current} ${h.expected} ${passphrase}`);

    return "reseal_started";
  },
}));

import { prepare_sign_in_key_step } from "./storage_key_jobs";
import { use_auth_account_state } from "./use_auth_account_state";

import {
  clear_vault_from_memory,
  store_vault_in_memory,
} from "@/services/crypto/memory_key_store";

const PASSWORD = "sign-in-key-step-passphrase";
const FIRST = { id: "user-first", email: "first@example.test" };
const SECOND = { id: "user-second", email: "second@example.test" };

type Hook = ReturnType<typeof use_auth_account_state>;
type SignInUser = Parameters<Hook["login"]>[0];

let unmount: (() => void) | null = null;

function make_vault(name: string): EncryptedVault {
  return {
    identity_key: `identity-${name}`,
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
  } as EncryptedVault;
}

async function open_page(): Promise<{ current: Hook }> {
  const result = { current: undefined as unknown as Hook };
  const root = createRoot(document.createElement("div"));

  function Probe() {
    result.current = use_auth_account_state();

    return null;
  }

  await act(async () => {
    root.render(createElement(Probe));
  });
  await vi.waitFor(() => expect(result.current.state.is_loading).toBe(false));
  unmount = () => act(() => root.unmount());

  return result;
}

async function sign_in(
  page: { current: Hook },
  action: "login" | "add_account",
  user: StoredUser,
) {
  h.steps = [];
  await act(async () => {
    await page.current[action](
      user as unknown as SignInUser,
      make_vault(user.id),
      PASSWORD,
    );
  });
}

beforeEach(() => {
  localStorage.clear();
  h.accounts = [];
  h.current = null;
  h.expected = null;
  h.steps = [];
  h.fail_store = false;
  h.handoff = null;
});

afterEach(() => {
  unmount?.();
  unmount = null;
  clear_vault_from_memory();
});

describe("storage key step at sign-in", () => {
  it.each(["login", "add_account"] as const)(
    "%s prepares it before the vault opens and starts it for the saved account",
    async (action) => {
      const page = await open_page();

      if (action === "add_account") await sign_in(page, "login", FIRST);
      await sign_in(page, action, SECOND);

      expect(h.steps).toEqual([
        "hold",
        "prepare",
        "open_vault",
        "save_account",
        "release",
        `start ${SECOND.id} ${SECOND.id} ${PASSWORD}`,
      ]);
      expect(page.current.state.is_authenticated).toBe(true);
    },
  );

  it("login gives the step up when the account can't be saved", async () => {
    const page = await open_page();

    h.fail_store = true;
    await sign_in(page, "login", FIRST);

    expect(h.steps).toEqual([
      "hold",
      "prepare",
      "open_vault",
      "save_account",
      "abandon",
    ]);
    expect(page.current.state.is_authenticated).toBe(true);
  });

  it("leaves the step of an account opened in the meantime alone", async () => {
    const step = prepare_sign_in_key_step(FIRST.id, PASSWORD);

    await store_vault_in_memory(make_vault(SECOND.id), PASSWORD, SECOND.id);
    step.abandon();

    expect(h.steps).toEqual(["hold", "prepare", "open_vault", "release"]);
  });

  it("releases the step when the account can't be saved", async () => {
    const page = await open_page();

    await sign_in(page, "login", FIRST);
    h.fail_store = true;
    await sign_in(page, "add_account", SECOND);

    expect(h.steps).toEqual([
      "hold",
      "prepare",
      "open_vault",
      "save_account",
      "release",
    ]);
  });
});

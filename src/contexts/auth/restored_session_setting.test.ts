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
  username: string;
  email: string;
}

const h = vi.hoisted(() => ({
  accounts: [] as { id: string; user: StoredUser; added_at: number }[],
  current: null as string | null,
  expected: null as string | null,
  authenticated: false,
  hint: true,
  account_info_requests: 0,
  answer_account_info: async (): Promise<unknown> => ({}),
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
  get_stored_encrypted_vault: () => ({
    encrypted_vault: "sealed",
    vault_nonce: "nonce",
  }),
  clear_stored_encrypted_vault: nothing,
  store_session_passphrase: nothing_later,
  get_session_passphrase: async () => "passphrase",
  clear_session_passphrase: nothing_later,
  is_session_passphrase_pin_locked: () => false,
}));
vi.mock("./vault_decryption", () => ({
  decrypt_vault_with_lock: async () => ({
    identity_key: "identity",
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
  }),
  ensure_level2_storage: nothing,
  record_password_strength_from_input: nothing,
}));
vi.mock("./sibling_session_handoff", () => ({
  obtain_sibling_session: async () => null,
  resume_sibling_auto_sign_in: nothing,
  should_attempt_boot_handoff: () => false,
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
  read_pending_sign_out: () => null,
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
vi.mock("@/services/pgp_rekey_service", () => ({
  rekey_pgp_if_needed: nothing_later,
  settle_pending_rekey: nothing_later,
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
vi.mock("@/services/session_timeout_service", () => ({
  start_session_timeout: nothing,
  stop_session_timeout: nothing,
  clear_session_timeout_data: nothing,
}));
vi.mock("@/services/crypto/recovery_reencrypt", () => ({
  check_and_run_recovery_reencryption: nothing_later,
}));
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
  connection_store: {
    sync_from_server: nothing_later,
    fetch_connection_info: nothing_later,
    get_method: () => "direct",
    get_cdn_relay_url: () => null,
    subscribe: () => nothing,
  },
}));
vi.mock("@/lib/preferred_sender", () => ({
  load_preferred_sender_from_server: nothing_later,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: nothing }));
vi.mock("@/lib/hard_redirect", () => ({ hard_redirect: nothing }));
vi.mock("@/lib/account_index_url", async (original) => ({
  ...(await original<typeof import("@/lib/account_index_url")>()),
  account_index_routing_enabled: () => false,
  app_pathname: () => "/",
}));
vi.mock("@/lib/tab_account", async (original) => ({
  ...(await original<typeof import("@/lib/tab_account")>()),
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
  sync_recent: nothing_later,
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
    is_authenticated: () => h.authenticated,
    set_authenticated: (value: boolean) => {
      h.authenticated = value;
    },
    get_expected_user_id: () => h.expected,
    set_expected_user_id: (user_id: string | null) => {
      h.expected = user_id;
    },
    get_access_token: () => "token",
    get_cached_user_info: () => null,
    has_session_hint: () => h.hint,
    hold_requests_until: (verdict: Promise<boolean>) => verdict,
    verify_initial_auth: async () => true,
    load_tokens_for_account: async () => true,
    refresh_session: async () => true,
    get: async (url: string) => {
      if (url !== "/core/v1/auth/me") {
        return { error: "Resource not found", code: "NOT_FOUND" };
      }

      h.account_info_requests += 1;

      return h.answer_account_info();
    },
    post: async () => ({ data: {} }),
    put: async () => ({ data: {} }),
  };

  return {
    api_client: new Proxy(known, {
      get: (target, name) => target[String(name)] ?? nothing,
    }),
  };
});
vi.mock("@/services/crypto/ensure_ratchet_keys", async (original) => ({
  ...(await original<typeof import("@/services/crypto/ensure_ratchet_keys")>()),
  ensure_ratchet_keys: async () => false,
}));

import { use_auth_account_state } from "./use_auth_account_state";

import { clear_vault_from_memory } from "@/services/crypto/memory_key_store";
import {
  forget_lockdown_values,
  is_lockdown_held,
  subscribe_lockdown_hold,
} from "@/services/lockdown_pending";
import { is_lockdown_enabled } from "@/services/lockdown_store";
import { sync_client } from "@/services/sync_client";

const USER = {
  id: "user-returning",
  username: "returning",
  email: "returning@example.test",
};
const SETTING_KEY = `aster:lockdown:${USER.id}`;
const SOCKET_URL = "wss://app.astermail.org/ws";
const PASSWORD = "returning-passphrase";
const VAULT = {
  identity_key: "identity",
  signed_prekey: "",
  signed_prekey_private: "",
  recovery_codes: [],
} as unknown as EncryptedVault;

class FakeSocket {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSING = 2;
  static readonly CLOSED = 3;
  static opened: { url: string; setting: string | null }[] = [];

  readyState = FakeSocket.CONNECTING;
  onopen: (() => void) | null = null;
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: (() => void) | null = null;
  onclose: (() => void) | null = null;

  constructor(url: string) {
    FakeSocket.opened.push({
      url,
      setting: localStorage.getItem(SETTING_KEY),
    });
  }

  send(): void {}

  close(): void {
    this.readyState = FakeSocket.CLOSED;
  }
}

vi.stubGlobal("WebSocket", FakeSocket);

type Hook = ReturnType<typeof use_auth_account_state>;
type SignInUser = Parameters<Hook["login"]>[0];

let unmount: (() => void) | null = null;
let stop_watching: (() => void) | null = null;
let settings_at_release: (string | null)[] = [];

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
  unmount = () => act(() => root.unmount());
  await vi.waitFor(() => expect(result.current.state.is_loading).toBe(false));

  return result;
}

function account_info(enabled: boolean) {
  return {
    data: {
      user_id: USER.id,
      username: USER.username,
      email: USER.email,
      lockdown_mode_enabled: enabled,
    },
  };
}

function hold_answer(): (enabled: boolean) => Promise<void> {
  let give: (answer: unknown) => void = () => {};
  const answer = new Promise<unknown>((resolve) => {
    give = resolve;
  });

  h.answer_account_info = () => answer;

  return async (enabled) => {
    await act(async () => {
      give(account_info(enabled));
      await answer;
    });
  };
}

async function settled() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 200));
  });
}

async function expect_waiting(requests = 2) {
  await vi.waitFor(() => {
    expect(sync_client.connect).toHaveBeenCalled();
    expect(h.account_info_requests).toBeGreaterThanOrEqual(requests);
  }, 5_000);
  await settled();
  expect(is_lockdown_held()).toBe(true);
  expect(localStorage.getItem(SETTING_KEY)).toBeNull();
  expect(FakeSocket.opened).toEqual([]);
}

async function expect_known(enabled: boolean) {
  const stored = enabled ? "1" : "0";

  await vi.waitFor(() => expect(is_lockdown_held()).toBe(false), 10_000);
  await settled();
  expect(settings_at_release).toEqual([stored]);
  expect(localStorage.getItem(SETTING_KEY)).toBe(stored);
  expect(is_lockdown_enabled(USER.id)).toBe(enabled);
  expect(FakeSocket.opened).toEqual(
    enabled ? [] : [{ url: SOCKET_URL, setting: "0" }],
  );
  if (!enabled) return;

  await expect(sync_client.connect()).rejects.toThrow();
  expect(FakeSocket.opened).toEqual([]);
}

beforeEach(() => {
  localStorage.clear();
  forget_lockdown_values();
  vi.stubEnv("VITE_API_URL", "https://app.astermail.org/api");
  vi.spyOn(sync_client, "connect");
  FakeSocket.opened = [];
  h.accounts = [{ id: USER.id, user: USER, added_at: 1 }];
  h.current = USER.id;
  h.expected = null;
  h.authenticated = false;
  h.hint = true;
  h.account_info_requests = 0;
  settings_at_release = [];
  stop_watching = subscribe_lockdown_hold(() => {
    if (is_lockdown_held()) return;
    settings_at_release.push(localStorage.getItem(SETTING_KEY));
  });
});

afterEach(() => {
  stop_watching?.();
  stop_watching = null;
  sync_client.disconnect();
  unmount?.();
  unmount = null;
  h.expected = null;
  forget_lockdown_values();
  clear_vault_from_memory();
  localStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe("a saved session without a stored setting", () => {
  it.each([
    ["off", "before the session is checked", false, true],
    ["off", "after the session is checked", false, false],
    ["on", "before the session is checked", true, true],
    ["on", "after the session is checked", true, false],
  ] as const)(
    "waits for the answer %s when the page opens %s",
    async (_answer, _when, enabled, hint) => {
      h.hint = hint;

      const answer = hold_answer();
      const page = await open_page();

      expect(page.current.state.is_authenticated).toBe(true);
      await expect_waiting();
      await answer(enabled);
      await expect_known(enabled);
    },
  );

  it.each([
    ["an error answer", "off", false],
    ["an error answer", "on", true],
    ["a dropped request", "off", false],
    ["a dropped request", "on", true],
  ] as const)(
    "keeps waiting through %s until the answer is %s",
    async (failure, _answer, enabled) => {
      h.answer_account_info = async () => {
        if (failure === "a dropped request") throw new TypeError("no network");

        return { error: "Service unavailable", code: "SERVER_ERROR" };
      };

      await open_page();
      await expect_waiting();
      h.answer_account_info = async () => account_info(enabled);
      await expect_known(enabled);
    },
  );
});

describe("a password sign-in without a stored setting", () => {
  it.each([
    ["off", false],
    ["on", true],
  ] as const)("waits for the answer %s", async (_answer, enabled) => {
    h.accounts = [];
    h.current = null;

    const answer = hold_answer();
    const page = await open_page();

    expect(page.current.state.is_authenticated).toBe(false);
    await act(async () => {
      await page.current.login(USER as unknown as SignInUser, VAULT, PASSWORD);
    });
    expect(page.current.state.is_authenticated).toBe(true);
    await expect_waiting();
    await answer(enabled);
    await expect_known(enabled);
  });
});

describe("a second account without a stored setting", () => {
  it.each([
    ["off", false],
    ["on", true],
  ] as const)("waits for the answer %s", async (_answer, enabled) => {
    const first = {
      id: "user-first",
      username: "first",
      email: "first@example.test",
    };
    const first_key = `aster:lockdown:${first.id}`;

    localStorage.setItem(first_key, "0");
    h.accounts = [{ id: first.id, user: first, added_at: 1 }];
    h.current = first.id;
    h.answer_account_info = async () => ({
      data: {
        user_id: first.id,
        username: first.username,
        email: first.email,
        lockdown_mode_enabled: false,
      },
    });

    const page = await open_page();

    await settled();
    expect(page.current.state.current_account_id).toBe(first.id);
    expect(is_lockdown_held()).toBe(false);
    sync_client.disconnect();
    vi.mocked(sync_client.connect).mockClear();
    FakeSocket.opened = [];
    settings_at_release = [];
    h.account_info_requests = 0;

    const answer = hold_answer();

    await act(async () => {
      await page.current.add_account(
        USER as unknown as SignInUser,
        VAULT,
        PASSWORD,
      );
    });
    expect(page.current.state.current_account_id).toBe(USER.id);
    await expect_waiting(1);
    await answer(enabled);
    await expect_known(enabled);
    expect(localStorage.getItem(first_key)).toBe("0");
  });
});

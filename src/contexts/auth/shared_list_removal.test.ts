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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  device: new Map<string, unknown>(),
  keys: new Map<string, unknown>(),
  hub: [] as { id: string; is_current: boolean }[],
  hub_changed: (() => {}) as () => void,
  expected: null as string | null,
  authenticated: false,
  navigate: () => undefined,
  location: { pathname: "/", search: "", hash: "", state: null, key: "a" },
  t: (key: string) => key,
}));

const nothing = vi.hoisted(() => () => undefined);
const nothing_later = vi.hoisted(() => async () => undefined);

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: async (key: string, value: unknown) => {
    h.device.set(key, JSON.parse(JSON.stringify(value)));
  },
  device_retrieve_strict: async (key: string) =>
    h.device.has(key) ? JSON.parse(JSON.stringify(h.device.get(key))) : null,
  wipe_all_storage: nothing_later,
}));
vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.keys),
  encrypted_get: async () => null,
  encrypted_set: nothing_later,
  encrypted_delete: async (key: string) => {
    h.keys.delete(key);
  },
}));
vi.mock("@/services/offline_email_cache", () => ({
  clear_email_cache: nothing_later,
}));
vi.mock("@/services/search_index_store", () => ({
  clear_search_snapshots: nothing_later,
}));
vi.mock("@/services/api/preferences", () => ({
  clear_preferences_cache: nothing,
  forget_account_preferences_cache: nothing,
}));
vi.mock("@/services/contact_email_index", () => ({
  invalidate_contact_email_index: nothing,
}));
vi.mock("@/services/crypto/guard_key_store", () => ({
  delete_guard_record: nothing_later,
  delete_guard_hints_for: nothing_later,
}));
vi.mock("@/services/account_hub_link", () => ({
  uses_account_hub: () => true,
  read_hub_accounts: async () => [...h.hub],
  on_hub_accounts_changed: (listener: () => void) => {
    h.hub_changed = listener;

    return () => {};
  },
  set_hub_current_account: nothing_later,
  sign_out_hub_accounts: nothing_later,
}));
vi.mock("@/services/startup_list_prefetch", () => ({
  start_startup_list_prefetch: nothing,
}));
vi.mock("react-router-dom", () => ({
  useNavigate: () => h.navigate,
  useLocation: () => h.location,
}));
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
  ensure_level2_storage: nothing_later,
  record_password_strength_from_input: nothing,
}));
vi.mock("./sibling_session_handoff", () => ({
  obtain_sibling_session: async () => null,
  pause_sibling_auto_sign_in: nothing,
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
  clear_signed_out_account_caches: async () => true,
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
  clear_device_session: nothing_later,
  keep_pairing_after_sign_out: nothing_later,
  mark_explicit_sign_out: nothing,
  release_device_after_sign_out: nothing_later,
  is_tauri: () => false,
  read_device_passphrase: async () => null,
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
  ensure_shared_grant_access: nothing_later,
  perform_shared_mailbox_login: nothing_later,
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
vi.mock("@/services/crypto/ensure_ratchet_keys", async (original) => ({
  ...(await original<typeof import("@/services/crypto/ensure_ratchet_keys")>()),
  ensure_ratchet_keys: async () => false,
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
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: { drop_account_holds: nothing },
}));
vi.mock("@/hooks/use_undo_send", () => ({
  drop_account_undo_state: nothing_later,
}));
vi.mock("@/services/guard/guard_leave", () => ({
  leave_guard_on_sign_out: nothing_later,
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/services/current_identity", () => ({
  remember_current_user: nothing,
}));
vi.mock("@/services/crypto/login_proof", () => ({
  flush_pending_login_enrollment: nothing_later,
  seed_login_salt_record_from_session: nothing_later,
}));
vi.mock("@/services/sync_client", () => ({
  sync_client: {
    connect: nothing_later,
    disconnect: nothing,
    subscribe: () => nothing,
    on: () => nothing,
  },
}));

const FIRST = "3c74a773-b6e8-40ed-a375-c9a26fe97d04";
const SECOND = "1c2eabd0-ebdf-4f68-90d9-305cab7bc69a";

function user(id: string) {
  return { id, username: id.slice(0, 8), email: `${id.slice(0, 8)}@x.test` };
}

vi.mock("@/services/api/client", () => {
  const known: Record<string, unknown> = {
    is_authenticated: () => h.authenticated,
    set_authenticated: (value: boolean) => {
      h.authenticated = value;
    },
    get_expected_user_id: () => h.expected,
    set_expected_user_id: (id: string | null) => {
      h.expected = id;
    },
    get_access_token: () => "token",
    get_cached_user_info: () => null,
    has_session_hint: () => true,
    can_persist_session: () => true,
    hold_requests_until: (verdict: Promise<boolean>) => verdict,
    verify_initial_auth: async () => true,
    load_tokens_for_account: async () => true,
    refresh_session: async () => true,
    reestablish_session_for_account: async () => "unavailable",
    get: async (url: string) =>
      url === "/core/v1/auth/me"
        ? {
            data: {
              user_id: "3c74a773-b6e8-40ed-a375-c9a26fe97d04",
              username: "3c74a773",
              email: "3c74a773@x.test",
            },
          }
        : { error: "Resource not found", code: "NOT_FOUND" },
    post: async () => ({ data: {} }),
    put: async () => ({ data: {} }),
  };

  return {
    api_client: new Proxy(known, {
      get: (target, name) => target[String(name)] ?? nothing,
    }),
  };
});

const { use_auth_provider_state } = await import("./use_auth_provider_state");
const { get_all_accounts, reload_accounts_from_storage } = await import(
  "@/services/account_manager"
);

type Hook = ReturnType<typeof use_auth_provider_state>;

let unmount: (() => void) | null = null;

function saved_keys(uid: string): string[] {
  return [`ratchet_identity_pin_${uid}_h2_contact`, `storage_name_key_${uid}`];
}

async function open_page(): Promise<{ current: Hook }> {
  const result = { current: undefined as unknown as Hook };
  const root = createRoot(document.createElement("div"));

  function Probe() {
    result.current = use_auth_provider_state();

    return null;
  }

  await act(async () => {
    root.render(createElement(Probe));
  });
  unmount = () => act(() => root.unmount());
  await vi.waitFor(() => {
    expect(result.current.context_value.is_authenticated).toBe(true);
    expect(result.current.context_value.accounts).toHaveLength(2);
  });

  return result;
}

async function leave_shared_list(uid: string): Promise<void> {
  h.hub = h.hub.filter((entry) => entry.id !== uid);
  await act(async () => {
    h.hub_changed();
  });
  await vi.waitFor(async () => {
    expect((await get_all_accounts()).map((a) => a.id)).not.toContain(uid);
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
  });
}

beforeEach(async () => {
  localStorage.clear();
  h.expected = null;
  h.authenticated = false;
  h.device.clear();
  h.keys.clear();
  h.device.set("astermail_accounts_v6", {
    accounts: [
      { id: FIRST, user: user(FIRST), added_at: 1 },
      { id: SECOND, user: user(SECOND), added_at: 2 },
    ],
    current_account_id: FIRST,
  });
  for (const uid of [FIRST, SECOND]) {
    for (const key of saved_keys(uid)) h.keys.set(key, "sealed");
  }
  h.hub = [
    { id: FIRST, is_current: true },
    { id: SECOND, is_current: false },
  ];
  await reload_accounts_from_storage();
});

afterEach(() => {
  unmount?.();
  unmount = null;
  localStorage.clear();
});

describe("an account that leaves the shared list", () => {
  it("keeps its saved contact keys when it is not the current one", async () => {
    await open_page();

    await leave_shared_list(SECOND);

    for (const key of [...saved_keys(FIRST), ...saved_keys(SECOND)]) {
      expect(h.keys.has(key), key).toBe(true);
    }
  });

  it("keeps its saved contact keys when it is the current one", async () => {
    await open_page();

    await leave_shared_list(FIRST);

    for (const key of [...saved_keys(FIRST), ...saved_keys(SECOND)]) {
      expect(h.keys.has(key), key).toBe(true);
    }
  });

  it("erases saved contact keys when the user removes the account", async () => {
    const page = await open_page();

    await act(async () => {
      await page.current.context_value.remove_account(SECOND);
    });

    for (const key of saved_keys(SECOND)) {
      expect(h.keys.has(key), key).toBe(false);
    }
    for (const key of saved_keys(FIRST)) {
      expect(h.keys.has(key), key).toBe(true);
    }
  });
});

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
  reports: [] as string[],
  held: null as Promise<void> | null,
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
    post: async (url: string) => {
      if (!url.endsWith("/envelope-capability")) return { data: {} };

      h.reports.push(h.expected ?? "");
      if (h.held) await h.held;

      return {
        data: {
          success: true,
          min_supported_marker: 4,
          pq_hybrid_enabled: true,
          identity_verified: true,
          pq_identity_attested: true,
        },
      };
    },
  };

  return {
    api_client: new Proxy(known, {
      get: (target, name) => target[String(name)] ?? nothing,
    }),
  };
});
vi.mock("@/services/crypto/ec_prekey_store", async (original) => ({
  ...(await original<typeof import("@/services/crypto/ec_prekey_store")>()),
  ec_one_time_storage_available: async () => true,
}));
vi.mock("@/services/crypto/ratchet_prekey_bundle", async (original) => ({
  ...(await original<
    typeof import("@/services/crypto/ratchet_prekey_bundle")
  >()),
  upload_prekey_bundle_result: async () => ({ ok: true }),
}));

import { use_auth_account_state } from "./use_auth_account_state";

import { mark_account_bound_published } from "@/services/crypto/handshake_keys/bundle_signing";
import { is_account_bound_reported } from "@/services/crypto/handshake_keys/own_version_report";
import { clear_vault_from_memory } from "@/services/crypto/memory_key_store";
import { generate_ratchet_keys } from "@/services/crypto/ratchet_keys";
import { matches_return_address } from "@/services/crypto/return_address_note";

const PASSWORD = "sign-in-report-passphrase";
const FIRST = { id: "user-first", email: "first@example.test" };
const SECOND = { id: "user-second", email: "second@example.test" };

type Hook = ReturnType<typeof use_auth_account_state>;
type SignInUser = Parameters<Hook["login"]>[0];

let vaults: Record<string, EncryptedVault> = {};
let unmount: (() => void) | null = null;

async function make_vault(name: string): Promise<EncryptedVault> {
  const keys = (await generate_ratchet_keys())!;

  mark_account_bound_published(keys.identity_public);

  return {
    identity_key: `identity-${name}`,
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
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
  await act(async () => {
    await page.current[action](
      user as unknown as SignInUser,
      vaults[user.id],
      PASSWORD,
    );
  });
}

async function reports_reach(count: number) {
  await vi.waitFor(() => expect(h.reports).toHaveLength(count), 5000);
}

async function settled() {
  await new Promise((resolve) => setTimeout(resolve, 300));
}

beforeEach(async () => {
  localStorage.clear();
  h.accounts = [];
  h.current = null;
  h.expected = null;
  h.reports = [];
  h.held = null;
  h.handoff = null;
  vaults = {
    [FIRST.id]: await make_vault("first"),
    [SECOND.id]: await make_vault("second"),
  };
});

afterEach(() => {
  unmount?.();
  unmount = null;
  clear_vault_from_memory();
});

it.each(["login", "add_account"] as const)(
  "%s saves the address of the account it signs in",
  async (action) => {
    const page = await open_page();

    if (action === "add_account") await sign_in(page, "login", FIRST);
    await sign_in(page, action, SECOND);

    expect(matches_return_address(SECOND.id, SECOND.email)).toBe(true);
  },
);

describe("own version report with two accounts in one browser", () => {
  it.each([
    ["login", FIRST, SECOND],
    ["add_account", SECOND, FIRST],
  ] as const)(
    "%s in a new session does not use the report of the last one",
    async (action, returning, other) => {
      const page = await open_page();

      await sign_in(page, "login", returning);
      await reports_reach(1);
      await sign_in(page, "add_account", other);
      await reports_reach(2);
      await vi.waitFor(() => expect(is_account_bound_reported()).toBe(true));

      let release = () => {};

      h.held = new Promise<void>((resolve) => {
        release = resolve;
      });
      await sign_in(page, action, returning);
      await reports_reach(3);
      expect(h.reports).toEqual([returning.id, other.id, returning.id]);
      expect(is_account_bound_reported()).toBe(false);

      release();
      await vi.waitFor(() => expect(is_account_bound_reported()).toBe(true));
      await settled();
      expect(h.reports).toHaveLength(3);
    },
  );

  it("keeps the first start of the account through a new sign-in", async () => {
    const key = `astermail_account_bound_start_${FIRST.id}`;
    const page = await open_page();

    await sign_in(page, "login", FIRST);
    await reports_reach(1);
    const first_start = localStorage.getItem(key);

    expect(first_start).not.toBeNull();
    await settled();
    await sign_in(page, "login", FIRST);
    await settled();
    expect(localStorage.getItem(key)).toBe(first_start);
  });

  it("sends no second report when another tab hands its session over", async () => {
    const page = await open_page();

    await sign_in(page, "login", FIRST);
    await reports_reach(1);
    await vi.waitFor(() => expect(is_account_bound_reported()).toBe(true));
    unmount?.();

    h.handoff = {
      user: FIRST,
      vault: vaults[FIRST.id],
      passphrase: PASSWORD,
    };

    const next = await open_page();

    expect(next.current.state.current_account_id).toBe(FIRST.id);
    await settled();
    expect(is_account_bound_reported()).toBe(true);
    expect(h.reports).toHaveLength(1);
  });
});

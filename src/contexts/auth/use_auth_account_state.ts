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
import type { EncryptedVault } from "@/services/crypto/key_manager";
import type { AuthState } from "./auth_types";

import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  store_encrypted_vault,
  get_stored_encrypted_vault,
  clear_stored_encrypted_vault,
  store_session_passphrase,
  get_session_passphrase,
  clear_session_passphrase,
  is_session_passphrase_pin_locked,
} from "./session_passphrase";
import {
  decrypt_vault_with_lock,
  ensure_level2_storage,
  record_password_strength_from_input,
} from "./vault_decryption";
import {
  prepare_sign_in_key_step,
  type SignInKeyStep,
} from "./storage_key_jobs";
import {
  obtain_sibling_session,
  resume_sibling_auto_sign_in,
  should_attempt_boot_handoff,
  type SiblingSessionLogin,
} from "./sibling_session_handoff";
import { fetch_handoff_recovery_count } from "./handoff_recovery_count";

import { purge_all_local_data } from "./purge_local_data";
import { start_startup_list_prefetch } from "@/services/startup_list_prefetch";
import { forget_imported_attachment_probe } from "@/services/imported_probe_memory";


import {
  AUTH_VERIFY_TIMEOUT_MS,
  clear_account_scoped_caches,
  safe_log_error,
  with_timeout,
} from "./auth_helpers";
import { clear_signed_out_account_caches } from "./signed_out_account_caches";
import { build_restore_sign_in_path } from "./restore_sign_in_path";

import { link_commitment_fragment } from "@/lib/device_link_commitment";

import { finish_sign_out, watch_unfinished_sign_out } from "./finish_sign_out";
import { finish_pending_sign_out } from "./pending_sign_out";
import { restore_from_server_vault } from "./stale_local_vault_restore";
import {
  begin_session_confirmation,
  end_session_confirmation,
  session_confirmed_for,
} from "./session_confirmation";

import { ensure_ratchet_keys } from "@/services/crypto/ensure_ratchet_keys";
import { note_signed_in_address } from "@/services/crypto/kept_contact_keys";
import {
  finish_contact_cleanup_before_sign_in,
  retry_pending_contact_cleanup,
} from "@/services/crypto/pending_contact_cleanup";
import { forget_reported_capability } from "@/services/crypto/envelope_capability";
import { check_recovery_backup_coverage } from "@/services/crypto/recovery_backup_refresh";
import {
  init_desktop_device_auth,
  device_id_verified_for,
  forget_device_account,
} from "@/native/desktop_device_auth";
import { api_client } from "@/services/api/client";
import { verify_auth_status, get_user_info } from "@/services/api/auth";
import {
  rekey_pgp_if_needed,
  settle_pending_rekey,
} from "@/services/pgp_rekey_service";
import { republish_identity_with_new_address } from "@/services/pgp_uid_service";
import { normalize_address_ignoring_dots } from "@/utils/address_dots";
import { set_lockdown_enabled } from "@/services/lockdown_store";
import {
  begin_lockdown_check,
  hold_unknown_lockdown,
  settle_interrupted_lockdown_hold,
} from "@/services/lockdown_check";
import { use_signed_out_lockdown_release } from "@/hooks/use_lockdown_held";
import {
  cancel_lockdown_check,
  lockdown_change_count,
} from "@/services/lockdown_pending";
import {
  store_vault_in_memory,
  get_vault_from_memory,
  clear_vault_from_memory,
  has_vault_in_memory,
  has_vault_in_memory_for,
  get_last_vault_owner_id,
} from "@/services/crypto/memory_key_store";
import {
  accounts_storage_failure,
  accounts_storage_unreadable,
  type User,
  initialize_accounts,
  get_all_accounts,
  get_current_account,
  add_account as storage_add_account,
  remove_account as storage_remove_account,
  switch_account as storage_switch_account,
  update_account_user,
  update_account_tokens,
  update_account_device_id,
  device_id_claimed_by_other_account,
  get_account_kind,
} from "@/services/account_manager";
import { SHARED_SESSION_UNTRUSTED_EVENT } from "@/services/shared_grant_confirmation";
import {
  adopt_shared_session,
  on_shared_session_withdrawn,
  begin_shared_sign_in,
  end_shared_sign_in,
  is_signing_in_shared,
  take_shared_sign_in,
  withdrawn_since,
} from "@/services/shared_session_withdrawal";
import {
  sync_shared_mailbox_grants,
  clear_shared_mailbox_session,
  is_shared_session_trusted,
} from "@/services/shared_mailbox_session";

import {
  needs_shared_mailbox_sign_in,
  sign_in_to_shared_mailbox,
} from "./shared_mailbox_startup";

import {
  get_account_limit,
  link_account_device,
  unlink_account_device,
} from "@/services/api/switch";
import { sync_client } from "@/services/sync_client";
import {
  start_session_timeout,
  stop_session_timeout,
  clear_session_timeout_data,
} from "@/services/session_timeout_service";
import { check_and_run_recovery_reencryption } from "@/services/crypto/recovery_reencrypt";
import { emit_auth_ready } from "@/hooks/mail_events";
import { ensure_default_labels } from "@/services/labels/ensure_defaults";
import { ensure_pgp_key_published } from "@/services/crypto/ensure_pgp_key_published";
import { prime_server_recovery_email } from "@/services/api/recovery_email";
import { connection_store } from "@/services/routing/connection_store";
import { load_preferred_sender_from_server } from "@/lib/preferred_sender";
import { load_display_address_from_server } from "@/lib/display_address_preference";
import { show_toast } from "@/components/toast/simple_toast";
import { hard_redirect } from "@/lib/hard_redirect";
import {
  account_index_routing_enabled,
  app_pathname,
  stays_open_signed_out,
} from "@/lib/account_index_url";
import { is_account_choice_required } from "@/lib/tab_account";
import {
  clear_app_lock_config,
  clear_session_unlock,
} from "@/services/app_lock_store";
import { wait_for_app_unlock } from "@/services/app_lock_wrap";
import { release_app_lock } from "@/services/app_lock_unlock";
import { delete_category_index_for_account } from "@/services/category_index";
import { delete_user_device_snapshots } from "@/services/crypto/device_recovery_store";
import { use_i18n } from "@/lib/i18n/context";
import { request_account_choice } from "@/lib/account_choice_request";
import { ignore_error } from "@/lib/ignore_error";
import { begin_account_transition } from "@/services/compose_owner";
import { remember_current_user } from "@/services/current_identity";
import {
  flush_pending_login_enrollment,
  seed_login_salt_record_from_session,
} from "@/services/crypto/login_proof";
import {
  begin_sign_out,
  note_sign_out_response,
  sign_out_unfinished,
} from "@/lib/finish_sign_out_marker";
import { has_tauri_runtime } from "@/lib/tauri_runtime";
import {
  VaultRolledBackError,
  with_saved_vault_markers,
} from "@/services/crypto/vault_generation";

import { refuse_rolled_back_vault_with_notice } from "./rolled_back_vault_notice";

export function use_auth_account_state() {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const [state, set_state] = useState<AuthState>({
    user: null,
    is_loading: true,
    is_authenticated: false,
    has_keys: false,
    accounts: [],
    current_account_id: null,
  });

  const [is_adding_account, _set_is_adding_account] = useState(false);

  const set_is_adding_account = useCallback((value: boolean) => {
    if (value) {
      api_client.suspend_account_persist();
      api_client.begin_account_add();
    } else {
      api_client.resume_account_persist();
      api_client.end_account_add();
    }
    _set_is_adding_account(value);
  }, []);

  const open_account_ref = useRef<string | null>(null);

  const open_account_id = state.current_account_id ?? state.user?.id ?? null;

  useEffect(() => {
    open_account_ref.current = open_account_id;
  }, [open_account_id]);

  useEffect(() => {
    const leave_untrusted_session = () => {
      clear_vault_from_memory();
      hard_redirect("/");
    };

    const leave_withdrawn_session = (account_id: string) => {
      if (open_account_ref.current === account_id) {
        leave_untrusted_session();

        return;
      }

      if (is_signing_in_shared(account_id)) return;

      if (open_account_ref.current !== null) adopt_shared_session(account_id);
    };

    window.addEventListener(
      SHARED_SESSION_UNTRUSTED_EVENT,
      leave_untrusted_session,
    );
    const stop_withdrawn = on_shared_session_withdrawn(leave_withdrawn_session);

    return () => {
      window.removeEventListener(
        SHARED_SESSION_UNTRUSTED_EVENT,
        leave_untrusted_session,
      );
      stop_withdrawn();
    };
  }, []);

  const [is_completing_registration, set_is_completing_registration] =
    useState(false);
  const [max_account_limit, set_max_account_limit] = useState<number | null>(
    null,
  );

  const login_ref = useRef<
    | ((
        user: User,
        vault: EncryptedVault,
        passphrase: string,
        encrypted_vault?: string,
        vault_nonce?: string,
        remember_on_device?: boolean,
        vault_recovered_write_count?: number,
        same_session?: boolean,
      ) => Promise<void>)
    | null
  >(null);

  const try_sibling_handoff = useCallback(
    async (
      expected_user_id?: string,
      allow_auto: boolean = false,
    ): Promise<boolean> => {
      let handoff: SiblingSessionLogin | null = null;

      try {
        handoff = await obtain_sibling_session(
          app_pathname(),
          expected_user_id,
          allow_auto,
        );
      } catch (caught) {
        ignore_error("contexts/auth/use_auth_account_state:handoff", caught);
      }

      const sign_in_with = login_ref.current;

      if (!handoff || !sign_in_with) return false;

      try {
        await sign_in_with(
          handoff.user,
          handoff.vault,
          handoff.passphrase,
          handoff.encrypted_vault,
          handoff.vault_nonce,
          true,
          await fetch_handoff_recovery_count(
            handoff.user.id,
            handoff.encrypted_vault,
          ),
          true,
        );
      } catch (caught) {
        safe_log_error(caught);
        clear_vault_from_memory();

        return false;
      }

      setTimeout(() => emit_auth_ready(), 50);

      if (app_pathname() === "/sign-in") {
        navigate("/", { replace: true });
      }

      return true;
    },
    [navigate],
  );

  const handle_identity_mismatch = useCallback(
    async (actual_user_id?: string) => {
      api_client.begin_intentional_logout();
      sync_client.disconnect();
      cancel_lockdown_check();
      stop_session_timeout();
      clear_vault_from_memory();

      let all_accounts: Awaited<ReturnType<typeof get_all_accounts>> = [];
      let affected: Awaited<ReturnType<typeof get_current_account>> = null;

      try {
        all_accounts = await get_all_accounts();
        affected = await get_current_account();
      } catch (e) {
        safe_log_error(e);
      }

      const signed_in_elsewhere = actual_user_id
        ? all_accounts.find(
            (account) =>
              account.id === actual_user_id && account.kind !== "shared",
          )
        : undefined;

      if (
        signed_in_elsewhere &&
        !account_index_routing_enabled() &&
        get_stored_encrypted_vault(signed_in_elsewhere.id)
      ) {
        const passphrase = await get_session_passphrase(
          signed_in_elsewhere.id,
        ).catch(() => null);

        if (passphrase) {
          try {
            await clear_account_scoped_caches();
          } catch (e) {
            safe_log_error(e);
          }

          const adopted = await storage_switch_account(
            signed_in_elsewhere.id,
          ).catch(() => null);

          if (adopted) {
            hard_redirect("/");

            return;
          }
        }
      }

      if (all_accounts.length > 1 && affected) {
        try {
          await clear_signed_out_account_caches(affected.id);
        } catch (e) {
          safe_log_error(e);
        }

        try {
          await delete_category_index_for_account(affected.id);
        } catch (e) {
          safe_log_error(e);
        }

        clear_stored_encrypted_vault(affected.id);
        clear_session_timeout_data(affected.id);
        clear_session_unlock(affected.id);
        void release_app_lock(affected.id);
        clear_app_lock_config(affected.id);

        try {
          await clear_session_passphrase(affected.id);
        } catch (e) {
          safe_log_error(e);
        }

        try {
          await update_account_tokens(affected.id, null, null);
        } catch (e) {
          safe_log_error(e);
        }

        api_client.clear_dev_token();
        api_client.clear_in_memory_token();

        try {
          await api_client.clear_session_cookies();
        } catch (e) {
          safe_log_error(e);
        }

        api_client.set_expected_user_id(null);
        api_client.set_authenticated(false);
        set_is_adding_account(true);

        set_state((prev) => ({
          ...prev,
          user: null,
          is_loading: false,
          is_authenticated: false,
          has_keys: false,
          accounts: all_accounts,
          current_account_id: affected.id,
        }));

        show_toast(t("errors.session_identity_mismatch"), "error");

        const local = affected.user.email.split("@")[0] ?? "";

        navigate(
          local
            ? `/sign-in?u=${encodeURIComponent(local)}&reason=session_expired`
            : "/sign-in",
        );

        return;
      }

      if (accounts_storage_unreadable()) {
        try {
          await clear_signed_out_account_caches(affected?.id ?? null);
        } catch (e) {
          safe_log_error(e);
        }

        api_client.clear_dev_token();
        api_client.clear_in_memory_token();

        try {
          await api_client.clear_session_cookies();
        } catch (e) {
          safe_log_error(e);
        }

        api_client.set_expected_user_id(null);
        api_client.set_authenticated(false);
        set_is_adding_account(true);
        set_state((prev) => ({
          ...prev,
          user: null,
          is_loading: false,
          is_authenticated: false,
          has_keys: false,
          accounts: all_accounts,
          current_account_id: null,
        }));
        show_toast(t("errors.session_identity_mismatch"), "error");
        navigate("/sign-in");

        return;
      }

      try {
        await purge_all_local_data({ keep_device_recovery: true });
      } catch (e) {
        safe_log_error(e);
      }

      try {
        await api_client.clear_session_cookies();
      } catch (e) {
        safe_log_error(e);
      }

      api_client.set_expected_user_id(null);
      api_client.set_authenticated(false);

      set_state({
        user: null,
        is_loading: false,
        is_authenticated: false,
        has_keys: false,
        accounts: [],
        current_account_id: null,
      });

      const pending_checkout =
        window.location.pathname === "/sign-in" &&
        new URLSearchParams(window.location.search).get("checkout") ===
          "success";

      if (pending_checkout) {
        hard_redirect(
          `/sign-in${window.location.search}${window.location.hash}`,
        );

        return;
      }

      show_toast(t("errors.session_identity_mismatch"), "error");
      hard_redirect("/sign-in");
    },
    [t, navigate, set_is_adding_account],
  );

  useEffect(watch_unfinished_sign_out, []);
  use_signed_out_lockdown_release(
    state.is_loading,
    state.is_authenticated,
    state.current_account_id,
  );

  useEffect(() => {
    const init = async () => {
      try {
        await finish_sign_out().catch((caught) =>
          ignore_error("contexts/auth/use_auth_account_state:finish", caught),
        );
        await finish_pending_sign_out().catch((caught) =>
          ignore_error("contexts/auth/use_auth_account_state:init", caught),
        );
        await retry_pending_contact_cleanup().catch((caught) =>
          ignore_error("contexts/auth/use_auth_account_state:cleanup", caught),
        );
        const data = await initialize_accounts();

        const current = await get_current_account();

        if (
          !sign_out_unfinished() &&
          should_attempt_boot_handoff(current !== null) &&
          !is_account_choice_required() &&
          (await try_sibling_handoff(
            undefined,
            data.accounts.length === 0 && accounts_storage_failure() === "none",
          ))
        ) {
          return;
        }

        if (!current) {
          const tab_scoped = account_index_routing_enabled();

          if (accounts_storage_failure() !== "none") {
            show_toast(t("errors.saved_accounts_unavailable"), "error");
          }

          api_client.set_authenticated(false);
          set_state((prev) => ({
            ...prev,
            is_loading: false,
            accounts: data.accounts,
            current_account_id: tab_scoped ? null : data.current_account_id,
          }));

          return;
        }

        const tokens_loaded = await api_client.load_tokens_for_account(
          current.id,
        );

        api_client.set_expected_user_id(current.user.id);

        const opens_shared_mailbox =
          (await get_account_kind(current.id)) === "shared";
        let shared_sign_in_attempted = false;

        const sign_in_shared_mailbox = async (): Promise<boolean> => {
          if (!opens_shared_mailbox || shared_sign_in_attempted) return false;
          shared_sign_in_attempted = true;

          const sign_in_with = login_ref.current;

          if (
            !sign_in_with ||
            !(await sign_in_to_shared_mailbox(current, sign_in_with))
          ) {
            return false;
          }

          emit_auth_ready();

          if (app_pathname() === "/sign-in") {
            navigate("/", { replace: true });
          }

          return true;
        };

        const leave_shared_mailbox = async () => {
          show_toast(t("shared_mailboxes.access_unavailable"), "error");
          await clear_shared_mailbox_session(current.id).catch((caught) =>
            ignore_error("contexts/auth/use_auth_account_state:init", caught),
          );
          const remaining = await get_all_accounts();
          const fallback = remaining.find((a) => a.kind !== "shared");

          if (fallback) {
            await storage_switch_account(fallback.id);
            set_state({
              user: null,
              is_loading: false,
              is_authenticated: false,
              has_keys: false,
              accounts: remaining,
              current_account_id: fallback.id,
            });
            navigate(
              `/sign-in?u=${encodeURIComponent(fallback.user.email.split("@")[0] ?? "")}`,
            );
          } else {
            set_state({
              user: null,
              is_loading: false,
              is_authenticated: false,
              has_keys: false,
              accounts: remaining,
              current_account_id: null,
            });
            navigate("/sign-in");
          }
        };

        if (
          opens_shared_mailbox &&
          !(await is_shared_session_trusted(current.id).catch(() => false))
        ) {
          await leave_shared_mailbox();

          return;
        }

        if (
          needs_shared_mailbox_sign_in(
            opens_shared_mailbox,
            tokens_loaded,
            get_stored_encrypted_vault(current.id) !== null,
            is_session_passphrase_pin_locked(current.id),
          ) &&
          (await sign_in_shared_mailbox())
        ) {
          return;
        }

        if (has_tauri_runtime()) {
          await init_desktop_device_auth(current.device_id ?? null);

          const verified_device_id = current.device_id
            ? null
            : device_id_verified_for(current.id);

          if (verified_device_id) {
            if (
              !(await device_id_claimed_by_other_account(
                current.id,
                verified_device_id,
              ))
            ) {
              await update_account_device_id(
                current.id,
                verified_device_id,
              ).catch((caught) =>
                ignore_error(
                  "contexts/auth/use_auth_account_state:init",
                  caught,
                ),
              );
            }
          }
        }

        const pin_locked_at_start = is_session_passphrase_pin_locked(
          current.id,
        );

        let refused_rolled_back_vault = false;
        const note_rolled_back_vault = (caught: unknown) => {
          if (caught instanceof VaultRolledBackError) {
            refused_rolled_back_vault = true;
          }
        };

        const restore_session_keys = async (): Promise<boolean> => {
          if (has_vault_in_memory_for(current.user.id)) return true;

          if (has_vault_in_memory()) {
            clear_vault_from_memory();
          }

          if (is_session_passphrase_pin_locked(current.id)) {
            set_state((prev) => ({
              ...prev,
              accounts: data.accounts,
              current_account_id: current.id,
            }));
            if (!(await wait_for_app_unlock(current.id))) return false;
          }

          let stored_passphrase: string | null = null;

          try {
            stored_passphrase = await get_session_passphrase(current.id);
          } catch (caught) {
            ignore_error("contexts/auth/use_auth_account_state:init", caught);
          }
          const stored_vault = get_stored_encrypted_vault(current.id);

          if (!stored_passphrase || !stored_vault) return false;

          try {
            const vault = await decrypt_vault_with_lock(
              stored_vault.encrypted_vault,
              stored_vault.vault_nonce,
              stored_passphrase,
              current.user.id,
            );

            if (vault !== null) {
              await seed_login_salt_record_from_session().catch((caught) =>
                ignore_error(
                  "contexts/auth/use_auth_account_state:init",
                  caught,
                ),
              );
            }

            return vault !== null;
          } catch (caught) {
            note_rolled_back_vault(caught);
            ignore_error("contexts/auth/use_auth_account_state:init", caught);

            return false;
          }
        };
        const lockdown_changes_at_start = lockdown_change_count(current.id);
        const verdict = verify_auth_status().catch(() => false);

        begin_session_confirmation(current.user.id, verdict);
        const session_keys_restore = restore_session_keys();

        if (!pin_locked_at_start) {
          void verdict.then((is_valid) => {
            if (!is_valid) return;
            if (api_client.get_expected_user_id() !== current.user.id) return;

            start_startup_list_prefetch(
              current.user.id,
              has_tauri_runtime()
                ? window.location.hash.slice(1).split("?")[0] || "/"
                : app_pathname(),
            );
          });
        }

        const reject_session = async () => {
          if (opens_shared_mailbox) {
            await session_keys_restore;

            if (await sign_in_shared_mailbox()) return;
          }

          stop_session_timeout();

          api_client.clear_auth_data();
          api_client.set_authenticated(false);
          sync_client.disconnect();
          cancel_lockdown_check();
          await session_keys_restore;
          clear_vault_from_memory();

          if (opens_shared_mailbox) {
            await leave_shared_mailbox();

            return;
          }

          try {
            await clear_session_passphrase(current.id);
            clear_session_timeout_data(current.id);
          } catch (e) {
            safe_log_error(e);
          }

          const remaining = await get_all_accounts();
          const prefill_local = current.user.email.split("@")[0] ?? "";

          set_state({
            user: null,
            is_loading: false,
            is_authenticated: false,
            has_keys: false,
            accounts: remaining,
            current_account_id: current.id,
          });

          const uses_hash = has_tauri_runtime();
          const path = uses_hash
            ? window.location.hash.slice(1).split("?")[0] || "/"
            : app_pathname();

          if (
            path !== "/sign-in" &&
            path !== "/register" &&
            !stays_open_signed_out(path)
          ) {
            navigate(
              build_restore_sign_in_path(
                prefill_local,
                path,
                uses_hash ? "" : window.location.search,
                {
                  fragment: uses_hash ? "" : link_commitment_fragment(),
                  reason: "session_expired",
                },
              ),
            );
          }
        };

        const adopt_server_profile = async (): Promise<User | null> => {
          const cached_info = api_client.get_cached_user_info();

          if (!cached_info) {
            begin_lockdown_check(current.id);

            return current.user;
          }

          if (cached_info.user_id !== current.user.id) {
            sync_client.disconnect();
            clear_vault_from_memory();
            await handle_identity_mismatch();

            return null;
          }

          const synced_user: User = {
            id: cached_info.user_id,
            username: cached_info.username ?? current.user.username,
            email: cached_info.email ?? current.user.email,
            display_name:
              cached_info.display_name ||
              current.user.display_name ||
              undefined,
            profile_color:
              cached_info.profile_color ||
              current.user.profile_color ||
              undefined,
            profile_picture:
              cached_info.profile_picture ||
              current.user.profile_picture ||
              undefined,
          };

          await update_account_user(current.id, synced_user);

          if (
            typeof cached_info.lockdown_mode_enabled === "boolean" &&
            lockdown_change_count(current.id) === lockdown_changes_at_start
          ) {
            set_lockdown_enabled(current.id, cached_info.lockdown_mode_enabled);
          } else {
            begin_lockdown_check(current.id);
          }

          return synced_user;
        };

        const start_background_sync = (user: User) => {
          connection_store
            .sync_from_server()
            .catch((caught) =>
              ignore_error("contexts/auth/use_auth_account_state:init", caught),
            );
          load_preferred_sender_from_server().catch((caught) =>
            ignore_error("contexts/auth/use_auth_account_state:init", caught),
          );
          load_display_address_from_server().catch((caught) =>
            ignore_error("contexts/auth/use_auth_account_state:init", caught),
          );
          sync_client.connect().catch((e) => {
            safe_log_error(e);
          });
          backfill_user_profile(user);
          ensure_default_labels(get_vault_from_memory(), t).catch(
            console.error,
          );
          prime_server_recovery_email(get_vault_from_memory()).catch((caught) =>
            ignore_error("contexts/auth/use_auth_account_state:init", caught),
          );
          sync_shared_mailbox_grants()
            .then(async () => {
              const refreshed = await get_all_accounts();

              set_state((prev) => ({ ...prev, accounts: refreshed }));
            })
            .catch((caught) =>
              ignore_error("contexts/auth/use_auth_account_state:init", caught),
            );
        };

        const starts_early =
          (await session_keys_restore) &&
          navigator.onLine &&
          api_client.has_session_hint();

        let verify_timed_out = false;
        const is_auth_valid =
          starts_early ||
          (await Promise.race([
            verdict,
            new Promise<boolean>((resolve) =>
              setTimeout(() => {
                verify_timed_out = true;
                resolve(false);
              }, AUTH_VERIFY_TIMEOUT_MS),
            ),
          ]));

        if (!is_auth_valid && !verify_timed_out) {
          await reject_session();

          return;
        }

        const verdict_pending = starts_early || verify_timed_out;

        api_client.set_authenticated(true, { restored: true });

        let has_keys = await session_keys_restore;

        if (!has_keys && !pin_locked_at_start && has_tauri_runtime()) {
          try {
            const { invoke } = await import("@tauri-apps/api/core");
            const raw_b64 = await invoke<string | null>(
              "device_get_stored_passphrase",
              { deviceId: current.device_id ?? null },
            );

            if (raw_b64) {
              const bytes = Uint8Array.from(
                atob(raw_b64.replace(/-/g, "+").replace(/_/g, "/")),
                (c) => c.charCodeAt(0),
              );
              const native_passphrase = new TextDecoder().decode(bytes);
              const stored_vault = get_stored_encrypted_vault(current.id);

              if (stored_vault) {
                try {
                  const recovered = await decrypt_vault_with_lock(
                    stored_vault.encrypted_vault,
                    stored_vault.vault_nonce,
                    native_passphrase,
                    current.user.id,
                  );

                  if (recovered !== null) {
                    has_keys = true;
                    store_session_passphrase(
                      current.id,
                      native_passphrase,
                    ).catch((caught) =>
                      ignore_error(
                        "contexts/auth/use_auth_account_state:init",
                        caught,
                      ),
                    );
                  }
                } catch (caught) {
                  note_rolled_back_vault(caught);
                  ignore_error(
                    "contexts/auth/use_auth_account_state:init",
                    caught,
                  );
                }
              }
            }
          } catch (caught) {
            ignore_error("contexts/auth/use_auth_account_state:init", caught);
          }
        }

        if (
          !has_keys &&
          refused_rolled_back_vault &&
          (await session_confirmed_for(current.user.id)) &&
          (await restore_from_server_vault(current.id, current.user.id))
        ) {
          has_keys = true;
          refused_rolled_back_vault = false;
          await seed_login_salt_record_from_session().catch((caught) =>
            ignore_error("contexts/auth/use_auth_account_state:init", caught),
          );
        }

        if (
          !has_keys &&
          !pin_locked_at_start &&
          (await get_account_kind(current.id)) !== "shared" &&
          (await try_sibling_handoff(current.user.id))
        ) {
          return;
        }

        if (!has_keys) {
          if (refused_rolled_back_vault) {
            show_toast(t("errors.vault_rolled_back"), "error");
          }

          sync_client.disconnect();
          api_client.set_authenticated(false);

          if (opens_shared_mailbox) {
            if (await sign_in_shared_mailbox()) return;

            await leave_shared_mailbox();

            return;
          }

          set_state({
            user: null,
            is_loading: false,
            is_authenticated: false,
            has_keys: false,
            accounts: data.accounts,
            current_account_id: current.id,
          });

          const local = current.user.email.split("@")[0] ?? "";
          const uses_hash = has_tauri_runtime();
          const path = uses_hash
            ? window.location.hash.slice(1).split("?")[0] || "/"
            : app_pathname();

          if (
            path !== "/sign-in" &&
            path !== "/register" &&
            !stays_open_signed_out(path)
          ) {
            navigate(
              build_restore_sign_in_path(
                local,
                path,
                uses_hash ? "" : window.location.search,
                { fragment: uses_hash ? "" : link_commitment_fragment() },
              ),
            );
          }

          return;
        }

        start_session_timeout(current.id, undefined, { resume: true });

        const auth_state = (user: User): AuthState => ({
          user,
          is_loading: false,
          is_authenticated: true,
          has_keys: true,
          accounts: data.accounts,
          current_account_id: current.id,
        });

        if (verdict_pending) {
          const held_verdict = api_client.hold_requests_until(verdict);

          hold_unknown_lockdown(current.id);
          set_state(auth_state(current.user));
          emit_auth_ready();

          const confirmed = await held_verdict;

          if (confirmed === null) {
            settle_interrupted_lockdown_hold();

            return;
          }

          if (!confirmed) {
            await reject_session();

            return;
          }
        }

        const synced_user = await adopt_server_profile();

        if (!synced_user) return;

        if (verdict_pending) {
          set_state((prev) =>
            prev.is_authenticated && prev.user?.id === synced_user.id
              ? { ...prev, user: synced_user }
              : prev,
          );
        } else {
          set_state(auth_state(synced_user));
          emit_auth_ready();
        }

        start_background_sync(synced_user);
      } catch (e) {
        safe_log_error(e);
        sync_client.disconnect();
        settle_interrupted_lockdown_hold();
        set_state((prev) => ({
          ...prev,
          is_loading: false,
        }));
      }
    };

    init().finally(() => {
      window.dispatchEvent(new CustomEvent("astermail:auth-loaded"));
    });
  }, []);

  const backfill_user_profile = useCallback(async (logged_in_user: User) => {
    try {
      const lockdown_changes_at_start = lockdown_change_count(
        logged_in_user.id,
      );
      const response = await get_user_info();
      const info = response?.data;

      if (!info) return;

      const lockdown_unchanged =
        lockdown_change_count(logged_in_user.id) === lockdown_changes_at_start;

      api_client.adopt_user_info({
        user_id: info.user_id,
        username: info.username,
        email: info.email,
        display_name: info.display_name,
        profile_color: info.profile_color,
        profile_picture: info.profile_picture,
        ...(lockdown_unchanged && {
          lockdown_mode_enabled: info.lockdown_mode_enabled,
        }),
      });

      if (
        lockdown_unchanged &&
        info.user_id === logged_in_user.id &&
        info.lockdown_mode_enabled !== undefined
      ) {
        set_lockdown_enabled(logged_in_user.id, info.lockdown_mode_enabled);
      }

      const uid_address = info.email
        ? normalize_address_ignoring_dots(info.email)
        : info.email;

      if ((info as { pgp_rekey_required?: boolean }).pgp_rekey_required) {
        void rekey_pgp_if_needed(uid_address, info.display_name, info.user_id);
      } else {
        void settle_pending_rekey();

        if (
          (info as { pgp_uid_update_required?: boolean })
            .pgp_uid_update_required &&
          uid_address
        ) {
          void republish_identity_with_new_address(
            uid_address,
            info.display_name || "",
            info.user_id,
          ).catch((caught) =>
            ignore_error("contexts/auth:republish_identity_uid", caught),
          );
        }
      }

      const same_account = info.user_id === logged_in_user.id;
      const merged: User = {
        ...logged_in_user,
        username:
          same_account && info.username
            ? info.username
            : logged_in_user.username,
        email: same_account && info.email ? info.email : logged_in_user.email,
        display_name:
          logged_in_user.display_name || info.display_name || undefined,
        profile_color:
          logged_in_user.profile_color || info.profile_color || undefined,
        profile_picture:
          logged_in_user.profile_picture || info.profile_picture || undefined,
      };

      if (
        merged.username === logged_in_user.username &&
        merged.email === logged_in_user.email &&
        merged.display_name === logged_in_user.display_name &&
        merged.profile_color === logged_in_user.profile_color &&
        merged.profile_picture === logged_in_user.profile_picture
      ) {
        return;
      }

      await update_account_user(logged_in_user.id, merged);
      set_state((prev) =>
        prev.current_account_id === logged_in_user.id && prev.user
          ? {
              ...prev,
              user: {
                ...prev.user,
                username: merged.username,
                email: merged.email,
                display_name: prev.user.display_name || merged.display_name,
                profile_color: prev.user.profile_color || merged.profile_color,
                profile_picture:
                  prev.user.profile_picture || merged.profile_picture,
              },
              accounts: prev.accounts.map((account) =>
                account.id === logged_in_user.id
                  ? {
                      ...account,
                      user: {
                        ...account.user,
                        username: merged.username,
                        email: merged.email,
                      },
                    }
                  : account,
              ),
            }
          : prev,
      );
    } catch (caught) {
      ignore_error(
        "contexts/auth/use_auth_account_state:use_auth_account_state",
        caught,
      );
    }
  }, []);

  const login = useCallback(
    async (
      user: User,
      opened_vault: EncryptedVault,
      passphrase: string,
      encrypted_vault?: string,
      vault_nonce?: string,
      remember_on_device: boolean = true,
      vault_recovered_write_count?: number,
      same_session: boolean = false,
    ) => {
      const vault = with_saved_vault_markers(user.id, opened_vault);

      const previous_owner_id = get_last_vault_owner_id();
      let end_account_transition = (): void => {};
      const shared_sign_in = take_shared_sign_in(user.id);

      if (shared_sign_in) begin_shared_sign_in(user.id, shared_sign_in.mark);

      let key_step: SignInKeyStep | null = null;
      let shared_sign_in_open = shared_sign_in !== null;
      const close_shared_sign_in = (): void => {
        end_account_transition();
        if (!shared_sign_in_open) return;
        shared_sign_in_open = false;
        end_shared_sign_in(user.id, shared_sign_in?.mark);
      };

      try {
        if (previous_owner_id !== user.id) {
          end_account_transition = begin_account_transition();
        }

        const fail_shared_sign_in = async (): Promise<void> => {
          close_shared_sign_in();
          clear_vault_from_memory();
          api_client.clear_auth_data();
          api_client.discard_account_token_writes(user.id);
          await clear_shared_mailbox_session(user.id, {
            signed_in_as_shared: true,
          }).catch((caught) =>
            ignore_error("contexts/auth/use_auth_account_state:init", caught),
          );
        };

        resume_sibling_auto_sign_in();

        if (previous_owner_id !== null && previous_owner_id !== user.id) {
          try {
            await with_timeout(clear_account_scoped_caches(), 3000);
          } catch (e) {
            safe_log_error(e);
          }
        }

        end_session_confirmation();

        try {
          await finish_contact_cleanup_before_sign_in(user.id);
          refuse_rolled_back_vault_with_notice(
            user.id,
            vault,
            () => show_toast(t("errors.vault_rolled_back"), "error"),
            vault_recovered_write_count,
          );
          key_step = prepare_sign_in_key_step(user.id, passphrase);
          await store_vault_in_memory(vault, passphrase, user.id);
          api_client.set_expected_user_id(user.id);
          ensure_level2_storage(user.id);
          end_account_transition();
          if (!same_session) forget_reported_capability(user.id);
          record_password_strength_from_input(passphrase, user.id);

          try {
            await Promise.race([
              store_session_passphrase(user.id, passphrase, remember_on_device),
              new Promise<void>((_, reject) =>
                setTimeout(
                  () => reject(new Error("session passphrase timeout")),
                  8000,
                ),
              ),
            ]);
          } catch (caught) {
            ignore_error("contexts/auth/use_auth_account_state:init", caught);
          }

          try {
            if (encrypted_vault && vault_nonce) {
              store_encrypted_vault(user.id, encrypted_vault, vault_nonce);
            }
          } catch (e) {
            safe_log_error(e);
          }

          api_client.set_authenticated(true);
          begin_lockdown_check(user.id);
          remember_current_user(user);
          flush_pending_login_enrollment(user.id).catch((caught) =>
            ignore_error("contexts/auth/use_auth_account_state:init", caught),
          );
        } catch (caught) {
          if (shared_sign_in) await fail_shared_sign_in();

          throw caught;
        }

        const add_result = await with_timeout(
          storage_add_account(user, shared_sign_in),
          5000,
        );
        const persisted = add_result?.success === true;

        note_signed_in_address(user.id, user.email);

        if (add_result?.withdrawn === true || (shared_sign_in && !persisted)) {
          await fail_shared_sign_in();

          throw new Error("shared mailbox access withdrawn");
        }

        if (persisted) {
          const active_token = api_client.get_access_token();

          if (active_token) {
            await with_timeout(
              update_account_tokens(
                user.id,
                active_token,
                api_client.get_active_refresh_token(),
              ),
              3000,
            );
          }
        }

        if (persisted) key_step.start();
        else key_step.abandon();
        check_and_run_recovery_reencryption(vault, passphrase).catch((caught) =>
          ignore_error("contexts/auth/use_auth_account_state:init", caught),
        );
        ensure_ratchet_keys()
          .catch(() => false)
          .then(() => check_recovery_backup_coverage())
          .catch((caught) =>
            ignore_error("contexts/auth/use_auth_account_state:init", caught),
          );
        ensure_pgp_key_published().catch((caught) =>
          ignore_error("contexts/auth/use_auth_account_state:init", caught),
        );
        ensure_default_labels(vault, t).catch(console.error);
        prime_server_recovery_email(vault).catch((caught) =>
          ignore_error("contexts/auth/use_auth_account_state:init", caught),
        );
        connection_store
          .sync_from_server()
          .catch((caught) =>
            ignore_error("contexts/auth/use_auth_account_state:init", caught),
          );
        load_preferred_sender_from_server().catch((caught) =>
          ignore_error("contexts/auth/use_auth_account_state:init", caught),
        );
        load_display_address_from_server().catch((caught) =>
          ignore_error("contexts/auth/use_auth_account_state:init", caught),
        );
        sync_client.connect().catch((e) => {
          safe_log_error(e);
        });

        start_session_timeout(user.id);

        const loaded_accounts = await with_timeout(get_all_accounts(), 3000);

        if (shared_sign_in) {
          if (withdrawn_since(user.id, shared_sign_in.mark)) {
            await fail_shared_sign_in();

            throw new Error("shared mailbox access withdrawn");
          }

          open_account_ref.current = user.id;
          close_shared_sign_in();
        }

        set_state((prev) => {
          const known = loaded_accounts ?? prev.accounts;
          const accounts = known.some((a) => a.id === user.id)
            ? known
            : [...known, { id: user.id, user, added_at: Date.now() }];

          return {
            user,
            is_loading: false,
            is_authenticated: true,
            has_keys: true,
            accounts,
            current_account_id: user.id,
          };
        });
        set_is_adding_account(false);

        backfill_user_profile(user);

        sync_shared_mailbox_grants()
          .then(async () => {
            const refreshed = await get_all_accounts();

            set_state((prev) =>
              prev.current_account_id === user.id
                ? { ...prev, accounts: refreshed }
                : prev,
            );
          })
          .catch((caught) =>
            ignore_error(
              "contexts/auth/use_auth_account_state:accounts",
              caught,
            ),
          );
      } finally {
        key_step?.release();
        close_shared_sign_in();
      }
    },
    [t, backfill_user_profile],
  );

  login_ref.current = login;

  const add_account = useCallback(
    async (
      user: User,
      opened_vault: EncryptedVault,
      passphrase: string,
      encrypted_vault?: string,
      vault_nonce?: string,
      remember_on_device: boolean = true,
      vault_recovered_write_count?: number,
    ) => {
      const vault = with_saved_vault_markers(user.id, opened_vault);

      end_session_confirmation();
      await finish_contact_cleanup_before_sign_in(user.id);
      refuse_rolled_back_vault_with_notice(
        user.id,
        vault,
        () => show_toast(t("errors.vault_rolled_back"), "error"),
        vault_recovered_write_count,
      );
      const key_step = prepare_sign_in_key_step(user.id, passphrase);

      try {
        await store_vault_in_memory(vault, passphrase, user.id);
        api_client.set_expected_user_id(user.id);
        ensure_level2_storage(user.id);
        forget_reported_capability(user.id);
        record_password_strength_from_input(passphrase, user.id);

        try {
          await Promise.race([
            store_session_passphrase(user.id, passphrase, remember_on_device),
            new Promise<void>((_, reject) =>
              setTimeout(
                () => reject(new Error("session passphrase timeout")),
                8000,
              ),
            ),
          ]);
        } catch (caught) {
          ignore_error("contexts/auth/use_auth_account_state:init", caught);
        }

        if (encrypted_vault && vault_nonce) {
          store_encrypted_vault(user.id, encrypted_vault, vault_nonce);
        }

        const already_on_device = await get_all_accounts()
          .then((existing) =>
            existing.some((account) => account.id === user.id),
          )
          .catch(() => false);

        const result = await storage_add_account(user);

        if (!result.success) {
          clear_vault_from_memory();
          set_is_adding_account(false);

          return result;
        }

        note_signed_in_address(user.id, user.email);

        const link_result = await link_account_device().catch(() => null);

        if (
          link_result?.server_code === "PLAN_LIMIT_EXCEEDED" &&
          !already_on_device
        ) {
          const limit_result = await get_account_limit().catch(() => null);
          const device_max = limit_result?.data?.max_accounts;

          await storage_remove_account(user.id, {
            keep_vault_open_floor: true,
          });
          clear_vault_from_memory();
          set_is_adding_account(false);

          return {
            success: false,
            error:
              device_max !== undefined && device_max > 0
                ? t("auth.account_limit_for_plan", { max: device_max })
                : t("settings.plan_limit_reached"),
          };
        }

        if (result.success) {
          await clear_account_scoped_caches();

          const active_token = api_client.get_access_token();

          if (active_token) {
            await update_account_tokens(
              user.id,
              active_token,
              api_client.get_active_refresh_token(),
            );
          }
          api_client.set_authenticated(true);
          key_step.start();
          begin_lockdown_check(user.id);
          flush_pending_login_enrollment(user.id).catch((caught) =>
            ignore_error(
              "contexts/auth/use_auth_account_state:accounts",
              caught,
            ),
          );
          check_and_run_recovery_reencryption(vault, passphrase).catch(
            (caught) =>
              ignore_error(
                "contexts/auth/use_auth_account_state:accounts",
                caught,
              ),
          );
          ensure_ratchet_keys()
            .catch(() => false)
            .then(() => check_recovery_backup_coverage())
            .catch((caught) =>
              ignore_error(
                "contexts/auth/use_auth_account_state:accounts",
                caught,
              ),
            );
          ensure_pgp_key_published().catch((caught) =>
            ignore_error(
              "contexts/auth/use_auth_account_state:accounts",
              caught,
            ),
          );
          ensure_default_labels(vault, t).catch(console.error);
          prime_server_recovery_email(vault).catch((caught) =>
            ignore_error(
              "contexts/auth/use_auth_account_state:accounts",
              caught,
            ),
          );
          connection_store
            .sync_from_server()
            .catch((caught) =>
              ignore_error(
                "contexts/auth/use_auth_account_state:accounts",
                caught,
              ),
            );
          load_preferred_sender_from_server().catch((caught) =>
            ignore_error(
              "contexts/auth/use_auth_account_state:accounts",
              caught,
            ),
          );
          load_display_address_from_server().catch((caught) =>
            ignore_error(
              "contexts/auth/use_auth_account_state:accounts",
              caught,
            ),
          );
          sync_client.connect().catch((e) => {
            safe_log_error(e);
          });
          start_session_timeout(user.id);

          const loaded_accounts = await with_timeout(get_all_accounts(), 3000);

          set_state((prev) => {
            const known = loaded_accounts ?? prev.accounts;
            const accounts = known.some((a) => a.id === user.id)
              ? known
              : [...known, { id: user.id, user, added_at: Date.now() }];

            return {
              user,
              is_loading: false,
              is_authenticated: true,
              has_keys: true,
              accounts,
              current_account_id: user.id,
            };
          });
          set_is_adding_account(false);

          emit_auth_ready();
          backfill_user_profile(user);
          navigate("/");
        }

        return result;
      } finally {
        key_step.release();
      }
    },
    [t, backfill_user_profile, set_is_adding_account, navigate],
  );

  const remove_account_handler = useCallback(
    async (account_id: string, options?: { keeps_keys: boolean }) => {
      const is_current = account_id === state.current_account_id;
      const keeps_keys = options?.keeps_keys === true;

      if (has_tauri_runtime()) {
        const stored = (await get_all_accounts()).find(
          (a) => a.id === account_id,
        );

        await forget_device_account(stored?.device_id).catch((caught) =>
          ignore_error(
            "contexts/auth/use_auth_account_state:remove_account",
            caught,
          ),
        );
      }

      if (is_current) {
        begin_sign_out();
        sync_client.disconnect();
        try {
          await unlink_account_device();
        } catch (e) {
          safe_log_error(e);
        }
        try {
          note_sign_out_response(
            await api_client.post("/core/v1/auth/logout", {}),
          );
        } catch {
          if (import.meta.env.DEV) {
            console.error(
              "Failed to call logout endpoint during account removal",
            );
          }
        }
        api_client.clear_auth_data();
      } else {
        const target = state.accounts.find((a) => a.id === account_id);
        const target_user_id = target?.user.id ?? account_id;

        try {
          await unlink_account_device(target_user_id);
        } catch (e) {
          safe_log_error(e);
        }
      }

      const result = await storage_remove_account(account_id, {
        erase_contact_keys: !keeps_keys,
      });

      if (result.removed) {
        await delete_user_device_snapshots(account_id).catch((caught) =>
          safe_log_error(caught),
        );
        clear_stored_encrypted_vault(account_id);
        await clear_session_passphrase(account_id);
        clear_session_timeout_data(account_id);
        forget_imported_attachment_probe(account_id);
        void release_app_lock(account_id);
        clear_app_lock_config(account_id);
        clear_session_unlock(account_id);

        if (!is_current) {
          set_state((prev) => ({
            ...prev,
            accounts: prev.accounts.filter((a) => a.id !== account_id),
          }));

          return;
        }

        stop_session_timeout();
        clear_vault_from_memory();
        await clear_signed_out_account_caches(account_id, {
          erase_contact_keys: !keeps_keys,
        });

        if (result.switched_to) {
          const survivor = result.switched_to;
          const local = survivor.user.email.split("@")[0] ?? "";

          request_account_choice();
          set_state({
            user: null,
            is_loading: false,
            is_authenticated: false,
            has_keys: false,
            accounts: await get_all_accounts(),
            current_account_id: survivor.id,
          });
          set_is_adding_account(true);
          navigate(`/sign-in?u=${encodeURIComponent(local)}`);

          return;
        }

        api_client.set_authenticated(false);
        set_state({
          user: null,
          is_loading: false,
          is_authenticated: false,
          has_keys: false,
          accounts: await get_all_accounts(),
          current_account_id: null,
        });
      }
    },
    [state.current_account_id, state.accounts, set_is_adding_account, navigate],
  );

  return {
    t,
    navigate,
    state,
    set_state,
    is_adding_account,
    set_is_adding_account,
    is_completing_registration,
    set_is_completing_registration,
    max_account_limit,
    set_max_account_limit,
    handle_identity_mismatch,
    login,
    add_account,
    remove_account_handler,
  };
}

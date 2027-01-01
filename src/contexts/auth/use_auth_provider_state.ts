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
import type { TranslationKey } from "@/lib/i18n/types";

import { useEffect, useMemo, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";

import {
  get_stored_encrypted_vault,
  get_session_passphrase,
  clear_session_passphrase,
  is_session_passphrase_pin_locked,
} from "./session_passphrase";
import { purge_all_local_data, type PurgeOptions } from "./purge_local_data";
import {
  clear_account_scoped_caches,
  safe_log_error,
  with_timeout,
} from "./auth_helpers";
import { build_restore_sign_in_path } from "./restore_sign_in_path";
import { clear_signed_out_account_caches } from "./signed_out_account_caches";
import {
  clear_pending_sign_out,
  mark_sign_out_pending,
  run_pending_sign_out,
} from "./pending_sign_out";
import { note_sign_out_attempt } from "./pending_sign_out_marker";
import { use_auth_account_state } from "./use_auth_account_state";
import { ensure_level2_storage } from "./vault_decryption";
import { pause_sibling_auto_sign_in } from "./sibling_session_handoff";
import { open_account_by_index } from "./account_window_switch";

import { user_facing_error } from "@/utils/user_facing_error";
import { login_safety_error_key } from "@/services/crypto/auth_salt_guard";
import {
  api_client,
  type SessionReestablishResult,
} from "@/services/api/client";
import {
  store_vault_in_memory,
  get_vault_from_memory,
  clear_vault_from_memory,
  re_trigger_keys_ready,
} from "@/services/crypto/memory_key_store";
import { account_write_refused } from "@/services/crypto/account_write_gate";
import { refuse_rolled_back_vault } from "@/services/crypto/vault_generation";
import { hold_vault_open_floor } from "@/services/crypto/vault_open_floor_check";
import {
  type User,
  type StoredAccount,
  get_all_accounts,
  switch_account as storage_switch_account,
  update_account_user,
  get_account_kind,
  get_current_account_id,
  accounts_storage_unreadable,
  ACCOUNTS_CHANGED_EVENT,
} from "@/services/account_manager";
import {
  type hub_account,
  on_hub_accounts_changed,
  read_hub_accounts,
  set_hub_current_account,
  sign_out_hub_accounts,
  uses_account_hub,
} from "@/services/account_hub_link";
import {
  ensure_shared_grant_access,
  perform_shared_mailbox_login,
} from "@/services/shared_mailbox_session";
import {
  begin_shared_sign_in,
  end_shared_sign_in,
} from "@/services/shared_session_withdrawal";
import { get_account_limit, link_account_device } from "@/services/api/switch";
import { sync_client } from "@/services/sync_client";
import {
  start_session_timeout,
  stop_session_timeout,
  clear_session_timeout_data,
} from "@/services/session_timeout_service";
import {
  get_current_plan_code,
  max_accounts_for_plan,
  resolve_max_accounts,
  UNLIMITED_ACCOUNTS,
} from "@/services/plan_limits";
import { ensure_default_labels } from "@/services/labels/ensure_defaults";
import { ensure_pgp_key_published } from "@/services/crypto/ensure_pgp_key_published";
import { preload_openpgp } from "@/services/crypto/openpgp_loader";
import { show_session_ended_toast } from "@/components/toast/session_ended_toast";
import { show_toast } from "@/components/toast/simple_toast";
import {
  pick_sign_out_survivor,
  request_account_choice,
} from "@/lib/account_choice_request";
import { hard_redirect } from "@/lib/hard_redirect";
import { take_post_switch_path } from "@/lib/post_switch_path";
import {
  clear_device_session,
  forget_device_account,
  keep_pairing_after_sign_out,
  mark_explicit_sign_out,
  release_device_after_sign_out,
  is_tauri,
  read_device_passphrase,
} from "@/native/desktop_device_auth";
import { process_offline_queue } from "@/native/offline_queue";
import {
  account_index_path,
  account_index_routing_enabled,
  app_pathname,
  get_active_account_index,
  stays_open_signed_out,
  is_public_entry_path,
  redirect_to_account_index,
} from "@/lib/account_index_url";
import {
  clear_tab_account,
  get_tab_account_id,
  set_account_choice_required,
} from "@/lib/tab_account";
import { clear_session_unlock } from "@/services/app_lock_store";
import { release_app_lock } from "@/services/app_lock_unlock";
import { delete_category_index_for_account } from "@/services/category_index";
import { ignore_error } from "@/lib/ignore_error";
import { begin_account_transition } from "@/services/compose_owner";
import { leave_guard_on_sign_out } from "@/services/guard/guard_leave";
import {
  announce_sign_out,
  watch_sign_out_signal,
} from "@/services/sign_out_signal";
import {
  begin_sign_out,
  is_failed_response,
  note_sign_out_response,
} from "@/lib/finish_sign_out_marker";
import { has_tauri_runtime } from "@/lib/tauri_runtime";
import { link_commitment_fragment } from "@/lib/device_link_commitment";

async function resume_surviving_account(
  survivor: StoredAccount,
): Promise<boolean> {
  if (survivor.kind === "shared") return false;
  if (!get_stored_encrypted_vault(survivor.id)) return false;

  const passphrase = await get_session_passphrase(survivor.id).catch(
    () => null,
  );

  if (!passphrase && !is_session_passphrase_pin_locked(survivor.id)) {
    return false;
  }

  api_client.end_intentional_logout();
  api_client.set_expected_user_id(survivor.user.id);

  const result = await with_timeout(
    api_client.reestablish_session_for_account(survivor.id),
    5000,
  ).catch((): SessionReestablishResult => "unavailable");

  if (result === "ok") return true;

  api_client.begin_intentional_logout();
  api_client.set_expected_user_id(null);

  return false;
}

const SIGN_OUT_NETWORK_BUDGET_MS = 4000;

async function survivor_tab_path(
  survivor_id: string,
  pathname: string,
): Promise<string> {
  if (!account_index_routing_enabled()) return pathname;

  const accounts = await get_all_accounts().catch(() => []);
  const index = accounts.findIndex((a) => a.id === survivor_id);

  clear_tab_account();

  return account_index_path(index === -1 ? 0 : index, pathname);
}
const SIGN_OUT_WIPE_BUDGET_MS = 4000;
const SIGN_OUT_FALLBACK_MS = 10000;

export function use_auth_provider_state() {
  const {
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
  } = use_auth_account_state();

  const location = useLocation();
  const switch_in_flight = useRef(false);
  const session_expired_muted_until = useRef(0);

  const begin_account_reauth = useCallback(
    (target: StoredAccount, previous_account_id: string | null) => {
      set_is_adding_account(true);

      const params = new URLSearchParams();

      params.set("u", target.user.email);
      params.set("reason", "session_expired");
      params.set("reauth", target.id);

      if (previous_account_id && previous_account_id !== target.id) {
        params.set("from", previous_account_id);
      }

      const return_path = take_post_switch_path();

      if (return_path) params.set("next", return_path);

      show_session_ended_toast(t);
      navigate(`/sign-in?${params.toString()}`);
    },
    [navigate, set_is_adding_account, t],
  );

  const switch_to_account = useCallback(
    async (account_id: string) => {
      const grant_access = await ensure_shared_grant_access(account_id).catch(
        () => "unconfirmed" as const,
      );

      if (grant_access === "declined") {
        show_toast(t("shared_mailboxes.granter_declined"), "info");

        return;
      }
      if (grant_access === "unconfirmed") {
        show_toast(t("shared_mailboxes.granter_key_unconfirmed"), "error");

        return;
      }
      if (grant_access === "unavailable") {
        show_toast(t("shared_mailboxes.granter_access_unverified"), "error");

        return;
      }

      if (account_index_routing_enabled()) {
        if (account_id === get_tab_account_id()) return;

        let index = state.accounts.findIndex((a) => a.id === account_id);

        if (index === -1) {
          const stored_accounts = await get_all_accounts().catch(() => []);

          index = stored_accounts.findIndex((a) => a.id === account_id);
        }

        if (index === -1) return;

        open_account_by_index(index, take_post_switch_path());

        return;
      }

      if (switch_in_flight.current) return;
      switch_in_flight.current = true;
      session_expired_muted_until.current = Date.now() + 30000;
      let changing_account = false;
      let redirecting = false;
      let end_account_transition = (): void => {};

      try {
        const accounts = await get_all_accounts();

        if (accounts_storage_unreadable()) {
          show_toast(t("errors.saved_accounts_unavailable"), "error");

          return;
        }

        const target = accounts.find((a) => a.id === account_id);

        if (!target) return;
        if (target.id === state.current_account_id) return;

        const previous_account_id = state.current_account_id;

        changing_account = true;
        set_state((prev) => ({ ...prev, is_loading: true }));
        const target_kind = await get_account_kind(target.id);
        const resume_device =
          !state.is_authenticated &&
          target_kind !== "shared" &&
          is_tauri() &&
          Boolean(target.device_id);

        let stored_passphrase: string | null = null;
        let stored_vault: ReturnType<typeof get_stored_encrypted_vault> = null;

        let device_passphrase_used = false;
        let target_pin_locked = false;

        if (target_kind !== "shared" && !resume_device) {
          try {
            stored_passphrase = await get_session_passphrase(target.id);
          } catch {
            stored_passphrase = null;
          }
          stored_vault = get_stored_encrypted_vault(target.id);
          target_pin_locked =
            !stored_passphrase && is_session_passphrase_pin_locked(target.id);

          if (
            !stored_passphrase &&
            !target_pin_locked &&
            stored_vault &&
            is_tauri()
          ) {
            stored_passphrase = await read_device_passphrase(target.device_id);
            device_passphrase_used = !!stored_passphrase;
          }

          if ((!stored_passphrase && !target_pin_locked) || !stored_vault) {
            begin_account_reauth(target, previous_account_id);

            return;
          }
        }

        const shared_switch = target_kind === "shared";

        const switch_mark = shared_switch
          ? begin_shared_sign_in(target.id)
          : null;

        let switched: Awaited<ReturnType<typeof storage_switch_account>>;
        end_account_transition = begin_account_transition();

        try {
          set_is_adding_account(true);
          sync_client.disconnect();
          stop_session_timeout();
          clear_vault_from_memory();
          await clear_account_scoped_caches();

          try {
            await with_timeout(api_client.prepare_for_account_switch(), 5000);
          } catch (e) {
            safe_log_error(e);
          }

          api_client.clear_dev_token();

          try {
            await api_client.clear_session_cookies();
          } catch (e) {
            safe_log_error(e);
          }

          switched = await storage_switch_account(target.id);
        } catch (e) {
          if (shared_switch) end_shared_sign_in(target.id, switch_mark);
          throw e;
        }

        if (resume_device && !switched) {
          set_is_adding_account(false);
          throw new Error("account unavailable");
        }
        api_client.set_expected_user_id(target.user.id);
        end_account_transition();

        if (resume_device) {
          set_is_adding_account(false);
          hard_redirect("/");
          redirecting = true;

          return;
        }

        if (shared_switch) {
          try {
            if (!switched) throw new Error("shared mailbox access withdrawn");

            const result = await perform_shared_mailbox_login(
              target.id,
              target.user.email,
              target.user.username,
            );

            await login(
              {
                ...result.user,
                display_name: target.user.display_name,
                profile_color: target.user.profile_color,
              },
              result.vault,
              result.login_secret,
              result.encrypted_vault,
              result.vault_nonce,
            );
            hard_redirect(take_post_switch_path() ?? "/");
            redirecting = true;

            return;
          } catch (e) {
            safe_log_error(e);
            api_client.clear_auth_data();
            api_client.discard_account_token_writes(target.id);
            set_is_adding_account(false);
            await api_client.clear_session_cookies().catch(() => false);

            const message = user_facing_error(e, "");
            const access_gone = /unavailable|no longer|not found/i.test(
              message,
            );

            const remaining = await get_all_accounts();
            const fallback = remaining.find((a) => a.kind !== "shared");
            const safety_key = login_safety_error_key(e);

            show_toast(
              safety_key
                ? t(safety_key)
                : access_gone
                  ? t("shared_mailboxes.access_unavailable")
                  : t("settings.switch_failed"),
              "error",
            );
            set_state((prev) => ({
              ...prev,
              user: null,
              is_loading: false,
              is_authenticated: false,
              has_keys: false,
              accounts: remaining,
              current_account_id: fallback?.id ?? null,
            }));

            if (fallback) {
              await storage_switch_account(fallback.id);
              navigate(
                `/sign-in?u=${encodeURIComponent(fallback.user.email)}`,
              );
            } else {
              navigate("/sign-in");
            }

            return;
          } finally {
            end_shared_sign_in(target.id, switch_mark);
          }
        }

        if ((stored_passphrase || target_pin_locked) && stored_vault) {
          set_is_adding_account(false);

          const attempt = async (): Promise<SessionReestablishResult> => {
            try {
              return await api_client.reestablish_session_for_account(
                target.id,
              );
            } catch (e) {
              safe_log_error(e);

              return "unavailable";
            }
          };

          let session_result = await attempt();

          if (session_result === "unavailable") {
            await new Promise((resolve) => setTimeout(resolve, 1200));
            session_result = await attempt();
          }

          const device_login_available =
            is_tauri() && Boolean(target.device_id);

          if (
            session_result === "ok" ||
            session_result === "unavailable" ||
            device_passphrase_used ||
            device_login_available
          ) {
            if (uses_account_hub()) {
              await with_timeout(
                set_hub_current_account(target.id),
                2500,
              ).catch(safe_log_error);
            }
            hard_redirect(take_post_switch_path() ?? "/");
            redirecting = true;

            return;
          }
        }

        set_state((prev) => ({
          ...prev,
          user: null,
          is_loading: false,
          is_authenticated: false,
          has_keys: false,
          current_account_id: target.id,
        }));
        begin_account_reauth(target, previous_account_id);
      } finally {
        end_account_transition();
        if (changing_account && !redirecting) {
          set_state((prev) =>
            prev.current_account_id === state.current_account_id
              ? { ...prev, is_loading: false }
              : prev,
          );
        }
        switch_in_flight.current = false;
        session_expired_muted_until.current = Date.now() + 5000;
      }
    },
    [
      navigate,
      state.accounts,
      state.current_account_id,
      state.is_authenticated,
      set_is_adding_account,
      begin_account_reauth,
      set_state,
      login,
      t,
    ],
  );

  const clear_local_auth_data = useCallback(async (options?: PurgeOptions) => {
    note_sign_out_attempt();
    if (await purge_all_local_data(options)) clear_pending_sign_out();

    set_state({
      user: null,
      is_loading: false,
      is_authenticated: false,
      has_keys: false,
      accounts: [],
      current_account_id: null,
    });
  }, []);

  const logout_in_flight = useRef(false);

  const logout = useCallback(
    async (options?: { keeps_keys: boolean }) => {
      if (logout_in_flight.current) return;
      logout_in_flight.current = true;

      const current_id = state.current_account_id;
      const other = pick_sign_out_survivor(state.accounts, current_id);
      let nav_target = other ? "/" : "/sign-in";
      let reload_into_survivor = false;
      const keeps_survivor = Boolean(other && current_id);
      const keeps_saved_list = Boolean(
        !other && current_id && accounts_storage_unreadable(),
      );

      const keeps_keys = options?.keeps_keys === true;
      const kept = keeps_keys ? { keep_contact_keys: true as const } : {};
      const only_current = current_id ? [current_id] : undefined;
      const erase_account_ids = keeps_keys ? [] : only_current;

      mark_sign_out_pending(
        current_id && (other || keeps_saved_list)
          ? {
              kind: "account",
              account_id: current_id,
              survivor_id: other?.id ?? null,
              ...kept,
            }
          : { kind: "all", erase_account_ids },
      );
      begin_sign_out();
      const fallback_timer = window.setTimeout(() => {
        try {
          if (has_tauri_runtime()) return;
          hard_redirect(nav_target);
        } catch (caught) {
          ignore_error(
            "contexts/auth/use_auth_provider_state:use_auth_provider_state",
            caught,
          );
        }
      }, SIGN_OUT_FALLBACK_MS);

      if (!keeps_survivor && !keeps_saved_list) mark_explicit_sign_out();
      pause_sibling_auto_sign_in();

      try {
        api_client.begin_intentional_logout();
        try {
          sync_client.disconnect();
        } catch (e) {
          safe_log_error(e);
        }

        const release_remote_session = async (): Promise<void> => {
          if (current_id && (other || keeps_saved_list)) {
            await with_timeout(
              forget_device_account(
                (await get_all_accounts()).find((a) => a.id === current_id)
                  ?.device_id,
              ),
              2000,
            ).catch((caught) =>
              ignore_error(
                "contexts/auth/use_auth_provider_state:use_auth_provider_state",
                caught,
              ),
            );
          } else {
            await with_timeout(clear_device_session(), 2000).catch((caught) =>
              ignore_error(
                "contexts/auth/use_auth_provider_state:use_auth_provider_state",
                caught,
              ),
            );
          }

          if (current_id && uses_account_hub()) {
            await with_timeout(sign_out_hub_accounts([current_id]), 2500).catch(
              (caught) =>
                ignore_error(
                  "contexts/auth/use_auth_provider_state:use_auth_provider_state",
                  caught,
                ),
            );
          }

          if (current_id) {
            await with_timeout(release_app_lock(current_id), 4000).catch(
              (caught) =>
                ignore_error(
                  "contexts/auth/use_auth_provider_state:use_auth_provider_state",
                  caught,
                ),
            );
          }

          if (current_id) {
            await with_timeout(leave_guard_on_sign_out(current_id), 3000).catch(
              (caught) =>
                ignore_error(
                  "contexts/auth/use_auth_provider_state:use_auth_provider_state",
                  caught,
                ),
            );
          }

          await with_timeout(
            api_client
              .post("/core/v1/auth/logout", {})
              .then(note_sign_out_response),
            3000,
          );
        };

        await with_timeout(
          release_remote_session(),
          SIGN_OUT_NETWORK_BUDGET_MS,
        );
        await with_timeout(
          announce_sign_out([current_id ?? state.user?.id]),
          1000,
        );

        if (other && current_id) {
          await run_pending_sign_out({
            kind: "account",
            account_id: current_id,
            survivor_id: other.id,
            ...kept,
          });

          if (await resume_surviving_account(other)) {
            reload_into_survivor = true;
            nav_target = await survivor_tab_path(other.id, "/");

            return;
          }

          const survivor_local = other.user.email;

          request_account_choice();
          set_state((prev) => ({
            ...prev,
            user: null,
            is_loading: false,
            is_authenticated: false,
            has_keys: false,
            accounts: prev.accounts.filter((a) => a.id !== current_id),
            current_account_id: other.id,
          }));
          set_is_adding_account(true);
          nav_target = `${await survivor_tab_path(other.id, "/sign-in")}?u=${encodeURIComponent(survivor_local)}`;
        } else if (keeps_saved_list && current_id) {
          await run_pending_sign_out({
            kind: "account",
            account_id: current_id,
            survivor_id: null,
            ...kept,
          });
          api_client.clear_auth_data();
          set_state((prev) => ({
            ...prev,
            user: null,
            is_loading: false,
            is_authenticated: false,
            has_keys: false,
            accounts: prev.accounts.filter((a) => a.id !== current_id),
            current_account_id: null,
          }));
          nav_target = "/sign-in";
        } else {
          await with_timeout(
            clear_local_auth_data({
              erase_contact_keys: true,
              erase_account_ids,
            }),
            SIGN_OUT_WIPE_BUDGET_MS,
          );
          nav_target = "/sign-in";
        }
      } catch (e) {
        safe_log_error(e);
      } finally {
        clearTimeout(fallback_timer);
        logout_in_flight.current = false;
        try {
          if (reload_into_survivor) {
            hard_redirect(nav_target);
          } else if (!has_tauri_runtime()) {
            navigate(nav_target);
          }
        } catch (caught) {
          ignore_error(
            "contexts/auth/use_auth_provider_state:use_auth_provider_state",
            caught,
          );
        }
      }
    },
    [
      clear_local_auth_data,
      navigate,
      state.accounts,
      state.current_account_id,
      state.user?.id,
    ],
  );

  const logout_all_handler = useCallback(async () => {
    mark_sign_out_pending({ kind: "all" });
    begin_sign_out();
    const fallback_timer = window.setTimeout(() => {
      try {
        if (has_tauri_runtime()) return;
        hard_redirect("/sign-in");
      } catch (caught) {
        ignore_error(
          "contexts/auth/use_auth_provider_state:use_auth_provider_state",
          caught,
        );
      }
    }, SIGN_OUT_FALLBACK_MS);

    mark_explicit_sign_out();
    pause_sibling_auto_sign_in();

    try {
      api_client.begin_intentional_logout();
      try {
        sync_client.disconnect();
      } catch (e) {
        safe_log_error(e);
      }

      const release_remote_sessions = async (): Promise<void> => {
        await with_timeout(clear_device_session(), 2000).catch((caught) =>
          ignore_error(
            "contexts/auth/use_auth_provider_state:use_auth_provider_state",
            caught,
          ),
        );

        if (uses_account_hub()) {
          await with_timeout(sign_out_hub_accounts("all"), 2500).catch(
            (caught) =>
              ignore_error(
                "contexts/auth/use_auth_provider_state:use_auth_provider_state",
                caught,
              ),
          );
        }

        if (state.current_account_id) {
          await with_timeout(
            leave_guard_on_sign_out(state.current_account_id),
            3000,
          ).catch((caught) =>
            ignore_error(
              "contexts/auth/use_auth_provider_state:use_auth_provider_state",
              caught,
            ),
          );
        }

        await with_timeout(
          api_client
            .post("/core/v1/auth/logout-all", {})
            .then(note_sign_out_response),
          3000,
        );
      };

      await with_timeout(release_remote_sessions(), SIGN_OUT_NETWORK_BUDGET_MS);
      await with_timeout(
        announce_sign_out([
          state.current_account_id,
          state.user?.id,
          ...state.accounts.map((account) => account.id),
        ]),
        1000,
      );

      await with_timeout(
        clear_local_auth_data({ erase_contact_keys: true }),
        SIGN_OUT_WIPE_BUDGET_MS,
      );
    } catch (e) {
      safe_log_error(e);
    } finally {
      clearTimeout(fallback_timer);
      try {
        if (!has_tauri_runtime()) {
          navigate("/sign-in");
        }
      } catch (caught) {
        ignore_error(
          "contexts/auth/use_auth_provider_state:use_auth_provider_state",
          caught,
        );
      }
    }
  }, [
    clear_local_auth_data,
    navigate,
    state.accounts,
    state.current_account_id,
    state.user?.id,
  ]);

  useEffect(() => {
    const show_sign_out_notice = (message_key: TranslationKey | null) => {
      if (message_key === "common.session_expired_sign_in") {
        show_session_ended_toast(t);
      } else if (message_key) {
        show_toast(t(message_key), "info");
      }
    };

    const sign_out_keeping_other_accounts = async (
      message_key: TranslationKey | null,
      reason?: string,
      keep_device_pairing = false,
    ) => {
      const path = app_pathname();
      const uses_hash = has_tauri_runtime();
      const restore_path = (local: string, restore_reason?: string) =>
        build_restore_sign_in_path(
          local,
          path,
          uses_hash ? "" : window.location.search,
          {
            fragment: uses_hash ? "" : link_commitment_fragment(),
            reason: restore_reason,
          },
        );
      const current_id = state.current_account_id;
      const all_accounts = await get_all_accounts();
      const target = all_accounts.find((a) => a.id === current_id);
      const keep_accounts =
        all_accounts.length > 1 || accounts_storage_unreadable();

      await release_device_after_sign_out({
        keep_pairing: keep_device_pairing,
        keep_other_accounts: keep_accounts,
        device_id: target?.device_id,
      }).catch((caught) =>
        ignore_error(
          "contexts/auth/use_auth_provider_state:sign_out_keeping_other_accounts",
          caught,
        ),
      );

      if (!keep_accounts) {
        await clear_local_auth_data({
          keep_device_recovery: true,
          keep_search_snapshots: keep_device_pairing,
        });

        if (path === "/sign-in" || keep_device_pairing) return;

        show_sign_out_notice(message_key);
        await api_client
          .clear_session_cookies()
          .catch((caught) =>
            ignore_error(
              "contexts/auth/use_auth_provider_state:sign_out_keeping_other_accounts",
              caught,
            ),
          );
        if (!stays_open_signed_out(path)) navigate(restore_path("", reason));

        return;
      }

      stop_session_timeout();
      clear_vault_from_memory();
      await with_timeout(
        clear_signed_out_account_caches(current_id, {
          keep_search_snapshots: keep_device_pairing,
        }),
        3000,
      );

      if (current_id) {
        await with_timeout(delete_category_index_for_account(current_id), 2000);
        clear_session_timeout_data(current_id);
        clear_session_unlock(current_id);
        await clear_session_passphrase(current_id).catch((caught) =>
          ignore_error(
            "contexts/auth/use_auth_provider_state:sign_out_keeping_other_accounts",
            caught,
          ),
        );
      }

      set_is_adding_account(true);
      set_state((prev) => ({
        ...prev,
        user: null,
        is_loading: false,
        is_authenticated: false,
        has_keys: false,
        accounts: all_accounts.length > 0 ? all_accounts : prev.accounts,
      }));

      if (path === "/sign-in" || keep_device_pairing) return;

      const local = target?.user.email ?? "";

      show_sign_out_notice(message_key);
      if (!stays_open_signed_out(path)) navigate(restore_path(local, reason));
    };

    const handle_session_expired = async () => {
      if (Date.now() < session_expired_muted_until.current) return;

      await new Promise((resolve) => setTimeout(resolve, 600));

      if (Date.now() < session_expired_muted_until.current) return;
      const still_valid = await api_client.check_auth_status();

      if (still_valid) {
        api_client.set_authenticated(true);
        re_trigger_keys_ready();

        return;
      }

      sync_client.disconnect();
      api_client.clear_auth_data();
      api_client.set_authenticated(false);

      await sign_out_keeping_other_accounts(
        "common.session_expired_sign_in",
        "session_expired",
        keep_pairing_after_sign_out("session_expired"),
      );
    };

    const handle_session_ended = async () => {
      if (api_client.is_intentional_logout()) return;

      session_expired_muted_until.current = Date.now() + 15000;
      sync_client.disconnect();
      api_client.clear_auth_data();
      api_client.set_authenticated(false);

      await sign_out_keeping_other_accounts(
        "common.session_expired_sign_in",
        "session_expired",
        keep_pairing_after_sign_out("session_ended"),
      );
    };

    const handle_session_timeout = async () => {
      sync_client.disconnect();

      const logout_result = await api_client
        .post("/core/v1/auth/logout", {})
        .catch(() => null);

      if (!logout_result || is_failed_response(logout_result)) {
        await api_client.clear_session_cookies();
      }

      await sign_out_keeping_other_accounts(
        "common.signed_out_inactivity",
        "inactivity",
      );
    };

    const handle_signed_out_elsewhere = async () => {
      if (api_client.is_intentional_logout()) return;

      session_expired_muted_until.current = Date.now() + 15000;
      sync_client.disconnect();
      api_client.clear_auth_data();
      api_client.set_authenticated(false);

      await sign_out_keeping_other_accounts(
        null,
        undefined,
        keep_pairing_after_sign_out("signed_out_elsewhere"),
      );
    };

    const handle_session_revoked = async () => {
      await sign_out_keeping_other_accounts(
        "common.device_revoked",
        "device_revoked",
      );
    };

    const handle_identity_mismatch_event = (event: Event) => {
      const detail = (event as CustomEvent<{ actual_user_id?: unknown }>)
        .detail;
      const actual_user_id =
        typeof detail?.actual_user_id === "string"
          ? detail.actual_user_id
          : undefined;

      handle_identity_mismatch(actual_user_id).catch((e) => {
        safe_log_error(e);
      });
    };

    window.addEventListener(
      "astermail:session-expired",
      handle_session_expired,
    );

    window.addEventListener(
      "astermail:identity-mismatch",
      handle_identity_mismatch_event,
    );

    window.addEventListener("astermail:session-ended", handle_session_ended);

    window.addEventListener(
      "astermail:session-timeout",
      handle_session_timeout,
    );

    window.addEventListener(
      "astermail:session-revoked",
      handle_session_revoked,
    );

    window.addEventListener(
      "astermail:signed-out-elsewhere",
      handle_signed_out_elsewhere,
    );

    return () => {
      window.removeEventListener(
        "astermail:session-expired",
        handle_session_expired,
      );
      window.removeEventListener(
        "astermail:identity-mismatch",
        handle_identity_mismatch_event,
      );
      window.removeEventListener(
        "astermail:session-ended",
        handle_session_ended,
      );
      window.removeEventListener(
        "astermail:session-timeout",
        handle_session_timeout,
      );
      window.removeEventListener(
        "astermail:session-revoked",
        handle_session_revoked,
      );
      window.removeEventListener(
        "astermail:signed-out-elsewhere",
        handle_signed_out_elsewhere,
      );
    };
  }, [
    clear_local_auth_data,
    handle_identity_mismatch,
    set_is_adding_account,
    state.current_account_id,
    t,
  ]);

  useEffect(() => {
    if (import.meta.env.DEV) return;

    let last_check = 0;
    const THROTTLE_MS = 30000;

    const handle_focus = () => {
      if (!navigator.onLine) return;
      if (!api_client.is_authenticated()) return;

      const now = Date.now();

      if (now - last_check < THROTTLE_MS) return;
      last_check = now;

      api_client.refresh_session().catch((e) => {
        safe_log_error(e);
      });
    };

    window.addEventListener("focus", handle_focus);

    return () => window.removeEventListener("focus", handle_focus);
  }, [clear_local_auth_data, state.is_authenticated]);

  useEffect(() => {
    if (!state.is_authenticated) return;

    process_offline_queue().catch(safe_log_error);
  }, [state.is_authenticated, state.current_account_id]);

  const signed_in_account_id = state.is_authenticated
    ? (state.current_account_id ?? state.user?.id ?? null)
    : null;

  useEffect(() => {
    if (!signed_in_account_id) return;

    return watch_sign_out_signal({
      account_id: signed_in_account_id,
      on_signal: async () => {
        if (api_client.is_intentional_logout()) return true;

        const signed_out =
          await api_client.confirm_signed_out_elsewhere(signed_in_account_id);

        if (signed_out) {
          window.dispatchEvent(new Event("astermail:signed-out-elsewhere"));
        }

        return signed_out;
      },
    });
  }, [signed_in_account_id]);

  useEffect(() => {
    if (state.has_keys) preload_openpgp();
  }, [state.has_keys]);

  useEffect(() => {
    if (!state.is_authenticated) return;
    let cancelled = false;

    const resolve_account_limit = async () => {
      const link_result = await link_account_device().catch((e) => {
        safe_log_error(e);

        return null;
      });

      if (cancelled) return;

      let limit = link_result?.data?.max_accounts;
      let lookup_failed = !link_result?.data;

      if (limit === undefined) {
        const limit_result = await get_account_limit().catch((e) => {
          safe_log_error(e);

          return null;
        });

        if (cancelled) return;
        limit = limit_result?.data?.max_accounts;
        lookup_failed = !limit_result?.data;
      }

      if (limit !== undefined && limit !== 0) {
        set_max_account_limit(limit);

        return;
      }

      if (lookup_failed) return;

      const plan_code = await get_current_plan_code().catch((e) => {
        safe_log_error(e);

        return null;
      });

      if (cancelled) return;
      set_max_account_limit(max_accounts_for_plan(plan_code));
    };

    resolve_account_limit();

    return () => {
      cancelled = true;
    };
  }, [state.is_authenticated, state.current_account_id]);

  useEffect(() => {
    if (!state.is_authenticated) return;
    if (!state.current_account_id) return;

    const params = new URLSearchParams(window.location.search);
    const requested = params.get("account");

    if (!requested) return;

    params.delete("account");
    const query = params.toString();

    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );

    if (requested === state.current_account_id) return;

    if (account_index_routing_enabled()) {
      const index = state.accounts.findIndex((a) => a.id === requested);

      if (index === -1) return;

      clear_tab_account();
      hard_redirect(
        `${account_index_path(index, app_pathname())}${query ? `?${query}` : ""}${window.location.hash}`,
      );

      return;
    }

    switch_to_account(requested).catch((e) => {
      safe_log_error(e);
    });
  }, [
    state.is_authenticated,
    state.accounts,
    state.current_account_id,
    switch_to_account,
  ]);

  useEffect(() => {
    if (!account_index_routing_enabled()) return;
    if (!state.is_authenticated || !state.has_keys) return;
    if (is_public_entry_path(location.pathname)) return;

    const current_index = state.accounts.findIndex(
      (a) => a.id === state.current_account_id,
    );

    if (current_index === -1) return;

    const url_index = get_active_account_index();

    if (url_index === null || current_index === url_index) return;

    redirect_to_account_index(current_index);
  }, [
    state.is_authenticated,
    state.has_keys,
    state.accounts,
    state.current_account_id,
    location.pathname,
  ]);

  useEffect(() => {
    if (!state.is_authenticated || !state.current_account_id) return;

    const current_id = state.current_account_id;

    const handle_accounts_changed = async () => {
      if (switch_in_flight.current || logout_in_flight.current) return;

      const stored = await get_all_accounts().catch(() => null);

      if (!stored || accounts_storage_unreadable()) return;

      const stored_current = await get_current_account_id().catch(() => null);

      if (!stored.some((acc) => acc.id === current_id)) {
        if (account_index_routing_enabled()) {
          api_client.clear_dev_token();
          api_client.set_expected_user_id(null);
          clear_vault_from_memory();
          sync_client.disconnect();
          set_account_choice_required(true);
          set_state((prev) => ({
            ...prev,
            user: null,
            is_authenticated: false,
            has_keys: false,
            accounts: stored,
            current_account_id: null,
          }));

          return;
        }

        hard_redirect(stored_current ? "/" : "/sign-in");

        return;
      }

      if (
        stored_current &&
        stored_current !== current_id &&
        !account_index_routing_enabled()
      ) {
        hard_redirect("/");

        return;
      }

      set_state((prev) => ({ ...prev, accounts: stored }));
    };

    const listener = () => {
      void handle_accounts_changed();
    };

    window.addEventListener(ACCOUNTS_CHANGED_EVENT, listener);

    return () => window.removeEventListener(ACCOUNTS_CHANGED_EVENT, listener);
  }, [state.is_authenticated, state.current_account_id, set_state]);

  const hub_snapshot = useRef<{
    ids: Set<string>;
    current: string | null;
  } | null>(null);

  useEffect(() => {
    if (!uses_account_hub()) return;
    if (!state.is_authenticated || !state.current_account_id) return;

    const current_id = state.current_account_id;
    let cancelled = false;

    const follow_hub = async () => {
      const list: hub_account[] | null = await read_hub_accounts();

      if (cancelled || !list) return;
      if (switch_in_flight.current || logout_in_flight.current) return;

      const previous = hub_snapshot.current;
      const hub_current = list.find((acc) => acc.is_current)?.id ?? null;

      const next_ids = new Set(list.map((acc) => acc.id));

      hub_snapshot.current = { ids: next_ids, current: hub_current };

      if (!previous) return;

      const removed = [...previous.ids].filter((id) => !next_ids.has(id));
      const local_ids = new Set(state.accounts.map((acc) => acc.id));

      for (const id of removed) {
        if (!local_ids.has(id) || id === current_id) continue;
        await remove_account_handler(id, { keeps_keys: true }).catch(
          safe_log_error,
        );
      }

      if (removed.includes(current_id)) {
        await logout({ keeps_keys: true });

        return;
      }

      if (
        hub_current &&
        hub_current !== previous.current &&
        hub_current !== current_id &&
        local_ids.has(hub_current)
      ) {
        const passphrase = await get_session_passphrase(hub_current).catch(
          () => null,
        );

        if (
          (passphrase || is_session_passphrase_pin_locked(hub_current)) &&
          !cancelled
        ) {
          await switch_to_account(hub_current);
        }
      }
    };

    void follow_hub();
    const unsubscribe = on_hub_accounts_changed(() => {
      void follow_hub();
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [
    state.is_authenticated,
    state.current_account_id,
    state.accounts,
    remove_account_handler,
    logout,
    switch_to_account,
  ]);

  const set_vault = useCallback(
    async (vault: EncryptedVault, passphrase: string) => {
      const owner_id = state.user?.id ?? state.current_account_id ?? undefined;

      if (owner_id && account_write_refused(owner_id)) return;

      hold_vault_open_floor(owner_id);
      refuse_rolled_back_vault(owner_id, vault);
      await store_vault_in_memory(vault, passphrase, owner_id);
      ensure_level2_storage(state.user?.id ?? state.current_account_id);

      if (state.current_account_id) {
        start_session_timeout(state.current_account_id);
      }

      ensure_pgp_key_published().catch((caught) =>
        ignore_error("contexts/auth/use_auth_provider_state:set_vault", caught),
      );
      ensure_default_labels(vault, t).catch(console.error);

      set_state((prev) => ({ ...prev, has_keys: true }));
    },
    [state.current_account_id, state.user?.id, t],
  );

  const can_add = useCallback(async () => {
    const personal_count = (await get_all_accounts()).filter(
      (a) => a.kind !== "shared",
    ).length;

    const limit = await resolve_max_accounts();

    if (limit === UNLIMITED_ACCOUNTS) return true;

    return personal_count < limit;
  }, []);

  const update_user = useCallback(
    async (updated_user: User) => {
      if (state.current_account_id) {
        await update_account_user(state.current_account_id, updated_user);
      }
      set_state((prev) => ({ ...prev, user: updated_user }));
    },
    [state.current_account_id],
  );

  const get_current_vault = useCallback((): EncryptedVault | null => {
    if (!state.has_keys && !is_completing_registration) {
      return null;
    }

    return get_vault_from_memory();
  }, [state.has_keys, is_completing_registration]);

  const context_value = useMemo(
    () => ({
      ...state,
      vault: get_current_vault(),
      login,
      logout,
      logout_all: logout_all_handler,
      set_vault,
      add_account,
      remove_account: remove_account_handler,
      switch_to_account,
      can_add_account: can_add,
      account_count: state.accounts.length,
      is_adding_account,
      set_is_adding_account,
      update_user,
      is_completing_registration,
      set_is_completing_registration,
      max_account_limit,
    }),
    [
      state,
      get_current_vault,
      login,
      logout,
      logout_all_handler,
      set_vault,
      add_account,
      remove_account_handler,
      switch_to_account,
      can_add,
      is_adding_account,
      set_is_adding_account,
      update_user,
      is_completing_registration,
      set_is_completing_registration,
      max_account_limit,
    ],
  );

  return {
    context_value,
  };
}

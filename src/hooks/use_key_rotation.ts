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
import { useState, useCallback, useEffect, useMemo, useRef } from "react";

import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import {
  check_rotation_needed,
  has_pending_identity_rotation,
  perform_key_rotation,
  verify_vault_password,
  VAULT_CHANGED_CODE,
  type RotationCheckResult,
  type RotationResult,
} from "@/services/key_rotation_service";
import { get_identity_key_status } from "@/services/api/key_rotation";
import {
  get_vault_from_memory,
  get_raw_passphrase_from_memory,
} from "@/services/crypto/memory_key_store";
import { store_encrypted_vault } from "@/contexts/auth/session_passphrase";
import { begin_gated_vault_write } from "@/services/crypto/gated_vault_write";
import {
  session_password_needed,
  with_session_password,
} from "@/services/crypto/session_password_access";
import { with_vault_write_lock } from "@/services/crypto/vault_write_lock";
import { sync_vault_with_server } from "@/services/crypto/ensure_ratchet_keys";
import { plan_rotation_history } from "@/services/crypto/rotation_history";
import { ensure_pgp_key_published } from "@/services/crypto/ensure_pgp_key_published";
import { repair_identity_key } from "@/services/crypto/identity_republish";
import { publish_owner_is_current } from "@/services/crypto/publish_owner";
import { show_toast } from "@/components/toast/simple_toast";
import {
  classify_rotation_failure,
  rotation_failure_i18n_key,
} from "@/services/rotation_failure";
import { user_facing_error } from "@/utils/user_facing_error";

const pending_rotation_accounts = new Set<string>();
const PENDING_ROTATION_RETRY_DELAYS_MS = [30_000, 120_000, 600_000];

const STALE_VAULT_ROTATION_CODES = new Set([
  "STALE_KEY_VAULT",
  "IDENTITY_CONTINUITY_REQUIRED",
  VAULT_CHANGED_CODE,
]);

export interface KeyRotationState {
  show_modal: boolean;
  key_age_hours: number | null;
  key_fingerprint: string | null;
  current_public_key: string | null;
  is_checking: boolean;
  last_check_error: string | null;
}

export function use_key_rotation(options?: { auto_check?: boolean }) {
  const auto_check = options?.auto_check !== false;
  const { t } = use_i18n();
  const { user, is_authenticated, has_keys } = use_auth();
  const { preferences } = use_preferences();
  const has_checked_ref = useRef(false);
  const is_rotating_ref = useRef(false);
  const is_mounted_ref = useRef(true);
  const failed_attempts_ref = useRef(0);
  const retry_ref = useRef<{ account_id: string; timer: number } | null>(null);
  const [retry_count, set_retry_count] = useState(0);

  const [state, set_state] = useState<KeyRotationState>({
    show_modal: false,
    key_age_hours: null,
    key_fingerprint: null,
    current_public_key: null,
    is_checking: false,
    last_check_error: null,
  });

  const check_rotation = useCallback(async (): Promise<RotationCheckResult> => {
    if (!is_authenticated || !has_keys || !preferences) {
      return {
        needs_rotation: false,
        key_age_hours: null,
        key_fingerprint: null,
        current_public_key: null,
      };
    }

    set_state((prev) => ({
      ...prev,
      is_checking: true,
      last_check_error: null,
    }));

    try {
      const result = await check_rotation_needed(preferences);

      set_state((prev) => ({
        ...prev,
        is_checking: false,
        key_age_hours: result.key_age_hours,
        key_fingerprint: result.key_fingerprint,
        current_public_key: result.current_public_key,
        last_check_error: result.error ?? null,
        show_modal: prev.show_modal || result.needs_rotation,
      }));

      return result;
    } catch (error) {
      const error_message = user_facing_error(error, t("common.unknown_error"));

      set_state((prev) => ({
        ...prev,
        is_checking: false,
        last_check_error: error_message,
      }));

      return {
        needs_rotation: false,
        key_age_hours: null,
        key_fingerprint: null,
        current_public_key: null,
        error: error_message,
      };
    }
  }, [is_authenticated, has_keys, preferences, t]);

  const perform_rotation = useCallback(
    async (password: string): Promise<string | null> => {
      if (!user || !preferences) {
        return t("common.session_expired_login");
      }

      if (is_rotating_ref.current) {
        return t("common.rotation_failed");
      }

      is_rotating_ref.current = true;

      try {
        if (!(await publish_owner_is_current(user.id))) {
          return t("common.session_expired_login");
        }

        const current_vault = get_vault_from_memory();

        if (!current_vault) {
          return t("common.session_expired_login");
        }

        // Rotation re-encrypts the vault with this password; an unverified
        // typo would lock the account out at the next login.
        const password_ok = await verify_vault_password(
          user.id,
          current_vault,
          password,
        );

        if (!password_ok) {
          return t("common.incorrect_password");
        }

        // Always fetch the key the server currently holds. The cached value
        // goes stale when a previous attempt rotated the key server side but
        // failed afterwards, which made every retry fail proof verification.
        const status = await get_identity_key_status();
        const server_public_key =
          status.data?.current_public_key ?? state.current_public_key;

        if (!server_public_key) {
          return t("common.failed_to_retrieve_key");
        }

        let rotation_public_key = server_public_key;
        const vault_gate = begin_gated_vault_write(user.id);

        const rotate_from_server_vault = (): Promise<RotationResult> =>
          with_vault_write_lock(async () => {
            const freshness = await sync_vault_with_server();

            if (
              freshness.status === "unverified" ||
              !(await publish_owner_is_current(user.id))
            ) {
              return { success: false, error: "vault_unavailable" };
            }

            const locked_vault = get_vault_from_memory() ?? current_vault;
            const rotation = await perform_key_rotation(
              locked_vault,
              password,
              user.email,
              user.display_name ?? user.username ?? "User",
              preferences.key_history_limit,
              rotation_public_key,
              freshness.vault_sha256,
              user.id,
            );

            if (rotation.success && rotation.new_vault) {
              await vault_gate.adopt(rotation.new_vault, password);
            }

            return rotation;
          });

        let result = await rotate_from_server_vault();

        if (
          !result.success &&
          result.error_code &&
          STALE_VAULT_ROTATION_CODES.has(result.error_code)
        ) {
          const retry_status = await get_identity_key_status();

          rotation_public_key =
            retry_status.data?.current_public_key ?? rotation_public_key;
          result = await rotate_from_server_vault();
        }

        if (!result.success && result.error_code === "STALE_KEY_VAULT") {
          const repair_status = await get_identity_key_status();

          if (!(await publish_owner_is_current(user.id))) {
            return t("common.session_expired_login");
          }

          const repair = await repair_identity_key(
            repair_status.data?.current_public_key ?? rotation_public_key,
            (get_vault_from_memory() ?? current_vault).identity_key,
            password,
            user.id,
          );

          if (repair === "repaired") {
            const repaired_status = await get_identity_key_status();

            rotation_public_key =
              repaired_status.data?.current_public_key ?? rotation_public_key;
            result = await rotate_from_server_vault();
          }
        }

        if (result.success && result.new_vault) {
          if (result.encrypted_vault && result.vault_nonce) {
            vault_gate.persist(
              {
                encrypted_vault: result.encrypted_vault,
                vault_nonce: result.vault_nonce,
              },
              store_encrypted_vault,
            );
          }

          set_state((prev) => ({
            ...prev,
            show_modal: false,
            key_age_hours: 0,
            key_fingerprint: result.new_fingerprint ?? prev.key_fingerprint,
          }));

          show_toast(t("common.encryption_keys_rotated"), "success");
          void ensure_pgp_key_published({ force: true }).catch(() => {});

          return null;
        }

        const failure_key = rotation_failure_i18n_key(
          classify_rotation_failure(result.error_code, result.error_status),
        );

        if (failure_key) return t(failure_key);

        return t("common.failed_to_rotate_keys");
      } catch (error) {
        return user_facing_error(error, t("common.rotation_failed"));
      } finally {
        is_rotating_ref.current = false;
      }
    },
    [user, preferences, state.current_public_key, t],
  );

  const removed_key_count = useMemo(() => {
    if (!state.show_modal || !preferences) return 0;

    const vault = get_vault_from_memory();

    if (!vault) return 0;

    return plan_rotation_history(vault, preferences.key_history_limit)
      .removed_key_count;
  }, [state.show_modal, preferences]);

  const show_manual_rotation_modal = useCallback(() => {
    set_state((prev) => ({ ...prev, show_modal: true }));
  }, []);

  const close_modal = useCallback(() => {
    set_state((prev) => ({ ...prev, show_modal: false }));
  }, []);

  useEffect(() => {
    if (!auto_check) return;
    if (is_authenticated && has_keys && preferences?.forward_secrecy_enabled) {
      if (!has_checked_ref.current) {
        has_checked_ref.current = true;
        check_rotation();
      }
    } else {
      has_checked_ref.current = false;
    }
  }, [
    auto_check,
    is_authenticated,
    has_keys,
    preferences?.forward_secrecy_enabled,
    check_rotation,
  ]);

  const run_pending_rotation = useCallback(
    async (account_id: string, passphrase: string): Promise<void> => {
      pending_rotation_accounts.add(account_id);

      const failure = await perform_rotation(passphrase);

      if (!failure) {
        failed_attempts_ref.current = 0;
        pending_rotation_accounts.delete(account_id);

        return;
      }

      const is_owner = await publish_owner_is_current(account_id);

      if (!is_owner || !is_mounted_ref.current) {
        pending_rotation_accounts.delete(account_id);

        return;
      }

      const delay =
        PENDING_ROTATION_RETRY_DELAYS_MS[
          Math.min(
            failed_attempts_ref.current,
            PENDING_ROTATION_RETRY_DELAYS_MS.length - 1,
          )
        ];

      failed_attempts_ref.current += 1;
      retry_ref.current = {
        account_id,
        timer: window.setTimeout(() => {
          retry_ref.current = null;
          pending_rotation_accounts.delete(account_id);
          set_retry_count((count) => count + 1);
        }, delay),
      };
    },
    [perform_rotation],
  );

  useEffect(() => {
    is_mounted_ref.current = true;

    return () => {
      is_mounted_ref.current = false;
      if (!retry_ref.current) return;
      window.clearTimeout(retry_ref.current.timer);
      pending_rotation_accounts.delete(retry_ref.current.account_id);
      retry_ref.current = null;
    };
  }, []);

  useEffect(() => {
    if (!is_authenticated || !has_keys || !user || !preferences) return;
    if (pending_rotation_accounts.has(user.id)) return;
    if (!has_pending_identity_rotation(get_vault_from_memory())) return;

    const passphrase = get_raw_passphrase_from_memory();

    if (!passphrase) {
      if (!session_password_needed()) return;

      const account_id = user.id;

      void with_session_password(
        async () => {
          const granted = get_raw_passphrase_from_memory();

          if (!granted || pending_rotation_accounts.has(account_id)) return;
          await run_pending_rotation(account_id, granted);
        },
        {
          interactive: false,
          defer_key: `pending_identity_rotation:${account_id}`,
        },
      ).catch(() => undefined);

      return;
    }

    void run_pending_rotation(user.id, passphrase);
  }, [
    is_authenticated,
    has_keys,
    user,
    preferences,
    run_pending_rotation,
    retry_count,
  ]);

  return {
    ...state,
    removed_key_count,
    check_rotation,
    perform_rotation,
    show_manual_rotation_modal,
    close_modal,
  };
}

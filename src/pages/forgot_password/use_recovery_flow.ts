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
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import { RecoveryStep } from "./shared";
import { recovery_error_message } from "./recovery_error";

import { copy_text_or_throw } from "@/utils/copy_text";
import { show_toast } from "@/components/toast/simple_toast";
import { COPY_FEEDBACK_MS } from "@/constants/timings";
import { useTheme } from "@/contexts/theme_context";
import { use_should_reduce_motion } from "@/provider";
import {
  derive_password_hash,
  generate_recovery_codes,
  RECOVERY_CODE_SET_SIZE,
} from "@/services/crypto/key_manager";
import { prepare_vault_write } from "@/services/crypto/key_manager_pgp_vault";
import { stored_vault_write_iterations } from "@/services/crypto/vault_level2";
import {
  clear_recovery_key,
  decrypt_recovery_key_with_code,
  encrypt_vault_backup,
  open_recovery_backup,
  build_verifier_candidates,
  generate_all_recovery_shares,
  generate_recovery_key,
  hash_recovery_code,
  is_valid_recovery_code,
  VaultBackup,
} from "@/services/crypto/recovery_key";
import { EncryptedVault } from "@/services/crypto/key_manager_core";
import {
  fit_recovery_backup_binding,
  next_recovery_backup_binding,
  raise_recovery_backup_floor,
  RecoveryBackupStaleError,
} from "@/services/crypto/recovery_backup_floor";
import { stored_user_id_for_email } from "@/services/crypto/recovery_backup_refresh";
import {
  build_backup_vault,
  read_unlocked_keys,
  strip_backup_fields,
  type BackupVault,
} from "@/services/crypto/backup_unlocked_keys";
import {
  recovery_needs_previous_password,
  RecoveryPreviousPasswordIncorrect,
  reseal_recovery_vault,
} from "@/services/crypto/recovery_vault_reseal";
import {
  ESCROW_FORMAT,
  encode_escrow_seed,
  generate_escrow_seed,
} from "@/services/crypto/recovery_key_escrow";
import { rescue_account_key_from_escrow } from "@/services/crypto/recovery_escrow_rescue";
import { zero_uint8_array } from "@/services/crypto/secure_memory";
import { backup_key_fingerprints_of } from "@/services/crypto/recovery_backup_coverage";
import {
  is_master_key_vault,
  MASTER_KEY_VAULT_FORMAT,
} from "@/services/crypto/memory_key_store";
import {
  complete_recovery,
  forgot_password_email,
  get_verifier_salts,
  initiate_recovery,
  RecoveryEmailReencryption,
} from "@/services/api/recovery";
import { reencrypt_recovery_email } from "@/services/api/recovery_email";
import { store_pending_reencryption } from "@/services/crypto/recovery_reencrypt";
import {
  download_recovery_text,
  generate_recovery_pdf,
} from "@/services/crypto/recovery_pdf";
import {
  PASSWORD_RULE_MESSAGE_KEYS,
  sanitize_username,
  timing_safe_delay,
  validate_password_strength,
} from "@/services/sanitize";
import { use_i18n } from "@/lib/i18n/context";
import { user_facing_error } from "@/utils/user_facing_error";
import { print_current_page } from "@/utils/print_page";
import { held_of } from "@/services/guard/held_outcome";

const TRANSPORT_FAILURE_CODES = new Set([
  "NETWORK_ERROR",
  "TIMEOUT_ERROR",
  "SERVER_ERROR",
]);

function is_transport_failure(code?: string): boolean {
  return code !== undefined && TRANSPORT_FAILURE_CODES.has(code);
}

export const RESEND_COOLDOWN_SECONDS = 60;

interface StoredRecoveryEmail {
  encrypted_email: string;
  email_nonce: string;
}

export interface RecoveryReviewInfo {
  codes_remaining: number;
  second_factors_removed: boolean;
  recovery_email_kept: boolean;
  keys_left_locked: boolean;
}

interface RecoveryHandoffState {
  username?: unknown;
  email_domain?: unknown;
}

function read_handoff(state: unknown): {
  username: string;
  email_domain: "astermail.org" | "aster.cx";
} | null {
  if (typeof state !== "object" || state === null) return null;
  const { username, email_domain } = state as RecoveryHandoffState;

  if (typeof username !== "string") return null;
  const clean = sanitize_username(
    username.includes("@")
      ? username.substring(0, username.indexOf("@"))
      : username,
  );

  if (!clean) return null;
  const typed_domain = username.includes("@")
    ? username.substring(username.indexOf("@") + 1).toLowerCase()
    : "";
  const candidate = typed_domain || email_domain;
  const domain =
    candidate === "aster.cx" || candidate === "astermail.org"
      ? candidate
      : "astermail.org";

  return { username: clean, email_domain: domain };
}

export interface RecoveredAccountAddress {
  username: string;
  email_domain: "astermail.org" | "aster.cx";
  address: string;
}

export function parse_account_address(
  value: unknown,
): RecoveredAccountAddress | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  const at_index = trimmed.lastIndexOf("@");

  if (at_index <= 0) return null;
  const domain = trimmed.substring(at_index + 1).toLowerCase();

  if (domain !== "astermail.org" && domain !== "aster.cx") return null;
  const clean = sanitize_username(trimmed.substring(0, at_index));

  if (!clean) return null;

  return {
    username: clean,
    email_domain: domain,
    address: `${clean}@${domain}`,
  };
}

export function sign_in_path_for(
  recovered: RecoveredAccountAddress | null,
): string {
  return recovered
    ? `/sign-in?u=${encodeURIComponent(recovered.address)}`
    : "/sign-in";
}

export function use_recovery_flow() {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const navigate = useNavigate();
  const location = useLocation();
  const handoff_ref = useRef(read_handoff(location.state));
  const handoff = handoff_ref.current;
  const is_email_locked = handoff !== null;
  const { theme } = useTheme();
  const is_dark = theme === "dark";

  const [step, set_step] = useState<RecoveryStep>(
    handoff ? "other_ways" : "email",
  );
  const [email, set_email] = useState(
    handoff ? `${handoff.username}@${handoff.email_domain}` : "",
  );
  const [username, set_username] = useState(handoff ? handoff.username : "");
  const [email_domain, set_email_domain] = useState<
    "astermail.org" | "aster.cx"
  >(handoff ? handoff.email_domain : "astermail.org");
  const [recovery_code, set_recovery_code] = useState("");
  const [password, set_password] = useState("");
  const [confirm_password, set_confirm_password] = useState("");
  const [previous_password, set_previous_password] = useState("");
  const [guard_held_until, set_guard_held_until] = useState<string | null>(
    null,
  );
  const [is_previous_visible, set_is_previous_visible] = useState(false);
  const [needs_previous_password, set_needs_previous_password] =
    useState(false);
  const [previous_password_skipped, set_previous_password_skipped] =
    useState(false);
  const [is_password_visible, set_is_password_visible] = useState(false);
  const [is_confirm_visible, set_is_confirm_visible] = useState(false);
  const [error, set_error] = useState("");
  const [processing_status, set_processing_status] = useState("");
  const [new_recovery_codes, set_new_recovery_codes] = useState<string[]>([]);
  const [is_key_visible, set_is_key_visible] = useState(false);
  const [copy_success, set_copy_success] = useState(false);
  const [codes_downloaded, set_codes_downloaded] = useState(false);
  const [codes_saved, set_codes_saved] = useState(false);
  const [review, set_review] = useState<RecoveryReviewInfo>({
    codes_remaining: RECOVERY_CODE_SET_SIZE,
    second_factors_removed: true,
    recovery_email_kept: false,
    keys_left_locked: false,
  });
  const [recovered_account, set_recovered_account] =
    useState<RecoveredAccountAddress | null>(null);
  const [resend_cooldown, set_resend_cooldown] = useState(0);
  const [is_resending, set_is_resending] = useState(false);
  const copy_timer_ref = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copy_timer_ref.current !== null) {
        window.clearTimeout(copy_timer_ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (resend_cooldown <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      set_resend_cooldown((remaining) => Math.max(0, remaining - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [resend_cooldown]);

  const [recovery_token, set_recovery_token] = useState("");
  const [vault_backup, set_vault_backup] = useState<VaultBackup | null>(null);
  const [code_salt, set_code_salt] = useState("");
  const [vault_write_count, set_vault_write_count] = useState<number | null>(
    null,
  );
  const [stored_vault_kdf_iterations, set_stored_vault_kdf_iterations] =
    useState<number | null>(null);
  const [encrypted_recovery_key_data, set_encrypted_recovery_key_data] =
    useState<{ encrypted_key: string; nonce: string } | null>(null);
  const [stored_recovery_email, set_stored_recovery_email] =
    useState<StoredRecoveryEmail | null>(null);

  const resolve_username = (): string | null => {
    const typed = username.trim();
    const at_index = typed.indexOf("@");
    const typed_domain =
      at_index === -1 ? "" : typed.substring(at_index + 1).toLowerCase();

    if (typed_domain && typed_domain !== email_domain) {
      set_error(t("errors.sign_in_domain_unsupported"));

      return null;
    }

    const clean_username = sanitize_username(
      at_index === -1 ? typed : typed.substring(0, at_index),
    );

    if (!clean_username) {
      set_error(t("errors.invalid_username"));

      return null;
    }

    return clean_username;
  };

  const adopt_recovered_address = (value: unknown) => {
    const recovered = parse_account_address(value);

    if (!recovered) return;
    set_recovered_account(recovered);
    set_email(recovered.address);
    set_username(recovered.username);
    set_email_domain(recovered.email_domain);
  };

  const handle_email_next = () => {
    set_error("");

    const clean_username = resolve_username();

    if (!clean_username) {
      return;
    }

    set_email(`${clean_username}@${email_domain}`);
    set_step("other_ways");
  };

  const request_reset_link = async (
    clean_username: string,
  ): Promise<string> => {
    const reset_response = await forgot_password_email(
      clean_username,
      email_domain,
    );

    await timing_safe_delay();

    if (reset_response.code === "RATE_LIMIT_EXCEEDED") {
      return t("errors.rate_limit");
    }

    if (reset_response.error || !reset_response.data) {
      return is_transport_failure(reset_response.code)
        ? t("errors.network")
        : t("common.something_went_wrong_try_again");
    }

    return "";
  };

  const handle_email_reset_link = async () => {
    set_error("");

    const clean_username = resolve_username();

    if (!clean_username) {
      return;
    }

    set_step("processing");
    set_processing_status(t("auth.sending_reset_link"));

    const send_error = await request_reset_link(clean_username);

    if (send_error) {
      set_error(send_error);
      set_step("reset_email_confirm");

      return;
    }

    set_resend_cooldown(RESEND_COOLDOWN_SECONDS);
    set_step("email_sent");
  };

  const handle_resend_reset_link = async () => {
    if (is_resending || resend_cooldown > 0) {
      return;
    }

    const clean_username = sanitize_username(email.split("@")[0] ?? "");

    if (!clean_username) {
      set_step("email");

      return;
    }

    set_error("");
    set_is_resending(true);

    const send_error = await request_reset_link(clean_username);

    set_is_resending(false);
    set_error(send_error);
    set_resend_cooldown(RESEND_COOLDOWN_SECONDS);
  };

  const handle_code_submit = async () => {
    set_error("");

    const trimmed_code = recovery_code.toUpperCase().trim();
    const trimmed_email = email.trim().toLowerCase();

    if (!trimmed_email) {
      set_error(t("auth.please_enter_email_address"));
      set_step("email");

      return;
    }

    if (!trimmed_code) {
      set_error(t("auth.please_enter_recovery_code"));

      return;
    }

    if (!is_valid_recovery_code(trimmed_code)) {
      set_error(t("auth.recovery_codes_start_with_aster"));

      return;
    }

    set_step("processing");
    set_processing_status(t("auth.verifying_recovery_code"));

    try {
      const code_hash = await hash_recovery_code(trimmed_code);
      let salts: Awaited<ReturnType<typeof get_verifier_salts>> | null = null;

      try {
        salts = await get_verifier_salts(trimmed_email);
      } catch {
        salts = null;
      }

      const candidates = await build_verifier_candidates(
        code_hash,
        salts?.data?.verifier_salts,
      );
      const response = await initiate_recovery(
        code_hash,
        trimmed_email,
        candidates,
        candidates.length > 0 && salts?.data?.code_hash_optional === true,
      );

      if (response.error || !response.data) {
        await timing_safe_delay();
        set_error(recovery_error_message(response, t));
        set_step("code");

        return;
      }

      set_vault_backup({
        encrypted_data: response.data.encrypted_vault_backup,
        nonce: response.data.vault_backup_nonce,
        salt: response.data.recovery_key_salt,
      });
      set_code_salt(response.data.code_salt);
      set_vault_write_count(response.data.vault_write_count ?? null);
      set_stored_vault_kdf_iterations(
        response.data.vault_kdf_iterations ?? null,
      );
      set_encrypted_recovery_key_data({
        encrypted_key: response.data.encrypted_recovery_key,
        nonce: response.data.recovery_key_nonce,
      });
      set_recovery_token(response.data.recovery_token);
      set_recovered_account(null);
      adopt_recovered_address(response.data.account_address);

      const { encrypted_recovery_email, recovery_email_nonce } = response.data;

      set_stored_recovery_email(
        encrypted_recovery_email && recovery_email_nonce
          ? {
              encrypted_email: encrypted_recovery_email,
              email_nonce: recovery_email_nonce,
            }
          : null,
      );

      set_step("password");
    } catch {
      await timing_safe_delay();
      set_error(t("auth.recovery_failed"));
      set_step("code");
    }
  };

  const finish_recovery = async (
    source_vault: EncryptedVault,
    unlocked_keys: Map<string, string>,
    previous: string | null,
    backup_user_id: string,
    backup_generation: number,
  ) => {
    const vault_uses_master_key = is_master_key_vault(source_vault);
    const old_data_kek = source_vault.data_kek ?? null;
    const old_identity_key = source_vault.identity_key;
    const old_escrow = {
      escrow_seed: source_vault.escrow_seed,
      escrow_format: source_vault.escrow_format,
    };
    const old_vault: EncryptedVault = { ...source_vault };

    set_processing_status(t("auth.recovering_account_data"));
    const { vault, identity_locked } = await reseal_recovery_vault(
      source_vault,
      unlocked_keys,
      password,
      previous,
      vault_write_count,
      email,
    );

    const salt = crypto.getRandomValues(new Uint8Array(32));
    const {
      hash: password_hash,
      salt: password_salt,
      hash_v2: password_hash_v2,
    } = await derive_password_hash(password, salt);

    const fresh_escrow_seed = generate_escrow_seed();

    vault.escrow_seed = encode_escrow_seed(fresh_escrow_seed);
    vault.escrow_format = ESCROW_FORMAT;
    zero_uint8_array(fresh_escrow_seed);

    set_processing_status(t("auth.creating_new_recovery_codes"));
    const new_codes = generate_recovery_codes(RECOVERY_CODE_SET_SIZE);

    set_new_recovery_codes(new_codes);

    vault.recovery_codes = new_codes;

    set_processing_status(t("auth.encrypting_vault_new_password"));
    const vault_write = await prepare_vault_write(
      vault,
      password,
      stored_vault_write_iterations(stored_vault_kdf_iterations),
      false,
    );

    set_processing_status(t("auth.creating_new_recovery_backup"));
    const new_recovery_key = generate_recovery_key();
    const new_binding =
      backup_user_id && backup_generation > 0
        ? fit_recovery_backup_binding(
            next_recovery_backup_binding(backup_user_id, backup_generation),
            backup_generation,
          )
        : null;
    const new_backup = await encrypt_vault_backup(
      await build_backup_vault(vault, password),
      new_recovery_key,
      new_binding,
    );
    const new_shares = await generate_all_recovery_shares(
      new_codes,
      new_recovery_key,
    );

    clear_recovery_key(new_recovery_key);

    const rescued_account_key = await rescue_account_key_from_escrow(
      recovery_token,
      old_escrow,
      vault.identity_key,
      password,
    );

    let new_recovery_email: RecoveryEmailReencryption | undefined;

    if (stored_recovery_email) {
      const reencrypted = await reencrypt_recovery_email(
        stored_recovery_email.encrypted_email,
        stored_recovery_email.email_nonce,
        old_vault,
        vault,
      );

      new_recovery_email = reencrypted ?? undefined;
    }

    const backup_key_fingerprints = await backup_key_fingerprints_of(vault);

    set_processing_status(t("auth.saving_new_credentials"));
    const { response: complete_response } = await vault_write.write(
      (sealed, kdf_field) =>
        complete_recovery(
          recovery_token,
          password_hash,
          password_salt,
          sealed.encrypted_vault,
          sealed.vault_nonce,
          new_shares,
          new_backup.encrypted_data,
          new_backup.nonce,
          new_backup.salt,
          undefined,
          undefined,
          undefined,
          undefined,
          vault_uses_master_key ? MASTER_KEY_VAULT_FORMAT : undefined,
          rescued_account_key?.token,
          rescued_account_key?.fingerprint,
          new_recovery_email,
          password_hash_v2,
          vault.vault_generation,
          kdf_field.vault_kdf_iterations,
          backup_key_fingerprints,
        ),
    );

    const held = held_of(complete_response);

    if (held) {
      set_guard_held_until(held.apply_after);
      set_recovery_code("");
      set_password("");
      set_confirm_password("");
      set_previous_password("");
      set_recovery_token("");
      set_vault_backup(null);
      set_encrypted_recovery_key_data(null);
      set_step("guard_held");

      return;
    }

    if (complete_response.error || !complete_response.data?.success) {
      throw new Error(
        recovery_error_message(complete_response, t) ||
          t("auth.recovery_failed"),
      );
    }

    if (new_binding) {
      raise_recovery_backup_floor(new_binding.user_id, new_binding.generation);
    }
    adopt_recovered_address(complete_response.data.account_address);

    if (!vault_uses_master_key) {
      store_pending_reencryption({
        ...(old_data_kek ? { old_data_kek } : {}),
        old_identity_key,
      });
    }

    set_review({
      codes_remaining: new_codes.length,
      second_factors_removed: true,
      recovery_email_kept: new_recovery_email !== undefined,
      keys_left_locked: identity_locked,
    });
    set_codes_saved(false);
    set_codes_downloaded(false);
    set_recovery_code("");
    set_password("");
    set_confirm_password("");
    set_previous_password("");
    set_needs_previous_password(false);
    set_previous_password_skipped(false);
    set_recovery_token("");
    set_vault_backup(null);
    set_code_salt("");
    set_encrypted_recovery_key_data(null);
    set_step("new_codes");
  };

  const handle_password_submit = async () => {
    set_error("");

    if (!/^[\x20-\x7E]*$/.test(password)) {
      set_error(t("auth.password_invalid_chars"));

      return;
    }

    const password_validation = validate_password_strength(password);

    if (!password_validation.valid) {
      set_error(t(PASSWORD_RULE_MESSAGE_KEYS[password_validation.errors[0]]));

      return;
    }

    if (password !== confirm_password) {
      set_error(t("auth.passwords_do_not_match_register"));

      return;
    }

    if (!vault_backup || !encrypted_recovery_key_data || !code_salt) {
      set_error(t("auth.recovery_session_expired"));
      set_step("email");

      return;
    }

    set_step("processing");
    set_processing_status(t("auth.decrypting_vault"));

    let recovery_key: Uint8Array | null = null;

    try {
      recovery_key = await decrypt_recovery_key_with_code(
        {
          encrypted_key: encrypted_recovery_key_data.encrypted_key,
          nonce: encrypted_recovery_key_data.nonce,
          salt: code_salt,
        },
        recovery_code.toUpperCase().trim(),
      );

      set_processing_status(t("auth.recovering_account_data"));
      const opened_backup = await open_recovery_backup(
        vault_backup,
        recovery_key,
        await stored_user_id_for_email(email),
      );
      const backup_vault: BackupVault = opened_backup.vault;

      clear_recovery_key(recovery_key);
      recovery_key = null;

      const unlocked_keys = read_unlocked_keys(backup_vault);

      try {
        const source_vault = strip_backup_fields(backup_vault);
        const needs_previous = await recovery_needs_previous_password(
          source_vault,
          unlocked_keys,
        );
        const asks_previous = needs_previous && !previous_password_skipped;

        if (needs_previous && !needs_previous_password) {
          set_needs_previous_password(true);
        }

        if (asks_previous && !previous_password) {
          if (needs_previous_password) {
            set_error(t("auth.recovery_previous_password_required"));
          }
          set_step("password");

          return;
        }

        await finish_recovery(
          source_vault,
          unlocked_keys,
          asks_previous ? previous_password : null,
          opened_backup.user_id,
          opened_backup.generation,
        );
      } finally {
        unlocked_keys.clear();
      }
    } catch (err) {
      if (recovery_key) {
        clear_recovery_key(recovery_key);
      }

      await timing_safe_delay();
      set_error(
        err instanceof RecoveryPreviousPasswordIncorrect
          ? t("auth.recovery_previous_password_incorrect")
          : err instanceof RecoveryBackupStaleError
            ? t("auth.recovery_failed")
            : user_facing_error(err, t("auth.recovery_failed")),
      );
      set_step("password");
    }
  };

  const handle_skip_previous_password = () => {
    set_error("");
    set_previous_password("");
    set_previous_password_skipped(true);
  };

  const handle_use_previous_password = () => {
    set_error("");
    set_previous_password_skipped(false);
  };

  const handle_copy_codes = async () => {
    const codes_text = new_recovery_codes.join("\n");

    try {
      await copy_text_or_throw(codes_text);
      set_copy_success(true);

      if (copy_timer_ref.current !== null) {
        window.clearTimeout(copy_timer_ref.current);
      }

      copy_timer_ref.current = window.setTimeout(() => {
        copy_timer_ref.current = null;
        set_copy_success(false);
      }, COPY_FEEDBACK_MS);
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  const handle_download_pdf = async () => {
    try {
      await generate_recovery_pdf(email, new_recovery_codes, t);
      set_codes_downloaded(true);
    } catch {
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }
  };

  const handle_download_txt = async () => {
    try {
      await download_recovery_text(email, new_recovery_codes, t);
      set_codes_downloaded(true);
    } catch {
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }
  };

  const handle_print_codes = () => {
    print_current_page();
  };

  const sign_in_path = sign_in_path_for(recovered_account);

  const handle_navigate_sign_in = () => {
    navigate(sign_in_path);
  };

  const handle_codes_continue = () => {
    set_new_recovery_codes([]);
    set_is_key_visible(false);
    set_step("review_security");
  };

  return {
    t,
    reduce_motion,
    navigate,
    is_dark,
    step,
    set_step,
    email,
    username,
    set_username,
    email_domain,
    set_email_domain,
    recovery_code,
    set_recovery_code,
    password,
    set_password,
    confirm_password,
    set_confirm_password,
    previous_password,
    set_previous_password,
    is_previous_visible,
    set_is_previous_visible,
    needs_previous_password,
    previous_password_skipped,
    handle_skip_previous_password,
    handle_use_previous_password,
    is_password_visible,
    set_is_password_visible,
    is_confirm_visible,
    set_is_confirm_visible,
    error,
    set_error,
    processing_status,
    new_recovery_codes,
    set_new_recovery_codes,
    is_key_visible,
    set_is_key_visible,
    copy_success,
    codes_downloaded,
    codes_saved,
    set_codes_saved,
    review,
    guard_held_until,
    recovered_address: recovered_account?.address ?? "",
    sign_in_path,
    handle_navigate_sign_in,
    is_email_locked,
    resend_cooldown,
    is_resending,
    handle_email_next,
    handle_email_reset_link,
    handle_resend_reset_link,
    handle_code_submit,
    handle_password_submit,
    handle_copy_codes,
    handle_download_pdf,
    handle_download_txt,
    handle_print_codes,
    handle_codes_continue,
  };
}

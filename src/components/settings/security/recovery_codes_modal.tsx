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
import { Checkbox } from "@aster/ui";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowDownTrayIcon,
  ClipboardDocumentIcon,
  PrinterIcon,
} from "@heroicons/react/24/solid";

import { login_safety_error_key } from "@/services/crypto/auth_salt_guard";
import { Button } from "@/components/ui/button";
import { copy_text_or_throw } from "@/utils/copy_text";
import { clear_copied_secret } from "@/utils/clear_copied_secret";
import { apply_input_transform } from "@/utils/input_transform";
import { show_toast } from "@/components/toast/simple_toast";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { use_i18n } from "@/lib/i18n/context";
import { RecoveryCodeList } from "@/components/common/recovery_code_list";
import { use_auth } from "@/contexts/auth_context";
import { api_client } from "@/services/api/client";
import { base64_to_array } from "@/services/crypto/base64";
import {
  generate_recovery_codes,
  RECOVERY_CODE_SET_SIZE,
} from "@/services/crypto/key_manager_pgp";
import { prepare_vault_write } from "@/services/crypto/key_manager_pgp_vault";
import { vault_write_iterations } from "@/services/crypto/vault_level2";
import {
  is_vault_conflict,
  latest_vault_format,
  MAX_VAULT_CONFLICT_RETRIES,
  read_latest_vault,
} from "@/services/crypto/vault_cas_write";
import {
  get_vault_account_epoch,
  get_vault_owner_id,
  get_vault_from_memory,
  get_passphrase_from_memory,
} from "@/services/crypto/memory_key_store";
import { store_encrypted_vault } from "@/contexts/auth/session_passphrase";
import { begin_gated_vault_write } from "@/services/crypto/gated_vault_write";
import {
  needs_new_recovery_codes,
  requires_bound_recovery_backup,
} from "@/services/crypto/recovery_code_refresh";
import {
  is_rolled_back_vault,
  with_saved_vault_markers,
} from "@/services/crypto/vault_generation";
import {
  TOTP_CODE_LENGTH,
  normalize_totp_input,
  step_up_error_key,
} from "./recovery_codes_step_up";
import {
  generate_recovery_key,
  encrypt_vault_backup,
  generate_all_recovery_shares,
  clear_recovery_key,
  hash_recovery_code,
  matches_stored_code,
} from "@/services/crypto/recovery_key";
import { build_backup_vault } from "@/services/crypto/backup_unlocked_keys";
import {
  archived_code_move_enabled,
  release_archived_key_set_unlock,
  rewrap_archived_key_sets,
  unlock_archived_key_sets,
  type ArchivedKeySetMove,
  type ArchivedKeySetUnlock,
} from "@/services/crypto/archived_key_set_rewrap";
import { carry_missing_storage_keys } from "@/services/crypto/storage_key_union";
import { storage_key_fields } from "@/services/crypto/storage_key_ids";
import { collect_vault_key_fingerprints } from "@/services/crypto/vault_key_fingerprints";
import {
  current_recovery_backup_binding,
  current_share_set_context,
  is_recovery_backup_outdated,
  is_recovery_backup_too_far,
  refused_backup_generation,
} from "@/services/crypto/recovery_backup_refresh";
import { clear_backup_refusal } from "@/services/crypto/recovery_backup_refusal";
import {
  clear_unconfirmed_recovery_codes,
  has_unconfirmed_recovery_codes,
  remember_unconfirmed_recovery_codes,
} from "@/services/crypto/recovery_unconfirmed_codes";
import {
  is_backup_ahead,
  raise_recovery_backup_floor,
} from "@/services/crypto/recovery_backup_floor";
import {
  save_recovery_backup,
  verify_codes_step_up,
} from "@/services/api/recovery";
import {
  generate_recovery_pdf,
  download_recovery_text,
  preload_recovery_logo,
  print_recovery_codes,
} from "@/services/crypto/recovery_pdf";
import {
  derive_current_account_proof,
  read_kdf_version,
} from "@/services/crypto/login_proof";
import { step_up_key_assertion_if_enrolled } from "@/services/api/webauthn";
import { STEP_UP_REQUIRED_CODE } from "@/services/api/step_up";
import { CLIENT_UPGRADE_REQUIRED } from "@/services/api/client/helpers";
import { user_facing_error } from "@/utils/user_facing_error";

interface SaltResponse {
  salt: string;
  totp_required: boolean;
  kdf_version?: number;
}

interface DisplayCode {
  code: string;
  used: boolean;
}

export type RecoveryCodesModalMode = "show" | "regenerate";

const DEFER_AFTER_REJECTED_ATTEMPTS = 3;
const MAX_BACKUP_REFUSAL_RETRIES = 1;
const MAX_ARCHIVED_PENDING_RETRIES = 1;
const ARCHIVED_KEY_SETS_PENDING = "archived_key_sets_pending";

interface ArchivedUnlockState {
  unlock: ArchivedKeySetUnlock | null;
  codes_key: string;
  stale: boolean;
  used_hashes: ReadonlySet<string>;
}

function is_same_code_set(
  stored: readonly string[] | null | undefined,
  shown: readonly string[],
): boolean {
  return (
    Array.isArray(stored) &&
    stored.length === shown.length &&
    stored.every((code, index) => code === shown[index])
  );
}

interface RecoveryCodesModalProps {
  has_codes: boolean;
  is_open: boolean;
  is_required?: boolean;
  mode: RecoveryCodesModalMode;
  on_close: () => void;
  on_saved: () => void;
}

export function RecoveryCodesModal(props: RecoveryCodesModalProps) {
  const { user } = use_auth();

  const epoch = get_vault_account_epoch();

  return (
    <ProfileRecoveryCodes
      key={`${user?.id}/${epoch}`}
      epoch={epoch}
      {...props}
    />
  );
}

function ProfileRecoveryCodes({
  epoch,
  has_codes,
  is_open,
  is_required = false,
  mode,
  on_close,
  on_saved,
}: RecoveryCodesModalProps & { epoch: number }) {
  const { t } = use_i18n();
  const { user } = use_auth();
  const current = () =>
    !!user?.id &&
    user.id === get_vault_owner_id() &&
    epoch === get_vault_account_epoch();

  const check_profile = () => {
    if (!current()) throw new Error("Account changed");
  };

  const [step, set_step] = useState<
    "confirm" | "verify" | "codes" | "unconfirmed"
  >("verify");
  const [password, set_password] = useState("");
  const [totp_code, set_totp_code] = useState("");
  const [totp_required, set_totp_required] = useState(false);
  const [error, set_error] = useState("");
  const [is_working, set_is_working] = useState(false);
  const [codes, set_codes] = useState<DisplayCode[]>([]);
  const [codes_unavailable, set_codes_unavailable] = useState(false);
  const [saved_checkbox, set_saved_checkbox] = useState(false);
  const [can_defer, set_can_defer] = useState(false);
  const rejected_attempts_ref = useRef(0);
  const working_ref = useRef(false);
  const input_ref = useRef<HTMLInputElement>(null);

  const is_regenerate = mode === "regenerate" || is_required;

  useEffect(() => {
    if (is_open) {
      set_step(
        is_required || (is_regenerate && has_codes) ? "confirm" : "verify",
      );
      set_can_defer(false);
      rejected_attempts_ref.current = 0;
      set_password("");
      set_totp_code("");
      set_totp_required(false);
      set_error("");
      set_is_working(false);
      set_codes([]);
      set_codes_unavailable(false);
      set_saved_checkbox(false);
    } else {
      set_codes([]);
      set_password("");
    }
  }, [is_open, is_regenerate, is_required, has_codes]);

  useEffect(() => {
    if (!is_open || step !== "verify") return;

    const timer = setTimeout(() => input_ref.current?.focus(), 100);

    return () => clearTimeout(timer);
  }, [is_open, step]);

  const plain_codes = codes.map((entry) => entry.code);
  const has_pending_codes = is_required && plain_codes.length > 0;

  useEffect(() => {
    if (plain_codes.length > 0) preload_recovery_logo();
  }, [plain_codes.length]);

  useEffect(() => {
    if (!is_open || !has_pending_codes) return;

    const warn_before_leaving = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", warn_before_leaving);

    return () =>
      window.removeEventListener("beforeunload", warn_before_leaving);
  }, [is_open, has_pending_codes]);

  const run_step_up = async (): Promise<{
    token: string;
    used_hashes: Set<string>;
  } | null> => {
    check_profile();
    const salt_response = await api_client.get<SaltResponse>(
      "/crypto/v1/encryption/salt",
      { skip_cache: true },
    );

    check_profile();
    if (salt_response.error || !salt_response.data?.salt) {
      set_error(t("settings.failed_retrieve_auth"));
      set_can_defer(true);

      return null;
    }

    if (salt_response.data.totp_required && !totp_required) {
      set_totp_required(true);
      set_totp_code("");

      return null;
    }

    const salt = base64_to_array(salt_response.data.salt);
    const hash = await derive_current_account_proof(
      password,
      salt,
      read_kdf_version(salt_response.data.kdf_version),
    );
    let hardware_key_assertion;

    try {
      check_profile();
      hardware_key_assertion = await step_up_key_assertion_if_enrolled(
        salt_response.data.totp_required,
      );
    } catch (caught) {
      set_error(user_facing_error(caught, t("common.step_up_error")));

      return null;
    }

    check_profile();
    const step_up = await verify_codes_step_up(
      hash,
      totp_required && totp_code ? totp_code : undefined,
      hardware_key_assertion,
    );

    check_profile();
    if (step_up.error || !step_up.data?.step_up_token) {
      const error_key = step_up_error_key(step_up);

      if (step_up.server_code === "TOTP_REQUIRED") {
        set_totp_required(true);
        set_totp_code("");
      }
      if (
        step_up.server_code === "INVALID_TWO_FACTOR_CODE" ||
        step_up.server_code === "TOTP_CODE_REPLAYED"
      ) {
        set_totp_code("");
      }
      set_error(
        error_key
          ? t(error_key)
          : step_up.error || t("settings.incorrect_password_error"),
      );
      rejected_attempts_ref.current += 1;

      if (rejected_attempts_ref.current >= DEFER_AFTER_REJECTED_ATTEMPTS) {
        set_can_defer(true);
      }

      return null;
    }

    const used_hashes = new Set(
      step_up.data.codes
        .filter((entry) => entry.status === "used")
        .map((entry) => entry.code_hash),
    );

    return { token: step_up.data.step_up_token, used_hashes };
  };

  const show_existing_codes = async (used_hashes: Set<string>) => {
    const vault = get_vault_from_memory();
    const stored = vault?.recovery_codes ?? [];

    if (stored.length === 0) {
      set_codes([]);
      set_codes_unavailable(true);
      set_step("codes");

      return;
    }

    const entries: DisplayCode[] = [];

    for (const code of stored) {
      const code_hash = await hash_recovery_code(code);

      entries.push({
        code,
        used: await matches_stored_code(code_hash, used_hashes),
      });
    }

    if (!current()) return;
    set_codes(entries);
    set_codes_unavailable(false);
    set_step("codes");
  };

  const show_new_codes = () => {
    if (codes.length === 0) {
      set_codes(
        generate_recovery_codes(RECOVERY_CODE_SET_SIZE).map((code) => ({
          code,
          used: false,
        })),
      );
      set_saved_checkbox(false);
      if (is_required && user?.id) {
        remember_unconfirmed_recovery_codes(user.id);
      }
    }
    set_codes_unavailable(false);
    set_error("");
    set_step("codes");
  };

  const save_codes_with_vault = async (
    step_up_token: string,
    passphrase: string,
    new_codes: string[],
    recovery_key: Uint8Array,
    used_hashes: ReadonlySet<string>,
  ) => {
    const archived_state: ArchivedUnlockState = {
      unlock: null,
      codes_key: "",
      stale: false,
      used_hashes,
    };

    try {
      return await save_codes_attempts(
        step_up_token,
        passphrase,
        new_codes,
        recovery_key,
        archived_state,
      );
    } finally {
      release_archived_key_set_unlock(archived_state.unlock);
      archived_state.unlock = null;
    }
  };

  const save_codes_attempts = async (
    step_up_token: string,
    passphrase: string,
    new_codes: string[],
    recovery_key: Uint8Array,
    archived_state: ArchivedUnlockState,
  ) => {
    let refused_generation: number | null = null;
    let backup_refusals = 0;
    let archived_pending_refusals = 0;

    for (let attempt = 0; attempt <= MAX_VAULT_CONFLICT_RETRIES; attempt++) {
      check_profile();
      const latest = await read_latest_vault(passphrase);

      check_profile();

      if (!latest) {
        return {
          status: "failed" as const,
          failed: t("settings.failed_verify_password"),
        };
      }

      if (user?.id && is_rolled_back_vault(user.id, latest.vault)) {
        return {
          status: "failed" as const,
          failed: t("errors.vault_rolled_back"),
        };
      }

      latest.vault = with_saved_vault_markers(user?.id, latest.vault);

      if (
        is_required &&
        !needs_new_recovery_codes(
          latest.vault,
          await requires_bound_recovery_backup(),
        )
      ) {
        return {
          status: "replaced" as const,
          already_replaced: latest.vault,
          encrypted_vault: latest.encrypted_vault,
          vault_nonce: latest.vault_nonce,
        };
      }

      check_profile();
      const context = await current_share_set_context();
      const binding = await current_recovery_backup_binding(
        latest.vault,
        context.server_generation,
        refused_generation ?? 0,
      );

      check_profile();
      if (binding && binding.user_id !== user?.id)
        throw new Error("Account changed");
      if (is_backup_ahead(binding, refused_generation)) {
        return {
          status: "failed" as const,
          failed: t("settings.recovery_codes_backup_ahead"),
        };
      }

      const updated_vault = carry_missing_storage_keys(
        {
          ...latest.vault,
          vault_format: latest_vault_format(latest),
          recovery_codes: new_codes,
          ...(binding
            ? {
                recovery_backup_generation: binding.generation,
                recovery_backup_v2: true,
              }
            : {}),
        },
        [get_vault_from_memory()],
      );
      const vault_key_fingerprints =
        await collect_vault_key_fingerprints(updated_vault);
      const storage_key_field = storage_key_fields(updated_vault, latest.vault);
      const new_backup = await encrypt_vault_backup(
        await build_backup_vault(updated_vault, passphrase),
        recovery_key,
        binding,
      );
      const new_shares = await generate_all_recovery_shares(
        new_codes,
        recovery_key,
        context.share_options,
      );
      let archived_move: ArchivedKeySetMove | null = null;

      if (archived_code_move_enabled()) {
        const old_codes = latest.vault.recovery_codes ?? [];
        const codes_key = JSON.stringify([...new Set(old_codes)].sort());

        if (
          !archived_state.unlock ||
          archived_state.stale ||
          archived_state.codes_key !== codes_key
        ) {
          release_archived_key_set_unlock(archived_state.unlock);
          archived_state.unlock = await unlock_archived_key_sets(
            old_codes,
            archived_state.used_hashes,
          );
          archived_state.codes_key = codes_key;
          archived_state.stale = false;
        }

        if (archived_state.unlock.status === "rate_limited") {
          return {
            status: "failed" as const,
            failed: t("settings.recovery_codes_archived_rate_limited"),
          };
        }

        if (archived_state.unlock.status === "failed") {
          return {
            status: "failed" as const,
            failed: t("settings.recovery_codes_save_failed"),
          };
        }

        archived_move = await rewrap_archived_key_sets(
          archived_state.unlock,
          new_codes,
          new_shares,
          context.share_options,
        );
      }
      const vault_write = await prepare_vault_write(
        updated_vault,
        passphrase,
        vault_write_iterations(latest.encrypted_vault),
      );
      const {
        response: save_response,
        sealed: { encrypted_vault, vault_nonce },
      } = await vault_write.write((sealed, kdf_field) => {
        check_profile();

        return save_recovery_backup(
          new_backup.encrypted_data,
          new_backup.nonce,
          new_backup.salt,
          new_shares,
          {
            step_up_token,
            encrypted_vault: sealed.encrypted_vault,
            vault_nonce: sealed.vault_nonce,
            vault_format: updated_vault.vault_format,
            ...(vault_key_fingerprints.length
              ? { vault_key_fingerprints }
              : {}),
            ...storage_key_field,
            ...(archived_move ?? {}),
            ...(latest.vault_sha256
              ? { expected_vault_sha256: latest.vault_sha256 }
              : {}),
            ...kdf_field,
          },
        );
      });

      check_profile();
      if (is_recovery_backup_outdated(save_response)) {
        if (backup_refusals >= MAX_BACKUP_REFUSAL_RETRIES) {
          const out_of_reach =
            is_recovery_backup_too_far(save_response) &&
            is_backup_ahead(
              binding,
              refused_backup_generation(
                save_response,
                binding?.generation ?? 0,
              ),
            );

          return {
            status: "failed" as const,
            failed: t(
              out_of_reach
                ? "settings.recovery_codes_backup_ahead"
                : "settings.recovery_codes_save_failed",
            ),
          };
        }
        backup_refusals += 1;
        refused_generation = refused_backup_generation(
          save_response,
          binding?.generation ?? 0,
        );
        continue;
      }

      if (save_response.server_code === CLIENT_UPGRADE_REQUIRED) {
        return {
          status: "failed" as const,
          failed: t("errors.client_upgrade_required"),
        };
      }

      if (save_response.server_code === ARCHIVED_KEY_SETS_PENDING) {
        if (archived_pending_refusals >= MAX_ARCHIVED_PENDING_RETRIES) {
          return {
            status: "failed" as const,
            failed: t("settings.recovery_codes_archived_pending"),
          };
        }
        archived_pending_refusals += 1;
        archived_state.stale = true;
        continue;
      }

      if (is_vault_conflict(save_response)) continue;

      if (
        save_response.status === 403 &&
        save_response.server_code === STEP_UP_REQUIRED_CODE
      ) {
        return { status: "step_up_required" as const };
      }

      if (save_response.error || !save_response.data?.success) {
        return {
          status: "failed" as const,
          failed:
            save_response.error || t("settings.recovery_codes_save_failed"),
        };
      }

      if (binding) {
        raise_recovery_backup_floor(binding.user_id, binding.generation);
      }

      return {
        status: "saved" as const,
        updated_vault,
        encrypted_vault,
        vault_nonce,
        archived_kept: (archived_move?.archived_key_sets_kept.length ?? 0) > 0,
      };
    }

    return {
      status: "failed" as const,
      failed: t("settings.recovery_codes_save_failed"),
    };
  };

  const replace_codes = async (
    step_up_token: string,
    used_hashes: ReadonlySet<string>,
  ) => {
    const passphrase = get_passphrase_from_memory();

    if (!passphrase) {
      set_error(t("settings.failed_verify_password"));
      set_can_defer(true);

      return;
    }

    if (is_required && (plain_codes.length === 0 || !saved_checkbox)) {
      show_new_codes();

      return;
    }

    const new_codes = is_required
      ? plain_codes
      : generate_recovery_codes(RECOVERY_CODE_SET_SIZE);
    const recovery_key = generate_recovery_key();
    const vault_gate = begin_gated_vault_write(user?.id);

    try {
      const saved = await save_codes_with_vault(
        step_up_token,
        passphrase,
        new_codes,
        recovery_key,
        used_hashes,
      );

      if (!current()) return;
      if (saved.status === "replaced") {
        const adopted = await vault_gate.adopt(
          saved.already_replaced,
          passphrase,
        );

        if (!current()) return;
        if (user?.id) {
          clear_backup_refusal(user.id);
          clear_unconfirmed_recovery_codes(user.id);
        }
        if (adopted && saved.encrypted_vault && saved.vault_nonce) {
          vault_gate.persist(
            {
              encrypted_vault: saved.encrypted_vault,
              vault_nonce: saved.vault_nonce,
            },
            store_encrypted_vault,
          );
        }

        show_toast(
          t(
            is_same_code_set(saved.already_replaced.recovery_codes, new_codes)
              ? "settings.recovery_codes_required_done"
              : "settings.recovery_codes_already_replaced",
          ),
          "success",
        );
        on_saved();
        on_close();

        return;
      }

      if (saved.status === "step_up_required") {
        set_step("verify");

        return;
      }

      if (saved.status === "failed") {
        set_error(saved.failed);
        set_can_defer(true);

        return;
      }

      const { updated_vault, encrypted_vault, vault_nonce, archived_kept } =
        saved;

      if (await vault_gate.adopt(updated_vault, passphrase)) {
        vault_gate.persist(
          { encrypted_vault, vault_nonce },
          store_encrypted_vault,
        );
      }

      if (!current()) return;
      if (user?.id) {
        clear_backup_refusal(user.id);
        clear_unconfirmed_recovery_codes(user.id);
      }
      if (archived_kept) {
        show_toast(t("settings.recovery_codes_archived_kept"), "warning");
      }

      if (is_required) {
        show_toast(t("settings.recovery_codes_required_done"), "success");
        on_saved();
        on_close();

        return;
      }

      set_codes(new_codes.map((code) => ({ code, used: false })));
      set_codes_unavailable(false);
      set_step("codes");
      on_saved();
    } finally {
      clear_recovery_key(recovery_key);
    }
  };

  const handle_continue = async () => {
    if (working_ref.current) return;

    if (!password.trim()) {
      set_error(t("settings.please_enter_password"));

      return;
    }

    if (totp_required && totp_code.length !== TOTP_CODE_LENGTH) {
      set_error(t("settings.please_enter_2fa_code"));

      return;
    }

    working_ref.current = true;
    set_is_working(true);
    set_error("");

    try {
      const verified = await run_step_up();

      if (!current() || !verified) return;

      if (is_regenerate) {
        await replace_codes(verified.token, verified.used_hashes);
      } else {
        await show_existing_codes(verified.used_hashes);
      }
    } catch (err) {
      if (!current()) return;
      if (import.meta.env.DEV) console.error(err);
      set_error(
        t(login_safety_error_key(err) ?? "settings.recovery_codes_save_failed"),
      );
      set_can_defer(true);
    } finally {
      working_ref.current = false;
      set_is_working(false);
    }
  };

  const handle_copy = async () => {
    try {
      await copy_text_or_throw(plain_codes.join("\n"));
      clear_copied_secret(plain_codes.join("\n"));
      show_toast(t("auth.codes_copied"), "success");
    } catch (err) {
      if (import.meta.env.DEV) console.error(err);
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  const handle_download_pdf = async () => {
    try {
      await generate_recovery_pdf(user?.email ?? "", plain_codes, t);
    } catch (err) {
      if (import.meta.env.DEV) console.error(err);
      show_toast(t("common.download_failed"), "error");
    }
  };

  const handle_download_text = async () => {
    try {
      await download_recovery_text(user?.email ?? "", plain_codes, t);
    } catch (err) {
      if (import.meta.env.DEV) console.error(err);
      show_toast(t("common.download_failed"), "error");
    }
  };

  const handle_print = () => {
    try {
      print_recovery_codes(user?.email ?? "", plain_codes, t);
    } catch (err) {
      if (import.meta.env.DEV) console.error(err);
      show_toast(t("common.download_failed"), "error");
    }
  };

  const handle_modal_close = useCallback(() => {
    if (working_ref.current || is_required) return;
    on_close();
  }, [on_close, is_required]);

  const handle_defer = () => {
    if (working_ref.current) return;
    if (has_pending_codes) {
      set_step("unconfirmed");

      return;
    }
    on_close();
  };

  const required_label = is_required
    ? t("settings.recovery_codes_required_action")
    : null;
  const primary_label =
    required_label ??
    (is_regenerate
      ? t("settings.recovery_codes_regenerate")
      : t("settings.recovery_codes_show"));

  return (
    <Modal
      close_on_escape={!is_required && step !== "codes"}
      close_on_overlay={false}
      is_open={is_open}
      on_close={handle_modal_close}
      show_close_button={!is_required && step !== "codes"}
      size="md"
    >
      {step === "confirm" && is_required && (
        <>
          <ModalHeader>
            <ModalTitle>{t("common.recovery_codes_refresh_title")}</ModalTitle>
            <ModalDescription>
              {t("common.recovery_codes_refresh_body")}
            </ModalDescription>
          </ModalHeader>
          {user?.id && has_unconfirmed_recovery_codes(user.id) && (
            <ModalBody>
              <p className="text-sm text-txt-secondary">
                {t("settings.recovery_codes_unconfirmed_notice")}
              </p>
            </ModalBody>
          )}
          <ModalFooter>
            <Button variant="ghost" onClick={handle_defer}>
              {t("common.not_now")}
            </Button>
            <Button variant="depth" onClick={show_new_codes}>
              {t("common.continue")}
            </Button>
          </ModalFooter>
        </>
      )}
      {step === "confirm" && !is_required && (
        <>
          <ModalHeader>
            <ModalTitle>
              {t("settings.recovery_codes_get_new_title")}
            </ModalTitle>
            <ModalDescription>
              {t("settings.recovery_codes_regenerate_warning")}
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button variant="outline" onClick={handle_modal_close}>
              {t("common.cancel")}
            </Button>
            <Button variant="depth" onClick={() => set_step("verify")}>
              {t("settings.recovery_codes_regenerate")}
            </Button>
          </ModalFooter>
        </>
      )}
      {step === "unconfirmed" && (
        <>
          <ModalHeader>
            <ModalTitle>{t("settings.recovery_codes_title")}</ModalTitle>
            <ModalDescription>
              {t("settings.recovery_codes_unconfirmed_notice")}
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button variant="depth" onClick={on_close}>
              {t("common.done")}
            </Button>
          </ModalFooter>
        </>
      )}
      {step === "verify" && (
        <>
          <ModalHeader>
            <ModalTitle>
              {t("settings.recovery_codes_confirm_title")}
            </ModalTitle>
            <ModalDescription>
              {is_required
                ? t("settings.recovery_codes_required_verify_desc")
                : t("settings.recovery_codes_confirm_desc")}
            </ModalDescription>
          </ModalHeader>
          <ModalBody>
            <div className="space-y-4">
              <div>
                <label
                  className="text-sm font-medium block mb-2 text-txt-primary"
                  htmlFor="codes-current-password"
                >
                  {t("settings.password_label")}
                </label>
                <Input
                  ref={input_ref}
                  autoComplete="current-password"
                  disabled={is_working}
                  id="codes-current-password"
                  name="password"
                  placeholder={t("settings.enter_your_password_placeholder")}
                  status={error ? "error" : "default"}
                  type="password"
                  value={password}
                  onChange={(e) => {
                    set_password(e.target.value);
                    if (error) set_error("");
                  }}
                  onKeyDown={(e) => e["key"] === "Enter" && handle_continue()}
                />
              </div>
              {totp_required && (
                <div>
                  <label
                    className="text-sm font-medium block mb-2 text-txt-primary"
                    htmlFor="codes-totp-code"
                  >
                    {t("settings.authenticator_code")}
                  </label>
                  <Input
                    autoComplete="one-time-code"
                    className="text-center text-2xl font-semibold tracking-[0.5em]"
                    disabled={is_working}
                    id="codes-totp-code"
                    inputMode="numeric"
                    placeholder="000000"
                    status={error ? "error" : "default"}
                    type="text"
                    value={totp_code}
                    onChange={(e) => {
                      set_totp_code(
                        apply_input_transform(e.target, normalize_totp_input),
                      );
                      if (error) set_error("");
                    }}
                    onKeyDown={(e) => e["key"] === "Enter" && handle_continue()}
                  />
                </div>
              )}
              {error && (
                <p className="text-sm text-center text-red-500">{error}</p>
              )}
            </div>
          </ModalBody>
          <ModalFooter>
            {is_required && can_defer && (
              <Button
                disabled={is_working}
                variant="ghost"
                onClick={handle_defer}
              >
                {t("common.not_now")}
              </Button>
            )}
            <Button
              disabled={is_working}
              variant="outline"
              onClick={is_required ? show_new_codes : handle_modal_close}
            >
              {is_required ? t("common.back") : t("common.cancel")}
            </Button>
            <Button
              disabled={!password.trim() || is_working}
              is_loading={is_working}
              variant="depth"
              onClick={handle_continue}
            >
              {primary_label}
            </Button>
          </ModalFooter>
        </>
      )}
      {step === "codes" && (
        <>
          <ModalHeader>
            <ModalTitle>{t("settings.recovery_codes_title")}</ModalTitle>
            <ModalDescription>
              {is_required
                ? t("settings.recovery_codes_required_save_desc")
                : t("auth.store_codes_safely")}
            </ModalDescription>
          </ModalHeader>
          <ModalBody>
            {codes_unavailable ? (
              <p className="text-sm text-txt-secondary">
                {t("settings.recovery_codes_unavailable")}
              </p>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-end">
                  <div className="flex items-center gap-1">
                    <button
                      aria-label={t("auth.copy_codes")}
                      className="p-1.5 rounded transition-colors hover:opacity-80 text-txt-muted"
                      type="button"
                      onClick={handle_copy}
                    >
                      <ClipboardDocumentIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <RecoveryCodeList codes={codes} />
                <div className="flex flex-wrap justify-center gap-2">
                  <Button variant="secondary" onClick={handle_download_pdf}>
                    <ArrowDownTrayIcon className="w-4 h-4 me-2" />
                    {t("settings.download_pdf")}
                  </Button>
                  <Button variant="secondary" onClick={handle_download_text}>
                    <ArrowDownTrayIcon className="w-4 h-4 me-2" />
                    {t("auth.download_as_text")}
                  </Button>
                  <Button variant="secondary" onClick={handle_print}>
                    <PrinterIcon className="w-4 h-4 me-2" />
                    {t("auth.print_codes")}
                  </Button>
                </div>
                {is_regenerate && (
                  <label className="w-full flex items-start gap-2 cursor-pointer text-txt-tertiary">
                    <Checkbox
                      checked={saved_checkbox}
                      className="mt-0.5 shrink-0"
                      onChange={(e) => set_saved_checkbox(e.target.checked)}
                    />
                    <span className="text-sm leading-relaxed">
                      {t("auth.i_saved_these_codes")}
                    </span>
                  </label>
                )}
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button
              disabled={is_regenerate && !codes_unavailable && !saved_checkbox}
              variant="depth"
              onClick={is_required ? () => set_step("verify") : on_close}
            >
              {is_required ? t("common.continue") : t("common.done")}
            </Button>
          </ModalFooter>
        </>
      )}
    </Modal>
  );
}

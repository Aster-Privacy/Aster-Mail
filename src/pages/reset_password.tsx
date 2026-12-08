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
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Checkbox } from "@aster/ui";

import { copy_text_or_throw } from "@/utils/copy_text";
import { show_toast } from "@/components/toast/simple_toast";
import { COPY_FEEDBACK_MS } from "@/constants/timings";
import { useTheme } from "@/contexts/theme_context";
import { use_should_reduce_motion } from "@/provider";
import {
  decrypt_vault,
  derive_password_hash,
  generate_recovery_codes,
  RECOVERY_CODE_SET_SIZE,
  generate_identity_keypair,
  generate_signed_prekey,
  prepare_pgp_key_data,
} from "@/services/crypto/key_manager";
import { prepare_vault_write } from "@/services/crypto/key_manager_pgp_vault";
import { stored_vault_write_iterations } from "@/services/crypto/vault_level2";
import { keep_vault_keys_through_reset } from "@/services/crypto/reset_link_vault";
import {
  generate_recovery_key,
  encrypt_vault_backup,
  generate_all_recovery_shares,
  clear_recovery_key,
} from "@/services/crypto/recovery_key";
import {
  EncryptedVault,
  array_to_base64,
} from "@/services/crypto/key_manager_core";
import { MASTER_KEY_VAULT_FORMAT } from "@/services/crypto/memory_key_store";
import { build_backup_vault } from "@/services/crypto/backup_unlocked_keys";
import { backup_key_fingerprints_of } from "@/services/crypto/recovery_backup_coverage";
import {
  get_reset_hardware_key_options,
  get_reset_second_factor_status,
  get_reset_vault,
  reset_password_with_token,
  ResetSecondFactorStatus,
  verify_reset_hardware_key,
  verify_reset_second_factor,
} from "@/services/api/recovery";
import { classify_totp_error } from "@/services/api/totp";
import {
  derive_reset_vault_proof,
  reset_vault_proof_error_key,
} from "@/services/crypto/reset_vault_proof";
import {
  is_webauthn_supported,
  perform_webauthn_assertion_with_options,
} from "@/services/api/webauthn";
import {
  generate_recovery_pdf,
  download_recovery_text,
} from "@/services/crypto/recovery_pdf";
import {
  clamp_password,
  PASSWORD_RULE_MESSAGE_KEYS,
  timing_safe_delay,
  validate_password_strength,
} from "@/services/sanitize";
import {
  EyeIcon,
  EyeSlashIcon,
  InputWithEndContent,
  Logo,
} from "@/components/auth/auth_styles";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { user_facing_error } from "@/utils/user_facing_error";
import { held_of } from "@/services/guard/held_outcome";
import { format_guard_time } from "@/components/guard/guard_waiting_screen";

type ResetStep =
  | "loading"
  | "second_factor"
  | "password"
  | "processing"
  | "new_codes"
  | "success"
  | "guard_held"
  | "invalid";

type SecondFactorMode = "totp" | "backup_code" | "hardware_key";

const TOTP_CODE_LENGTH = 6;
const BACKUP_CODE_MAX_LENGTH = 14;
const BACKUP_CODE_MIN_LENGTH = 8;

function initial_second_factor_mode(
  status: ResetSecondFactorStatus,
): SecondFactorMode {
  if (status.totp) return "totp";
  if (status.hardware_key && is_webauthn_supported()) return "hardware_key";
  if (status.backup_codes) return "backup_code";

  return "hardware_key";
}

function second_factor_code_ready(mode: SecondFactorMode, code: string) {
  if (mode === "totp") return /^\d{6}$/.test(code);
  if (mode === "backup_code") {
    return code.replace(/[-\s]/g, "").length >= BACKUP_CODE_MIN_LENGTH;
  }

  return true;
}

const page_variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const page_transition = { duration: 0.2, ease: "easeOut" };

interface AlertProps {
  message: string;
  is_dark: boolean;
}

const Alert = ({ message, is_dark }: AlertProps) => {
  const reduce_motion = use_should_reduce_motion();

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="w-full mt-6"
      exit={{ opacity: 0 }}
      initial={reduce_motion ? false : { opacity: 0 }}
      transition={{ duration: reduce_motion ? 0 : 0.15 }}
    >
      <p
        className="text-sm text-center"
        style={{ color: is_dark ? "#f87171" : "#dc2626" }}
      >
        {message}
      </p>
    </motion.div>
  );
};

const CopyIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
  >
    <path
      d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PasswordStrengthIndicator = ({ password }: { password: string }) => {
  const { t } = use_i18n();

  const get_strength = () => {
    if (!password) return { level: 0, label: "", color: "", suggestions: [] };

    let score = 0;
    const suggestions: string[] = [];

    if (password.length >= 8) score++;
    else suggestions.push(t("auth.use_8_characters"));

    if (password.length >= 12) score++;
    else if (password.length >= 8)
      suggestions.push(t("auth.try_12_characters"));

    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    else suggestions.push(t("auth.mix_case"));

    if (/[0-9]/.test(password)) score++;
    else suggestions.push(t("auth.add_numbers"));

    if (/[^A-Za-z0-9]/.test(password)) score++;
    else if (score >= 2) suggestions.push(t("auth.add_special_characters"));

    if (score <= 1)
      return {
        level: 1,
        label: t("auth.password_weak"),
        color: "var(--color-danger)",
        suggestions,
      };
    if (score === 2)
      return {
        level: 2,
        label: t("auth.password_fair"),
        color: "var(--color-warning)",
        suggestions,
      };
    if (score === 3)
      return {
        level: 3,
        label: t("auth.password_good"),
        color: "var(--color-success)",
        suggestions,
      };

    return {
      level: 4,
      label: t("auth.password_strong"),
      color: "var(--color-success)",
      suggestions: [],
    };
  };

  const strength = get_strength();

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2">
        <div className="flex gap-1 flex-1">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-1 flex-1 rounded-full transition-colors"
              style={{
                backgroundColor:
                  i <= strength.level
                    ? strength.color
                    : "var(--border-secondary)",
              }}
            />
          ))}
        </div>
        <span className="text-xs" style={{ color: strength.color }}>
          {strength.label}
        </span>
      </div>
      {strength.suggestions.length > 0 && strength.level < 3 && (
        <p className="text-xs mt-1.5 text-start text-txt-muted">
          {strength.suggestions[0]}
        </p>
      )}
    </div>
  );
};

export default function ResetPasswordPage() {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const is_dark = theme === "dark";
  const [initial_params] = useState(
    () => new URLSearchParams(window.location.search),
  );

  const [token] = useState(() => (initial_params.get("token") || "").trim());

  const [account_email] = useState(() =>
    (initial_params.get("email") || "").trim().toLowerCase(),
  );

  const [step, set_step] = useState<ResetStep>(token ? "loading" : "invalid");

  useEffect(() => {
    if (!initial_params.has("token") && !initial_params.has("email")) return;

    const clean_url = new URL(window.location.href);

    clean_url.searchParams.delete("token");
    clean_url.searchParams.delete("email");
    window.history.replaceState({}, "", clean_url.toString());
  }, [initial_params]);
  const [status_failed, set_status_failed] = useState(false);
  const [status_attempt, set_status_attempt] = useState(0);
  const [current_password, set_current_password] = useState("");
  const [lost_everything, set_lost_everything] = useState(false);
  const [data_loss_confirmed, set_data_loss_confirmed] = useState(false);
  const [password, set_password] = useState("");
  const [confirm_password, set_confirm_password] = useState("");
  const [is_current_visible, set_is_current_visible] = useState(false);
  const [is_password_visible, set_is_password_visible] = useState(false);
  const [is_confirm_visible, set_is_confirm_visible] = useState(false);
  const [error, set_error] = useState("");
  const [guard_held_until, set_guard_held_until] = useState<string | null>(
    null,
  );
  const [processing_status, set_processing_status] = useState("");
  const [new_recovery_codes, set_new_recovery_codes] = useState<string[]>([]);
  const [is_key_visible, set_is_key_visible] = useState(false);
  const [copy_success, set_copy_success] = useState(false);
  const [codes_downloaded, set_codes_downloaded] = useState(false);
  const [second_factor, set_second_factor] =
    useState<ResetSecondFactorStatus | null>(null);
  const [second_factor_mode, set_second_factor_mode] =
    useState<SecondFactorMode>("totp");
  const [second_factor_code, set_second_factor_code] = useState("");
  const [second_factor_loading, set_second_factor_loading] = useState(false);

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    get_reset_second_factor_status(token)
      .then((response) => {
        if (cancelled) return;

        if (
          response.code === "UNAUTHORIZED" ||
          response.code === "FORBIDDEN" ||
          response.code === "NOT_FOUND"
        ) {
          set_step("invalid");

          return;
        }

        if (!response.data) {
          set_status_failed(true);

          return;
        }

        set_second_factor(response.data);
        set_second_factor_mode(initial_second_factor_mode(response.data));
        set_step(response.data.required ? "second_factor" : "password");
      })
      .catch(() => {
        if (!cancelled) set_status_failed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [token, status_attempt]);

  const shown_address = second_factor?.address || account_email;
  const reset_address = shown_address;

  const handle_status_retry = () => {
    set_status_failed(false);
    set_status_attempt((attempt) => attempt + 1);
  };

  const handle_use_recovery_code = () => {
    navigate(
      "/forgot-password",
      shown_address ? { state: { username: shown_address } } : undefined,
    );
  };

  const enter_second_factor_step = () => {
    set_error("");
    set_second_factor_code("");
    set_step("second_factor");
  };

  const finish_second_factor = () => {
    set_second_factor((current) =>
      current ? { ...current, required: false, verified: true } : current,
    );
    set_second_factor_code("");
    set_error("");
    set_step("password");
  };

  const switch_second_factor_mode = (mode: SecondFactorMode) => {
    set_error("");
    set_second_factor_code("");
    set_second_factor_mode(mode);
  };

  const handle_verify_second_factor = async () => {
    if (second_factor_loading) return;

    const method = second_factor_mode === "totp" ? "totp" : "backup_code";

    if (!second_factor_code_ready(second_factor_mode, second_factor_code)) {
      return;
    }

    set_error("");
    set_second_factor_loading(true);

    const response = await verify_reset_second_factor(
      token,
      method,
      second_factor_code.trim(),
    );

    set_second_factor_loading(false);

    if (response.error || !response.data?.success) {
      if (response.code === "UNAUTHORIZED" || response.code === "FORBIDDEN") {
        set_step("invalid");

        return;
      }

      const kind = classify_totp_error(response);

      if (kind === "locked") {
        set_error(t("auth.two_fa_temporarily_locked"));
      } else if (kind === "replayed") {
        set_error(t("auth.two_fa_code_already_used"));
      } else if (kind === "rate_limited") {
        set_error(t("auth.too_many_2fa_attempts"));
      } else if (kind === "invalid_backup_code") {
        set_error(t("auth.invalid_backup_code"));
      } else if (kind === "invalid_code") {
        set_error(t("settings.invalid_2fa_code"));
      } else {
        set_error(t("auth.recovery_failed"));
      }

      return;
    }

    finish_second_factor();
  };

  const handle_security_key = async () => {
    if (second_factor_loading) return;

    set_error("");
    set_second_factor_loading(true);

    try {
      const options = await get_reset_hardware_key_options(token);

      if (options.error || !options.data) {
        if (options.code === "UNAUTHORIZED" || options.code === "FORBIDDEN") {
          set_step("invalid");

          return;
        }
        throw new Error(t("auth.recovery_failed"));
      }

      const assertion = await perform_webauthn_assertion_with_options(
        options.data,
      );
      const response = await verify_reset_hardware_key(token, assertion);

      if (response.error || !response.data?.success) {
        if (response.code === "UNAUTHORIZED" || response.code === "FORBIDDEN") {
          set_step("invalid");

          return;
        }
        throw new Error(t("auth.recovery_failed"));
      }

      finish_second_factor();
    } catch (err) {
      set_error(user_facing_error(err, t("auth.recovery_failed")));
    } finally {
      set_second_factor_loading(false);
    }
  };

  const require_second_factor = () => {
    set_second_factor((current) =>
      current
        ? { ...current, required: true, verified: false }
        : {
            required: true,
            verified: false,
            totp: true,
            backup_codes: true,
            hardware_key: is_webauthn_supported(),
          },
    );
    enter_second_factor_step();
    set_error(t("auth.reset_second_factor_description"));
  };

  const handle_submit = async () => {
    if (step === "processing") return;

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

    if (!token || !reset_address) {
      set_step("invalid");

      return;
    }

    if (!lost_everything && !current_password) {
      set_error(t("auth.reset_current_password_required"));

      return;
    }

    if (lost_everything && !data_loss_confirmed) {
      set_error(t("auth.reset_lost_everything_confirm_required"));

      return;
    }

    set_step("processing");
    set_processing_status(t("auth.reset_unlocking_earlier_mail"));

    try {
      let old_vault: EncryptedVault | null = null;
      let stored_vault_kdf_iterations: unknown =
        second_factor?.vault_kdf_iterations ?? null;
      let stored_encrypted_vault: string | null = null;

      if (!lost_everything) {
        set_processing_status(t("auth.reset_unlocking_earlier_mail"));
        let vault_proof: string | undefined;

        try {
          vault_proof = await derive_reset_vault_proof(
            current_password,
            second_factor,
            reset_address,
          );
        } catch (caught) {
          await timing_safe_delay();
          set_error(
            t(reset_vault_proof_error_key(caught) ?? "auth.recovery_failed"),
          );
          set_step("password");

          return;
        }

        const vault_response = await get_reset_vault(token, vault_proof);

        if (vault_response.error || !vault_response.data) {
          if (
            vault_response.code === "UNAUTHORIZED" ||
            vault_response.code === "FORBIDDEN"
          ) {
            set_step("invalid");

            return;
          }
          if (vault_response.server_code === "SECOND_FACTOR_REQUIRED") {
            require_second_factor();

            return;
          }
          if (vault_response.server_code === "CURRENT_PASSWORD_INCORRECT") {
            await timing_safe_delay();
            set_error(t("settings.current_password_incorrect"));
            set_step("password");

            return;
          }
          if (vault_response.code !== "NOT_FOUND") {
            throw new Error(t("auth.recovery_failed"));
          }
        } else {
          stored_vault_kdf_iterations =
            vault_response.data.vault_kdf_iterations;
          stored_encrypted_vault = vault_response.data.encrypted_vault;
          try {
            old_vault = await decrypt_vault(
              vault_response.data.encrypted_vault,
              vault_response.data.vault_nonce,
              current_password,
              undefined,
              false,
            );
          } catch {
            await timing_safe_delay();
            set_error(t("settings.current_password_incorrect"));
            set_step("password");

            return;
          }
        }
      }

      const salt = crypto.getRandomValues(new Uint8Array(32));
      const {
        hash: password_hash,
        salt: password_salt,
        hash_v2: password_hash_v2,
      } = await derive_password_hash(password, salt);

      const new_codes = generate_recovery_codes(RECOVERY_CODE_SET_SIZE);

      set_new_recovery_codes(new_codes);

      let next_vault: EncryptedVault;
      let new_keys: {
        identity_key: string;
        signed_prekey: string;
        signed_prekey_signature: string;
        pgp_key: Awaited<ReturnType<typeof prepare_pgp_key_data>>;
      } | null = null;

      if (old_vault) {
        next_vault = await keep_vault_keys_through_reset(
          old_vault,
          current_password,
          password,
          new_codes,
        );
      } else {
        set_processing_status(t("auth.generating_new_encryption_keys"));
        const placeholder_email = reset_address;
        const display_name = placeholder_email.split("@")[0] || "User";

        const new_identity_keypair = await generate_identity_keypair(
          display_name,
          placeholder_email,
          password,
        );

        const { keypair: new_prekey_keypair, signature: prekey_signature } =
          await generate_signed_prekey(
            display_name,
            placeholder_email,
            password,
            new_identity_keypair.secret_key,
          );

        const pgp_key_data = await prepare_pgp_key_data(
          new_identity_keypair,
          password,
        );

        const master_key = crypto.getRandomValues(new Uint8Array(32));

        next_vault = {
          identity_key: new_identity_keypair.secret_key,
          previous_keys: [],
          signed_prekey: new_prekey_keypair.public_key,
          signed_prekey_private: new_prekey_keypair.secret_key,
          recovery_codes: new_codes,
          data_kek: array_to_base64(master_key),
          data_kek_random: true,
          vault_format: MASTER_KEY_VAULT_FORMAT,
          mk_created_at: new Date().toISOString(),
        };

        master_key.fill(0);

        new_keys = {
          identity_key: btoa(new_identity_keypair.public_key),
          signed_prekey: btoa(new_prekey_keypair.public_key),
          signed_prekey_signature: btoa(prekey_signature),
          pgp_key: pgp_key_data,
        };
      }

      set_processing_status(t("auth.encrypting_vault_new_password"));
      const vault_write = await prepare_vault_write(
        next_vault,
        password,
        stored_vault_write_iterations(
          stored_vault_kdf_iterations,
          stored_encrypted_vault,
        ),
        false,
      );

      set_processing_status(t("auth.creating_new_recovery_backup"));
      const new_recovery_key = generate_recovery_key();
      const new_backup = await encrypt_vault_backup(
        await build_backup_vault(next_vault, password),
        new_recovery_key,
      );
      const new_shares = await generate_all_recovery_shares(
        new_codes,
        new_recovery_key,
      );

      clear_recovery_key(new_recovery_key);

      const backup_key_fingerprints =
        await backup_key_fingerprints_of(next_vault);

      set_processing_status(t("auth.resetting_password"));
      const { response } = await vault_write.write((sealed, kdf_field) =>
        reset_password_with_token(
          token,
          password_hash,
          password_salt,
          sealed.encrypted_vault,
          sealed.vault_nonce,
          new_shares,
          new_backup.encrypted_data,
          new_backup.nonce,
          new_backup.salt,
          new_keys?.identity_key,
          new_keys?.signed_prekey,
          new_keys?.signed_prekey_signature,
          new_keys?.pgp_key,
          MASTER_KEY_VAULT_FORMAT,
          true,
          undefined,
          old_vault !== null,
          password_hash_v2,
          kdf_field.vault_kdf_iterations,
          backup_key_fingerprints,
        ),
      );

      const held = held_of(response);

      if (held) {
        set_guard_held_until(held.apply_after);
        set_current_password("");
        set_password("");
        set_confirm_password("");
        set_new_recovery_codes([]);
        set_step("guard_held");

        return;
      }

      if (response.error || !response.data?.success) {
        if (
          response.code === "UNAUTHORIZED" ||
          response.code === "FORBIDDEN" ||
          response.code === "NOT_FOUND"
        ) {
          set_step("invalid");

          return;
        }
        if (response.server_code === "SECOND_FACTOR_REQUIRED") {
          require_second_factor();

          return;
        }
        throw new Error(t("auth.recovery_failed"));
      }

      set_current_password("");
      set_data_loss_confirmed(false);
      set_step("new_codes");
    } catch (err) {
      await timing_safe_delay();
      set_error(user_facing_error(err, t("auth.recovery_failed")));
      set_step("password");
    }
  };

  const handle_copy_codes = async () => {
    const codes_text = new_recovery_codes.join("\n");

    try {
      await copy_text_or_throw(codes_text);
      set_copy_success(true);
      setTimeout(() => set_copy_success(false), COPY_FEEDBACK_MS);
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  };

  const recovery_doc_email = reset_address;

  const handle_download_pdf = async () => {
    try {
      await generate_recovery_pdf(recovery_doc_email, new_recovery_codes, t);
      set_codes_downloaded(true);
    } catch {
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }
  };

  const handle_download_txt = async () => {
    try {
      await download_recovery_text(recovery_doc_email, new_recovery_codes, t);
      set_codes_downloaded(true);
    } catch {
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }
  };

  const render_step_content = () => {
    switch (step) {
      case "loading":
        return (
          <motion.div
            key="loading"
            animate="animate"
            className="flex flex-col items-center w-full max-w-sm px-4 text-center"
            exit="exit"
            initial={reduce_motion ? false : "initial"}
            transition={{
              ...page_transition,
              duration: reduce_motion ? 0 : page_transition.duration,
            }}
            variants={page_variants}
          >
            {status_failed ? (
              <>
                <Logo />

                <h1 className="text-xl font-semibold mt-6 text-txt-primary">
                  {t("auth.reset_your_password")}
                </h1>
                <p className="text-sm mt-2 leading-relaxed text-txt-tertiary">
                  {t("common.something_went_wrong_try_again")}
                </p>

                <Button
                  className="w-full mt-6"
                  size="xl"
                  variant="depth"
                  onClick={handle_status_retry}
                >
                  {t("common.try_again")}
                </Button>

                <Button
                  className="w-full mt-3"
                  size="xl"
                  variant="secondary"
                  onClick={() => navigate("/sign-in")}
                >
                  {t("auth.back_to_sign_in")}
                </Button>
              </>
            ) : (
              <Spinner className="h-10 w-10 text-brand" size="lg" />
            )}
          </motion.div>
        );

      case "second_factor": {
        const is_hardware_key = second_factor_mode === "hardware_key";
        const code_ready = second_factor_code_ready(
          second_factor_mode,
          second_factor_code,
        );
        const can_use_key =
          !!second_factor?.hardware_key && is_webauthn_supported();
        const description = is_hardware_key
          ? t("auth.reset_second_factor_key_description")
          : second_factor_mode === "backup_code"
            ? t("auth.reset_second_factor_backup_description")
            : t("auth.enter_2fa_code");

        return (
          <motion.div
            key="second_factor"
            animate="animate"
            className="flex flex-col items-center w-full max-w-sm px-4 text-center"
            exit="exit"
            initial={reduce_motion ? false : "initial"}
            transition={{
              ...page_transition,
              duration: reduce_motion ? 0 : page_transition.duration,
            }}
            variants={page_variants}
          >
            <Logo />

            <h1 className="text-xl font-semibold mt-6 text-txt-primary">
              {t("auth.reset_second_factor_title")}
            </h1>
            <p className="text-sm mt-2 leading-relaxed text-txt-tertiary">
              {description}
            </p>

            <AnimatePresence>
              {error && <Alert is_dark={is_dark} message={error} />}
            </AnimatePresence>

            {!is_hardware_key && (
              <div className={`w-full ${error ? "mt-4" : "mt-6"}`}>
                <Input
                  autoComplete="one-time-code"
                  className={
                    second_factor_mode === "totp"
                      ? "text-center text-2xl font-semibold tracking-[0.5em]"
                      : "text-center font-mono tracking-widest uppercase"
                  }
                  disabled={second_factor_loading}
                  inputMode={second_factor_mode === "totp" ? "numeric" : "text"}
                  maxLength={
                    second_factor_mode === "totp"
                      ? TOTP_CODE_LENGTH
                      : BACKUP_CODE_MAX_LENGTH
                  }
                  placeholder={
                    second_factor_mode === "totp"
                      ? "000000"
                      : t("auth.backup_code_placeholder")
                  }
                  status={error ? "error" : "default"}
                  type="text"
                  value={second_factor_code}
                  onChange={(e) =>
                    set_second_factor_code(
                      second_factor_mode === "totp"
                        ? e.target.value.replace(/\D/g, "")
                        : e.target.value,
                    )
                  }
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    code_ready &&
                    handle_verify_second_factor()
                  }
                />
              </div>
            )}

            <Button
              className="w-full mt-6"
              disabled={second_factor_loading || !code_ready}
              size="xl"
              variant="depth"
              onClick={
                is_hardware_key
                  ? handle_security_key
                  : handle_verify_second_factor
              }
            >
              {second_factor_loading
                ? t("common.verifying")
                : is_hardware_key
                  ? t("auth.reset_second_factor_use_key_button")
                  : t("common.verify")}
            </Button>

            <div className="w-full mt-4 space-y-2">
              {second_factor_mode === "totp" && second_factor?.backup_codes && (
                <button
                  className="w-full text-sm text-center transition-colors hover:opacity-80 text-txt-muted disabled:opacity-50"
                  disabled={second_factor_loading}
                  type="button"
                  onClick={() => switch_second_factor_mode("backup_code")}
                >
                  {t("auth.use_backup_code_instead")}
                </button>
              )}
              {second_factor_mode !== "totp" && second_factor?.totp && (
                <button
                  className="w-full text-sm text-center transition-colors hover:opacity-80 text-txt-muted disabled:opacity-50"
                  disabled={second_factor_loading}
                  type="button"
                  onClick={() => switch_second_factor_mode("totp")}
                >
                  {t("auth.use_authenticator_instead")}
                </button>
              )}
              {is_hardware_key &&
                !second_factor?.totp &&
                second_factor?.backup_codes && (
                  <button
                    className="w-full text-sm text-center transition-colors hover:opacity-80 text-txt-muted disabled:opacity-50"
                    disabled={second_factor_loading}
                    type="button"
                    onClick={() => switch_second_factor_mode("backup_code")}
                  >
                    {t("auth.use_backup_code_instead")}
                  </button>
                )}
              {!is_hardware_key && can_use_key && (
                <button
                  className="w-full text-sm text-center transition-colors hover:opacity-80 text-txt-muted disabled:opacity-50"
                  disabled={second_factor_loading}
                  type="button"
                  onClick={() => switch_second_factor_mode("hardware_key")}
                >
                  {t("auth.reset_second_factor_use_key")}
                </button>
              )}
            </div>

            <Button
              className="w-full mt-3"
              size="xl"
              variant="secondary"
              onClick={() => navigate("/sign-in")}
            >
              {t("auth.back_to_sign_in")}
            </Button>
          </motion.div>
        );
      }

      case "password":
        return (
          <motion.div
            key="password"
            animate="animate"
            className="flex flex-col items-center w-full max-w-sm px-4 text-center"
            exit="exit"
            initial={reduce_motion ? false : "initial"}
            transition={{
              ...page_transition,
              duration: reduce_motion ? 0 : page_transition.duration,
            }}
            variants={page_variants}
          >
            <Logo />

            <h1 className="text-xl font-semibold mt-6 text-txt-primary">
              {t("auth.reset_your_password")}
            </h1>
            {shown_address && (
              <p className="notranslate mt-1 max-w-full truncate text-sm font-medium text-txt-primary">
                {shown_address}
              </p>
            )}
            <p className="text-sm mt-2 leading-relaxed text-txt-tertiary">
              {t("auth.reset_choose_new_password")}
            </p>

            <AnimatePresence>
              {error && <Alert is_dark={is_dark} message={error} />}
            </AnimatePresence>

            <div className={`w-full ${error ? "mt-4" : "mt-6"} space-y-4`}>
              {lost_everything ? (
                <div className="text-start">
                  <p className="text-sm leading-relaxed text-txt-secondary">
                    {t("auth.reset_lost_everything_warning")}
                  </p>
                  <label className="mt-3 flex items-start gap-3 cursor-pointer">
                    <Checkbox
                      checked={data_loss_confirmed}
                      className="mt-0.5 shrink-0"
                      onChange={(e) =>
                        set_data_loss_confirmed(e.target.checked)
                      }
                    />
                    <span className="text-sm text-txt-secondary">
                      {t("auth.reset_lost_everything_confirm")}
                    </span>
                  </label>
                </div>
              ) : (
                <div>
                  <InputWithEndContent
                    // eslint-disable-next-line jsx-a11y/no-autofocus
                    autoFocus
                    autoComplete="current-password"
                    end_content={
                      <button
                        aria-label={
                          is_current_visible
                            ? t("settings.hide_password_toggle")
                            : t("settings.show_password_toggle")
                        }
                        className="focus:outline-none flex items-center justify-center"
                        type="button"
                        onClick={() =>
                          set_is_current_visible(!is_current_visible)
                        }
                      >
                        {is_current_visible ? <EyeSlashIcon /> : <EyeIcon />}
                      </button>
                    }
                    maxLength={128}
                    placeholder={t("auth.reset_current_password")}
                    status="default"
                    type={is_current_visible ? "text" : "password"}
                    value={current_password}
                    onChange={(e) =>
                      set_current_password(clamp_password(e.target.value))
                    }
                  />
                  <p className="mt-2 text-start text-xs leading-relaxed text-txt-muted">
                    {t("auth.reset_current_password_keeps_keys")}
                  </p>
                </div>
              )}

              <div>
                <InputWithEndContent
                  autoComplete="new-password"
                  end_content={
                    <button
                      className="focus:outline-none flex items-center justify-center"
                      type="button"
                      onClick={() =>
                        set_is_password_visible(!is_password_visible)
                      }
                    >
                      {is_password_visible ? <EyeSlashIcon /> : <EyeIcon />}
                    </button>
                  }
                  maxLength={128}
                  placeholder={t("auth.new_password_placeholder")}
                  status={error ? "error" : "default"}
                  type={is_password_visible ? "text" : "password"}
                  value={password}
                  onChange={(e) => set_password(clamp_password(e.target.value))}
                />
                <PasswordStrengthIndicator password={password} />
              </div>

              <InputWithEndContent
                autoComplete="new-password"
                end_content={
                  <button
                    className="focus:outline-none flex items-center justify-center"
                    type="button"
                    onClick={() => set_is_confirm_visible(!is_confirm_visible)}
                  >
                    {is_confirm_visible ? <EyeSlashIcon /> : <EyeIcon />}
                  </button>
                }
                maxLength={128}
                placeholder={t("auth.confirm_password_placeholder")}
                status={error ? "error" : "default"}
                type={is_confirm_visible ? "text" : "password"}
                value={confirm_password}
                onChange={(e) =>
                  set_confirm_password(clamp_password(e.target.value))
                }
                onKeyDown={(e) => e["key"] === "Enter" && handle_submit()}
              />
            </div>

            <Button
              className="w-full mt-6"
              size="xl"
              variant="depth"
              onClick={handle_submit}
            >
              {t("auth.set_new_password")}
            </Button>

            <Button
              className="w-full mt-3"
              size="xl"
              variant="secondary"
              onClick={() => navigate("/sign-in")}
            >
              {t("auth.back_to_sign_in")}
            </Button>

            <button
              className="w-full mt-6 text-sm transition-colors hover:opacity-80 text-txt-tertiary"
              type="button"
              onClick={handle_use_recovery_code}
            >
              {t("auth.reset_use_recovery_code")}
            </button>

            <button
              className="w-full mt-3 text-sm transition-colors hover:opacity-80 text-txt-tertiary"
              type="button"
              onClick={() => {
                set_error("");
                set_current_password("");
                set_data_loss_confirmed(false);
                set_lost_everything(!lost_everything);
              }}
            >
              {lost_everything
                ? t("auth.reset_remember_password")
                : t("auth.reset_lost_everything")}
            </button>
          </motion.div>
        );

      case "processing":
        return (
          <motion.div
            key="processing"
            animate="animate"
            className="flex flex-col items-center w-full max-w-sm px-4 text-center"
            exit="exit"
            initial={reduce_motion ? false : "initial"}
            transition={{
              ...page_transition,
              duration: reduce_motion ? 0 : page_transition.duration,
            }}
            variants={page_variants}
          >
            <Spinner className="h-10 w-10 text-brand" size="lg" />

            <h2 className="text-xl font-semibold mt-8 text-txt-primary">
              {t("auth.resetting_password")}
            </h2>

            <p className="mt-3 text-sm text-txt-tertiary">
              {processing_status}
            </p>

            <p className="mt-8 text-xs max-w-xs leading-relaxed text-txt-muted">
              {t("auth.please_dont_close")}
            </p>
          </motion.div>
        );

      case "new_codes":
        return (
          <motion.div
            key="new_codes"
            animate="animate"
            className="flex flex-col items-center w-full max-w-md px-4 text-center"
            exit="exit"
            initial={reduce_motion ? false : "initial"}
            transition={{
              ...page_transition,
              duration: reduce_motion ? 0 : page_transition.duration,
            }}
            variants={page_variants}
          >
            <Logo />

            <h1 className="text-xl font-semibold mt-6 text-txt-primary">
              {t("auth.save_new_recovery_codes")}
            </h1>
            <p className="text-sm mt-2 leading-relaxed text-txt-tertiary">
              {t("auth.reset_new_codes_desc")}
            </p>

            <div className="w-full mt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-txt-muted">
                  {t("auth.n_recovery_codes", {
                    count: new_recovery_codes.length,
                  })}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    aria-label={
                      is_key_visible
                        ? t("settings.hide_password_toggle")
                        : t("settings.show_password_toggle")
                    }
                    className="p-1.5 rounded transition-colors hover:opacity-80 text-txt-muted"
                    type="button"
                    onClick={() => set_is_key_visible(!is_key_visible)}
                  >
                    {is_key_visible ? <EyeSlashIcon /> : <EyeIcon />}
                  </button>
                  <button
                    aria-label={t("auth.copy_codes")}
                    className="p-1.5 rounded transition-colors hover:opacity-80"
                    style={{
                      color: copy_success
                        ? "var(--color-success)"
                        : "var(--text-muted)",
                    }}
                    type="button"
                    onClick={handle_copy_codes}
                  >
                    <CopyIcon />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {new_recovery_codes.map((code, index) => (
                  <div
                    key={index}
                    className="rounded-lg px-3 py-2.5 border text-center bg-surf-tertiary border-edge-secondary"
                  >
                    <span
                      className="text-xs font-mono text-txt-primary"
                      style={{
                        filter: is_key_visible ? "none" : "blur(4px)",
                        userSelect: is_key_visible ? "text" : "none",
                      }}
                    >
                      {code}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              className="w-full mt-6"
              size="xl"
              variant="depth"
              onClick={handle_download_pdf}
            >
              {t("auth.download_key")}
            </Button>

            <Button
              className="w-full mt-3"
              size="xl"
              variant="secondary"
              onClick={handle_download_txt}
            >
              {t("auth.download_as_text")}
            </Button>

            <button
              className="w-full mt-6 text-sm transition-colors hover:opacity-80 text-txt-tertiary"
              type="button"
              onClick={() => {
                set_new_recovery_codes([]);
                set_password("");
                set_confirm_password("");
                set_second_factor_code("");
                set_step("success");
              }}
            >
              {codes_downloaded
                ? t("common.continue")
                : t("auth.continue_without_download")}
            </button>
          </motion.div>
        );

      case "success":
        return (
          <motion.div
            key="success"
            animate="animate"
            className="flex flex-col items-center w-full max-w-sm px-4 text-center"
            exit="exit"
            initial={reduce_motion ? false : "initial"}
            transition={{
              ...page_transition,
              duration: reduce_motion ? 0 : page_transition.duration,
            }}
            variants={page_variants}
          >
            <Logo />

            <h1 className="text-xl font-semibold mt-6 text-txt-primary">
              {t("auth.password_reset_successful")}
            </h1>
            <p className="text-sm mt-2 leading-relaxed text-txt-tertiary">
              {t("auth.account_recovered_sign_in")}
            </p>

            <Button
              className="w-full mt-8"
              size="xl"
              variant="depth"
              onClick={() => navigate("/sign-in")}
            >
              {t("auth.sign_in")}
            </Button>
          </motion.div>
        );

      case "guard_held":
        return (
          <motion.div
            key="guard_held"
            animate="animate"
            className="flex flex-col items-center w-full max-w-sm px-4 text-center"
            data-testid="reset_guard_held"
            exit="exit"
            initial={reduce_motion ? false : "initial"}
            transition={{
              ...page_transition,
              duration: reduce_motion ? 0 : page_transition.duration,
            }}
            variants={page_variants}
          >
            <Logo />

            <h1 className="text-xl font-semibold mt-6 text-txt-primary">
              {t("guard.recovery_held_title")}
            </h1>
            <p className="text-sm mt-2 leading-relaxed text-txt-tertiary">
              {t("guard.recovery_held_body", {
                time: format_guard_time(guard_held_until ?? ""),
              })}
            </p>

            <Button
              className="w-full mt-8"
              size="xl"
              variant="depth"
              onClick={() => navigate("/sign-in")}
            >
              {t("auth.back_to_sign_in")}
            </Button>
          </motion.div>
        );

      case "invalid":
        return (
          <motion.div
            key="invalid"
            animate="animate"
            className="flex flex-col items-center w-full max-w-sm px-4 text-center"
            exit="exit"
            initial={reduce_motion ? false : "initial"}
            transition={{
              ...page_transition,
              duration: reduce_motion ? 0 : page_transition.duration,
            }}
            variants={page_variants}
          >
            <Logo />

            <h1 className="text-xl font-semibold mt-6 text-txt-primary">
              {t("auth.reset_your_password")}
            </h1>
            <p className="text-sm mt-2 leading-relaxed text-txt-tertiary">
              {t("auth.reset_invalid_or_expired")}
            </p>

            <Button
              className="w-full mt-8"
              size="xl"
              variant="depth"
              onClick={() => navigate("/forgot-password")}
            >
              {t("auth.request_new_reset_link")}
            </Button>

            <Button
              className="w-full mt-3"
              size="xl"
              variant="secondary"
              onClick={() => navigate("/sign-in")}
            >
              {t("auth.back_to_sign_in")}
            </Button>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 overflow-y-auto transition-colors duration-200 bg-surf-primary">
      <div className="min-h-full flex items-start md:items-center justify-center py-8 md:py-4 px-4">
        <AnimatePresence mode="wait">{render_step_content()}</AnimatePresence>
      </div>
    </div>
  );
}

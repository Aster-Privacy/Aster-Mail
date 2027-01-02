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
import {
  is_recovery_session_ended,
  recovery_completion_message,
  recovery_error_message,
} from "./recovery_error";
import { canonical_recovery_code } from "./recovery_code_input";

import { copy_text_or_throw } from "@/utils/copy_text";
import { clear_copied_secret } from "@/utils/clear_copied_secret";
import { show_toast } from "@/components/toast/simple_toast";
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
  is_accepted_recovery_code,
  is_valid_recovery_code,
  VaultBackup,
} from "@/services/crypto/recovery_key";
import { EncryptedVault } from "@/services/crypto/key_manager_core";
import {
  fit_recovery_backup_binding,
  next_recovery_backup_binding,
  raise_recovery_backup_floor,
  read_recovery_backup_floor,
  RecoveryBackupOlderError,
  RecoveryBackupStaleError,
} from "@/services/crypto/recovery_backup_floor";
import {
  RECOVERY_BACKUP_GENERATION_TOO_FAR,
  stored_user_id_for_email,
} from "@/services/crypto/recovery_backup_refresh";
import {
  build_backup_vault,
  read_unlocked_keys,
  strip_backup_fields,
  type BackupVault,
} from "@/services/crypto/backup_unlocked_keys";
import {
  recovery_account_ids,
  recovery_needs_previous_password,
  RecoveryPreviousPasswordIncorrect,
  reseal_recovery_vault,
} from "@/services/crypto/recovery_vault_reseal";
import { vault_ownership } from "@/services/crypto/vault_generation";
import {
  ESCROW_FORMAT,
  encode_escrow_seed,
  generate_escrow_seed,
} from "@/services/crypto/recovery_key_escrow";
import {
  ESCROW_RESCUE_DEFERRED,
  rescue_account_key_from_escrow,
} from "@/services/crypto/recovery_escrow_rescue";
import { replace_locked_identity } from "@/services/crypto/recovery_identity_replace";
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
import { domain_copy_key } from "@/lib/domain_copy";
import { default_sign_in_domain } from "@/lib/sign_in_default_domain";
import {
  LEGACY_MAIN_DOMAIN,
  is_account_domain,
  to_account_domain,
  type SignupDomain,
} from "@/lib/mail_domains";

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
  email_domain: SignupDomain;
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
  const domain = to_account_domain(candidate) ?? LEGACY_MAIN_DOMAIN;

  return { username: clean, email_domain: domain };
}

export interface RecoveredAccountAddress {
  username: string;
  email_domain: SignupDomain;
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

  if (!is_account_domain(domain)) return null;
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

const SESSION_REFRESH_AFTER_MS = 20 * 60 * 1000;

const TERMINAL_STEPS: ReadonlySet<RecoveryStep> = new Set([
  "new_codes",
  "review_security",
  "guard_held",
]);

const ADDRESS_STEPS: ReadonlySet<RecoveryStep> = new Set([
  "other_ways",
  "code",
  "reset_email_confirm",
  "email_sent",
  "support",
  "password",
]);

const RECOVERY_STEPS: ReadonlySet<string> = new Set([
  "email",
  "code",
  "other_ways",
  "reset_email_confirm",
  "support",
  "password",
  "new_codes",
  "review_security",
  "email_sent",
  "guard_held",
]);

interface RecoverySession {
  token: string;
  issued_at: number;
  code: string;
  email: string;
  vault_backup: VaultBackup;
  code_salt: string;
  encrypted_recovery_key: { encrypted_key: string; nonce: string };
  vault_write_count: number | null;
  stored_vault_kdf_iterations: number | null;
  stored_recovery_email: StoredRecoveryEmail | null;
}

interface RecoveryHistoryState {
  recovery_step?: unknown;
  recovery_depth?: unknown;
  recovery_address?: unknown;
  recovery_review?: unknown;
  guard_held_until?: unknown;
}

function history_state_of(state: unknown): RecoveryHistoryState {
  return typeof state === "object" && state !== null
    ? (state as RecoveryHistoryState)
    : {};
}

export function read_history_step(state: unknown): RecoveryStep | null {
  const { recovery_step } = history_state_of(state);

  return typeof recovery_step === "string" && RECOVERY_STEPS.has(recovery_step)
    ? (recovery_step as RecoveryStep)
    : null;
}

function read_history_depth(state: unknown): number {
  const { recovery_depth } = history_state_of(state);

  return typeof recovery_depth === "number" && recovery_depth > 0
    ? Math.floor(recovery_depth)
    : 0;
}

function read_history_review(state: unknown): RecoveryReviewInfo | null {
  const { recovery_review } = history_state_of(state);

  if (typeof recovery_review !== "object" || recovery_review === null) {
    return null;
  }
  const value = recovery_review as Record<string, unknown>;

  if (typeof value.codes_remaining !== "number") return null;

  return {
    codes_remaining: value.codes_remaining,
    second_factors_removed: value.second_factors_removed === true,
    recovery_email_kept: value.recovery_email_kept === true,
    keys_left_locked: value.keys_left_locked === true,
  };
}

class RecoverySessionEnded extends Error {}

class RecoveryAlreadyFinished extends Error {}

export interface ResolveStepInput {
  requested: RecoveryStep;
  has_address: boolean;
  has_session: boolean;
  has_code: boolean;
  finished_step: RecoveryStep | null;
}

export function resolve_recovery_step({
  requested,
  has_address,
  has_session,
  has_code,
  finished_step,
}: ResolveStepInput): RecoveryStep {
  if (finished_step) return finished_step;

  if (requested === "new_codes") return "review_security";

  if (TERMINAL_STEPS.has(requested)) return requested;

  if (ADDRESS_STEPS.has(requested) && !has_address) return "email";

  if (requested === "password" && !has_session && !has_code) return "code";

  return requested;
}

export function use_recovery_flow() {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const navigate = useNavigate();
  const location = useLocation();
  const initial_history = history_state_of(location.state);
  const handoff_ref = useRef(
    read_handoff(location.state) ??
      (typeof initial_history.recovery_address === "string"
        ? read_handoff({ username: initial_history.recovery_address })
        : null),
  );
  const handoff = handoff_ref.current;
  const is_email_locked = read_handoff(location.state) !== null;
  const { theme } = useTheme();
  const is_dark = theme === "dark";

  const initial_step_ref = useRef<RecoveryStep>(
    resolve_recovery_step({
      requested:
        read_history_step(location.state) ?? (handoff ? "other_ways" : "email"),
      has_address: handoff !== null,
      has_session: false,
      has_code: false,
      finished_step: null,
    }),
  );
  const [step, set_step_state] = useState<RecoveryStep>(
    initial_step_ref.current,
  );
  const [email, set_email] = useState(
    handoff ? `${handoff.username}@${handoff.email_domain}` : "",
  );
  const [username, set_username] = useState(handoff ? handoff.username : "");
  const [email_domain, set_email_domain] = useState<SignupDomain>(
    handoff ? handoff.email_domain : default_sign_in_domain(),
  );
  const [recovery_code, set_recovery_code] = useState("");
  const [password, set_password] = useState("");
  const [confirm_password, set_confirm_password] = useState("");
  const [previous_password, set_previous_password] = useState("");
  const [guard_held_until, set_guard_held_until] = useState<string | null>(
    typeof initial_history.guard_held_until === "string"
      ? initial_history.guard_held_until
      : null,
  );
  const [is_previous_visible, set_is_previous_visible] = useState(false);
  const [needs_previous_password, set_needs_previous_password] =
    useState(false);
  const [previous_password_skipped, set_previous_password_skipped] =
    useState(false);
  const [asks_older_backup, set_asks_older_backup] = useState(false);
  const shown_backup_ref = useRef("");
  const accepted_backup_ref = useRef("");
  const keep_unnumbered_ref = useRef(false);
  const [is_password_visible, set_is_password_visible] = useState(false);
  const [is_confirm_visible, set_is_confirm_visible] = useState(false);
  const [error, set_error] = useState("");
  const [processing_status, set_processing_status] = useState("");
  const [new_recovery_codes, set_new_recovery_codes] = useState<string[]>([]);
  const [is_key_visible, set_is_key_visible] = useState(false);
  const [codes_downloaded, set_codes_downloaded] = useState(false);
  const [codes_saved, set_codes_saved] = useState(false);
  const [codes_lost] = useState(
    read_history_step(location.state) === "new_codes",
  );
  const [review, set_review] = useState<RecoveryReviewInfo>(
    read_history_review(location.state) ?? {
      codes_remaining: RECOVERY_CODE_SET_SIZE,
      second_factors_removed: true,
      recovery_email_kept: false,
      keys_left_locked: false,
    },
  );
  const [recovered_account, set_recovered_account] =
    useState<RecoveredAccountAddress | null>(
      TERMINAL_STEPS.has(initial_step_ref.current)
        ? parse_account_address(initial_history.recovery_address)
        : null,
    );
  const [resend_cooldown, set_resend_cooldown] = useState(0);
  const [is_resending, set_is_resending] = useState(false);
  const session_ref = useRef<RecoverySession | null>(null);
  const finished_step_ref = useRef<RecoveryStep | null>(
    TERMINAL_STEPS.has(initial_step_ref.current)
      ? initial_step_ref.current
      : null,
  );
  const step_ref = useRef<RecoveryStep>(initial_step_ref.current);
  const email_ref = useRef(email);
  const code_ref = useRef(recovery_code);
  const review_ref = useRef(review);
  const held_until_ref = useRef(guard_held_until);

  email_ref.current = email;
  code_ref.current = recovery_code;
  review_ref.current = review;
  held_until_ref.current = guard_held_until;

  const history_entry = (
    next: RecoveryStep,
    depth: number,
    address: string,
  ) => ({
    ...history_state_of(location.state),
    ...(handoff && is_email_locked
      ? { username: handoff.username, email_domain: handoff.email_domain }
      : {}),
    recovery_step: next,
    recovery_depth: depth,
    recovery_address: address,
    ...(TERMINAL_STEPS.has(next)
      ? {
          recovery_review: review_ref.current,
          guard_held_until: held_until_ref.current,
        }
      : {}),
  });

  const show_step = (next: RecoveryStep) => {
    step_ref.current = next;
    set_step_state(next);
  };

  const go_to = (
    next: RecoveryStep,
    options: { replace?: boolean; address?: string } = {},
  ) => {
    if (next === "processing") {
      show_step(next);

      return;
    }

    const current_depth = read_history_depth(location.state);
    const current_step =
      read_history_step(location.state) ?? initial_step_ref.current;
    const replace = options.replace === true || current_step === next;
    const depth = replace ? current_depth : current_depth + 1;

    if (TERMINAL_STEPS.has(next)) {
      finished_step_ref.current = next;
    }

    show_step(next);
    navigate(`${location.pathname}${location.search}`, {
      replace,
      state: history_entry(next, depth, options.address ?? email_ref.current),
    });
  };

  const set_step = (next: RecoveryStep) => go_to(next);

  const go_back = (fallback: RecoveryStep) => {
    set_error("");

    if (read_history_depth(location.state) > 0) {
      navigate(-1);

      return;
    }

    go_to(fallback, { replace: true });
  };

  useEffect(() => {
    const requested =
      read_history_step(location.state) ?? (handoff ? "other_ways" : "email");

    if (step_ref.current === "processing") return;

    const resolved = resolve_recovery_step({
      requested,
      has_address: email_ref.current.length > 0,
      has_session: session_ref.current !== null,
      has_code: code_ref.current.trim().length > 0,
      finished_step: finished_step_ref.current,
    });

    if (resolved !== requested) {
      const pushes =
        finished_step_ref.current !== null && !TERMINAL_STEPS.has(requested);
      const depth = read_history_depth(location.state);

      navigate(`${location.pathname}${location.search}`, {
        replace: !pushes,
        state: history_entry(
          resolved,
          pushes ? depth + 1 : depth,
          email_ref.current,
        ),
      });
    }

    if (resolved !== step_ref.current) {
      set_error("");
      show_step(resolved);
    }
  }, [location.key]);

  useEffect(() => {
    if (step !== "new_codes" || codes_saved) return;

    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", warn);

    return () => window.removeEventListener("beforeunload", warn);
  }, [step, codes_saved]);

  useEffect(() => {
    if (resend_cooldown <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      set_resend_cooldown((remaining) => Math.max(0, remaining - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [resend_cooldown]);

  const resolve_username = (): {
    name: string;
    domain: SignupDomain;
  } | null => {
    const typed = username.trim();
    const at_index = typed.indexOf("@");
    const typed_domain =
      at_index === -1 ? "" : typed.substring(at_index + 1).toLowerCase();

    const typed_account_domain = to_account_domain(typed_domain);

    if (typed_domain && !typed_account_domain) {
      set_error(t(domain_copy_key("errors.sign_in_domain_unsupported")));

      return null;
    }

    const clean_username = sanitize_username(
      at_index === -1 ? typed : typed.substring(0, at_index),
    );

    if (!clean_username) {
      set_error(
        typed ? t("errors.invalid_username") : t("auth.recovery_enter_address"),
      );

      return null;
    }

    if (typed_account_domain && typed_account_domain !== email_domain) {
      set_email_domain(typed_account_domain);
    }

    return {
      name: clean_username,
      domain: typed_account_domain ?? email_domain,
    };
  };

  const adopt_recovered_address = (value: unknown) => {
    const recovered = parse_account_address(value);

    if (!recovered) return;
    set_recovered_account(recovered);
    set_email(recovered.address);
    email_ref.current = recovered.address;
    set_username(recovered.username);
    set_email_domain(recovered.email_domain);
  };

  const change_recovery_code = (value: string) => {
    if (session_ref.current && session_ref.current.code !== value) {
      session_ref.current = null;
    }
    code_ref.current = value;
    set_recovery_code(value);
  };

  const handle_email_next = () => {
    set_error("");

    const resolved = resolve_username();

    if (!resolved) {
      return;
    }

    const address = `${resolved.name}@${resolved.domain}`;

    if (address !== email_ref.current) {
      session_ref.current = null;
    }
    set_email(address);
    email_ref.current = address;
    go_to("other_ways", { address });
  };

  const request_reset_link = async (
    clean_username: string,
  ): Promise<string> => {
    const reset_response = await forgot_password_email(
      clean_username,
      to_account_domain(email_ref.current.split("@")[1]) ?? email_domain,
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

    const clean_username =
      sanitize_username(email_ref.current.split("@")[0] ?? "") ||
      resolve_username()?.name;

    if (!clean_username) {
      return;
    }

    const return_step = step_ref.current;

    show_step("processing");
    set_processing_status(t("auth.sending_reset_link"));

    const send_error = await request_reset_link(clean_username);

    if (send_error) {
      set_error(send_error);
      show_step(return_step);

      return;
    }

    set_resend_cooldown(RESEND_COOLDOWN_SECONDS);
    go_to("email_sent", { replace: return_step === "reset_email_confirm" });
  };

  const handle_resend_reset_link = async () => {
    if (is_resending || resend_cooldown > 0) {
      return;
    }

    const clean_username = sanitize_username(email.split("@")[0] ?? "");

    if (!clean_username) {
      go_to("email", { replace: true });

      return;
    }

    set_error("");
    set_is_resending(true);

    const send_error = await request_reset_link(clean_username);

    set_is_resending(false);
    set_error(send_error);
    set_resend_cooldown(RESEND_COOLDOWN_SECONDS);
  };

  const start_session = async (
    code: string,
    address: string,
  ): Promise<
    | { session: RecoverySession; account_address: unknown }
    | { response: Awaited<ReturnType<typeof initiate_recovery>> }
  > => {
    const code_hash = await hash_recovery_code(code);
    let salts: Awaited<ReturnType<typeof get_verifier_salts>> | null = null;

    try {
      salts = await get_verifier_salts(address);
    } catch {
      salts = null;
    }

    const candidates = await build_verifier_candidates(
      code_hash,
      salts?.data?.verifier_salts,
    );
    const response = await initiate_recovery(
      code_hash,
      address,
      candidates,
      candidates.length > 0 && salts?.data?.code_hash_optional === true,
    );

    if (response.error || !response.data) {
      return { response };
    }

    const { encrypted_recovery_email, recovery_email_nonce } = response.data;

    return {
      account_address: response.data.account_address,
      session: {
        token: response.data.recovery_token,
        issued_at: Date.now(),
        code,
        email: address,
        vault_backup: {
          encrypted_data: response.data.encrypted_vault_backup,
          nonce: response.data.vault_backup_nonce,
          salt: response.data.recovery_key_salt,
        },
        code_salt: response.data.code_salt,
        encrypted_recovery_key: {
          encrypted_key: response.data.encrypted_recovery_key,
          nonce: response.data.recovery_key_nonce,
        },
        vault_write_count: response.data.vault_write_count ?? null,
        stored_vault_kdf_iterations: response.data.vault_kdf_iterations ?? null,
        stored_recovery_email:
          encrypted_recovery_email && recovery_email_nonce
            ? {
                encrypted_email: encrypted_recovery_email,
                email_nonce: recovery_email_nonce,
              }
            : null,
      },
    };
  };

  const read_typed_code = (): string | null => {
    if (!recovery_code.trim()) {
      set_error(t("auth.please_enter_recovery_code"));

      return null;
    }

    const code = canonical_recovery_code(recovery_code);

    if (!code) {
      set_error(t("auth.recovery_code_incomplete"));

      return null;
    }

    if (!is_valid_recovery_code(code)) {
      set_error(t("auth.invalid_recovery_code"));

      return null;
    }

    return code;
  };

  const handle_code_submit = async () => {
    set_error("");

    const trimmed_email = email.trim().toLowerCase();

    if (!trimmed_email) {
      go_to("email", { replace: true });
      set_error(t("auth.recovery_enter_address"));

      return;
    }

    const code = read_typed_code();

    if (!code) return;

    if (!is_accepted_recovery_code(code)) {
      set_error(t("auth.recovery_code_retired"));

      return;
    }

    show_step("processing");
    set_processing_status(t("auth.verifying_recovery_code"));

    try {
      const started = await start_session(code, trimmed_email);

      if ("response" in started) {
        await timing_safe_delay();
        set_error(recovery_error_message(started.response, t));
        show_step("code");

        return;
      }

      session_ref.current = started.session;
      code_ref.current = code;
      set_recovery_code(code);
      set_recovered_account(null);
      adopt_recovered_address(started.account_address);
      go_to("password");
    } catch {
      await timing_safe_delay();
      set_error(t("auth.recovery_failed"));
      show_step("code");
    }
  };

  const renew_session = async (): Promise<RecoverySession> => {
    const previous = session_ref.current;
    const code = previous?.code ?? canonical_recovery_code(code_ref.current);
    const address = previous?.email ?? email_ref.current.trim().toLowerCase();

    session_ref.current = null;

    if (!code || !address) {
      throw new RecoverySessionEnded();
    }

    const started = await start_session(code, address);

    if ("response" in started) {
      if (started.response.server_code === "RECOVERY_CODE_USED") {
        throw new RecoveryAlreadyFinished();
      }

      throw new Error(recovery_error_message(started.response, t));
    }

    session_ref.current = started.session;

    return started.session;
  };

  const current_session = async (): Promise<RecoverySession> => {
    const session = session_ref.current;

    if (session && Date.now() - session.issued_at < SESSION_REFRESH_AFTER_MS) {
      return session;
    }

    return renew_session();
  };

  const clear_secrets = () => {
    session_ref.current = null;
    code_ref.current = "";
    set_recovery_code("");
    set_password("");
    set_confirm_password("");
    set_previous_password("");
  };

  const finish_recovery = async (
    session: RecoverySession,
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
    const resealed = await reseal_recovery_vault(
      source_vault,
      unlocked_keys,
      password,
      previous,
      session.vault_write_count,
      session.email,
      backup_user_id || null,
    );
    const identity_locked = resealed.identity_locked;
    const replaced = identity_locked
      ? await replace_locked_identity(
          resealed.vault,
          password,
          recovered_account?.address || session.email,
        )
      : null;
    const vault = replaced?.vault ?? resealed.vault;
    const fresh_keys = replaced?.fresh_keys;

    const salt = crypto.getRandomValues(new Uint8Array(32));
    const {
      hash: password_hash,
      salt: password_salt,
      hash_v2: password_hash_v2,
    } = await derive_password_hash(password, salt);

    const rescue = await rescue_account_key_from_escrow(
      session.token,
      old_escrow,
      vault.identity_key,
      password,
    );
    const rescued_account_key =
      rescue === ESCROW_RESCUE_DEFERRED ? null : rescue;

    if (rescue !== ESCROW_RESCUE_DEFERRED) {
      const fresh_escrow_seed = generate_escrow_seed();

      vault.escrow_seed = encode_escrow_seed(fresh_escrow_seed);
      vault.escrow_format = ESCROW_FORMAT;
      zero_uint8_array(fresh_escrow_seed);
    }

    set_processing_status(t("auth.creating_new_recovery_codes"));
    const new_codes = generate_recovery_codes(RECOVERY_CODE_SET_SIZE);

    vault.recovery_codes = new_codes;

    const backup_number = Math.max(
      backup_generation,
      read_recovery_backup_floor(backup_user_id),
    );
    const new_binding =
      backup_user_id && backup_number > 0 && !keep_unnumbered_ref.current
        ? fit_recovery_backup_binding(
            next_recovery_backup_binding(backup_user_id, backup_number),
          )
        : null;

    if (new_binding) {
      vault.recovery_backup_generation = new_binding.generation;
    }

    set_processing_status(t("auth.encrypting_vault_new_password"));
    const vault_write = await prepare_vault_write(
      vault,
      password,
      stored_vault_write_iterations(session.stored_vault_kdf_iterations),
      false,
    );

    set_processing_status(t("auth.creating_new_recovery_backup"));
    const new_recovery_key = generate_recovery_key();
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

    let new_recovery_email: RecoveryEmailReencryption | undefined;

    if (session.stored_recovery_email) {
      const reencrypted = await reencrypt_recovery_email(
        session.stored_recovery_email.encrypted_email,
        session.stored_recovery_email.email_nonce,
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
          session.token,
          password_hash,
          password_salt,
          sealed.encrypted_vault,
          sealed.vault_nonce,
          new_shares,
          new_backup.encrypted_data,
          new_backup.nonce,
          new_backup.salt,
          fresh_keys?.identity_key,
          fresh_keys?.signed_prekey,
          fresh_keys?.signed_prekey_signature,
          fresh_keys?.pgp_key,
          vault_uses_master_key ? MASTER_KEY_VAULT_FORMAT : undefined,
          rescued_account_key?.token,
          rescued_account_key?.fingerprint,
          new_recovery_email,
          password_hash_v2,
          vault.vault_generation,
          kdf_field.vault_kdf_iterations,
          backup_key_fingerprints,
          rescued_account_key?.history,
        ),
    );

    const held = held_of(complete_response);

    if (held) {
      set_guard_held_until(held.apply_after);
      held_until_ref.current = held.apply_after;
      clear_secrets();
      go_to("guard_held");

      return;
    }

    if (complete_response.error || !complete_response.data?.success) {
      if (is_recovery_session_ended(complete_response)) {
        throw new RecoverySessionEnded();
      }

      if (complete_response.server_code === "RECOVERY_CODE_USED") {
        throw new RecoveryAlreadyFinished();
      }

      if (
        complete_response.server_code === RECOVERY_BACKUP_GENERATION_TOO_FAR &&
        backup_generation === 0 &&
        !keep_unnumbered_ref.current
      ) {
        keep_unnumbered_ref.current = true;
        throw new RecoverySessionEnded();
      }

      throw new Error(recovery_completion_message(complete_response, t));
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

    const next_review = {
      codes_remaining: new_codes.length,
      second_factors_removed: true,
      recovery_email_kept: new_recovery_email !== undefined,
      keys_left_locked: identity_locked,
    };

    review_ref.current = next_review;
    set_review(next_review);
    set_new_recovery_codes(new_codes);
    set_codes_saved(false);
    set_codes_downloaded(false);
    clear_secrets();
    set_needs_previous_password(false);
    set_previous_password_skipped(false);
    go_to("new_codes");
  };

  const saved_account_of = async (
    source: EncryptedVault,
    address: string,
  ): Promise<string> => {
    const matching = (await recovery_account_ids(source, address, null)).filter(
      (id) =>
        read_recovery_backup_floor(id) > 0 &&
        vault_ownership(id, source) === "lineage",
    );

    return matching.length === 1 ? matching[0] : "";
  };

  const attempt_recovery = async (
    session: RecoverySession,
  ): Promise<"done" | "needs_previous"> => {
    let recovery_key: Uint8Array | null = null;

    set_processing_status(t("auth.decrypting_vault"));

    try {
      recovery_key = await decrypt_recovery_key_with_code(
        {
          encrypted_key: session.encrypted_recovery_key.encrypted_key,
          nonce: session.encrypted_recovery_key.nonce,
          salt: session.code_salt,
        },
        session.code,
      );

      set_processing_status(t("auth.recovering_account_data"));
      const opened_backup = await open_recovery_backup(
        session.vault_backup,
        recovery_key,
        await stored_user_id_for_email(session.email),
        accepted_backup_ref.current === session.vault_backup.encrypted_data,
      );
      const backup_vault: BackupVault = opened_backup.vault;
      const backup_user_id =
        opened_backup.user_id ||
        (await saved_account_of(
          strip_backup_fields(backup_vault),
          session.email,
        ));

      if (
        opened_backup.generation < read_recovery_backup_floor(backup_user_id) &&
        accepted_backup_ref.current !== session.vault_backup.encrypted_data
      ) {
        throw new RecoveryBackupOlderError(true);
      }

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

          return "needs_previous";
        }

        await finish_recovery(
          session,
          source_vault,
          unlocked_keys,
          asks_previous ? previous_password : null,
          backup_user_id,
          opened_backup.generation,
        );

        return "done";
      } finally {
        unlocked_keys.clear();
      }
    } finally {
      if (recovery_key) {
        clear_recovery_key(recovery_key);
      }
    }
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

    show_step("processing");

    try {
      let outcome: "done" | "needs_previous";

      try {
        outcome = await attempt_recovery(await current_session());
      } catch (err) {
        if (!(err instanceof RecoverySessionEnded)) throw err;
        session_ref.current = null;
        outcome = await attempt_recovery(await renew_session());
      }

      if (outcome === "needs_previous") {
        show_step("password");
      }
    } catch (err) {
      await timing_safe_delay();

      if (err instanceof RecoveryAlreadyFinished) {
        clear_secrets();
        set_error(t("auth.recovery_already_finished"));
        go_to("code", { replace: true });

        return;
      }

      if (err instanceof RecoverySessionEnded) {
        session_ref.current = null;
        set_error(t("auth.recovery_session_expired"));
        go_to("code", { replace: true });

        return;
      }

      if (err instanceof RecoveryBackupOlderError && err.can_continue) {
        shown_backup_ref.current =
          session_ref.current?.vault_backup.encrypted_data ?? "";
        set_asks_older_backup(true);
        show_step("password");

        return;
      }

      set_error(
        err instanceof RecoveryPreviousPasswordIncorrect
          ? t("auth.recovery_previous_password_incorrect")
          : err instanceof RecoveryBackupOlderError
            ? t("auth.older_recovery_backup_refused")
            : err instanceof RecoveryBackupStaleError
              ? t("auth.recovery_failed")
              : user_facing_error(err, t("auth.recovery_failed")),
      );
      show_step("password");
    }
  };

  const handle_accept_older_backup = async () => {
    set_asks_older_backup(false);
    accepted_backup_ref.current = shown_backup_ref.current;
    await handle_password_submit();
  };

  const handle_decline_older_backup = () => {
    set_asks_older_backup(false);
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
      clear_copied_secret(codes_text);
      show_toast(t("common.copied"), "success");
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
    navigate(sign_in_path, { replace: true });
  };

  const handle_codes_continue = () => {
    set_new_recovery_codes([]);
    set_is_key_visible(false);
    set_codes_saved(true);
    go_to("review_security", { replace: true });
  };

  return {
    t,
    reduce_motion,
    navigate,
    is_dark,
    step,
    set_step,
    go_to,
    go_back,
    email,
    username,
    set_username,
    email_domain,
    set_email_domain,
    recovery_code,
    set_recovery_code: change_recovery_code,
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
    asks_older_backup,
    handle_accept_older_backup,
    handle_decline_older_backup,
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
    codes_downloaded,
    codes_saved,
    set_codes_saved,
    codes_lost,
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

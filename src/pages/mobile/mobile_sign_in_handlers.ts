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

import type { use_mobile_sign_in } from "./use_mobile_sign_in";

import { initial_second_factor } from "@/lib/initial_second_factor";
import {
  hash_email,
  decrypt_vault,
  base64_to_array,
} from "@/services/crypto/key_manager";
import { server_reports_new_recovery } from "@/services/crypto/vault_generation";
import { login_user, get_user_salt, get_user_info } from "@/services/api/auth";
import { check_and_replenish_prekeys } from "@/services/crypto/prekey_service";
import { sanitize_username, timing_safe_delay } from "@/services/sanitize";
import { try_password_forms } from "@/services/sign_in_password_forms";
import { TURNSTILE_SITE_KEY } from "@/components/auth/turnstile_widget";
import { is_totp_required_response } from "@/services/api/totp";
import { is_webauthn_supported } from "@/services/api/webauthn";
import { emit_auth_ready } from "@/hooks/mail_events";
import { get_current_account_id } from "@/services/account_manager";
import { ignore_error } from "@/lib/ignore_error";
import { set_post_switch_path } from "@/lib/post_switch_path";
import {
  consume_safe_next_path,
  get_safe_next_path,
} from "@/pages/sign_in_helpers";
import { user_facing_error } from "@/utils/user_facing_error";
import { is_crypto_module_load_error } from "@/services/crypto/openpgp_loader";
import { login_safety_error_key } from "@/services/crypto/auth_salt_guard";
import { api_client } from "@/services/api/client";
import { same_address_ignoring_dots } from "@/utils/address_dots";
import {
  clear_pending_login_enrollment,
  derive_sign_in_proof,
} from "@/services/crypto/login_proof";
import { domain_copy_key } from "@/lib/domain_copy";
import {
  is_new_domain_live,
  primary_address_domains,
  to_account_domain,
  type SignupDomain,
} from "@/lib/mail_domains";
import { is_new_domain_only_rejection } from "@/pages/sign_in/new_domain_rejection";
import {
  create_sign_in_group,
  order_sign_in_domains,
} from "@/services/sign_in_attempts";
import { declared_native_platform } from "@/services/api/client/helpers";

export type RefusedField = "username" | "password" | "both" | null;

type MobileSignInHandlerParams = {
  set_refused_field?: (field: RefusedField) => void;
  set_pending_verification_hash?: (user_hash: string | null) => void;
  reset_resend_cooldown?: () => void;
} & Pick<
  ReturnType<typeof use_mobile_sign_in>,
  | "navigate"
  | "login"
  | "add_account"
  | "switch_to_account"
  | "is_adding_account"
  | "set_is_adding_account"
  | "is_authenticated"
  | "accounts"
  | "t"
  | "reauth_account_id"
  | "previous_account_id"
  | "username"
  | "password"
  | "set_password"
  | "email_domain"
  | "set_email_domain"
  | "is_domain_explicit"
  | "set_is_domain_explicit"
  | "remember_me"
  | "set_is_loading"
  | "error"
  | "set_error"
  | "set_status"
  | "captcha_token"
  | "set_captcha_token"
  | "turnstile_ref"
  | "set_totp_required"
  | "pending_login_token"
  | "set_pending_login_token"
  | "set_available_2fa_methods"
  | "set_active_2fa_method"
  | "guard_gate"
>;

export function build_mobile_sign_in_handlers(
  params: MobileSignInHandlerParams,
) {
  const {
    navigate,
    login,
    add_account,
    switch_to_account,
    is_adding_account,
    set_is_adding_account,
    is_authenticated,
    accounts,
    t,
    reauth_account_id,
    previous_account_id,
    username,
    password,
    set_password,
    email_domain,
    set_email_domain,
    is_domain_explicit,
    set_is_domain_explicit,
    remember_me,
    set_is_loading,
    set_error,
    set_status,
    captcha_token,
    set_captcha_token,
    turnstile_ref,
    set_totp_required,
    set_pending_login_token,
    set_available_2fa_methods,
    set_active_2fa_method,
    guard_gate,
    set_refused_field,
    set_pending_verification_hash,
    reset_resend_cooldown,
  } = params;

  const cancel_return_path = get_safe_next_path();

  const handle_cancel_add_account = async () => {
    set_is_adding_account(false);

    if (!is_authenticated && previous_account_id) {
      try {
        set_post_switch_path(cancel_return_path);
        await switch_to_account(previous_account_id);

        return;
      } catch (e) {
        if (import.meta.env.DEV) console.error(e);
      }
    }

    navigate(cancel_return_path);
  };

  const handle_totp_cancel = () => {
    set_totp_required(false);
    set_pending_login_token("");
    set_available_2fa_methods([]);
    set_active_2fa_method("totp");
    set_password("");
  };

  const handle_login = async () => {
    set_pending_verification_hash?.(null);

    const raw_local = username.includes("@")
      ? username.substring(0, username.indexOf("@"))
      : username;
    const typed_domain = username.includes("@")
      ? username
          .substring(username.indexOf("@") + 1)
          .toLowerCase()
          .trim()
      : "";
    const clean_username = sanitize_username(raw_local);
    const final_domain = to_account_domain(typed_domain) ?? email_domain;

    if (typed_domain && final_domain !== typed_domain) {
      set_refused_field?.("username");
      set_error(t(domain_copy_key("errors.sign_in_domain_unsupported")));

      return;
    }

    if (!clean_username || clean_username.length > 40) {
      set_refused_field?.("username");
      set_error(t("errors.invalid_username"));

      return;
    }

    if (!password || password.length < 1) {
      set_refused_field?.("password");
      set_error(t("errors.enter_password"));

      return;
    }

    set_refused_field?.(null);
    set_error("");

    let candidates: SignupDomain[] = [final_domain];

    if (!typed_domain && !is_domain_explicit && is_new_domain_live()) {
      candidates = [
        final_domain,
        ...primary_address_domains().filter(
          (domain) => domain !== final_domain,
        ),
      ];
    }

    if (is_adding_account) {
      const current_account_id = await get_current_account_id();

      candidates = candidates.filter((candidate) => {
        const existing = accounts.find((a) =>
          same_address_ignoring_dots(
            a.user.email,
            `${clean_username}@${candidate}`.toLowerCase(),
          ),
        );

        return (
          !existing ||
          existing.id === reauth_account_id ||
          existing.id === current_account_id
        );
      });

      if (candidates.length === 0) {
        await timing_safe_delay();
        set_error(t("errors.account_already_added"));

        return;
      }
    }

    candidates = order_sign_in_domains(
      clean_username,
      candidates,
      [
        ...accounts.filter((a) => a.id === reauth_account_id),
        ...accounts.filter((a) => a.id !== reauth_account_id),
      ].map((a) => a.user.email),
    );

    if (declared_native_platform() !== null) {
      candidates = candidates.slice(0, 1);
    }

    const sign_in_group = create_sign_in_group(candidates.length);

    set_is_loading(true);
    set_status(t("auth.authenticating"));

    const start_time = Date.now();

    try {
      let response: Awaited<ReturnType<typeof login_user>> | null = null;
      let signed_in_password = password;
      let attempt_token = captcha_token;
      let user_hash = "";

      for (const [index, candidate] of candidates.entries()) {
        if (index > 0 && TURNSTILE_SITE_KEY) {
          set_status(t("auth.authenticating"));
          attempt_token = (await turnstile_ref.current?.refresh()) || "";

          if (!attempt_token) {
            set_error(t("auth.captcha_load_failed"));
            set_is_loading(false);
            set_captcha_token("");
            turnstile_ref.current?.reset();

            return;
          }
        }

        user_hash = await hash_email(`${clean_username}@${candidate}`);

        guard_gate.set_guard_user_hash(user_hash);

        set_status(t("auth.fetching_auth_data"));
        const salt_response = await get_user_salt({ user_hash });

        if (salt_response.error || !salt_response.data) {
          const elapsed = Date.now() - start_time;
          const min_time = 500;

          if (elapsed < min_time) {
            await new Promise((resolve) =>
              setTimeout(resolve, min_time - elapsed),
            );
          }
          set_error(salt_response.error || t("errors.account_not_found"));
          set_is_loading(false);
          set_captcha_token("");
          turnstile_ref.current?.reset();

          return;
        }

        const salt_data = salt_response.data;
        const salt = base64_to_array(salt_data.salt);
        const outcome = await try_password_forms(
          password,
          async (form) => {
            const password_hash = await derive_sign_in_proof(
              form,
              salt,
              salt_data.kdf_version,
              user_hash,
              salt_data,
            );

            set_status(t("auth.verifying_credentials"));
            const result = await login_user({
              user_hash,
              password_hash,
              remember_me,
              captcha_token: attempt_token || undefined,
              is_adding_account,
              sign_in_group,
            });

            if (result.error) clear_pending_login_enrollment();

            return result;
          },
          async () => {
            if (!TURNSTILE_SITE_KEY) return true;
            attempt_token = (await turnstile_ref.current?.refresh()) || "";

            return attempt_token !== "";
          },
        );

        response = outcome.response;
        signed_in_password = outcome.password;

        if (
          !response.error ||
          response.server_code !== "INVALID_CREDENTIALS" ||
          index === candidates.length - 1
        ) {
          if (!response.error && candidate !== email_domain) {
            set_email_domain(candidate);
            set_is_domain_explicit(true);
          }
          break;
        }
      }

      if (!response) {
        set_is_loading(false);

        return;
      }

      if (response.error) {
        const elapsed = Date.now() - start_time;
        const min_time = 1000;

        if (elapsed < min_time) {
          await new Promise((resolve) =>
            setTimeout(resolve, min_time - elapsed),
          );
        }
        if (response.code === "RATE_LIMIT_EXCEEDED" && response.resets_at) {
          const reset_time = new Date(response.resets_at).getTime();
          const minutes = Math.ceil((reset_time - Date.now()) / 60000);
          const time_str = minutes > 0 ? `${minutes}m` : t("errors.try_again");

          set_error(t("errors.ip_blocked", { time: time_str }));
        } else if (
          is_new_domain_only_rejection(response.server_code, candidates)
        ) {
          set_error(t("errors.invalid_credentials_new_domain"));
        } else if (response.server_code === "PENDING_EMAIL_VERIFICATION") {
          set_error(t("errors.pending_email_verification"));
          set_pending_verification_hash?.(user_hash);
          reset_resend_cooldown?.();
        } else if (response.server_code === "GUARD_REQUIRED") {
          if (signed_in_password !== password) set_password(signed_in_password);
        } else {
          set_error(response.error);
        }
        if (response.server_code === "INVALID_CREDENTIALS") {
          set_refused_field?.("both");
        }
        set_is_loading(false);
        set_captcha_token("");
        turnstile_ref.current?.reset();

        return;
      }

      if (!response.data) {
        await timing_safe_delay();
        set_error(t("errors.login_failed"));
        set_is_loading(false);
        set_captcha_token("");
        turnstile_ref.current?.reset();

        return;
      }

      if (is_totp_required_response(response.data)) {
        set_pending_login_token(response.data.pending_login_token);
        const methods = response.data.available_methods || ["totp"];

        set_available_2fa_methods(methods);
        set_active_2fa_method(
          initial_second_factor(methods, is_webauthn_supported()),
        );
        if (signed_in_password !== password) set_password(signed_in_password);
        set_totp_required(true);
        set_is_loading(false);

        return;
      }

      set_status(t("auth.decrypting_vault"));
      const vault = await decrypt_vault(
        response.data.encrypted_vault,
        response.data.vault_nonce,
        signed_in_password,
        undefined,
        true,
        server_reports_new_recovery(
          response.data.user_id,
          response.data.vault_recovered_write_count,
        ),
      );

      set_status(t("auth.getting_user_info"));
      let user_info_response: Awaited<ReturnType<typeof get_user_info>> | null =
        null;

      try {
        user_info_response = await Promise.race([
          get_user_info(),
          new Promise<null>((resolve) =>
            setTimeout(() => resolve(null), 10_000),
          ),
        ]);
      } catch (caught) {
        ignore_error(
          "pages/mobile/mobile_sign_in_handlers:handle_login",
          caught,
        );
      }

      const login_user_data = user_info_response?.data
        ? {
            id: response.data.user_id,
            username: response.data.username,
            email: response.data.email,
            display_name: user_info_response.data.display_name || undefined,
            profile_color: user_info_response.data.profile_color || undefined,
            profile_picture:
              user_info_response.data.profile_picture || undefined,
          }
        : {
            id: response.data.user_id,
            username: response.data.username,
            email: response.data.email,
          };

      set_status(t("auth.signing_in"));

      const login_timeout = <T>(promise: Promise<T>): Promise<T> =>
        Promise.race([
          promise,
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error("login_timeout")), 15_000),
          ),
        ]);

      if (is_adding_account) {
        const add_result = await login_timeout(
          add_account(
            login_user_data,
            vault,
            signed_in_password,
            response.data.encrypted_vault,
            response.data.vault_nonce,
            remember_me,
            response.data.vault_recovered_write_count,
          ),
        );

        if (!add_result.success) {
          set_error(add_result.error || t("errors.login_failed"));
          set_is_loading(false);
          set_captcha_token("");
          turnstile_ref.current?.reset();

          return;
        }
      } else {
        await login_timeout(
          login(
            login_user_data,
            vault,
            signed_in_password,
            response.data.encrypted_vault,
            response.data.vault_nonce,
            remember_me,
            response.data.vault_recovered_write_count,
          ),
        );
      }

      if (response.data.needs_prekey_replenishment) {
        check_and_replenish_prekeys();
      }

      navigate(consume_safe_next_path());
      setTimeout(() => emit_auth_ready(), 50);
    } catch (err) {
      if (err instanceof Error && err.message === "login_timeout") {
        navigate(consume_safe_next_path());
        setTimeout(() => emit_auth_ready(), 50);

        return;
      }
      const elapsed = Date.now() - start_time;
      const min_time = 1000;

      if (elapsed < min_time) {
        await new Promise((resolve) => setTimeout(resolve, min_time - elapsed));
      }
      const safety_key = login_safety_error_key(err);

      if (safety_key) {
        void api_client.clear_session_cookies();
        set_error(t(safety_key));
      } else if (is_crypto_module_load_error(err)) {
        set_error(t("errors.crypto_module_unavailable"));
      } else if (err instanceof Error && err.message.includes("decrypt")) {
        set_refused_field?.("password");
        set_error(t("errors.wrong_vault_password"));
      } else {
        set_error(user_facing_error(err, t("errors.login_failed")));
      }
      set_is_loading(false);
      set_captcha_token("");
      turnstile_ref.current?.reset();
    }
  };

  return {
    handle_cancel_add_account,
    handle_totp_cancel,
    handle_login,
  };
}

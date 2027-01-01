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
import { default_sign_in_domain } from "@/lib/sign_in_default_domain";
import type { SignInDomain } from "./mobile_sign_in_helpers";

import { useNavigate, useLocation } from "react-router-dom";
import { useState, useCallback, useEffect, useRef } from "react";

import { parse_prefill_identity } from "./mobile_sign_in_helpers";

import { use_auth } from "@/contexts/auth_context";
import { api_client } from "@/services/api/client";
import { use_i18n } from "@/lib/i18n/context";
import { useTheme } from "@/contexts/theme_context";
import { use_platform } from "@/hooks/use_platform";
import { decrypt_vault } from "@/services/crypto/key_manager";
import { server_reports_new_recovery } from "@/services/crypto/vault_generation";
import { get_user_info } from "@/services/api/auth";
import { resend_pending_verification } from "@/services/api/recovery_email";
import { check_and_replenish_prekeys } from "@/services/crypto/prekey_service";
import { type TurnstileWidgetRef } from "@/components/auth/turnstile_widget";
import { use_should_reduce_motion } from "@/provider";
import {
  get_totp_status,
  is_totp_required_response,
  TotpVerifyResponse,
} from "@/services/api/totp";
import { is_webauthn_supported } from "@/services/api/webauthn";
import { use_guard_sign_in_gate } from "@/components/guard/guard_sign_in_gate";
import { show_toast } from "@/components/toast/simple_toast";
import { emit_auth_ready } from "@/hooks/mail_events";
import { get_app_query_param } from "@/lib/hard_redirect";
import {
  sign_out_reason_key,
  use_sign_out_reason_change,
} from "@/hooks/use_sign_out_reason";
import {
  consume_safe_next_path,
  forget_signed_in_return_path,
  signed_in_return_path,
} from "@/pages/sign_in_helpers";
import { ignore_error } from "@/lib/ignore_error";
import { user_facing_error } from "@/utils/user_facing_error";
import { is_crypto_module_load_error } from "@/services/crypto/openpgp_loader";

export function use_mobile_sign_in() {
  const navigate = useNavigate();
  const location = useLocation();
  const { safe_area_insets } = use_platform();
  const {
    login,
    add_account,
    switch_to_account,
    is_adding_account,
    set_is_adding_account,
    is_authenticated,
    is_loading: auth_loading,
    current_account_id,
    accounts,
  } = use_auth();
  const { theme } = useTheme();
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const is_dark = theme === "dark";

  const [reauth_account_id] = useState(() => get_app_query_param("reauth"));
  const [previous_account_id] = useState(() => get_app_query_param("from"));

  const has_existing_session =
    !auth_loading &&
    is_authenticated &&
    !!current_account_id &&
    !is_adding_account &&
    !reauth_account_id;

  const preloaded = useRef(false);

  useEffect(() => {
    if (!reauth_account_id || auth_loading || is_adding_account) return;
    set_is_adding_account(true);
  }, [
    reauth_account_id,
    auth_loading,
    is_adding_account,
    set_is_adding_account,
  ]);

  useEffect(() => {
    document.title = `${t("auth.sign_in")} | ${t("common.aster_mail")}`;
  }, [t]);

  useEffect(() => {
    if (!preloaded.current) {
      preloaded.current = true;
      import("@/pages/mobile/mobile_register").catch((caught) =>
        ignore_error(
          "pages/mobile/use_mobile_sign_in:use_mobile_sign_in",
          caught,
        ),
      );
    }
  }, []);

  useEffect(() => forget_signed_in_return_path, []);

  useEffect(() => {
    if (has_existing_session) {
      navigate(signed_in_return_path(), { replace: true });
    } else if (!auth_loading && !current_account_id && !is_adding_account) {
      api_client.clear_session_cookies();
    }
  }, [
    has_existing_session,
    auth_loading,
    current_account_id,
    is_adding_account,
    navigate,
  ]);

  const [is_password_visible, set_is_password_visible] = useState(false);
  const [username, set_username] = useState(
    () => parse_prefill_identity().local,
  );
  const [password, set_password] = useState("");
  const [email_domain, set_email_domain] = useState<SignInDomain>(
    () => parse_prefill_identity().domain ?? default_sign_in_domain(),
  );
  const [is_domain_explicit, set_is_domain_explicit] = useState(
    () => parse_prefill_identity().domain !== null,
  );
  const [remember_me, set_remember_me] = useState(true);
  const [is_loading, set_is_loading] = useState(false);
  const [error, set_error] = useState(() => {
    const reason_key = sign_out_reason_key(get_app_query_param("reason"));

    return reason_key ? t(reason_key) : "";
  });

  use_sign_out_reason_change(location.search, set_error);
  const [status, set_status] = useState("");

  const [captcha_token, set_captcha_token] = useState("");
  const turnstile_ref = useRef<TurnstileWidgetRef>(null);

  const [totp_required, set_totp_required] = useState(false);
  const [pending_login_token, set_pending_login_token] = useState("");
  const [available_2fa_methods, set_available_2fa_methods] = useState<string[]>(
    [],
  );
  const [active_2fa_method, set_active_2fa_method] = useState<
    "totp" | "webauthn" | "backup" | "choose"
  >("totp");

  const handle_totp_success = useCallback(
    async (
      totp_response: TotpVerifyResponse,
      passphrase_override?: string | null,
    ) => {
      const effective_password = passphrase_override || password;

      set_is_loading(true);
      set_status(t("auth.decrypting_vault"));

      try {
        const vault = await decrypt_vault(
          totp_response.encrypted_vault,
          totp_response.vault_nonce,
          effective_password,
          undefined,
          true,
          server_reports_new_recovery(
            totp_response.user_id,
            totp_response.vault_recovered_write_count,
          ),
        );

        set_status(t("auth.getting_user_info"));
        let user_info_response: Awaited<
          ReturnType<typeof get_user_info>
        > | null = null;

        try {
          user_info_response = await Promise.race([
            get_user_info(),
            new Promise<null>((resolve) =>
              setTimeout(() => resolve(null), 10_000),
            ),
          ]);
        } catch (caught) {
          ignore_error(
            "pages/mobile/use_mobile_sign_in:use_mobile_sign_in",
            caught,
          );
        }

        const user_data = user_info_response?.data
          ? {
              id: totp_response.user_id,
              username: totp_response.username,
              email: totp_response.email,
              display_name: user_info_response.data.display_name || undefined,
              profile_color: user_info_response.data.profile_color || undefined,
              profile_picture:
                user_info_response.data.profile_picture || undefined,
            }
          : {
              id: totp_response.user_id,
              username: totp_response.username,
              email: totp_response.email,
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
              user_data,
              vault,
              effective_password,
              totp_response.encrypted_vault,
              totp_response.vault_nonce,
              remember_me,
              totp_response.vault_recovered_write_count,
            ),
          );

          if (!add_result.success) {
            set_error(add_result.error || t("errors.login_failed"));
            set_is_loading(false);
            set_totp_required(false);
            set_pending_login_token("");
            set_available_2fa_methods([]);
            set_active_2fa_method("totp");

            return;
          }
        } else {
          await login_timeout(
            login(
              user_data,
              vault,
              effective_password,
              totp_response.encrypted_vault,
              totp_response.vault_nonce,
              remember_me,
              totp_response.vault_recovered_write_count,
            ),
          );
        }

        if (totp_response.needs_prekey_replenishment) {
          check_and_replenish_prekeys();
        }

        if (active_2fa_method === "backup") {
          get_totp_status()
            .then((status_response) => {
              if (status_response.data) {
                show_toast(
                  t("auth.backup_codes_remaining_after_login", {
                    count: status_response.data.backup_codes_remaining,
                  }),
                  status_response.data.backup_codes_remaining <= 3
                    ? "error"
                    : "success",
                  5000,
                );
              }
            })
            .catch((caught) =>
              ignore_error(
                "pages/mobile/use_mobile_sign_in:login_timeout",
                caught,
              ),
            );
        }

        set_totp_required(false);
        set_pending_login_token("");
        set_available_2fa_methods([]);
        set_active_2fa_method("totp");
        navigate(consume_safe_next_path());
        setTimeout(() => emit_auth_ready(), 50);
      } catch (err) {
        if (err instanceof Error && err.message === "login_timeout") {
          set_totp_required(false);
          set_pending_login_token("");
          set_available_2fa_methods([]);
          set_active_2fa_method("totp");
          navigate(consume_safe_next_path());
          setTimeout(() => emit_auth_ready(), 50);

          return;
        }
        if (is_crypto_module_load_error(err)) {
          set_error(t("errors.crypto_module_unavailable"));
        } else if (err instanceof Error && err.message.includes("decrypt")) {
          set_error(t("errors.wrong_vault_password"));
        } else {
          set_error(user_facing_error(err, t("errors.login_failed")));
        }
        set_is_loading(false);
        set_totp_required(false);
        set_pending_login_token("");
        set_available_2fa_methods([]);
        set_active_2fa_method("totp");
      }
    },
    [
      password,
      is_adding_account,
      add_account,
      login,
      navigate,
      t,
      active_2fa_method,
      remember_me,
    ],
  );

  const guard_gate = use_guard_sign_in_gate();

  const handle_guard_complete = useCallback(
    async (data: Record<string, unknown>, passphrase: string | null) => {
      guard_gate.clear_guard();
      if (is_totp_required_response(data)) {
        set_pending_login_token(data.pending_login_token);
        const methods = data.available_methods || ["totp"];

        set_available_2fa_methods(methods);
        set_active_2fa_method(
          methods.includes("webauthn") && is_webauthn_supported()
            ? "webauthn"
            : "totp",
        );
        set_totp_required(true);
        set_is_loading(false);

        return;
      }
      await handle_totp_success(
        data as unknown as TotpVerifyResponse,
        passphrase,
      );
    },
    [guard_gate, handle_totp_success],
  );

  const [pending_verification_hash, set_pending_verification_hash] = useState<
    string | null
  >(null);
  const [resend_cooldown, set_resend_cooldown] = useState(0);
  const [is_resending, set_is_resending] = useState(false);
  const resend_cooldown_ref = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );

  const stop_resend_timer = useCallback(() => {
    if (resend_cooldown_ref.current) {
      clearInterval(resend_cooldown_ref.current);
      resend_cooldown_ref.current = null;
    }
  }, []);

  const reset_resend_cooldown = useCallback(() => {
    stop_resend_timer();
    set_resend_cooldown(0);
  }, [stop_resend_timer]);

  useEffect(() => stop_resend_timer, [stop_resend_timer]);

  const start_resend_cooldown = useCallback(() => {
    stop_resend_timer();
    set_resend_cooldown(60);
    resend_cooldown_ref.current = setInterval(() => {
      set_resend_cooldown((prev) => {
        if (prev <= 1) {
          stop_resend_timer();

          return 0;
        }

        return prev - 1;
      });
    }, 1000);
  }, [stop_resend_timer]);

  const handle_resend_pending = useCallback(async () => {
    if (!pending_verification_hash || resend_cooldown > 0 || is_resending) {
      return;
    }
    set_is_resending(true);
    const result = await resend_pending_verification(pending_verification_hash);

    set_is_resending(false);
    if (!result.data.success) {
      show_toast(t("common.something_went_wrong_try_again"), "error");

      return;
    }

    start_resend_cooldown();
  }, [
    pending_verification_hash,
    resend_cooldown,
    is_resending,
    start_resend_cooldown,
    t,
  ]);

  return {
    navigate,
    location,
    safe_area_insets,
    login,
    add_account,
    switch_to_account,
    is_adding_account,
    set_is_adding_account,
    is_authenticated,
    auth_loading,
    accounts,
    t,
    reduce_motion,
    is_dark,
    reauth_account_id,
    previous_account_id,
    has_existing_session,
    is_password_visible,
    set_is_password_visible,
    username,
    set_username,
    password,
    set_password,
    email_domain,
    set_email_domain,
    is_domain_explicit,
    set_is_domain_explicit,
    remember_me,
    set_remember_me,
    is_loading,
    set_is_loading,
    error,
    set_error,
    status,
    set_status,
    captcha_token,
    set_captcha_token,
    turnstile_ref,
    totp_required,
    set_totp_required,
    pending_login_token,
    set_pending_login_token,
    available_2fa_methods,
    set_available_2fa_methods,
    active_2fa_method,
    set_active_2fa_method,
    handle_totp_success,
    guard_gate,
    handle_guard_complete,
    pending_verification_hash,
    set_pending_verification_hash,
    resend_cooldown,
    reset_resend_cooldown,
    is_resending,
    handle_resend_pending,
  };
}

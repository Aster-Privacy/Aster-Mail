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
import { initial_second_factor } from "@/lib/initial_second_factor";
import { FullPageLoader } from "@/components/common/full_page_loader";
import { SectionSpinner } from "@/components/ui/section_spinner";
import type { TranslationKey } from "@/lib/i18n/types";

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Badge, Button, Checkbox } from "@aster/ui";

import {
  consume_safe_next_path,
  get_safe_next_path,
  page_transition,
  page_variants,
  type SignInDomain,
} from "./sign_in_helpers";
import { use_sign_in_page } from "./use_sign_in_page";

import {
  hash_email,
  decrypt_vault,
  base64_to_array,
} from "@/services/crypto/key_manager";
import { server_reports_new_recovery } from "@/services/crypto/vault_generation";
import { login_user, get_user_salt, get_user_info } from "@/services/api/auth";
import { check_and_replenish_prekeys } from "@/services/crypto/prekey_service";
import {
  sanitize_username,
  timing_safe_delay,
  clamp_password,
} from "@/services/sanitize";
import { try_password_forms } from "@/services/sign_in_password_forms";
import {
  create_sign_in_group,
  is_rate_limited_answer,
  order_sign_in_domains,
} from "@/services/sign_in_attempts";
import { EyeIcon, EyeSlashIcon } from "@/components/auth/auth_styles";
import {
  TurnstileWidget,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { is_totp_required_response } from "@/services/api/totp";
import { webauthn_flow } from "@/pages/sign_in/webauthn_flow";
import { totp_flow } from "@/pages/sign_in/totp_flow";
import { is_new_domain_only_rejection } from "@/pages/sign_in/new_domain_rejection";
import { password_recovery_flow } from "@/pages/sign_in/password_recovery_flow";
import { is_webauthn_supported } from "@/services/api/webauthn";
import { emit_auth_ready } from "@/hooks/mail_events";
import { is_sign_out_reason_message } from "@/hooks/use_sign_out_reason";
import { is_tauri, forget_device_account } from "@/native/desktop_device_auth";
import { declared_native_platform } from "@/services/api/client/helpers";
import {
  get_current_account_id,
  update_account_device_id,
} from "@/services/account_manager";
import {
  DesktopCodeSignIn,
  type DeviceSignInSession,
} from "@/components/common/desktop_code_sign_in";
import { ignore_error } from "@/lib/ignore_error";
import { set_post_switch_path } from "@/lib/post_switch_path";
import { GuardSignInPanel } from "@/components/guard/guard_sign_in_gate";
import { user_facing_error } from "@/utils/user_facing_error";
import { is_crypto_module_load_error } from "@/services/crypto/openpgp_loader";
import { login_safety_error_key } from "@/services/crypto/auth_salt_guard";
import { api_client } from "@/services/api/client";
import { same_address_ignoring_dots } from "@/utils/address_dots";
import { use_submit_when_ready } from "@/hooks/use_submit_when_ready";
import { SignInAppsRow } from "@/components/layout/sign_in_apps_row";
import {
  clear_pending_login_enrollment,
  derive_sign_in_proof,
} from "@/services/crypto/login_proof";
import { domain_copy_key } from "@/lib/domain_copy";
import {
  primary_address_domains,
  sign_in_menu_domains,
} from "@/lib/mail_domains";

const SIGN_IN_DOMAINS: readonly SignInDomain[] = primary_address_domains();

export default function SignInPage() {
  const username_input_ref = useRef<HTMLInputElement>(null);
  const {
    navigate,
    location,
    login,
    add_account,
    switch_to_account,
    is_adding_account,
    set_is_adding_account,
    is_authenticated,
    is_loading,
    auth_loading,
    accounts,
    t,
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
    set_is_loading,
    error,
    set_error,
    status,
    set_status,
    is_checkout_login,
    checkout_status,
    checkout_confirm_email,
    is_checkout_payment_pending,
    confirm_checkout_login,
    cancel_checkout_login,
    captcha_token,
    set_captcha_token,
    turnstile_ref,
    pending_verification_hash,
    set_pending_verification_hash,
    resend_cooldown,
    reset_resend_cooldown,
    is_resending,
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
    handle_resend_pending,
    hub_accounts,
    hub_signing_in_id,
    handle_hub_account,
  } = use_sign_in_page();

  const [refused_field, set_refused_field] = useState<
    "username" | "password" | "both" | null
  >(null);
  const refocus_password_ref = useRef(false);
  const is_field_refused = (field: "username" | "password") =>
    !!error && (refused_field === field || refused_field === "both");

  const clear_field_error = () => {
    if (
      !error ||
      (pending_verification_hash && refused_field === null) ||
      is_sign_out_reason_message(error, t)
    ) {
      return;
    }
    set_error("");
    set_refused_field(null);
  };

  useEffect(() => {
    if (is_loading || !refocus_password_ref.current) return;
    refocus_password_ref.current = false;

    const password_input =
      document.querySelector<HTMLInputElement>("#sign_in_password");

    password_input?.focus();
    password_input?.select();
  }, [is_loading]);

  const refuse_field = (
    field: "username" | "password",
    message: TranslationKey,
  ) => {
    set_refused_field(field);
    set_error(t(message));
    document.getElementById(`sign_in_${field}`)?.focus();
  };

  const login_ref = useRef<() => void>(() => undefined);
  const { is_waiting: is_login_waiting, submit: submit_login } =
    use_submit_when_ready({
      is_ready: !TURNSTILE_SITE_KEY || !!captcha_token,
      on_submit: () => login_ref.current(),
      on_timeout: () => set_error(t("auth.captcha_load_failed")),
    });

  if (auth_loading || has_existing_session) {
    return <FullPageLoader />;
  }

  if (is_checkout_login) {
    return (
      <div className="fixed inset-0 overflow-y-auto transition-colors duration-200 bg-surf-primary">
        <div className="min-h-full flex items-center justify-center px-4">
          <div className="flex flex-col items-center">
            <img
              alt="Aster"
              className="h-10 mb-8"
              decoding="async"
              draggable={false}
              src="/text_logo.png"
            />
            {checkout_confirm_email ? (
              <div className="w-full max-w-sm text-center">
                <h1 className="text-xl font-semibold text-txt-primary mb-2">
                  {t("auth.checkout_confirm_title")}
                </h1>
                <p className="text-sm text-txt-secondary mb-6 break-words">
                  {t(
                    is_checkout_payment_pending
                      ? "auth.checkout_confirm_description_crypto"
                      : "auth.checkout_confirm_description",
                    { email: checkout_confirm_email },
                  )}
                </p>
                <TurnstileWidget
                  ref={turnstile_ref}
                  on_expire={() => set_captcha_token("")}
                  on_verify={set_captcha_token}
                />
                <Button
                  className="w-full mt-4"
                  disabled={!!TURNSTILE_SITE_KEY && !captcha_token}
                  size="xl"
                  variant="depth"
                  onClick={confirm_checkout_login}
                >
                  {t("common.continue")}
                </Button>
                <Button
                  className="w-full mt-3"
                  size="xl"
                  variant="secondary"
                  onClick={cancel_checkout_login}
                >
                  {t("common.cancel")}
                </Button>
              </div>
            ) : (
              <>
                <Spinner className="mx-auto mb-4" size="lg" />
                <p className="text-sm text-txt-secondary">
                  {checkout_status || t("auth.signing_in")}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  const cancel_return_path = get_safe_next_path();
  const returns_to_link_device =
    cancel_return_path.replace(/^\/u\/\d+/, "").split(/[?#]/)[0] ===
    "/link-device";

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

  if (is_tauri()) {
    const desktop_adds_account =
      is_adding_account || !!reauth_account_id || accounts.length > 0;
    const desktop_can_cancel =
      is_adding_account && (is_authenticated || !!previous_account_id);

    const handle_desktop_signed_in = async (session: DeviceSignInSession) => {
      try {
        if (desktop_adds_account) {
          const add_result = await add_account(
            session.user,
            session.vault,
            session.passphrase,
            session.encrypted_vault,
            session.vault_nonce,
            true,
            session.vault_recovered_write_count,
          );

          if (!add_result.success) {
            throw new Error(add_result.error || t("errors.login_failed"));
          }
        } else {
          await login(
            session.user,
            session.vault,
            session.passphrase,
            session.encrypted_vault,
            session.vault_nonce,
            true,
            session.vault_recovered_write_count,
          );
        }
      } catch (err) {
        await forget_device_account(session.device_id).catch((caught) =>
          ignore_error("pages/sign_in:handle_desktop_signed_in", caught),
        );
        throw err;
      }

      await update_account_device_id(session.user.id, session.device_id).catch(
        (caught) =>
          ignore_error("pages/sign_in:handle_desktop_signed_in", caught),
      );
      setTimeout(() => emit_auth_ready(), 50);
      if (!desktop_adds_account) navigate(consume_safe_next_path());
    };

    return (
      <DesktopCodeSignIn
        account_email={
          accounts.find((account) => account.id === reauth_account_id)?.user
            ?.email
        }
        cancel_label={
          returns_to_link_device
            ? t("auth.back_to_link_device")
            : t("auth.back_to_inbox")
        }
        on_cancel={desktop_can_cancel ? handle_cancel_add_account : undefined}
        on_signed_in={handle_desktop_signed_in}
      />
    );
  }

  const handle_totp_cancel = () => {
    set_totp_required(false);
    set_pending_login_token("");
    set_available_2fa_methods([]);
    set_active_2fa_method("totp");
    set_password("");
    set_captcha_token("");
  };

  const handle_login = async () => {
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
    const known_domains = SIGN_IN_DOMAINS;
    const is_typed_domain_known = known_domains.some(
      (domain) => domain === typed_domain,
    );

    if (typed_domain && !is_typed_domain_known) {
      refuse_field(
        "username",
        domain_copy_key("errors.sign_in_domain_unsupported"),
      );

      return;
    }

    const domain_candidates: SignInDomain[] = is_typed_domain_known
      ? [typed_domain as SignInDomain]
      : is_domain_explicit
        ? [email_domain]
        : [
            email_domain,
            ...known_domains.filter((domain) => domain !== email_domain),
          ];

    if (!clean_username || clean_username.length > 40) {
      refuse_field("username", "errors.invalid_username");

      return;
    }

    if (!password || password.length < 1) {
      refuse_field("password", "errors.enter_password");

      return;
    }

    set_refused_field(null);
    set_error("");
    set_pending_verification_hash(null);

    let candidates = domain_candidates;

    if (is_adding_account) {
      const current_account_id = await get_current_account_id();
      const is_already_added = (candidate: SignInDomain) => {
        const normalized = `${clean_username}@${candidate}`.toLowerCase();
        const existing = accounts.find((a) =>
          same_address_ignoring_dots(a.user.email, normalized),
        );

        return (
          !!existing &&
          existing.id !== reauth_account_id &&
          existing.id !== current_account_id
        );
      };
      const remaining = candidates.filter(
        (candidate) => !is_already_added(candidate),
      );

      if (remaining.length === 0) {
        await timing_safe_delay();
        set_error(t("errors.account_already_added"));

        return;
      }
      candidates = remaining;
    }

    const device_accounts = [
      ...accounts.filter((a) => a.id === reauth_account_id),
      ...accounts.filter((a) => a.id !== reauth_account_id),
    ];

    candidates = order_sign_in_domains(clean_username, candidates, [
      ...device_accounts.map((a) => a.user.email),
      ...hub_accounts.map((a) => a.email),
    ]);

    const show_rate_limit = (resets_at: string | undefined) => {
      if (!resets_at) {
        set_error(t("errors.rate_limited"));

        return;
      }
      const reset_time = new Date(resets_at).getTime();
      const minutes = Math.ceil((reset_time - Date.now()) / 60000);
      const time_str = minutes > 0 ? `${minutes}m` : t("errors.try_again");

      set_error(t("errors.ip_blocked", { time: time_str }));
    };

    set_is_loading(true);
    set_status(t("auth.authenticating"));

    const start_time = Date.now();

    try {
      let email = "";
      let user_hash = "";
      let response: Awaited<ReturnType<typeof login_user>> | null = null;
      let attempt_token = captcha_token;
      let captcha_refresh_failed = false;
      let signed_in_password = password;
      const is_native_client = declared_native_platform() !== null;
      const sign_in_group = create_sign_in_group(
        is_native_client ? 1 : candidates.length,
      );

      for (const [index, candidate] of candidates.entries()) {
        if (index > 0 && TURNSTILE_SITE_KEY) {
          set_status(t("auth.authenticating"));
          attempt_token = (await turnstile_ref.current?.refresh()) || "";

          if (!attempt_token) {
            captcha_refresh_failed = true;
            break;
          }
        }
        email = `${clean_username}@${candidate}`;
        user_hash = await hash_email(email);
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
          if (is_rate_limited_answer(salt_response)) {
            show_rate_limit(salt_response.resets_at);
          } else {
            set_error(salt_response.error || t("errors.account_not_found"));
          }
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
              client_platform: import.meta.env.DEV ? "desktop" : undefined,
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

        const has_more = index < candidates.length - 1 && !is_native_client;
        const is_wrong_credentials =
          !!response.error && response.server_code === "INVALID_CREDENTIALS";

        if (!is_wrong_credentials || !has_more) {
          if (!response.error && candidate !== email_domain) {
            set_email_domain(candidate);
            set_is_domain_explicit(true);
          }
          break;
        }
      }

      if (captcha_refresh_failed) {
        const elapsed = Date.now() - start_time;
        const min_time = 1000;

        if (elapsed < min_time) {
          await new Promise((resolve) =>
            setTimeout(resolve, min_time - elapsed),
          );
        }
        set_error(t("auth.captcha_load_failed"));
        set_is_loading(false);
        set_captcha_token("");
        turnstile_ref.current?.reset();

        return;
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
        if (is_rate_limited_answer(response)) {
          show_rate_limit(response.resets_at);
        } else if (
          is_new_domain_only_rejection(response.server_code, candidates)
        ) {
          set_error(t("errors.invalid_credentials_new_domain"));
        } else if (
          is_native_client &&
          response.server_code === "INVALID_CREDENTIALS"
        ) {
          set_error(t("errors.invalid_credentials"));
        } else if (response.server_code === "PENDING_EMAIL_VERIFICATION") {
          set_error(t("errors.pending_email_verification"));
          set_pending_verification_hash(user_hash);
          reset_resend_cooldown();
        } else if (response.server_code === "GUARD_REQUIRED") {
          if (signed_in_password !== password) set_password(signed_in_password);
        } else {
          set_error(response.error);
        }
        if (response.server_code === "INVALID_CREDENTIALS") {
          set_refused_field("both");
          refocus_password_ref.current = true;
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
        ignore_error("pages/sign_in:handle_login", caught);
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

      const login_timeout = <T,>(promise: Promise<T>): Promise<T> =>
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
        set_refused_field("password");
        set_error(t("errors.wrong_vault_password"));
      } else {
        set_error(user_facing_error(err, t("errors.login_failed")));
      }
      set_is_loading(false);
      set_captcha_token("");
      turnstile_ref.current?.reset();
    }
  };

  login_ref.current = () => void handle_login();

  if (guard_gate.guard_start && !is_loading) {
    return (
      <div className="fixed inset-0 overflow-y-auto transition-colors duration-200 bg-surf-primary">
        <div className="flex min-h-full items-center justify-center px-4 py-8">
          <GuardSignInPanel
            start={guard_gate.guard_start}
            on_back={guard_gate.clear_guard}
            on_complete={handle_guard_complete}
          />
        </div>
      </div>
    );
  }

  if (totp_required) {
    return (
      <div className="fixed inset-0 overflow-y-auto transition-colors duration-200 bg-surf-primary">
        <div className="flex min-h-full items-center justify-center px-4 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active_2fa_method}
              animate="animate"
              className="flex flex-col items-center w-full max-w-sm"
              exit="exit"
              initial="initial"
              transition={page_transition}
              variants={page_variants}
            >
              {is_loading ? (
                <div className="text-center">
                  <Spinner className="mx-auto mb-4" size="lg" />
                  <p className="text-sm text-txt-secondary">{status}</p>
                </div>
              ) : active_2fa_method === "backup" ? (
                password_recovery_flow({
                  pending_login_token,
                  available_2fa_methods,
                  on_success: handle_totp_success,
                  on_cancel: handle_totp_cancel,
                  on_reset_with_recovery_code: () =>
                    navigate("/forgot-password"),
                  set_active_2fa_method,
                  remember_me,
                })
              ) : active_2fa_method === "webauthn" ? (
                webauthn_flow({
                  pending_login_token,
                  available_2fa_methods,
                  on_success: handle_totp_success,
                  on_cancel: handle_totp_cancel,
                  set_active_2fa_method,
                  remember_me,
                })
              ) : (
                totp_flow({
                  pending_login_token,
                  on_success: handle_totp_success,
                  on_cancel: handle_totp_cancel,
                  set_active_2fa_method,
                  available_2fa_methods,
                  remember_me,
                })
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-y-auto transition-colors duration-200 bg-surf-primary">
      <div className="flex min-h-full items-center justify-center px-5 py-10 sm:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key="signin"
            animate="animate"
            className="flex w-full max-w-[400px] flex-col items-start px-4 text-start"
            exit="exit"
            initial="initial"
            transition={page_transition}
            variants={page_variants}
          >
            {is_adding_account &&
              (is_authenticated || !!previous_account_id) && (
                <button
                  className="flex items-center gap-1 text-sm mb-6 transition-colors hover:opacity-80 text-txt-tertiary"
                  onClick={handle_cancel_add_account}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M15 19l-7-7 7-7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {returns_to_link_device
                    ? t("auth.back_to_link_device")
                    : t("auth.back_to_inbox")}
                </button>
              )}

            <img
              alt="Aster"
              className="h-10 select-none self-center"
              decoding="async"
              draggable={false}
              src="/text_logo.png"
            />

            <h1 className="mt-5 w-full text-center text-base font-semibold text-txt-primary">
              {t("auth.sign_in_to_aster")}
            </h1>
            <p
              className={`mt-1.5 w-full text-center text-sm leading-relaxed ${error ? "" : "text-txt-tertiary"}`}
              role={error ? "alert" : undefined}
              style={error ? { color: "var(--color-danger)" } : undefined}
            >
              {error || t("auth.enter_credentials")}
            </p>

            {(() => {
              const academic = new URLSearchParams(window.location.search).get(
                "academic",
              );

              if (academic !== "verified" && academic !== "failed") return null;
              const is_ok = academic === "verified";

              return (
                <div
                  className="w-full mt-4 px-4 py-3 rounded-lg text-sm flex items-center gap-2.5"
                  style={{
                    backgroundColor: is_ok
                      ? "rgba(34,197,94,0.12)"
                      : "rgba(245,158,11,0.12)",
                    color: is_ok ? "#16a34a" : "#b45309",
                  }}
                >
                  <svg
                    className="w-5 h-5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d={
                        is_ok
                          ? "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                          : "M12 9v3.75m0 3.75h.008M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      }
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-start leading-snug">
                    {t(
                      is_ok
                        ? "auth.academic_verified_signin_note"
                        : "auth.academic_failed_signin_note",
                    )}
                  </span>
                </div>
              );
            })()}

            <AnimatePresence>
              {pending_verification_hash && (
                <motion.div
                  animate={{ opacity: 1 }}
                  className="w-full mt-3"
                  exit={{ opacity: 0 }}
                  initial={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <button
                    className="w-full text-sm py-2 px-4 rounded-lg border transition-colors disabled:opacity-50 text-txt-secondary border-border-primary hover:bg-surf-secondary"
                    disabled={resend_cooldown > 0 || is_resending}
                    type="button"
                    onClick={handle_resend_pending}
                  >
                    {resend_cooldown > 0 ? (
                      t("auth.resend_in_seconds", {
                        seconds: resend_cooldown,
                      })
                    ) : is_resending ? (
                      <SectionSpinner className="py-0" />
                    ) : (
                      t("auth.resend_verification_email")
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {hub_accounts.length > 0 && (
              <div className="w-full mt-6">
                <p
                  className="mb-2 text-start text-[12px] font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t("auth.link_device_choose_account")}
                </p>
                <div className="flex flex-col gap-1.5">
                  {hub_accounts.map((acc) => {
                    const acc_name =
                      acc.display_name || acc.email.split("@")[0];

                    return (
                      <button
                        key={acc.id}
                        className="account_menu_row group relative w-full h-[60px] flex-shrink-0 px-3.5 flex items-center gap-3.5 rounded-xl"
                        disabled={hub_signing_in_id !== null || is_loading}
                        type="button"
                        onClick={() => {
                          set_refused_field(null);
                          handle_hub_account(acc);
                        }}
                      >
                        <span className="inline-flex leading-none flex-shrink-0">
                          <ProfileAvatar
                            email={acc.email}
                            image_url={acc.profile_picture ?? undefined}
                            name={acc_name}
                            profile_color={acc.profile_color ?? undefined}
                            size="sm"
                          />
                        </span>
                        <div className="flex flex-col min-w-0 flex-1 gap-0.5 text-start">
                          <span
                            className="text-[13px] font-medium leading-tight truncate"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {acc_name}
                          </span>
                          <span
                            className="text-[11px] leading-tight truncate"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {acc.email}
                          </span>
                        </div>
                        {!acc.linkable ? (
                          <Badge className="flex-shrink-0" color="gray">
                            {t("auth.hub_account_password_required")}
                          </Badge>
                        ) : null}
                        {hub_signing_in_id === acc.id && <ButtonSpinner />}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-3 mt-5">
                  <span className="h-0 flex-1 border-t border-border-primary" />
                  <span className="text-xs text-txt-tertiary">
                    {t("auth.hub_accounts_or_password")}
                  </span>
                  <span className="h-0 flex-1 border-t border-border-primary" />
                </div>
              </div>
            )}

            <form
              className="contents"
              onSubmit={(e) => {
                e.preventDefault();
                if (is_loading) {
                  return;
                }
                if (!username.trim() || !password) {
                  handle_login();
                } else {
                  submit_login();
                }
              }}
            >
              <div className="mt-5 w-full space-y-4">
                <div>
                  <label
                    className="block text-sm font-medium mb-2 text-txt-primary"
                    htmlFor="sign_in_username"
                  >
                    {t("auth.email")}
                  </label>
                  <div className="relative w-full">
                    <Input
                      ref={username_input_ref}
                      // eslint-disable-next-line jsx-a11y/no-autofocus
                      autoFocus
                      autoCapitalize="none"
                      autoComplete="username"
                      autoCorrect="off"
                      className="notranslate pe-32"
                      disabled={is_loading}
                      id="sign_in_username"
                      inputMode="email"
                      maxLength={55}
                      name="username"
                      placeholder={t("common.yourname_placeholder")}
                      spellCheck={false}
                      status={
                        is_field_refused("username") ? "error" : "default"
                      }
                      translate="no"
                      type="text"
                      value={username}
                      onChange={(e) => {
                        clear_field_error();

                        const raw = e.target.value;
                        const at_index = raw.indexOf("@");

                        if (at_index !== -1) {
                          const local = sanitize_username(
                            raw.substring(0, at_index),
                          );
                          const domain_part = raw
                            .substring(at_index + 1)
                            .toLowerCase()
                            .replace(/[^a-z0-9.-]/g, "");
                          const matched = SIGN_IN_DOMAINS.find(
                            (domain) =>
                              domain_part === domain ||
                              domain_part.endsWith(`.${domain}`),
                          );

                          if (matched) {
                            set_email_domain(matched);
                            set_is_domain_explicit(true);
                            set_username(local);
                          } else {
                            set_username(`${local}@${domain_part}`);
                          }
                        } else {
                          set_username(sanitize_username(raw));
                        }
                      }}
                    />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          aria-label={t("auth.switch_domain")}
                          className="notranslate absolute end-2 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-[var(--aster-radius-item)] px-1.5 py-1 text-sm text-txt-secondary transition-colors hover:bg-[var(--aster-hover)] hover:text-txt-primary"
                          disabled={is_loading}
                          tabIndex={-1}
                          translate="no"
                          type="button"
                        >
                          @{email_domain}
                          <svg
                            className="h-3.5 w-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-44"
                        onCloseAutoFocus={(event) => {
                          event.preventDefault();
                          username_input_ref.current?.focus();
                        }}
                      >
                        {sign_in_menu_domains().map((domain) => (
                          <DropdownMenuItem
                            key={domain}
                            className="notranslate"
                            translate="no"
                            onClick={() => {
                              set_email_domain(domain);
                              set_is_domain_explicit(true);
                            }}
                          >
                            @{domain}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <p className="mt-2 text-xs text-txt-tertiary">
                    {t("auth.sign_in_domain_hint")}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      className="text-sm font-medium text-txt-primary"
                      htmlFor="sign_in_password"
                    >
                      {t("auth.password")}
                    </label>
                    <Link
                      className="text-xs text-txt-tertiary underline-offset-4 hover:underline focus-visible:underline"
                      state={{ email_domain, username }}
                      to="/forgot-password"
                    >
                      {t("auth.forgot_password")}
                    </Link>
                  </div>
                  <div className="relative">
                    <Input
                      autoComplete="current-password"
                      className="pe-11"
                      disabled={is_loading}
                      id="sign_in_password"
                      maxLength={128}
                      name="password"
                      placeholder={t("auth.enter_password_placeholder")}
                      status={
                        is_field_refused("password") ? "error" : "default"
                      }
                      type={is_password_visible ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        clear_field_error();
                        set_password(clamp_password(e.target.value));
                      }}
                    />
                    <button
                      aria-label={
                        is_password_visible
                          ? t("settings.hide_password_toggle")
                          : t("settings.show_password_toggle")
                      }
                      className="absolute end-2 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded"
                      type="button"
                      onClick={() =>
                        set_is_password_visible(!is_password_visible)
                      }
                    >
                      {is_password_visible ? <EyeSlashIcon /> : <EyeIcon />}
                    </button>
                  </div>
                </div>

                <Checkbox
                  checked={remember_me}
                  disabled={is_loading}
                  label={t("auth.keep_signed_in")}
                  onChange={() => set_remember_me(!remember_me)}
                />
              </div>

              <TurnstileWidget
                ref={turnstile_ref}
                on_expire={() => set_captcha_token("")}
                on_verify={set_captcha_token}
              />

              <Button
                className="w-full mt-6"
                disabled={is_loading || is_login_waiting}
                is_loading={is_loading || is_login_waiting}
                size="xl"
                type="submit"
                variant="depth"
              >
                {t("auth.sign_in")}
              </Button>
            </form>

            <p className="mt-5 w-full text-center text-sm text-txt-tertiary">
              {t("auth.dont_have_account")}{" "}
              <button
                className="font-medium text-[var(--accent-text)] hover:underline disabled:opacity-50"
                disabled={is_loading}
                type="button"
                onClick={() => navigate("/register" + location.search)}
              >
                {t("auth.create_account")}
              </button>
            </p>

            {!is_adding_account && <SignInAppsRow />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

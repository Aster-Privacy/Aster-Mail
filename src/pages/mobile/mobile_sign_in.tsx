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
import { useState } from "react";
import { Button, Checkbox } from "@aster/ui";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDownIcon, ChevronLeftIcon } from "@heroicons/react/20/solid";

import {
  build_mobile_sign_in_handlers,
  type RefusedField,
} from "./mobile_sign_in_handlers";
import { use_mobile_sign_in } from "./use_mobile_sign_in";

import { FullPageLoader } from "@/components/common/full_page_loader";
import { sanitize_username, clamp_password } from "@/services/sanitize";
import { EyeIcon, EyeSlashIcon } from "@/components/auth/auth_styles";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import {
  TurnstileWidget,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import { is_sign_out_reason_message } from "@/hooks/use_sign_out_reason";
import { get_safe_next_path } from "@/pages/sign_in_helpers";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { TotpVerification } from "@/components/auth/totp_verification";
import { BackupCodeInput } from "@/components/auth/backup_code_input";
import { WebauthnVerification } from "@/components/auth/webauthn_verification";
import { GuardSignInPanel } from "@/components/guard/guard_sign_in_gate";
import {
  stagger_container,
  fade_up_item,
  DEPTH_INPUT_WRAPPER_CLASS,
  BACK_BUTTON_CLASS,
  LABEL_CLASS,
  INNER_INPUT_CLASS,
} from "@/components/auth/mobile_auth_motion";
import { sign_in_menu_domains } from "@/lib/mail_domains";

const MOBILE_SIGN_IN_DOMAINS = sign_in_menu_domains();

export default function MobileSignInPage() {
  const {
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
  } = use_mobile_sign_in();

  const [refused_field, set_refused_field] = useState<RefusedField>(null);

  if (auth_loading || has_existing_session) {
    return <FullPageLoader />;
  }

  const is_field_refused = (field: "username" | "password") =>
    !!error && (refused_field === field || refused_field === "both");

  const clear_field_error = () => {
    if (
      !error ||
      pending_verification_hash ||
      is_sign_out_reason_message(error, t)
    ) {
      return;
    }
    set_error("");
    set_refused_field(null);
  };

  const returns_to_link_device =
    get_safe_next_path()
      .replace(/^\/u\/\d+/, "")
      .split(/[?#]/)[0] === "/link-device";

  const { handle_cancel_add_account, handle_totp_cancel, handle_login } =
    build_mobile_sign_in_handlers({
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
      error,
      set_error,
      set_status,
      captcha_token,
      set_captcha_token,
      turnstile_ref,
      set_totp_required,
      pending_login_token,
      set_pending_login_token,
      set_available_2fa_methods,
      set_active_2fa_method,
      guard_gate,
      set_refused_field,
      set_pending_verification_hash,
      reset_resend_cooldown,
    });

  if (guard_gate.guard_start && !is_loading) {
    return (
      <div
        className="flex h-[100dvh] flex-col overflow-y-auto bg-[var(--bg-primary)]"
        style={{
          paddingTop: safe_area_insets.top,
          paddingBottom: safe_area_insets.bottom,
        }}
      >
        <div className="flex flex-1 items-center justify-center px-6 py-8">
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
      <div
        className="flex h-[100dvh] flex-col bg-[var(--bg-primary)]"
        style={{
          paddingTop: safe_area_insets.top,
          paddingBottom: safe_area_insets.bottom,
        }}
      >
        <div className="shrink-0 px-6 pt-4 pb-2">
          <motion.button
            className="flex items-center justify-center text-[var(--text-secondary)]"
            type="button"
            whileTap={{ opacity: 0.7 }}
            onClick={handle_totp_cancel}
          >
            <svg
              className="h-5 w-5"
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
          </motion.button>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-6">
          <AnimatePresence mode="wait">
            {is_loading ? (
              <div className="flex flex-col items-center gap-4 text-center">
                <Spinner
                  className="h-8 w-8 text-[var(--mobile-accent)]"
                  size="lg"
                />
                <p className="text-sm text-[var(--text-secondary)]">{status}</p>
              </div>
            ) : active_2fa_method === "backup" ? (
              <BackupCodeInput
                has_backup_codes={available_2fa_methods.includes("totp")}
                on_cancel={handle_totp_cancel}
                on_reset_with_recovery_code={() => navigate("/forgot-password")}
                on_success={handle_totp_success}
                on_use_authenticator={() =>
                  set_active_2fa_method(
                    available_2fa_methods.includes("totp")
                      ? "totp"
                      : "webauthn",
                  )
                }
                pending_login_token={pending_login_token}
                remember_me={remember_me}
              />
            ) : active_2fa_method === "webauthn" ? (
              <WebauthnVerification
                on_cancel={handle_totp_cancel}
                on_success={handle_totp_success}
                on_use_other_method={() =>
                  set_active_2fa_method(
                    available_2fa_methods.includes("totp") ? "totp" : "backup",
                  )
                }
                pending_login_token={pending_login_token}
                remember_me={remember_me}
              />
            ) : (
              <TotpVerification
                on_cancel={handle_totp_cancel}
                on_success={handle_totp_success}
                on_use_backup_code={() => set_active_2fa_method("backup")}
                on_use_passkey={
                  available_2fa_methods.includes("webauthn")
                    ? () => set_active_2fa_method("webauthn")
                    : undefined
                }
                pending_login_token={pending_login_token}
                remember_me={remember_me}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="flex h-[100dvh] flex-col bg-[var(--bg-primary)]"
      initial={reduce_motion ? false : { opacity: 0 }}
      style={{
        paddingTop: safe_area_insets.top,
        paddingBottom: safe_area_insets.bottom,
      }}
      transition={{ duration: reduce_motion ? 0 : 0.2 }}
    >
      <AnimatePresence>
        {is_loading && (
          <motion.div
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[var(--bg-primary)]"
            exit={reduce_motion ? undefined : { opacity: 0 }}
            initial={reduce_motion ? false : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Spinner
              className="h-8 w-8 text-[var(--mobile-accent)]"
              size="lg"
            />
            <p className="text-sm text-[var(--text-secondary)]">{status}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex-1 overflow-y-auto px-5">
        <div className="flex min-h-full flex-col justify-center py-8">
          {is_adding_account && (is_authenticated || !!previous_account_id) ? (
            <motion.div
              animate={{ opacity: 1 }}
              className="absolute start-5 top-5"
              initial={reduce_motion ? false : { opacity: 0 }}
            >
              <button
                className="flex items-center gap-1 text-sm text-[var(--text-tertiary)]"
                type="button"
                onClick={handle_cancel_add_account}
              >
                <svg
                  className="h-4 w-4"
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
            </motion.div>
          ) : (
            <motion.div
              animate={{ opacity: 1 }}
              className="absolute start-5 top-2"
              initial={reduce_motion ? false : { opacity: 0 }}
            >
              <motion.button
                className={BACK_BUTTON_CLASS}
                type="button"
                whileTap={{ opacity: 0.7 }}
                onClick={() => navigate("/welcome")}
              >
                <ChevronLeftIcon className="h-5 w-5 rtl:-scale-x-100" />
              </motion.button>
            </motion.div>
          )}

          <motion.div
            animate="animate"
            initial={reduce_motion ? false : "initial"}
            variants={reduce_motion ? undefined : stagger_container}
          >
            <motion.div
              className="flex flex-col items-center text-center"
              variants={reduce_motion ? undefined : fade_up_item}
            >
              <img
                alt="Aster"
                className="h-10 select-none"
                decoding="async"
                draggable={false}
                src="/text_logo.png"
              />
              <h1 className="mt-5 text-base font-semibold text-[var(--text-primary)]">
                {t("auth.sign_in_to_aster")}
              </h1>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${error ? "" : "text-[var(--text-tertiary)]"}`}
                role={error ? "alert" : undefined}
                style={error ? { color: "var(--color-danger)" } : undefined}
              >
                {error || t("auth.enter_credentials")}
              </p>
              {pending_verification_hash && (
                <Button
                  className="mt-4 !h-11 w-full"
                  disabled={resend_cooldown > 0 || is_resending}
                  is_loading={is_resending}
                  type="button"
                  variant="secondary"
                  onClick={handle_resend_pending}
                >
                  {resend_cooldown > 0
                    ? t("auth.resend_in_seconds", { seconds: resend_cooldown })
                    : t("auth.resend_verification_email")}
                </Button>
              )}
            </motion.div>

            <motion.div
              className="mt-6"
              variants={reduce_motion ? undefined : fade_up_item}
            >
              <label className={LABEL_CLASS} htmlFor="sign_in_username">
                {t("auth.email")}
              </label>
              <div className={DEPTH_INPUT_WRAPPER_CLASS}>
                <Input
                  autoCapitalize="none"
                  autoComplete="username"
                  autoCorrect="off"
                  className={`notranslate ${INNER_INPUT_CLASS}`}
                  disabled={is_loading}
                  id="sign_in_username"
                  inputMode="email"
                  maxLength={55}
                  name="username"
                  placeholder={t("common.yourname_placeholder")}
                  spellCheck={false}
                  status={is_field_refused("username") ? "error" : "default"}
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
                        .toLowerCase();
                      const matched = MOBILE_SIGN_IN_DOMAINS.find(
                        (candidate) =>
                          domain_part === candidate ||
                          domain_part.endsWith(`.${candidate}`),
                      );

                      if (matched) {
                        set_email_domain(matched);
                        set_is_domain_explicit(true);
                        set_username(local);
                      } else {
                        set_username(
                          `${local}@${domain_part.replace(/[^a-z0-9.-]/g, "")}`,
                        );
                      }
                    } else {
                      set_username(sanitize_username(raw));
                    }
                  }}
                  onKeyDown={(e) =>
                    e["key"] === "Enter" && !is_loading && handle_login()
                  }
                />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      aria-label={t("auth.switch_domain")}
                      className="notranslate me-2 inline-flex min-h-[44px] shrink-0 items-center gap-1 px-1.5 text-[15px] text-[var(--text-secondary)]"
                      disabled={is_loading}
                      translate="no"
                      type="button"
                    >
                      @{email_domain}
                      <ChevronDownIcon className="h-4 w-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    {MOBILE_SIGN_IN_DOMAINS.map((domain) => (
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
              <p className="mt-2 text-xs text-[var(--text-tertiary)]">
                {t("auth.sign_in_domain_hint")}
              </p>
            </motion.div>

            <motion.div
              className="mt-4"
              variants={reduce_motion ? undefined : fade_up_item}
            >
              <div className="mb-2 flex items-center justify-between">
                <label
                  className="text-sm font-medium text-[var(--text-primary)]"
                  htmlFor="sign_in_password"
                >
                  {t("auth.password")}
                </label>
                <Link
                  className="py-1 text-sm text-[var(--text-tertiary)] underline-offset-4 hover:underline focus-visible:underline active:underline"
                  state={{ email_domain, username }}
                  to="/forgot-password"
                >
                  {t("auth.forgot_password")}
                </Link>
              </div>
              <div className={DEPTH_INPUT_WRAPPER_CLASS}>
                <Input
                  autoComplete="current-password"
                  className={INNER_INPUT_CLASS}
                  disabled={is_loading}
                  id="sign_in_password"
                  maxLength={128}
                  name="password"
                  placeholder={t("auth.enter_password_placeholder")}
                  status={is_field_refused("password") ? "error" : "default"}
                  type={is_password_visible ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    clear_field_error();
                    set_password(clamp_password(e.target.value));
                  }}
                  onKeyDown={(e) =>
                    e["key"] === "Enter" && !is_loading && handle_login()
                  }
                />
                <button
                  aria-label={
                    is_password_visible
                      ? t("settings.hide_password_toggle")
                      : t("settings.show_password_toggle")
                  }
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center focus:outline-none"
                  type="button"
                  onClick={() => set_is_password_visible(!is_password_visible)}
                >
                  {is_password_visible ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              </div>
            </motion.div>

            <motion.div
              className="mt-4"
              variants={reduce_motion ? undefined : fade_up_item}
            >
              <div className="flex items-center">
                <Checkbox
                  checked={remember_me}
                  disabled={is_loading}
                  label={t("auth.keep_signed_in")}
                  onChange={() => set_remember_me(!remember_me)}
                />
              </div>
            </motion.div>

            <motion.div
              className="mt-6"
              variants={reduce_motion ? undefined : fade_up_item}
            >
              <TurnstileWidget
                ref={turnstile_ref}
                class_name="flex justify-center"
                on_expire={() => set_captcha_token("")}
                on_verify={set_captcha_token}
              />
            </motion.div>

            <motion.div
              className="mt-4"
              variants={reduce_motion ? undefined : fade_up_item}
            >
              <Button
                className="!h-11 w-full"
                variant="depth"
                disabled={
                  is_loading || (!!TURNSTILE_SITE_KEY && !captcha_token)
                }
                onClick={handle_login}
              >
                {t("auth.sign_in")}
              </Button>
            </motion.div>

            <motion.p
              className="mt-5 text-center text-sm text-[var(--text-tertiary)]"
              variants={reduce_motion ? undefined : fade_up_item}
            >
              {t("auth.dont_have_account")}{" "}
              <button
                className="py-2 font-medium text-[var(--accent-text)] disabled:opacity-50"
                disabled={is_loading}
                type="button"
                onClick={() => navigate("/register" + location.search)}
              >
                {t("auth.create_account")}
              </button>
            </motion.p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

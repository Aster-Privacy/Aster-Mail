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
import { default_sign_in_domain } from "@/lib/sign_in_default_domain";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useCallback, useEffect, useMemo, useRef } from "react";

import {
  SignInDomain,
  decrypt_checkout_password,
  decrypt_with_prf,
  consume_safe_next_path,
  forget_signed_in_return_path,
  get_safe_next_path,
  parse_prefill_identity,
  signed_in_return_path,
} from "./sign_in_helpers";

import { use_auth } from "@/contexts/auth_context";
import { api_client } from "@/services/api/client";
import { use_i18n } from "@/lib/i18n/context";
import { useTheme } from "@/contexts/theme_context";
import {
  hash_email,
  decrypt_vault,
  base64_to_array,
} from "@/services/crypto/key_manager";
import { server_reports_new_recovery } from "@/services/crypto/vault_generation";
import {
  login_user,
  get_user_salt,
  get_user_info,
  redeem_checkout_handoff,
  CHECKOUT_HANDOFF_ERROR,
} from "@/services/api/auth";
import { resend_pending_verification } from "@/services/api/recovery_email";
import { check_and_replenish_prekeys } from "@/services/crypto/prekey_service";
import { type TurnstileWidgetRef } from "@/components/auth/turnstile_widget";
import {
  get_totp_status,
  is_totp_required_response,
  TotpVerifyResponse,
} from "@/services/api/totp";
import { is_webauthn_supported } from "@/services/api/webauthn";
import { get_session_passphrase } from "@/contexts/auth/session_passphrase";
import { emit_auth_ready } from "@/hooks/mail_events";
import { show_toast } from "@/components/toast/simple_toast";
import { hard_redirect, get_app_query_param } from "@/lib/hard_redirect";
import {
  sign_out_reason_key,
  use_sign_out_reason_change,
} from "@/hooks/use_sign_out_reason";
import { ignore_error } from "@/lib/ignore_error";
import { safe_session_get, safe_session_set } from "@/lib/safe_storage";
import {
  type hub_account,
  on_hub_accounts_changed,
  read_hub_accounts,
  uses_account_hub,
} from "@/services/account_hub_link";
import { sign_in_with_hub_account } from "@/services/hub_linked_login";
import { is_tauri } from "@/native/desktop_device_auth";
import { user_facing_error } from "@/utils/user_facing_error";
import { login_safety_error_key } from "@/services/crypto/auth_salt_guard";
import { use_guard_sign_in_gate } from "@/components/guard/guard_sign_in_gate";
import {
  is_crypto_module_load_error,
  preload_openpgp,
} from "@/services/crypto/openpgp_loader";
import { preload_when_idle } from "@/utils/lazy_with_retry";
import {
  clear_pending_login_enrollment,
  derive_sign_in_proof,
} from "@/services/crypto/login_proof";
import { is_account_domain } from "@/lib/mail_domains";

const HUB_AUTO_SIGN_IN_KEY = "aster_hub_auto_sign_in_attempted";

type device_login_detail = {
  login_response: {
    user_id: string;
    username: string;
    email: string;
    encrypted_vault: string;
    vault_nonce: string;
    vault_recovered_write_count?: number;
  };
  passphrase: string | null;
};

const CHECKOUT_DOMAINS = ["astermail.org", "aster.cx", "aster.me"];

function scrub_checkout_secrets(): void {
  const clean_url = new URL(window.location.href);

  clean_url.searchParams.delete("ep");
  clean_url.searchParams.delete("en");
  clean_url.searchParams.delete("h");
  clean_url.hash = "";
  window.history.replaceState({}, "", clean_url.toString());
}

function scrub_checkout_params(): void {
  const clean_url = new URL(window.location.href);

  clean_url.searchParams.delete("checkout");
  clean_url.searchParams.delete("ep");
  clean_url.searchParams.delete("en");
  clean_url.searchParams.delete("h");
  clean_url.searchParams.delete("u");
  clean_url.searchParams.delete("plan");
  clean_url.searchParams.delete("billing");
  clean_url.hash = "";
  window.history.replaceState({}, "", clean_url.toString());
}

export function use_sign_in_page() {
  const navigate = useNavigate();
  const location = useLocation();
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
  const checkout_started = useRef(false);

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
  const [is_checkout_login, set_is_checkout_login] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash;

    return (
      params.get("checkout") === "success" &&
      (!!params.get("h") || (!!params.get("ep") && !!params.get("en"))) &&
      !!params.get("u") &&
      hash.includes("tk=")
    );
  });
  const [checkout_status, set_checkout_status] = useState("");
  const [checkout_confirm_email, set_checkout_confirm_email] = useState<
    string | null
  >(null);
  const [is_checkout_payment_pending, set_is_checkout_payment_pending] =
    useState(false);
  const checkout_runner = useRef<
    ((checkout_captcha_token?: string) => Promise<void>) | null
  >(null);
  const [hub_account_list, set_hub_account_list] = useState<hub_account[]>([]);
  const [hub_signing_in_id, set_hub_signing_in_id] = useState<string | null>(
    null,
  );
  const hub_auto_started = useRef(false);
  const hub_enabled = !is_tauri() && uses_account_hub();

  const process_device_login = useCallback(
    async (detail: device_login_detail): Promise<string | null> => {
      if (!detail.passphrase) return "";

      try {
        const vault = await decrypt_vault(
          detail.login_response.encrypted_vault,
          detail.login_response.vault_nonce,
          detail.passphrase,
          undefined,
          true,
          server_reports_new_recovery(
            detail.login_response.user_id,
            detail.login_response.vault_recovered_write_count,
          ),
        );
        const user_info_response = await get_user_info();
        const user_data = user_info_response.data
          ? {
              id: detail.login_response.user_id,
              username: detail.login_response.username,
              email: detail.login_response.email,
              display_name: user_info_response.data.display_name || undefined,
              profile_color: user_info_response.data.profile_color || undefined,
              profile_picture:
                user_info_response.data.profile_picture || undefined,
            }
          : {
              id: detail.login_response.user_id,
              username: detail.login_response.username,
              email: detail.login_response.email,
            };

        if (is_adding_account) {
          const add_result = await add_account(
            user_data,
            vault,
            detail.passphrase,
            detail.login_response.encrypted_vault,
            detail.login_response.vault_nonce,
            true,
            detail.login_response.vault_recovered_write_count,
          );

          if (!add_result.success) {
            return add_result.error || "";
          }
        } else {
          await login(
            user_data,
            vault,
            detail.passphrase,
            detail.login_response.encrypted_vault,
            detail.login_response.vault_nonce,
            true,
            detail.login_response.vault_recovered_write_count,
          );
        }
        setTimeout(() => emit_auth_ready(), 50);
        hard_redirect(consume_safe_next_path());

        return null;
      } catch (e) {
        if (import.meta.env.DEV) console.error(e);

        return "";
      }
    },
    [add_account, is_adding_account, login],
  );

  useEffect(() => {
    if (!hub_enabled || auth_loading || has_existing_session) return;

    let cancelled = false;
    const load = () => {
      read_hub_accounts().then((list) => {
        if (!cancelled) set_hub_account_list(list ?? []);
      });
    };

    load();
    const unsubscribe = on_hub_accounts_changed(load);

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [hub_enabled, auth_loading, has_existing_session]);

  const hub_accounts = useMemo(() => {
    if (reauth_account_id) {
      return hub_account_list.filter((acc) => acc.id === reauth_account_id);
    }
    if (!is_adding_account) return hub_account_list;

    const local_ids = new Set(accounts.map((acc) => acc.id));

    return hub_account_list.filter((acc) => !local_ids.has(acc.id));
  }, [hub_account_list, reauth_account_id, is_adding_account, accounts]);

  const prefill_from_email = useCallback((email: string) => {
    const at = email.lastIndexOf("@");
    const domain = email.slice(at + 1).toLowerCase();

    set_username(at > 0 ? email.slice(0, at) : email);
    if (is_account_domain(domain)) {
      set_email_domain(domain);
    }
    set_password("");
  }, []);

  const handle_hub_account = useCallback(
    async (account: hub_account) => {
      if (hub_signing_in_id !== null) return;

      set_error("");
      if (!account.linkable) {
        prefill_from_email(account.email);

        return;
      }

      set_hub_signing_in_id(account.id);
      let failure: string | null = "";

      try {
        const result = await sign_in_with_hub_account(
          account.id,
          t("common.aster_mail"),
        );

        failure = await process_device_login(result);
      } catch (e) {
        if (import.meta.env.DEV) console.error(e);
      }

      if (failure === null) return;

      prefill_from_email(account.email);
      set_error(failure || t("auth.hub_account_link_failed"));
      set_hub_signing_in_id(null);
    },
    [hub_signing_in_id, prefill_from_email, process_device_login, t],
  );

  useEffect(() => {
    if (
      hub_auto_started.current ||
      !hub_enabled ||
      auth_loading ||
      is_authenticated ||
      is_adding_account ||
      reauth_account_id ||
      is_checkout_login ||
      get_app_query_param("reason") ||
      safe_session_get(HUB_AUTO_SIGN_IN_KEY)
    ) {
      return;
    }

    const current = hub_account_list.find(
      (acc) => acc.is_current && acc.linkable,
    );

    if (!current) return;

    hub_auto_started.current = true;
    safe_session_set(HUB_AUTO_SIGN_IN_KEY, "1");
    void handle_hub_account(current);
  }, [
    hub_enabled,
    auth_loading,
    is_authenticated,
    is_adding_account,
    reauth_account_id,
    is_checkout_login,
    hub_account_list,
    handle_hub_account,
  ]);

  const hub_requested_id = useRef(get_app_query_param("hub_account"));

  useEffect(() => {
    const requested = hub_requested_id.current;

    if (!requested || auth_loading) return;

    const account = hub_accounts.find((acc) => acc.id === requested);

    if (!account) return;

    hub_requested_id.current = null;
    void handle_hub_account(account);
  }, [auth_loading, hub_accounts, handle_hub_account]);

  useEffect(() => {
    document.title = `${t("auth.sign_in")} | ${t("common.aster_mail")}`;
  }, [t]);

  const has_typed_credentials = username.length > 0 || password.length > 0;

  useEffect(() => {
    if (!has_typed_credentials) return;

    return preload_when_idle(preload_openpgp);
  }, [has_typed_credentials]);

  useEffect(() => {
    if (!preloaded.current) {
      preloaded.current = true;
      import("@/pages/register").catch((caught) =>
        ignore_error("pages/use_sign_in_page:handle_login_success", caught),
      );
    }
  }, []);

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
    if (has_existing_session) {
      const academic = new URLSearchParams(window.location.search).get(
        "academic",
      );

      if (academic === "verified") {
        navigate("/settings/billing?academic=verified", { replace: true });
      } else {
        navigate(signed_in_return_path(), { replace: true });
      }
    }
  }, [has_existing_session, navigate]);

  useEffect(() => forget_signed_in_return_path, []);

  useEffect(() => {
    if (auth_loading || checkout_started.current) return;

    const params = new URLSearchParams(window.location.search);

    if (params.get("checkout") !== "success") return;

    const handoff_code = params.get("h");
    const ep = params.get("ep");
    const en = params.get("en");
    const checkout_identity = params.get("u") || "";
    const checkout_at_index = checkout_identity.indexOf("@");
    const checkout_username =
      checkout_at_index === -1
        ? checkout_identity
        : checkout_identity.slice(0, checkout_at_index);
    const checkout_raw_domain =
      checkout_at_index === -1
        ? ""
        : checkout_identity.slice(checkout_at_index + 1).toLowerCase();
    const checkout_domain = CHECKOUT_DOMAINS.includes(checkout_raw_domain)
      ? checkout_raw_domain
      : "astermail.org";
    const checkout_plan = params.get("plan") || "";
    const checkout_interval =
      params.get("billing") === "year" ? "year" : "month";
    const hash = window.location.hash;
    const tk_match = hash.match(/tk=([A-Za-z0-9_-]+)/);

    if ((!handoff_code && (!ep || !en)) || !tk_match || !checkout_username) {
      set_is_checkout_login(false);

      return;
    }

    checkout_started.current = true;
    scrub_checkout_secrets();

    if (has_existing_session) {
      scrub_checkout_params();
      set_is_checkout_login(false);

      return;
    }

    set_is_checkout_login(true);
    set_checkout_confirm_email(`${checkout_username}@${checkout_domain}`);
    set_is_checkout_payment_pending(
      get_safe_next_path().startsWith("/crypto-invoice/"),
    );

    const translate = t;

    checkout_runner.current = async (checkout_captcha_token) => {
      try {
        set_checkout_status(translate("auth.authenticating"));

        await api_client.clear_session_cookies();

        let raw_password: string;

        const sealed = handoff_code
          ? await redeem_checkout_handoff(handoff_code)
          : null;

        try {
          if (sealed) {
            raw_password = await decrypt_checkout_password(
              sealed.sealed_password,
              sealed.nonce,
              tk_match[1],
            );
          } else {
            raw_password = await decrypt_checkout_password(
              ep || "",
              en || "",
              tk_match[1],
            );
          }
        } catch (decrypt_err) {
          throw new Error(
            `Decryption failed: ${decrypt_err instanceof Error ? decrypt_err.message : "unknown"}`,
          );
        }

        const email = `${checkout_username}@${checkout_domain}`;
        const user_hash = await hash_email(email);

        set_checkout_status(translate("auth.fetching_auth_data"));
        const salt_response = await get_user_salt({ user_hash });

        if (salt_response.error || !salt_response.data) {
          throw new Error(
            salt_response.error || translate("errors.account_not_found"),
          );
        }

        const salt = base64_to_array(salt_response.data.salt);
        const password_hash = await derive_sign_in_proof(
          raw_password,
          salt,
          salt_response.data.kdf_version,
          user_hash,
          salt_response.data,
        );

        set_checkout_status(translate("auth.verifying_credentials"));
        const response = await login_user({
          user_hash,
          password_hash,
          remember_me: false,
          is_adding_account,
          captcha_token: checkout_captcha_token || undefined,
        });

        if (response.error || !response.data) {
          clear_pending_login_enrollment();
          throw new Error(response.error || translate("errors.login_failed"));
        }

        if (is_totp_required_response(response.data)) {
          set_is_checkout_login(false);
          set_password(raw_password);
          set_username(checkout_username);
          set_pending_login_token(response.data.pending_login_token);
          const methods = response.data.available_methods || ["totp"];

          set_available_2fa_methods(methods);
          set_active_2fa_method(
            initial_second_factor(methods, is_webauthn_supported()),
          );
          set_totp_required(true);
          scrub_checkout_params();

          return;
        }

        set_checkout_status(translate("auth.decrypting_vault"));
        let vault;

        try {
          vault = await decrypt_vault(
            response.data.encrypted_vault,
            response.data.vault_nonce,
            raw_password,
            undefined,
            true,
            server_reports_new_recovery(
              response.data.user_id,
              response.data.vault_recovered_write_count,
            ),
          );
        } catch (vault_err) {
          if (is_crypto_module_load_error(vault_err)) throw vault_err;

          throw new Error(
            `Vault decryption failed: ${vault_err instanceof Error ? vault_err.message : "unknown"}`,
          );
        }

        set_checkout_status(translate("auth.getting_user_info"));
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
          ignore_error("pages/use_sign_in_page:handle_login_success", caught);
        }

        const checkout_user_data = user_info_response?.data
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

        await login(
          checkout_user_data,
          vault,
          raw_password,
          response.data.encrypted_vault,
          response.data.vault_nonce,
          false,
          response.data.vault_recovered_write_count,
        );

        if (response.data.needs_prekey_replenishment) {
          check_and_replenish_prekeys();
        }

        const checkout_next_path = consume_safe_next_path();

        if (!checkout_next_path.startsWith("/crypto-invoice/")) {
          safe_session_set(
            "aster_checkout_success",
            JSON.stringify({ plan: checkout_plan, billing: checkout_interval }),
          );
        }

        scrub_checkout_params();

        hard_redirect(checkout_next_path);
      } catch (err) {
        scrub_checkout_params();
        set_is_checkout_login(false);
        set_username(checkout_username);
        const safety_key = login_safety_error_key(err);

        if (safety_key) {
          void api_client.clear_session_cookies();
          set_error(translate(safety_key));
        } else if (
          err instanceof Error &&
          err.name === CHECKOUT_HANDOFF_ERROR
        ) {
          set_error(translate("auth.checkout_link_expired"));
        } else if (is_crypto_module_load_error(err)) {
          set_error(translate("errors.crypto_module_unavailable"));
        } else if (err instanceof Error && /decrypt/i.test(err.message)) {
          set_error(translate("errors.wrong_vault_password"));
        } else {
          set_error(user_facing_error(err, translate("errors.login_failed")));
        }
      }
    };
  }, [auth_loading, login, has_existing_session]);

  const cancel_checkout_login = useCallback(() => {
    checkout_runner.current = null;
    set_checkout_confirm_email(null);
    scrub_checkout_params();
    set_is_checkout_login(false);
  }, []);

  const [captcha_token, set_captcha_token] = useState("");
  const turnstile_ref = useRef<TurnstileWidgetRef>(null);

  const confirm_checkout_login = useCallback(() => {
    const run = checkout_runner.current;

    checkout_runner.current = null;
    set_checkout_confirm_email(null);
    set_captcha_token("");

    if (run) void run(captcha_token);
  }, [captcha_token]);

  const [pending_verification_hash, set_pending_verification_hash] = useState<
    string | null
  >(null);
  const [resend_cooldown, set_resend_cooldown] = useState(0);
  const resend_cooldown_ref = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );
  const [is_resending, set_is_resending] = useState(false);

  const [totp_required, set_totp_required] = useState(false);
  const [pending_login_token, set_pending_login_token] = useState("");
  const [available_2fa_methods, set_available_2fa_methods] = useState<string[]>(
    [],
  );
  const [active_2fa_method, set_active_2fa_method] = useState<
    "totp" | "webauthn" | "backup" | "choose"
  >("totp");

  const guard_gate = use_guard_sign_in_gate();

  const handle_totp_success = useCallback(
    async (
      totp_response: TotpVerifyResponse,
      passphrase_override?: string | null,
    ) => {
      const effective_password = passphrase_override || password;
      let opened_passphrase = effective_password;

      set_is_loading(true);
      set_status(t("auth.decrypting_vault"));

      try {
        let vault;

        try {
          vault = await decrypt_vault(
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
        } catch (vault_err) {
          if (effective_password || is_crypto_module_load_error(vault_err)) {
            throw vault_err;
          }

          const stored = await get_session_passphrase(
            totp_response.user_id,
          ).catch(() => null);

          if (stored) {
            try {
              vault = await decrypt_vault(
                totp_response.encrypted_vault,
                totp_response.vault_nonce,
                stored,
                undefined,
                true,
                server_reports_new_recovery(
                  totp_response.user_id,
                  totp_response.vault_recovered_write_count,
                ),
              );
              opened_passphrase = stored;
            } catch {
              // stored passphrase is stale - fall through to PRF
            }
          }

          if (
            !vault &&
            totp_response.prf_encrypted_passphrase &&
            totp_response.prf_nonce
          ) {
            const prf_out = totp_response.prf_output;

            if (prf_out) {
              const prf_passphrase = await decrypt_with_prf(
                prf_out,
                totp_response.prf_encrypted_passphrase,
                totp_response.prf_nonce,
                totp_response.prf_credential_id ?? null,
              ).catch(() => null);

              if (prf_passphrase) {
                try {
                  vault = await decrypt_vault(
                    totp_response.encrypted_vault,
                    totp_response.vault_nonce,
                    prf_passphrase,
                    undefined,
                    true,
                    server_reports_new_recovery(
                      totp_response.user_id,
                      totp_response.vault_recovered_write_count,
                    ),
                  );
                  opened_passphrase = prf_passphrase;
                } catch {
                  // PRF passphrase also wrong
                }
              }
            }
          }

          if (!vault) {
            set_error(t("passkeys.vault_needs_password"));
            set_is_loading(false);
            set_captcha_token("");
            turnstile_ref.current?.reset();
            set_totp_required(false);
            set_pending_login_token("");
            set_available_2fa_methods([]);
            set_active_2fa_method("totp");

            return;
          }
        }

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
          ignore_error("pages/use_sign_in_page:handle_login_success", caught);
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
              opened_passphrase,
              totp_response.encrypted_vault,
              totp_response.vault_nonce,
              remember_me,
              totp_response.vault_recovered_write_count,
            ),
          );

          if (!add_result.success) {
            set_error(add_result.error || t("errors.login_failed"));
            set_is_loading(false);
            set_captcha_token("");
            turnstile_ref.current?.reset();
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
              opened_passphrase,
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
              ignore_error("pages/use_sign_in_page:login_timeout", caught),
            );
        }

        set_is_loading(false);
        set_totp_required(false);
        set_pending_login_token("");
        set_available_2fa_methods([]);
        set_active_2fa_method("totp");

        navigate(consume_safe_next_path());
        setTimeout(() => emit_auth_ready(), 50);

        return;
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
        set_is_loading(false);
        set_captcha_token("");
        turnstile_ref.current?.reset();
        set_totp_required(false);
        set_pending_login_token("");
        set_available_2fa_methods([]);
        set_active_2fa_method("totp");
        const safety_key = login_safety_error_key(err);

        if (safety_key) {
          void api_client.clear_session_cookies();
          set_error(t(safety_key));
        } else if (is_crypto_module_load_error(err)) {
          set_error(t("errors.crypto_module_unavailable"));
        } else if (err instanceof Error && /decrypt/i.test(err.message)) {
          set_error(t("errors.wrong_vault_password"));
        } else {
          set_error(user_facing_error(err, t("errors.login_failed")));
        }
      }
    },
    [
      password,
      is_adding_account,
      add_account,
      login,
      t,
      navigate,
      active_2fa_method,
      remember_me,
    ],
  );

  const handle_guard_complete = useCallback(
    async (data: Record<string, unknown>, passphrase: string | null) => {
      guard_gate.clear_guard();
      if (is_totp_required_response(data)) {
        set_pending_login_token(data.pending_login_token);
        const methods = data.available_methods || ["totp"];

        set_available_2fa_methods(methods);
        set_active_2fa_method(
          initial_second_factor(methods, is_webauthn_supported()),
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

  const reset_resend_cooldown = useCallback(() => {
    if (resend_cooldown_ref.current) {
      clearInterval(resend_cooldown_ref.current);
      resend_cooldown_ref.current = null;
    }
    set_resend_cooldown(0);
  }, []);

  useEffect(
    () => () => {
      if (resend_cooldown_ref.current) {
        clearInterval(resend_cooldown_ref.current);
        resend_cooldown_ref.current = null;
      }
    },
    [],
  );

  const start_resend_cooldown = useCallback(() => {
    if (resend_cooldown_ref.current) {
      clearInterval(resend_cooldown_ref.current);
    }
    set_resend_cooldown(60);
    resend_cooldown_ref.current = setInterval(() => {
      set_resend_cooldown((prev) => {
        if (prev <= 1) {
          if (resend_cooldown_ref.current) {
            clearInterval(resend_cooldown_ref.current);
            resend_cooldown_ref.current = null;
          }

          return 0;
        }

        return prev - 1;
      });
    }, 1000);
  }, []);

  const handle_resend_pending = useCallback(async () => {
    if (!pending_verification_hash || resend_cooldown > 0 || is_resending)
      return;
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
    set_resend_cooldown,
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
  };
}

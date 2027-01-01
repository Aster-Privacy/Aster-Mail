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
import type { User } from "@/services/account_manager";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  describe_link_error,
  error_message,
  keys_failure_detail,
  request_failure_detail,
} from "@/components/common/desktop_link_error";
import { copy_text_or_throw } from "@/utils/copy_text";
import { open_external } from "@/utils/open_link";
import {
  type DeviceLinkVerification,
  type DevicePubkeys,
  LINK_PROOF_MISMATCH,
  request_device_code,
  poll_device_code_status,
  complete_device_pairing,
} from "@/native/desktop_device_auth";
import {
  type DeviceLinkCode,
  clear_link_codes,
  forget_link_code,
  mark_link_opened,
  mark_proof_rejected,
  was_link_opened,
  was_proof_rejected,
  create_link_secret,
  link_secret_for,
  load_link_codes,
  pick_reusable_code,
  remember_link_code,
} from "@/native/device_link_codes";
import { fingerprint_of_encoded_device_keys } from "@/lib/crypto/device_fingerprint";
import { link_device_url } from "@/lib/device_link_commitment";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { decrypt_vault } from "@/services/crypto/key_manager";
import { server_reports_new_recovery } from "@/services/crypto/vault_generation";
import { get_user_info } from "@/services/api/auth";
import { use_should_reduce_motion } from "@/provider";
import { DesktopLinkProof } from "@/components/common/desktop_link_proof";
import { Logo } from "@/components/auth/auth_styles";
import { Spinner } from "@/components/ui/spinner";
import { format_guard_time } from "@/components/guard/guard_waiting_screen";
import { mail_web_origin } from "@/lib/site_hosts";

const WEB_LINK_DEVICE_URL = `${mail_web_origin()}/link-device`;

export interface DeviceSignInSession {
  user: User;
  vault: Awaited<ReturnType<typeof decrypt_vault>>;
  passphrase: string;
  encrypted_vault: string;
  vault_nonce: string;
  vault_recovered_write_count?: number;
  device_id: string;
}

interface DeviceLoginResponse {
  user_id: string;
  username: string;
  email: string;
  encrypted_vault: string;
  vault_nonce: string;
  vault_recovered_write_count?: number;
}

export async function resolve_device_login_session(
  login_response: unknown,
  passphrase: string | null,
  device_id: string,
): Promise<DeviceSignInSession> {
  if (!passphrase) throw new Error("passphrase_null");

  const lr = login_response as DeviceLoginResponse;
  const vault = await decrypt_vault(
    lr.encrypted_vault,
    lr.vault_nonce,
    passphrase,
    undefined,
    true,
    server_reports_new_recovery(
      lr.user_id,
      lr.vault_recovered_write_count,
    ),
  );
  const user_info_response = await get_user_info();
  const user: User = user_info_response.data
    ? {
        id: lr.user_id,
        username: lr.username,
        email: lr.email,
        display_name: user_info_response.data.display_name || undefined,
        profile_color: user_info_response.data.profile_color || undefined,
        profile_picture: user_info_response.data.profile_picture || undefined,
      }
    : {
        id: lr.user_id,
        username: lr.username,
        email: lr.email,
      };

  return {
    user,
    vault,
    passphrase,
    encrypted_vault: lr.encrypted_vault,
    vault_nonce: lr.vault_nonce,
    vault_recovered_write_count: lr.vault_recovered_write_count,
    device_id,
  };
}

type FlowState =
  | "requesting_code"
  | "showing_code"
  | "activation_pending"
  | "entering_proof"
  | "completing"
  | "error"
  | "expired";

const ACTIVATION_POLL_MS = 30_000;

async function with_pairing_action_pk(
  pubkeys: DevicePubkeys,
): Promise<DevicePubkeys> {
  try {
    const desktop = await import("@/native/desktop_guard_keys");
    const action_pk = await desktop.prepare_pairing_action_pk(pubkeys);

    return action_pk ? { ...pubkeys, action_pk } : pubkeys;
  } catch {
    return pubkeys;
  }
}

async function adopt_pairing_key(
  ed25519_pk: string,
  login_response: unknown,
  device_id: string,
): Promise<void> {
  const user_id = (login_response as { user_id?: unknown } | null)?.user_id;

  if (typeof user_id !== "string") return;
  try {
    const desktop = await import("@/native/desktop_guard_keys");

    await desktop.adopt_pairing_guard_device(ed25519_pk, user_id, device_id);
  } catch {
    return;
  }
}

const page_variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const page_transition = {
  duration: 0.2,
  ease: "easeOut" as const,
};

function poll_delay(count: number): number {
  if (count < 10) return 3000;
  if (count < 20) return 5000;

  return 8000;
}

function format_time(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;

  return `${m}:${s.toString().padStart(2, "0")}`;
}

interface DesktopCodeSignInProps {
  on_signed_in: (session: DeviceSignInSession) => Promise<void>;
  on_cancel?: () => void;
  cancel_label?: string;
  account_email?: string;
}

export function DesktopCodeSignIn({
  on_signed_in,
  on_cancel,
  cancel_label,
  account_email,
}: DesktopCodeSignInProps) {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const [flow_state, set_flow_state] = useState<FlowState>("requesting_code");
  const [code, set_code] = useState<string | null>(null);
  const [device_fingerprint, set_device_fingerprint] = useState<string | null>(
    null,
  );
  const [time_left, set_time_left] = useState(0);
  const [error_detail, set_error_detail] = useState<string | null>(null);
  const [flow_key, set_flow_key] = useState(0);
  const [activates_at, set_activates_at] = useState<string | null>(null);
  const [link_secret, set_link_secret] = useState<string | null>(null);
  const [proof_rejected, set_proof_rejected] = useState(false);
  const [link_opened, set_link_opened] = useState(false);
  const opened_codes_ref = useRef(new Set<string>());
  const rejected_codes_ref = useRef(new Set<string>());
  const submit_proof_ref = useRef<((code: string | null) => void) | null>(null);
  const poll_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdown_ref = useRef<ReturnType<typeof setInterval> | null>(null);
  const poll_count_ref = useRef(0);
  const active_ref = useRef(true);
  const on_signed_in_ref = useRef(on_signed_in);

  on_signed_in_ref.current = on_signed_in;

  const stop_polling = useCallback(() => {
    if (poll_ref.current) {
      clearTimeout(poll_ref.current);
      poll_ref.current = null;
    }
    if (countdown_ref.current) {
      clearInterval(countdown_ref.current);
      countdown_ref.current = null;
    }
    poll_count_ref.current = 0;
  }, []);

  useEffect(() => {
    active_ref.current = true;
    set_flow_state("requesting_code");
    set_error_detail(null);
    set_proof_rejected(false);
    submit_proof_ref.current = null;
    stop_polling();

    let cancelled = false;
    const is_first_flow = flow_key === 0;
    let device_key = "";

    const fail = (detail: string) => {
      if (cancelled || !active_ref.current) return;
      set_error_detail(detail);
      set_flow_state("error");
    };

    const end_request = (status: "denied" | "expired") => {
      stop_polling();
      if (status === "denied") {
        fail("pair:denied");
      } else {
        set_flow_state("expired");
      }
    };

    const ask_for_proof = (
      link: DeviceLinkCode,
      device_id: string,
      sealed_envelope: string,
    ) => {
      if (cancelled || !active_ref.current) return;
      submit_proof_ref.current = (proof_code) => {
        submit_proof_ref.current = null;
        void pair_device(
          link,
          device_id,
          sealed_envelope,
          proof_code === null
            ? { kind: "skipped" }
            : { kind: "code", link_code: link.code, code: proof_code },
        );
      };
      set_link_opened(
        opened_codes_ref.current.has(link.code) || was_link_opened(link.code),
      );
      set_proof_rejected(
        rejected_codes_ref.current.has(link.code) ||
          was_proof_rejected(link.code),
      );
      set_flow_state("entering_proof");
    };

    const finish = async (
      link: DeviceLinkCode,
      device_id: string,
      sealed_envelope: string,
    ) => {
      stop_polling();
      if (cancelled) return;
      const secret = link_secret_for(link.code);

      if (!secret) {
        ask_for_proof(link, device_id, sealed_envelope);

        return;
      }
      await pair_device(link, device_id, sealed_envelope, {
        kind: "secret",
        link_code: link.code,
        secret,
      });
    };

    const pair_device = async (
      link: DeviceLinkCode,
      device_id: string,
      sealed_envelope: string,
      verification: DeviceLinkVerification,
    ) => {
      if (cancelled || !active_ref.current) return;
      set_flow_state("completing");

      try {
        const result = await complete_device_pairing(
          device_id,
          sealed_envelope,
          verification,
        );

        if (result.error === LINK_PROOF_MISMATCH) {
          if (verification.kind === "code") {
            rejected_codes_ref.current.add(link.code);
            mark_proof_rejected(link.code);
          }
          ask_for_proof(link, device_id, sealed_envelope);

          return;
        }

        clear_link_codes();
        if (result.error) {
          fail(`pair:${result.error}`);

          return;
        }

        await adopt_pairing_key(device_key, result.login_response, device_id);

        const session = await resolve_device_login_session(
          result.login_response,
          result.passphrase,
          result.device_id,
        );

        await on_signed_in_ref.current(session);
      } catch (err) {
        clear_link_codes();
        if (import.meta.env.DEV) console.error(err);
        fail(`complete:${error_message(err)}`);
      }
    };

    const wait_for_activation = (link: DeviceLinkCode, at: string | null) => {
      const pending_code = link.code;

      stop_polling();
      if (cancelled || !active_ref.current) return;
      set_activates_at(at);
      set_flow_state("activation_pending");
      poll_ref.current = setTimeout(async () => {
        if (cancelled || !active_ref.current) return;
        let status: Awaited<ReturnType<typeof poll_device_code_status>>;

        try {
          status = await poll_device_code_status(pending_code);
        } catch (poll_err) {
          if (import.meta.env.DEV) console.error(poll_err);
          wait_for_activation(link, at);

          return;
        }
        if (cancelled || !active_ref.current) return;
        if (
          status.status === "confirmed" &&
          status.device_id &&
          status.sealed_envelope
        ) {
          await finish(link, status.device_id, status.sealed_envelope);

          return;
        }
        if (status.status === "expired" || status.status === "denied") {
          forget_link_code(pending_code);
          end_request(status.status);

          return;
        }
        wait_for_activation(link, status.activates_at ?? at);
      }, ACTIVATION_POLL_MS);
    };

    const schedule_poll = (
      current: DeviceLinkCode,
      watched: DeviceLinkCode[],
    ) => {
      if (cancelled || !active_ref.current) return;
      if (Date.now() >= current.expires_at) {
        stop_polling();
        forget_link_code(current.code);
        set_flow_state("expired");

        return;
      }

      poll_count_ref.current += 1;
      poll_ref.current = setTimeout(async () => {
        if (cancelled || !active_ref.current) return;
        const now = Date.now();
        let remaining = watched.filter((entry) => entry.expires_at > now);

        for (const entry of [...remaining]) {
          if (cancelled || !active_ref.current) return;
          let status: Awaited<ReturnType<typeof poll_device_code_status>>;

          try {
            status = await poll_device_code_status(entry.code);
          } catch (poll_err) {
            if (import.meta.env.DEV) console.error(poll_err);
            continue;
          }

          if (cancelled || !active_ref.current) return;
          if (
            status.status === "confirmed" &&
            status.device_id &&
            status.sealed_envelope
          ) {
            await finish(entry, status.device_id, status.sealed_envelope);

            return;
          }
          if (status.status === "activation_pending") {
            wait_for_activation(entry, status.activates_at ?? null);

            return;
          }
          if (status.status === "expired" || status.status === "denied") {
            forget_link_code(entry.code);
            remaining = remaining.filter((other) => other.code !== entry.code);
            if (entry.code === current.code) {
              end_request(status.status);

              return;
            }
          }
        }

        schedule_poll(current, remaining);
      }, poll_delay(poll_count_ref.current));
    };

    (async () => {
      let pubkeys: DevicePubkeys;

      try {
        const core = await import("@tauri-apps/api/core");

        pubkeys = await core.invoke<DevicePubkeys>("device_get_pubkeys");
      } catch (keys_err) {
        if (import.meta.env.DEV) console.error(keys_err);
        fail(keys_failure_detail(keys_err));

        return;
      }

      try {
        if (cancelled || !active_ref.current) return;
        device_key = pubkeys.ed25519_pk;
        let watched = load_link_codes(device_key);
        let current = is_first_flow
          ? pick_reusable_code(
              watched.filter((entry) => entry.action_pk !== undefined),
            )
          : null;

        if (!current) {
          const sent_keys = await with_pairing_action_pk(pubkeys);

          if (cancelled || !active_ref.current) return;
          const result = await request_device_code(sent_keys);

          if (cancelled || !active_ref.current) return;

          const issued: DeviceLinkCode = {
            code: result.code,
            device_key,
            expires_at: Date.now() + result.expires_in * 1000,
            action_pk: sent_keys.action_pk ?? null,
          };

          create_link_secret(issued.code);
          remember_link_code(issued);
          watched = [
            issued,
            ...load_link_codes(device_key).filter(
              (entry) => entry.code !== issued.code,
            ),
          ];
          current = issued;
        }

        if (cancelled) return;

        const active = current;

        set_device_fingerprint(
          fingerprint_of_encoded_device_keys({
            ...pubkeys,
            action_pk: active.action_pk ?? null,
          }),
        );
        set_code(active.code);
        set_link_secret(link_secret_for(active.code));
        set_time_left(
          Math.max(0, Math.round((active.expires_at - Date.now()) / 1000)),
        );
        set_flow_state("showing_code");

        countdown_ref.current = setInterval(() => {
          const remaining = Math.max(
            0,
            Math.round((active.expires_at - Date.now()) / 1000),
          );

          set_time_left(remaining);
          if (remaining <= 0) {
            stop_polling();
            forget_link_code(active.code);
            set_flow_state("expired");
          }
        }, 1000);

        schedule_poll(active, watched);
      } catch (request_err) {
        if (import.meta.env.DEV) console.error(request_err);
        fail(request_failure_detail(request_err));
      }
    })();

    return () => {
      cancelled = true;
      active_ref.current = false;
      stop_polling();
    };
  }, [flow_key, stop_polling]);

  const copy_with_toast = async (raw: string) => {
    let success = false;

    try {
      const core = await import("@tauri-apps/api/core");

      await core.invoke("plugin:clipboard-manager|write_text", { text: raw });
      success = true;
    } catch (clipboard_tauri_err) {
      if (import.meta.env.DEV) console.error(clipboard_tauri_err);
      try {
        await copy_text_or_throw(raw);
        success = true;
      } catch (clipboard_fallback_err) {
        if (import.meta.env.DEV) console.error(clipboard_fallback_err);
        show_toast(t("common.failed_to_copy"), "error");
      }
    }

    if (success) {
      show_toast(t("common.copied_to_clipboard"), "success");
    }
  };

  const handle_copy_code = async () => {
    if (!code) return;

    await copy_with_toast(code.replace(/-/g, ""));
  };

  const handle_copy_fingerprint = async () => {
    if (!device_fingerprint) return;

    await copy_with_toast(device_fingerprint);
  };

  const handle_new_code = () => {
    set_error_detail(null);
    set_flow_key((k) => k + 1);
  };

  const code_chars = code ? code.replace(/-/g, "").split("") : [];
  const error_view = describe_link_error(error_detail ?? "");

  const cancel_button = on_cancel ? (
    <button
      className="flex items-center gap-1 text-sm mb-6 transition-colors hover:opacity-80 text-txt-tertiary self-start"
      type="button"
      onClick={() => {
        active_ref.current = false;
        stop_polling();
        clear_link_codes();
        on_cancel();
      }}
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
      {cancel_label ?? t("auth.link_device_cancel")}
    </button>
  ) : null;

  return (
    <div className="fixed inset-0 overflow-y-auto transition-colors duration-200 bg-surf-primary">
      <div className="min-h-full flex items-center justify-center px-4 py-8">
        <AnimatePresence mode="wait">
          {flow_state === "requesting_code" && (
            <motion.div
              key="loading"
              animate="animate"
              className="flex flex-col items-center"
              exit="exit"
              initial={reduce_motion ? false : "initial"}
              transition={page_transition}
              variants={page_variants}
            >
              {cancel_button}
              <Logo />
              <div className="mt-8">
                <Spinner size="md" />
              </div>
            </motion.div>
          )}

          {flow_state === "completing" && (
            <motion.div
              key="completing"
              animate="animate"
              className="flex flex-col items-center"
              exit="exit"
              initial={reduce_motion ? false : "initial"}
              transition={page_transition}
              variants={page_variants}
            >
              <Logo />
              <div className="mt-8">
                <Spinner size="md" />
              </div>
              <p className="text-sm mt-4 text-txt-muted">
                {t("auth.signing_in")}
              </p>
            </motion.div>
          )}

          {flow_state === "error" && (
            <motion.div
              key="error"
              animate="animate"
              className="flex flex-col items-center w-full max-w-sm px-4"
              exit="exit"
              initial={reduce_motion ? false : "initial"}
              transition={page_transition}
              variants={page_variants}
            >
              {cancel_button}
              <Logo />
              <h1 className="text-xl font-semibold mt-6 text-txt-primary text-center">
                {t(error_view.title_key)}
              </h1>
              <p className="text-sm mt-2 leading-relaxed text-txt-tertiary text-center">
                {t(error_view.description_key)}
              </p>
              {error_detail && (
                <pre
                  className="w-full mt-4 p-3 rounded-lg text-xs break-all whitespace-pre-wrap bg-surf-tertiary text-txt-tertiary border border-edge-secondary"
                  data-testid="link_error_reference"
                >
                  {import.meta.env.DEV ? error_detail : error_view.reference}
                </pre>
              )}
              <button
                className="aster_btn aster_btn_depth aster_btn_xl w-full mt-6"
                type="button"
                onClick={handle_new_code}
              >
                {t(error_view.action_key)}
              </button>
            </motion.div>
          )}

          {flow_state === "activation_pending" && (
            <motion.div
              key="activation_pending"
              animate="animate"
              className="flex flex-col items-center w-full max-w-sm px-4"
              data-testid="device_activation_pending"
              exit="exit"
              initial={reduce_motion ? false : "initial"}
              transition={page_transition}
              variants={page_variants}
            >
              {cancel_button}
              <Logo />
              <h1 className="text-xl font-semibold mt-6 text-txt-primary text-center">
                {t("guard.mail_app_activation_title")}
              </h1>
              <p
                className="text-sm mt-2 leading-relaxed text-txt-tertiary text-center"
                role="status"
              >
                {t("guard.mail_app_activates_at", {
                  date: format_guard_time(activates_at ?? ""),
                })}
              </p>
              <div className="mt-6">
                <Spinner size="md" />
              </div>
            </motion.div>
          )}

          {flow_state === "entering_proof" && (
            <motion.div
              key="entering_proof"
              animate="animate"
              className="flex flex-col items-center w-full max-w-sm px-4"
              exit="exit"
              initial={reduce_motion ? false : "initial"}
              transition={page_transition}
              variants={page_variants}
            >
              {cancel_button}
              <Logo />
              <DesktopLinkProof
                is_link_opened={link_opened}
                is_rejected={proof_rejected}
                on_skip={() => submit_proof_ref.current?.(null)}
                on_start_over={() => {
                  clear_link_codes();
                  handle_new_code();
                }}
                on_submit={(proof_code) =>
                  submit_proof_ref.current?.(proof_code)
                }
              />
            </motion.div>
          )}

          {flow_state === "expired" && (
            <motion.div
              key="expired"
              animate="animate"
              className="flex flex-col items-center w-full max-w-sm px-4"
              exit="exit"
              initial={reduce_motion ? false : "initial"}
              transition={page_transition}
              variants={page_variants}
            >
              {cancel_button}
              <Logo />
              <h1 className="text-xl font-semibold mt-6 text-txt-primary text-center">
                {t("auth.device_code_expired")}
              </h1>
              <p className="text-sm mt-2 leading-relaxed text-txt-tertiary text-center">
                {t("auth.device_code_expired_description")}
              </p>
              <button
                className="aster_btn aster_btn_depth aster_btn_xl w-full mt-6"
                type="button"
                onClick={handle_new_code}
              >
                {t("auth.device_code_get_new")}
              </button>
            </motion.div>
          )}

          {flow_state === "showing_code" && (
            <motion.div
              key="showing_code"
              animate="animate"
              className="flex flex-col items-center w-full max-w-sm px-4"
              exit="exit"
              initial={reduce_motion ? false : "initial"}
              transition={page_transition}
              variants={page_variants}
            >
              {cancel_button}
              <Logo />

              <h1 className="text-xl font-semibold mt-6 text-txt-primary text-center">
                {t("auth.device_code_title")}
              </h1>
              <p className="text-sm mt-2 leading-relaxed text-txt-tertiary text-center">
                {t("auth.device_code_instruction")}
              </p>
              <p
                className="text-sm mt-2 leading-relaxed text-txt-tertiary text-center break-words max-w-full"
                data-testid="device_code_account"
              >
                {account_email
                  ? t("auth.device_code_for_account", { email: account_email })
                  : t("auth.device_code_any_account")}
              </p>

              <div className="w-full mt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-txt-muted">
                    {t("auth.device_code_expires_in")} {format_time(time_left)}
                  </span>
                  <button
                    aria-label={t("auth.device_code_copy")}
                    className="p-1.5 rounded transition-colors hover:opacity-80 text-txt-muted"
                    type="button"
                    onClick={handle_copy_code}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <rect height="13" rx="2" width="13" x="9" y="9" />
                      <path
                        d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <button
                  aria-label={t("auth.device_code_copy")}
                  className="grid grid-cols-8 gap-2 cursor-pointer w-full"
                  type="button"
                  onClick={handle_copy_code}
                >
                  {code_chars.map((char, i) => (
                    <div
                      key={i}
                      className="relative overflow-hidden rounded-lg py-2.5 border text-center transition-colors hover:opacity-80 bg-surf-tertiary border-edge-secondary"
                    >
                      <span className="text-base font-mono font-bold text-txt-primary">
                        {char}
                      </span>
                    </div>
                  ))}
                </button>
              </div>

              {device_fingerprint && (
                <div
                  className="w-full mt-4 text-center"
                  data-testid="device_fingerprint"
                >
                  <span className="block text-xs font-medium text-txt-muted">
                    {t("auth.device_fingerprint")}
                  </span>
                  <button
                    aria-label={t("auth.device_fingerprint_copy")}
                    className="mt-1 w-full cursor-pointer select-text font-mono text-sm font-semibold tracking-wide text-txt-primary transition-colors hover:opacity-80"
                    data-testid="device_fingerprint_copy"
                    type="button"
                    onClick={handle_copy_fingerprint}
                  >
                    {device_fingerprint}
                  </button>
                  <span className="mt-1.5 block text-xs leading-relaxed text-txt-muted">
                    {t("auth.device_code_fingerprint_required_hint")}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3 w-full mt-6">
                <button
                  className="aster_btn aster_btn_secondary aster_btn_xl flex-1"
                  type="button"
                  onClick={handle_copy_code}
                >
                  {t("auth.device_code_copy")}
                </button>
                <button
                  className="aster_btn aster_btn_depth aster_btn_xl flex-1"
                  type="button"
                  onClick={() => {
                    if (code && device_fingerprint && link_secret) {
                      opened_codes_ref.current.add(code);
                      mark_link_opened(code);
                    }
                    open_external(
                      device_fingerprint
                        ? link_device_url(
                            WEB_LINK_DEVICE_URL,
                            device_fingerprint,
                            link_secret,
                          )
                        : WEB_LINK_DEVICE_URL,
                    );
                  }}
                >
                  {t("auth.device_code_open_browser")}
                </button>
              </div>

              <div className="mt-6 flex items-center gap-2">
                <Spinner size="xs" />
                <span className="text-xs text-txt-muted">
                  {t("auth.device_code_waiting")}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

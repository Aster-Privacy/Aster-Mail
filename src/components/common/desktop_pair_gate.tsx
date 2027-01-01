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
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  DesktopCodeSignIn,
  type DeviceSignInSession,
  resolve_device_login_session,
} from "./desktop_code_sign_in";

import {
  type DevicePubkeys,
  type PendingDeviceLogin,
  init_desktop_device_auth,
  is_tauri,
  consume_pending_device_login,
  erase_device_pairing,
  forget_device_account,
  resolve_current_account_device_id,
  clear_device_session,
  clear_explicit_sign_out,
  locked_device_login_account_id,
  relogin_with_retries,
  resume_device_login_after_unlock,
  take_explicit_sign_out,
} from "@/native/desktop_device_auth";
import {
  accounts_storage_failure,
  get_current_account,
  update_account_device_id,
} from "@/services/account_manager";
import { show_session_ended_toast } from "@/components/toast/session_ended_toast";
import { show_toast } from "@/components/toast/simple_toast";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { emit_auth_ready } from "@/hooks/mail_events";
import { use_should_reduce_motion } from "@/provider";
import { Logo } from "@/components/auth/auth_styles";
import { Spinner } from "@/components/ui/spinner";
import { FullPageLoader } from "@/components/common/full_page_loader";
import { WebPinOverlay } from "@/components/mobile/app_lock";
import { get_app_lock_config } from "@/services/app_lock_store";
import { settle_app_unlock } from "@/services/app_lock_wrap";
import { ignore_error } from "@/lib/ignore_error";
import {
  clear_account_choice_request,
  is_account_choice_requested,
} from "@/lib/account_choice_request";
import { AccountChooserPanel } from "@/components/auth/account_chooser_panel";

type GateState =
  | "loading"
  | "completing"
  | "pair"
  | "unavailable"
  | "accounts_unavailable"
  | "keyring_locked"
  | "unlock";

type FinalizeOutcome =
  "signed_in" | "rejected" | "unavailable" | "locked" | "guard_pending";

const KEYRING_LOCKED_ERROR = "keychain_unavailable";

function is_keyring_locked(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);

  return message.startsWith(KEYRING_LOCKED_ERROR);
}

const RETRY_DELAYS_MS = [10_000, 30_000, 60_000, 120_000];

interface LinkTarget {
  account_id: string | null;
}

export function unavailable_retry_delay(round: number): number {
  return RETRY_DELAYS_MS[Math.min(round, RETRY_DELAYS_MS.length - 1)];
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

export function DesktopPairGate({ children }: { children: React.ReactNode }) {
  const {
    accounts,
    current_account_id,
    is_authenticated,
    is_loading,
    login,
    switch_to_account,
  } = use_auth();
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const [checked, set_checked] = useState(() => !is_tauri());
  const [init_key, set_init_key] = useState(0);
  const [gate_state, set_gate_state] = useState<GateState>("loading");
  const [retry_round, set_retry_round] = useState(0);
  const [unlock_account_id, set_unlock_account_id] = useState<string | null>(
    null,
  );
  const [choice_requested, set_choice_requested] = useState(false);
  const [link_target, set_link_target] = useState<LinkTarget | null>(null);
  const prev_auth_ref = useRef(is_authenticated);
  const t_ref = useRef(t);
  const auth_state_ref = useRef({ is_authenticated, is_loading });
  const auth_waiters_ref = useRef<Array<() => void>>([]);

  t_ref.current = t;
  auth_state_ref.current = { is_authenticated, is_loading };

  useEffect(() => {
    if (is_loading) return;

    const waiters = auth_waiters_ref.current;

    auth_waiters_ref.current = [];
    waiters.forEach((resolve) => resolve());
  }, [is_loading, is_authenticated]);

  const signed_in_after_boot = useCallback(async (): Promise<boolean> => {
    if (auth_state_ref.current.is_loading) {
      await new Promise<void>((resolve) =>
        auth_waiters_ref.current.push(resolve),
      );
    }

    return auth_state_ref.current.is_authenticated;
  }, []);

  const sign_in_with_session = useCallback(
    async (session: DeviceSignInSession) => {
      await login(
        session.user,
        session.vault,
        session.passphrase,
        session.encrypted_vault,
        session.vault_nonce,
        true,
        session.vault_recovered_write_count,
      );
      await update_account_device_id(session.user.id, session.device_id).catch(
        (caught) =>
          ignore_error("components/common/desktop_pair_gate:sign_in", caught),
      );
      setTimeout(() => emit_auth_ready(), 50);
    },
    [login],
  );

  useEffect(() => {
    if (!is_tauri()) {
      set_checked(true);

      return;
    }

    let cancelled = false;

    set_choice_requested(is_account_choice_requested());
    set_link_target(null);

    const finalize = async (
      pending: PendingDeviceLogin,
    ): Promise<FinalizeOutcome> => {
      set_gate_state("completing");
      let session: DeviceSignInSession;

      try {
        session = await resolve_device_login_session(
          pending.login_response,
          pending.passphrase,
          pending.device_id,
        );
      } catch (err) {
        if (import.meta.env.DEV) console.error(err);

        return "rejected";
      }

      if (cancelled) return "signed_in";
      try {
        await sign_in_with_session(session);
        set_retry_round(0);

        return "signed_in";
      } catch (err) {
        if (import.meta.env.DEV) console.error(err);

        return "unavailable";
      }
    };

    (async () => {
      try {
        if (take_explicit_sign_out()) {
          await clear_device_session().catch((caught) =>
            ignore_error(
              "components/common/desktop_pair_gate:sign_out",
              caught,
            ),
          );
          if (!cancelled) set_gate_state("pair");

          return;
        }

        const current = await get_current_account();
        const account_device_id = current?.device_id ?? null;
        const list_unreadable =
          !current && accounts_storage_failure() === "unavailable";

        await init_desktop_device_auth(account_device_id);
        const core = await import("@tauri-apps/api/core");
        const pk = await core.invoke<DevicePubkeys>("device_get_pubkeys");
        const device_id = await resolve_current_account_device_id(
          account_device_id,
          pk.device_id,
        );

        if (cancelled) return;
        if (!device_id) {
          set_gate_state(list_unreadable ? "accounts_unavailable" : "pair");

          return;
        }

        let pending = consume_pending_device_login();
        let outcome: FinalizeOutcome = "rejected";

        if (!pending) {
          outcome = await relogin_with_retries(device_id, () => cancelled);
          if (outcome === "signed_in") pending = consume_pending_device_login();
        }

        if (cancelled) return;

        if (list_unreadable && outcome !== "locked") {
          set_gate_state("accounts_unavailable");

          return;
        }

        if (pending?.login_response && pending.passphrase) {
          outcome = await finalize(pending);
          if (outcome === "signed_in") return;
        } else if (outcome === "signed_in") {
          outcome = "unavailable";
        }

        if (cancelled) return;

        if (outcome === "unavailable" || outcome === "guard_pending") {
          set_gate_state("unavailable");

          return;
        }

        if (outcome === "locked") {
          set_checked(true);
          const resumed = await resume_device_login_after_unlock(
            current?.id ?? locked_device_login_account_id(),
            undefined,
            (account_id) => {
              if (cancelled) return;
              set_unlock_account_id(account_id);
              set_gate_state("unlock");
            },
          );

          set_unlock_account_id(null);

          if (cancelled) return;
          if (resumed) {
            const resumed_outcome = await finalize(resumed);

            if (cancelled || resumed_outcome === "signed_in") return;
            if (resumed_outcome === "unavailable") {
              set_gate_state("unavailable");

              return;
            }
          }
          set_gate_state("pair");

          return;
        }

        if (current && (await signed_in_after_boot())) {
          if (!cancelled) set_gate_state("pair");

          return;
        }
        if (cancelled) return;

        await forget_device_account(device_id).catch((caught) =>
          ignore_error("components/common/desktop_pair_gate:init", caught),
        );
        if (cancelled) return;
        if (current) {
          show_session_ended_toast(t_ref.current);
        }
        set_gate_state("pair");
      } catch (init_err) {
        if (import.meta.env.DEV) console.error(init_err);
        if (!cancelled) {
          set_gate_state(
            is_keyring_locked(init_err) ? "keyring_locked" : "pair",
          );
        }
      } finally {
        if (!cancelled) set_checked(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [sign_in_with_session, signed_in_after_boot, init_key]);

  useEffect(() => {
    const was_auth = prev_auth_ref.current;

    prev_auth_ref.current = is_authenticated;

    if (!was_auth && is_authenticated) {
      clear_explicit_sign_out();
      clear_account_choice_request();
    }

    if (was_auth && !is_authenticated && checked && is_tauri()) {
      set_gate_state("loading");
      set_init_key((k) => k + 1);
    }
  }, [is_authenticated, checked]);

  useEffect(() => {
    if (!is_authenticated || !is_tauri()) return;

    import("@/services/account_recovery")
      .then((module) => module.restore_signed_in_accounts())
      .catch((caught) =>
        ignore_error("components/common/desktop_pair_gate:recovery", caught),
      );
  }, [is_authenticated]);

  const retry_device_sign_in = useCallback(() => {
    set_retry_round((round) => round + 1);
    set_gate_state("loading");
    set_init_key((k) => k + 1);
  }, []);

  const link_device_again = useCallback(async () => {
    await erase_device_pairing().catch((caught) =>
      ignore_error("components/common/desktop_pair_gate:link_again", caught),
    );
    set_gate_state("pair");
  }, []);

  useEffect(() => {
    const waiting =
      gate_state === "unavailable" ||
      gate_state === "accounts_unavailable" ||
      gate_state === "keyring_locked";

    if (!waiting || is_authenticated) return;

    const timer = setTimeout(
      retry_device_sign_in,
      unavailable_retry_delay(retry_round),
    );

    window.addEventListener("online", retry_device_sign_in);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("online", retry_device_sign_in);
    };
  }, [gate_state, is_authenticated, retry_round, retry_device_sign_in]);

  if (!is_tauri() || is_authenticated) {
    return <>{children}</>;
  }

  if (!checked) return <FullPageLoader />;

  const index = accounts.findIndex(
    (account) => account.id === current_account_id,
  );
  const next_account = [
    ...accounts.slice(index + 1),
    ...accounts.slice(0, Math.max(0, index)),
  ].find((account) => account.kind !== "shared" && account.device_id);

  const saved_accounts = accounts.filter(
    (account) => account.kind !== "shared",
  );
  const offers_choice = choice_requested && saved_accounts.length > 0;
  const linked_account_id = link_target
    ? link_target.account_id
    : current_account_id;
  const linked_account = saved_accounts.find(
    (account) => account.id === linked_account_id,
  );

  const use_account = async (account_id: string) => {
    set_gate_state("loading");
    try {
      await switch_to_account(account_id);
      if ((await get_current_account())?.id === account_id) return;
    } catch {
      show_toast(t("settings.switch_failed"), "error");
    }
    set_gate_state("pair");
  };

  const use_another_account = async () => {
    if (next_account) await use_account(next_account.id);
  };

  const choose_account = (account_id: string) => {
    const account = saved_accounts.find((saved) => saved.id === account_id);

    if (!account?.device_id || account_id === current_account_id) {
      set_link_target({ account_id });

      return;
    }
    void use_account(account_id);
  };

  if (gate_state === "pair" && offers_choice && !link_target) {
    if (is_loading) return <FullPageLoader />;

    return (
      <AccountChooserPanel
        accounts={saved_accounts}
        body={t("auth.account_chooser_signed_out_body")}
        on_add={() => set_link_target({ account_id: null })}
        on_choose={(account) => choose_account(account.id)}
      />
    );
  }

  if (gate_state === "pair") {
    const back_to_choice = offers_choice
      ? () => set_link_target(null)
      : undefined;
    const switch_account =
      next_account && !is_loading ? use_another_account : undefined;

    return (
      <DesktopCodeSignIn
        account_email={linked_account?.user.email}
        cancel_label={t("auth.link_device_use_another_account")}
        on_cancel={back_to_choice ?? switch_account}
        on_signed_in={sign_in_with_session}
      />
    );
  }

  if (gate_state === "unlock" && unlock_account_id) {
    const lock_config = get_app_lock_config(unlock_account_id);
    const pin_type = lock_config?.pin_type ?? "numeric";

    return (
      <WebPinOverlay
        account_id={unlock_account_id}
        digits={pin_type === "numeric" ? lock_config?.digits || 4 : 0}
        on_sign_out={() => settle_app_unlock(unlock_account_id, false)}
        on_unlock={() => settle_app_unlock(unlock_account_id, true)}
        pin_type={pin_type}
        reduce_motion={reduce_motion}
        t={t}
      />
    );
  }

  return (
    <div className="fixed inset-0 overflow-y-auto transition-colors duration-200 bg-surf-primary">
      <div className="min-h-full flex items-center justify-center px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={gate_state}
            animate="animate"
            className="flex flex-col items-center"
            exit="exit"
            initial={reduce_motion ? false : "initial"}
            transition={page_transition}
            variants={page_variants}
          >
            <Logo />
            {gate_state === "unavailable" ||
            gate_state === "accounts_unavailable" ||
            gate_state === "keyring_locked" ? (
              <div className="flex flex-col items-center w-full max-w-sm px-4">
                <p className="text-sm mt-6 leading-relaxed text-txt-tertiary text-center">
                  {gate_state === "unavailable"
                    ? t("errors.connection_failed")
                    : gate_state === "keyring_locked"
                      ? t("auth.link_keys_locked_description")
                      : t("errors.saved_accounts_unavailable")}
                </p>
                <button
                  className="aster_btn aster_btn_depth aster_btn_xl w-full mt-6"
                  type="button"
                  onClick={retry_device_sign_in}
                >
                  {t("common.retry")}
                </button>
                {gate_state === "unavailable" &&
                  next_account &&
                  !is_loading && (
                    <button
                      className="aster_btn aster_btn_secondary aster_btn_xl w-full mt-3"
                      type="button"
                      onClick={use_another_account}
                    >
                      {t("auth.link_device_use_another_account")}
                    </button>
                  )}
                {gate_state === "accounts_unavailable" && (
                  <button
                    className="aster_btn aster_btn_secondary aster_btn_xl w-full mt-3"
                    type="button"
                    onClick={() => set_gate_state("pair")}
                  >
                    {t("auth.sign_in")}
                  </button>
                )}
                {gate_state === "keyring_locked" && (
                  <button
                    className="aster_btn aster_btn_secondary aster_btn_xl w-full mt-3"
                    type="button"
                    onClick={link_device_again}
                  >
                    {t("auth.link_device_again")}
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-8">
                <Spinner size="md" />
              </div>
            )}
            {gate_state === "completing" && (
              <p className="text-sm mt-4 text-txt-muted">
                {t("auth.signing_in")}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

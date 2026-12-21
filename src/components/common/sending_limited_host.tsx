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
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { show_toast } from "@aster/ui";
import { use_auth } from "@/contexts/auth/use_auth_hook";
import { ignore_error } from "@/lib/ignore_error";
import { use_i18n } from "@/lib/i18n/context";
import { BILLING_UPDATED_EVENT } from "@/lib/payment_action";
import {
  SENDING_LIMITED_EVENT,
  SENDING_RESTORED_EVENT,
  get_sending_state,
  is_sending_limited,
  refresh_sending_state,
  reset_sending_state,
  subscribe_sending_state,
} from "@/services/sending_state";
import { show_upgrade_plans, use_upgrade_state } from "@/stores/upgrade_store";

const TOAST_DURATION_MS = 8000;
const REPEAT_WINDOW_MS = 1500;
const PURCHASE_RECHECK_DELAYS_MS = [3000, 10_000, 30_000];
const PLAN_CHANGED_EVENT = "aster:plan-changed";

export function SendingLimitedHost() {
  const { t } = use_i18n();
  const { user } = use_auth();
  const user_id = user?.id ?? null;
  const state = useSyncExternalStore(
    subscribe_sending_state,
    get_sending_state,
  );
  const { is_open: is_upgrade_open } = use_upgrade_state();
  const was_upgrade_open = useRef(false);
  const last_shown_at = useRef(0);
  const [is_dialog_open, set_is_dialog_open] = useState(false);

  useEffect(() => {
    reset_sending_state();
    last_shown_at.current = 0;
    if (!user_id) return;

    void refresh_sending_state();

    const recheck_timers: number[] = [];

    const refresh_when_visible = () => {
      if (document.visibilityState === "visible") void refresh_sending_state();
    };

    const refresh_after_purchase = () => {
      void refresh_sending_state();

      for (const delay_ms of PURCHASE_RECHECK_DELAYS_MS) {
        recheck_timers.push(
          window.setTimeout(() => {
            if (is_sending_limited()) void refresh_sending_state();
          }, delay_ms),
        );
      }
    };

    const resume_held_sends = () => {
      void import("@/native/offline_queue")
        .then((queue) => queue.resume_held_sends())
        .catch((caught) =>
          ignore_error("components/common/sending_limited_host:resume", caught),
        );
    };

    document.addEventListener("visibilitychange", refresh_when_visible);
    window.addEventListener("focus", refresh_when_visible);
    window.addEventListener(PLAN_CHANGED_EVENT, refresh_after_purchase);
    window.addEventListener(BILLING_UPDATED_EVENT, refresh_after_purchase);
    window.addEventListener(SENDING_RESTORED_EVENT, resume_held_sends);

    return () => {
      recheck_timers.forEach((timer) => window.clearTimeout(timer));
      document.removeEventListener("visibilitychange", refresh_when_visible);
      window.removeEventListener("focus", refresh_when_visible);
      window.removeEventListener(PLAN_CHANGED_EVENT, refresh_after_purchase);
      window.removeEventListener(BILLING_UPDATED_EVENT, refresh_after_purchase);
      window.removeEventListener(SENDING_RESTORED_EVENT, resume_held_sends);
    };
  }, [user_id]);

  useEffect(() => {
    if (was_upgrade_open.current && !is_upgrade_open) {
      void refresh_sending_state();
    }
    was_upgrade_open.current = is_upgrade_open;
  }, [is_upgrade_open]);

  useEffect(() => {
    if (!state.limited) set_is_dialog_open(false);
  }, [state.limited]);

  useEffect(() => {
    const show_limited_toast = () => {
      const now = Date.now();

      if (now - last_shown_at.current < REPEAT_WINDOW_MS) return;
      last_shown_at.current = now;

      show_toast(t("errors.sending_limited"), "warning", TOAST_DURATION_MS, {
        label: get_sending_state().can_verify_by_upgrade
          ? t("common.upgrade")
          : t("common.learn_more"),
        on_click: () => set_is_dialog_open(true),
      });
    };

    window.addEventListener(SENDING_LIMITED_EVENT, show_limited_toast);

    return () =>
      window.removeEventListener(SENDING_LIMITED_EVENT, show_limited_toast);
  }, [t]);

  const close_dialog = () => set_is_dialog_open(false);
  const can_verify = state.can_verify_by_upgrade;

  return (
    <ConfirmationModal
      cancel_text={t("common.not_now")}
      confirm_text={
        can_verify
          ? t("errors.sending_limited_verify_action")
          : t("common.close")
      }
      is_open={is_dialog_open}
      message={
        can_verify
          ? t("errors.sending_limited_body_verify")
          : t("errors.sending_limited_body")
      }
      on_cancel={close_dialog}
      on_confirm={() => {
        close_dialog();
        if (can_verify) show_upgrade_plans();
      }}
      show_cancel={can_verify}
      title={t("errors.sending_limited")}
    />
  );
}

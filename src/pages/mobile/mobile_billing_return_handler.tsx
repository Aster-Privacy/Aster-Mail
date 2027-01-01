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
import { set_checkout_confirming } from "@/lib/checkout_confirmation";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  activate_subscription,
  clear_checkout_target,
  get_subscription,
  read_checkout_target,
  request_checkout_resume,
} from "@/services/api/billing";
import { request_cache } from "@/services/api/request_cache";
import {
  is_activated_plan,
  wait_for_slow_activation,
} from "@/lib/billing_activation_poll";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import {
  show_toast,
  TOAST_DURATION_BILLING_MS,
} from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { use_auth } from "@/contexts/auth_context";
import { request_special_offer_checkout } from "@/stores/special_offer_store";
import { ignore_error } from "@/lib/ignore_error";
import { is_resumable_checkout_plan } from "@/components/settings/billing/billing_constants";
import { SpecialOfferSuccessModal } from "@/components/upgrade/special_offer_success_modal";
import {
  show_checkout_cancelled_upgrade,
  type UpgradeInterval,
} from "@/stores/upgrade_store";

const BILLING_RETURN_KEY = "aster_billing_return";
const MAX_ATTEMPTS = 8;

function upgrade_interval_for(billing_interval: string): UpgradeInterval {
  if (billing_interval === "month") return "month";
  if (billing_interval === "biennial") return "biennial";

  return "year";
}

function read_key(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch (caught) {
    ignore_error("pages/mobile/mobile_billing_return_handler:read_key", caught);

    return null;
  }
}

function clear_key(key: string) {
  try {
    sessionStorage.removeItem(key);
  } catch (caught) {
    ignore_error(
      "pages/mobile/mobile_billing_return_handler:clear_key",
      caught,
    );
  }
}

export function MobileBillingReturnHandler() {
  const { t } = use_i18n();
  const { is_authenticated } = use_auth();
  const navigate = useNavigate();
  const handled = useRef(false);
  const disposed = useRef(false);
  const [offer_welcome, set_offer_welcome] = useState<string | null>(null);

  useEffect(() => {
    disposed.current = false;

    return () => {
      disposed.current = true;
      set_checkout_confirming(false);
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const billing = params.get("billing");

    if (billing !== "success" && billing !== "cancelled") return;

    try {
      sessionStorage.setItem(BILLING_RETURN_KEY, billing);
    } catch (caught) {
      ignore_error("pages/mobile/mobile_billing_return_handler:stash", caught);
    }
    params.delete("billing");
    const query = params.toString();

    window.history.replaceState(
      {},
      "",
      window.location.pathname + (query ? `?${query}` : ""),
    );
  }, []);

  useEffect(() => {
    if (!is_authenticated || handled.current) return;

    const billing = read_key(BILLING_RETURN_KEY);

    if (!billing) return;

    handled.current = true;
    clear_key(BILLING_RETURN_KEY);

    if (billing === "cancelled") {
      const target = read_checkout_target();

      if (
        target?.special_offer &&
        request_special_offer_checkout(
          target.billing_interval === "year" ? "year" : "month",
          target.plan_code,
        )
      ) {
        clear_checkout_target();

        return;
      }

      if (
        target &&
        is_resumable_checkout_plan(target.plan_code) &&
        window.location.pathname.includes("/settings/billing")
      ) {
        request_checkout_resume();

        return;
      }

      const resumed =
        target && is_resumable_checkout_plan(target.plan_code)
          ? show_checkout_cancelled_upgrade({
              plan_code: target.plan_code,
              interval: upgrade_interval_for(target.billing_interval),
            })
          : false;

      if (!resumed) {
        if (!target || !is_resumable_checkout_plan(target.plan_code))
          clear_checkout_target();

        show_toast(
          t("settings.billing_checkout_cancelled"),
          "info",
          TOAST_DURATION_BILLING_MS,
        );
      }

      return;
    }

    set_checkout_confirming(true);
    void (async () => {
      request_cache.invalidate("/payments/v1");
      invalidate_mail_stats();
      try {
        await activate_subscription();
      } catch (caught) {
        ignore_error(
          "pages/mobile/mobile_billing_return_handler:activate",
          caught,
        );
      }

      const checkout_target = read_checkout_target();
      const target = checkout_target?.plan_code ?? null;

      clear_checkout_target();

      const welcome = (open_billing: boolean) => {
        request_cache.invalidate("/sync/v1");
        invalidate_mail_stats();
        window.dispatchEvent(new CustomEvent("aster:plan-changed"));
        if (open_billing) navigate("/settings/billing");
        if (checkout_target?.special_offer) {
          set_offer_welcome(target ?? "");
        } else {
          show_toast(t("settings.checkout_welcome"), "success");
        }
      };

      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        await new Promise((resolve) =>
          setTimeout(resolve, attempt === 0 ? 800 : 1500),
        );
        if (disposed.current) return;
        request_cache.invalidate("/payments/v1");
        const response = await get_subscription();

        if (
          response.data &&
          is_activated_plan(response.data.plan.code, target)
        ) {
          set_checkout_confirming(false);
          welcome(true);

          return;
        }
      }

      request_cache.invalidate("/payments/v1");
      request_cache.invalidate("/sync/v1");
      invalidate_mail_stats();
      window.dispatchEvent(new CustomEvent("aster:plan-changed"));
      set_checkout_confirming(false);
      show_toast(
        t("settings.payment_processing_delayed"),
        "info",
        TOAST_DURATION_BILLING_MS,
      );

      const late = await wait_for_slow_activation(
        target,
        () => disposed.current,
      );

      if (late) welcome(false);
    })().finally(() => set_checkout_confirming(false));
  }, [is_authenticated, navigate, t]);

  return (
    <SpecialOfferSuccessModal
      is_open={offer_welcome !== null}
      on_close={() => set_offer_welcome(null)}
      plan_code={offer_welcome}
    />
  );
}

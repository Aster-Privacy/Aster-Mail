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
import type { StatusBannerAction } from "@aster/ui";
import type { PaymentPastDueState } from "@/hooks/use_payment_past_due";

import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import { StatusBanner } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { open_invoice_payment } from "@/lib/invoice_payment";

interface PaymentPastDueBannerProps {
  state: PaymentPastDueState;
  on_update_payment: () => void;
  animated?: boolean;
  reduce_motion?: boolean;
}

export function PaymentPastDueBanner({
  state,
  on_update_payment,
  animated = false,
  reduce_motion = false,
}: PaymentPastDueBannerProps): JSX.Element | null {
  const { t } = use_i18n();

  if (!state.is_past_due && state.confirm_pay_url) {
    const confirm_pay_url = state.confirm_pay_url;

    return (
      <StatusBanner
        actions={[
          {
            label: t("common.billing_confirm_action"),
            on_click: () => open_invoice_payment(confirm_pay_url),
          },
        ]}
        animated={animated}
        icon={ExclamationTriangleIcon}
        message={t("common.billing_confirm_body")}
        reduce_motion={reduce_motion}
        role="alert"
        tone="warning"
        variant="alert"
      />
    );
  }

  if (!state.is_past_due) return null;

  const plan = state.plan_name ?? "";
  const days = state.days_left;
  const message = state.pay_url
    ? days !== null && days > 1
      ? t("common.payment_past_due_pay_message_days", { plan, days })
      : t("common.payment_past_due_pay_message", { plan })
    : days !== null && days > 1
      ? t("common.payment_past_due_message_days", { days })
      : t("common.payment_past_due_message");

  const pay_url = state.pay_url;
  const actions: StatusBannerAction[] = pay_url
    ? [
        {
          label: t("common.pay_now"),
          on_click: () => open_invoice_payment(pay_url),
          emphasis: "primary",
          background: "rgba(255, 255, 255, 0.26)",
          hover_background: "rgba(255, 255, 255, 0.38)",
        },
        {
          label: t("settings.update_payment_method"),
          on_click: on_update_payment,
          emphasis: "secondary",
        },
      ]
    : [
        {
          label: t("common.payment_past_due_action"),
          on_click: on_update_payment,
        },
      ];

  return (
    <StatusBanner
      actions={actions}
      animated={animated}
      className={
        pay_url
          ? "max-sm:[&>div]:flex-wrap max-sm:[&>div]:gap-y-1.5 max-sm:[&>div]:py-2 max-sm:[&>div>div:first-child]:basis-full max-sm:[&>div>div:last-child]:ms-5"
          : undefined
      }
      icon={ExclamationTriangleIcon}
      message={message}
      reduce_motion={reduce_motion}
      role="alert"
      tone="danger"
      variant={pay_url ? "prompt" : "alert"}
    />
  );
}

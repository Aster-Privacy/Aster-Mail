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
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Button, Island } from "@aster/ui";
import { CheckCircleIcon, LightBulbIcon } from "@heroicons/react/24/solid";

import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { AsterPlanTitle } from "@/components/common/aster_plan_title";
import { use_auth } from "@/contexts/auth_context";
import { use_i18n } from "@/lib/i18n/context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { alias_cap_offer_for_plan } from "@/lib/alias_usage";
import { format_price } from "@/services/api/billing";
import {
  PLAN_TIERS,
  convert_cents,
  detect_currency_from_locale,
} from "@/components/settings/billing/billing_constants";
import { use_currency_rates } from "@/components/settings/billing/use_currency_rates";
import {
  close_alias_cap_upsell,
  use_alias_cap_upsell_state,
} from "@/stores/alias_cap_upsell_store";
import {
  is_on_auth_route,
  show_plan_limit_upgrade,
} from "@/stores/upgrade_store";

export function AliasCapUpsellModal() {
  const { t } = use_i18n();
  const location = useLocation();
  const state = use_alias_cap_upsell_state();
  const { is_authenticated } = use_auth();
  const { limits, plan_code } = use_plan_limits();
  const [currency, set_currency] = useState("usd");

  use_currency_rates();

  useEffect(() => {
    set_currency(detect_currency_from_locale());
  }, []);

  const is_blocked = is_on_auth_route(location.pathname) || !is_authenticated;

  useEffect(() => {
    if (is_blocked && state.is_open) close_alias_cap_upsell();
  }, [is_blocked, state.is_open]);

  const alias_limit_info = limits?.limits.max_email_aliases ?? null;
  const used = state.used ?? alias_limit_info?.current ?? 0;
  const limit = state.limit ?? alias_limit_info?.limit ?? 0;

  const offer = useMemo(
    () => alias_cap_offer_for_plan(plan_code ?? null),
    [plan_code],
  );

  const offer_tier = useMemo(
    () => PLAN_TIERS.find((tier) => tier.id === offer?.plan_code) ?? null,
    [offer],
  );

  const alternative_tier = useMemo(() => {
    if (!offer_tier || offer?.is_unlimited) return null;

    return PLAN_TIERS.find((tier) => tier.id === "nova") ?? null;
  }, [offer, offer_tier]);

  if (!offer || !offer_tier) return null;

  const monthly_price = format_price(
    convert_cents(offer_tier.monthly_cents, currency),
    currency,
  );

  const perks = [
    offer.is_unlimited
      ? t("settings.special_offer_feature_aliases")
      : t("settings.plan_f_aliases", { value: offer.alias_allowance }),
    t("settings.plan_f_alias_avatars"),
    t("settings.feature_per_alias_rules"),
    t("settings.feature_alias_stats_restore"),
  ];

  const open_plans = () => {
    close_alias_cap_upsell();
    show_plan_limit_upgrade({
      resource: "aliases",
      plan_code: offer_tier.id,
      interval: "month",
    });
  };

  return (
    <Modal
      is_open={state.is_open && !is_blocked}
      on_close={close_alias_cap_upsell}
      size="md"
    >
      <ModalHeader>
        <ModalTitle>
          {used < limit
            ? t("settings.alias_cap_upsell_title")
            : t("common.alias_limit_reached")}
        </ModalTitle>
      </ModalHeader>

      <ModalBody className="space-y-3">
        <Island className="free_plan_banner" padding="none" tone="accent">
          <div className="space-y-4 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <AsterPlanTitle
                className="text-[24px] text-txt-primary"
                name={offer_tier.name}
              />
              <p className="text-txt-muted">
                <span className="text-2xl font-bold text-txt-primary">
                  {monthly_price}
                </span>
                <span className="text-sm">{t("settings.per_month_short")}</span>
              </p>
            </div>
            <ul className="space-y-2">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-2.5 text-sm text-txt-primary"
                >
                  <CheckCircleIcon
                    aria-hidden="true"
                    className="h-[18px] w-[18px] shrink-0"
                    style={{ color: "var(--accent-blue)" }}
                  />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </Island>
        {alternative_tier && (
          <p className="flex items-start justify-center gap-2 text-sm text-txt-muted">
            <LightBulbIcon
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <span>
              <span className="font-medium text-txt-primary">
                {t("common.tip")}:
              </span>{" "}
              {t("settings.alias_cap_upsell_alternative", {
                plan: alternative_tier.name,
              })}
            </span>
          </p>
        )}
      </ModalBody>

      <ModalFooter>
        <Button variant="outline" onClick={close_alias_cap_upsell}>
          {t("common.not_now")}
        </Button>
        <Button variant="depth" onClick={open_plans}>
          {t("settings.alias_cap_upsell_cta", { plan: offer_tier.name })}
        </Button>
      </ModalFooter>
    </Modal>
  );
}

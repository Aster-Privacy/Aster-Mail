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
import type { SpecialOfferStatus } from "@/services/api/offers";

import { GiftIcon } from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";

import { show_toast } from "@/components/toast/simple_toast";
import { gift_campaign_plan_codes } from "@/components/upgrade/gift_plan_picker";
import { use_preferences } from "@/contexts/preferences_context";
import { use_in_app_offers_enabled } from "@/hooks/use_offer_preferences";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { use_i18n } from "@/lib/i18n/context";
import { show_special_offer } from "@/stores/special_offer_store";
import { use_special_offer_status } from "@/stores/special_offer_status";

export function is_gift_button_visible(
  status: Pick<
    SpecialOfferStatus,
    "gifts_enabled" | "gift_percent_off" | "gift_plan_codes"
  > | null,
  plan_code: string | null,
  is_dismissed: boolean,
  offers_enabled: boolean | null,
): boolean {
  if (is_dismissed || offers_enabled !== true) return false;
  if (plan_code === null || plan_code === "free") return false;

  return gift_campaign_plan_codes(status).length > 0;
}

export function GiftTopBarButton() {
  const { t } = use_i18n();
  const { plan_code } = use_plan_limits();
  const { status } = use_special_offer_status();
  const { preferences, update_preference, has_loaded_from_server } =
    use_preferences();
  const offers_enabled = use_in_app_offers_enabled();

  if (
    !has_loaded_from_server ||
    !is_gift_button_visible(
      status,
      plan_code,
      preferences.gift_button_dismissed,
      offers_enabled,
    )
  ) {
    return null;
  }

  const hide = () => {
    update_preference("gift_button_dismissed", true, true);
    show_toast(t("settings.gift_button_hidden_toast"), "success", 3000);
  };

  return (
    <div className="hidden sm:inline-flex items-center ms-1 gap-0.5">
      <Button
        className="!h-9 !rounded-[var(--aster-radius-control)] !text-[14px] !font-medium !px-4 gap-1.5"
        size="sm"
        variant="depth"
        onClick={() => show_special_offer("manual")}
      >
        <GiftIcon aria-hidden="true" className="w-4 h-4" />
        {t("settings.gift_buy_title")}
      </Button>
      <Tooltip tip={t("settings.gift_button_hide")}>
        <button
          aria-label={t("settings.gift_button_hide")}
          className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] focus:outline-none"
          type="button"
          onClick={hide}
        >
          <XMarkIcon aria-hidden="true" className="h-4 w-4" />
        </button>
      </Tooltip>
    </div>
  );
}

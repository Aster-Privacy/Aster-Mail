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
import { useNavigate } from "react-router-dom";
import { GiftIcon } from "@heroicons/react/24/outline";
import { IslandDivider } from "@aster/ui";

import {
  BillingMoreRow,
  billing_row_icon,
} from "@/components/settings/billing/billing_more_section";
import { use_i18n } from "@/lib/i18n/context";
import { use_special_offer_status } from "@/stores/special_offer_status";

export function GiftBillingRow() {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const { status } = use_special_offer_status();
  const is_available =
    !!status?.gifts_enabled &&
    (status.gift_percent_off ?? 0) > 0 &&
    (status.gift_plan_codes?.length ?? 0) > 0;

  if (!is_available) return null;

  return (
    <>
      <BillingMoreRow
        description={t("settings.gift_billing_entry_body")}
        icon={billing_row_icon(GiftIcon)}
        label={t("settings.gift_billing_entry_title")}
        on_press={() => navigate("/gifts")}
      />
      <IslandDivider />
    </>
  );
}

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
import { ArrowLeftIcon } from "@/components/icons/theme_icons";

import { DomainPurchaseFlow } from "./flow";

import { use_i18n } from "@/lib/i18n/context";
import { InfoPopover } from "@/components/ui/info_popover";

interface DomainPurchasePageProps {
  initial_order_id?: string | null;
  initial_query?: string | null;
  on_close: () => void;
  on_purchased: () => void;
  on_create_address?: () => void;
  hide_header?: boolean;
}

export function DomainPurchasePage({
  initial_order_id,
  initial_query,
  on_close,
  on_purchased,
  on_create_address,
  hide_header = false,
}: DomainPurchasePageProps) {
  const { t } = use_i18n();

  return (
    <div className="@container" data-testid="domain-purchase-page">
      {!hide_header && (
        <div className="mb-5 flex items-center gap-2 -ms-2">
          <button
            aria-label={t("common.back")}
            className="w-9 h-9 flex-shrink-0 rounded-full flex items-center justify-center text-txt-secondary transition-colors hover:bg-surf-hover hover:text-txt-primary"
            type="button"
            onClick={on_close}
          >
            <ArrowLeftIcon className="h-[18px] w-[18px] rtl:-scale-x-100" />
          </button>
          <h3 className="min-w-0 flex items-center gap-2 text-base font-semibold text-txt-primary">
            {t("settings.domain_purchase_title")}
            <InfoPopover
              description={t("settings.domain_purchase_purchased_info")}
              title={t("settings.domain_purchase_title")}
            />
          </h3>
        </div>
      )}
      <DomainPurchaseFlow
        initial_order_id={initial_order_id}
        initial_query={initial_query}
        on_create_address={on_create_address}
        on_done={on_close}
        on_purchased={on_purchased}
      />
    </div>
  );
}

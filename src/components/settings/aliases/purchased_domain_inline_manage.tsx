//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { useState } from "react";
import { GlobeAltIcon } from "@heroicons/react/24/solid";
import { Button, IslandEmpty } from "@aster/ui";

import { ArrowLeftIcon } from "@/components/icons/theme_icons";
import {
  type ManageTab,
  ManageSkeleton,
  PurchasedDomainManage,
  default_manage_tab,
  manage_summary,
  use_domain_order,
} from "@/components/settings/aliases/purchased_domain_manage";
import { use_i18n } from "@/lib/i18n/context";

export function PurchasedDomainInlineManage({
  order_id,
  on_close,
}: {
  order_id: string;
  on_close: () => void;
}) {
  const { t } = use_i18n();
  const { order, set_order, status, refresh } = use_domain_order(order_id);
  const [chosen_tab, set_chosen_tab] = useState<ManageTab | null>(null);

  return (
    <div className="@container" data-testid="domain-inline-manage">
      <div className="mb-5 flex items-center gap-2 -ms-2">
        <Button
          aria-label={t("common.back")}
          className="shrink-0"
          size="icon"
          variant="ghost"
          onClick={on_close}
        >
          <ArrowLeftIcon className="h-5 w-5 rtl:-scale-x-100" />
        </Button>
        <div className="min-w-0">
          <h3 className="break-words text-base font-semibold text-txt-primary">
            {order?.domain ?? t("settings.domains_yours_title")}
          </h3>
          {order && (
            <p className="mt-0.5 text-[13px] leading-5 text-txt-muted">
              {manage_summary(order, t)}
            </p>
          )}
        </div>
      </div>
      {status === "loading" ? (
        <ManageSkeleton />
      ) : !order ? (
        <IslandEmpty
          action={
            <Button variant="secondary" onClick={on_close}>
              {t("settings.domain_manage_back_to_list")}
            </Button>
          }
          description={t("settings.domain_manage_missing_desc")}
          icon={<GlobeAltIcon />}
          title={t("settings.domain_manage_missing_title")}
        />
      ) : (
        <PurchasedDomainManage
          on_order_change={set_order}
          on_refresh={refresh}
          on_tab_change={set_chosen_tab}
          order={order}
          tab={chosen_tab ?? default_manage_tab(order)}
        />
      )}
    </div>
  );
}

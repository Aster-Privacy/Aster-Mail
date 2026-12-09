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
import type { DomainOrder } from "@/services/api/domains";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  IslandEmpty,
  IslandRow,
  IslandSection,
  IslandSections,
  SettingNote,
  Skeleton,
} from "@aster/ui";

import {
  list_domain_orders,
  set_domain_auto_renew,
} from "@/services/api/domains";
import { use_i18n } from "@/lib/i18n/context";
import { app_locale, get_display_time_zone } from "@/utils/date_format";

export const PURCHASED_DOMAINS_SETTINGS_PATH = "/settings/domains";

function is_registered(order: DomainOrder): boolean {
  return order.status === "complete" && order.order_type === "registration";
}

function format_day(value: string): string {
  return new Date(value).toLocaleDateString(app_locale(), {
    timeZone: get_display_time_zone(),
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function use_registered_orders() {
  const [orders, set_orders] = useState<DomainOrder[] | null>(null);
  const [failed, set_failed] = useState(false);

  useEffect(() => {
    let active = true;

    list_domain_orders().then((response) => {
      if (!active) return;
      if (response.data) {
        set_orders(response.data.orders.filter(is_registered));
      } else {
        set_failed(true);
        set_orders([]);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return { orders, set_orders, failed };
}

function RowsSkeleton() {
  return (
    <div
      aria-busy="true"
      className="flex flex-col gap-3 px-4 py-4"
      role="status"
    >
      {[0, 1].map((index) => (
        <div key={index} className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-28" />
          </div>
          <Skeleton className="h-8 w-28" />
        </div>
      ))}
    </div>
  );
}

function NoDomains({ on_buy }: { on_buy: () => void }) {
  const { t } = use_i18n();

  return (
    <IslandEmpty
      action={
        <Button variant="depth" onClick={on_buy}>
          {t("settings.domain_purchase_title")}
        </Button>
      }
      description={t("settings.domain_purchase_dns_empty_desc")}
      title={t("settings.domain_purchase_purchased_empty")}
    />
  );
}

function expires_label(
  order: DomainOrder,
  t: ReturnType<typeof use_i18n>["t"],
): string | undefined {
  if (!order.expires_at) return undefined;

  return t("settings.domain_purchase_purchased_expires", {
    date: format_day(order.expires_at),
  });
}

export function PurchasedDnsPanel({ on_buy }: { on_buy: () => void }) {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const { orders, failed } = use_registered_orders();

  return (
    <IslandSections>
      {failed && (
        <SettingNote tone="warning">
          {t("settings.domain_purchase_orders_error")}
        </SettingNote>
      )}
      <IslandSection
        divided
        description={t("settings.domain_purchase_dns_desc")}
        title={t("settings.domain_purchase_purchased_label")}
      >
        {orders === null ? (
          <RowsSkeleton />
        ) : orders.length === 0 ? (
          <NoDomains on_buy={on_buy} />
        ) : (
          orders.map((order) => (
            <IslandRow
              key={order.id}
              description={expires_label(order, t)}
              label={order.domain}
              trailing={
                <Button
                  aria-label={`${t("settings.domain_purchase_manage_dns")} ${order.domain}`}
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    navigate(
                      `/domains/manage/${encodeURIComponent(order.id)}?tab=dns`,
                      { state: { domain_purchase_pushed: true } },
                    )
                  }
                >
                  {t("settings.domain_purchase_manage_dns")}
                </Button>
              }
            />
          ))
        )}
      </IslandSection>
    </IslandSections>
  );
}

export function PurchasedDomainSettingsPanel({
  on_buy,
}: {
  on_buy: () => void;
}) {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const { orders, set_orders, failed } = use_registered_orders();
  const [saving_id, set_saving_id] = useState<string | null>(null);
  const [error, set_error] = useState<string | null>(null);

  const patch_order = (id: string, auto_renew: boolean) =>
    set_orders((current) =>
      current
        ? current.map((order) =>
            order.id === id ? { ...order, auto_renew } : order,
          )
        : current,
    );

  const toggle = async (order: DomainOrder, enabled: boolean) => {
    patch_order(order.id, enabled);
    set_saving_id(order.id);
    set_error(null);
    const response = await set_domain_auto_renew(order.id, enabled);

    set_saving_id(null);
    if (response.data) {
      patch_order(order.id, response.data.auto_renew);

      return;
    }
    patch_order(order.id, !enabled);
    set_error(
      response.error ?? t("settings.domain_purchase_manage_auto_renew_error"),
    );
  };

  return (
    <IslandSections>
      {failed && (
        <SettingNote tone="warning">
          {t("settings.domain_purchase_orders_error")}
        </SettingNote>
      )}
      {error && <SettingNote tone="warning">{error}</SettingNote>}
      <IslandSection
        divided
        description={t("settings.domain_purchase_settings_renewal_desc")}
        title={t("settings.domain_purchase_settings_renewal_title")}
      >
        {orders === null ? (
          <RowsSkeleton />
        ) : orders.length === 0 ? (
          <NoDomains on_buy={on_buy} />
        ) : (
          orders.map((order) => {
            const can_toggle = order.auto_renew_available || order.auto_renew;

            return (
              <IslandRow
                key={order.id}
                description={
                  order.auto_renew
                    ? t("settings.domain_purchase_manage_auto_renew_on_note")
                    : t("settings.domain_purchase_manage_auto_renew_note")
                }
                label={order.domain}
                toggle={
                  can_toggle
                    ? {
                        checked: order.auto_renew,
                        on_change: (checked) => void toggle(order, checked),
                        disabled: saving_id === order.id,
                        size: "lg",
                        aria_label: `${t("settings.domain_purchase_auto_renew_label")} ${order.domain}`,
                      }
                    : undefined
                }
              />
            );
          })
        )}
      </IslandSection>
      <IslandSection
        divided
        title={t("settings.domain_purchase_settings_addresses_title")}
      >
        <IslandRow
          description={t("settings.domain_purchase_settings_addresses_desc")}
          label={t("settings.aliases_and_domains")}
          trailing={
            <Button
              size="sm"
              variant="outline"
              onClick={() => navigate(PURCHASED_DOMAINS_SETTINGS_PATH)}
            >
              {t("common.manage")}
            </Button>
          }
        />
      </IslandSection>
    </IslandSections>
  );
}

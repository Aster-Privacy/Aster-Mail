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

import { useEffect, useMemo, useState } from "react";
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
import { Input } from "@/components/ui/input";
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

    list_domain_orders()
      .then((response) => {
        if (!active) return;
        if (response.data) {
          set_orders(response.data.orders.filter(is_registered));
        } else {
          set_failed(true);
          set_orders([]);
        }
      })
      .catch(() => {
        if (!active) return;
        set_failed(true);
        set_orders([]);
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

const DOMAIN_FILTER_THRESHOLD = 6;
const EXPIRY_WARNING_MS = 30 * 24 * 60 * 60 * 1000;

export function expires_soon(order: DomainOrder, now = Date.now()): boolean {
  if (!order.expires_at || order.auto_renew) return false;
  const expires = Date.parse(order.expires_at);

  return Number.isFinite(expires) && expires - now <= EXPIRY_WARNING_MS;
}

export function PurchasedDnsPanel({ on_buy }: { on_buy: () => void }) {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const { orders, failed } = use_registered_orders();
  const [filter, set_filter] = useState("");

  const needle = filter.trim().toLowerCase();
  const show_filter = (orders?.length ?? 0) >= DOMAIN_FILTER_THRESHOLD;
  const visible_orders = useMemo(
    () =>
      orders && needle
        ? orders.filter((order) => order.domain.toLowerCase().includes(needle))
        : orders,
    [orders, needle],
  );

  const open_order = (order: DomainOrder, tab: "dns" | "registration") =>
    navigate(`/domains/manage/${encodeURIComponent(order.id)}?tab=${tab}`, {
      state: { domain_purchase_pushed: true },
    });

  return (
    <IslandSections>
      {failed && (
        <SettingNote tone="warning">
          {t("settings.domain_purchase_orders_error")}
        </SettingNote>
      )}
      {show_filter && (
        <Input
          aria-label={t("settings.domain_dns_filter_placeholder")}
          autoCapitalize="off"
          autoComplete="off"
          data-testid="dns-hub-filter"
          placeholder={t("settings.domain_dns_filter_placeholder")}
          spellCheck={false}
          type="search"
          value={filter}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            set_filter(event.target.value)
          }
        />
      )}
      <IslandSection
        divided
        description={
          orders && orders.length > 0
            ? t("settings.domain_purchase_dns_desc")
            : undefined
        }
        title={t("settings.domain_purchase_nav_dns")}
      >
        {orders === null ? (
          <RowsSkeleton />
        ) : orders.length === 0 ? (
          <NoDomains on_buy={on_buy} />
        ) : visible_orders && visible_orders.length === 0 ? (
          <IslandEmpty title={t("settings.domain_dns_filter_empty")} />
        ) : (
          visible_orders?.map((order) => {
            const lapsing = expires_soon(order) && !!order.expires_at;

            return (
              <IslandRow
                key={order.id}
                description={
                  lapsing && order.expires_at ? (
                    <span
                      className="text-[var(--color-warning)]"
                      data-testid="dns-hub-expires-soon"
                    >
                      {t("settings.domain_dns_expires_soon", {
                        date: format_day(order.expires_at),
                      })}
                    </span>
                  ) : (
                    expires_label(order, t)
                  )
                }
                label={order.domain}
                layout="stacked"
                trailing={
                  <div className="flex flex-wrap items-center gap-2">
                    {lapsing && (
                      <Button
                        aria-label={`${t("settings.domain_purchase_renew")} ${order.domain}`}
                        size="sm"
                        variant="depth"
                        onClick={() => open_order(order, "registration")}
                      >
                        {t("settings.domain_purchase_renew")}
                      </Button>
                    )}
                    <Button
                      aria-label={`${t("settings.domain_purchase_manage_dns")} ${order.domain}`}
                      size="sm"
                      variant="outline"
                      onClick={() => open_order(order, "dns")}
                    >
                      {t("settings.domain_purchase_manage_dns")}
                    </Button>
                  </div>
                }
              />
            );
          })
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

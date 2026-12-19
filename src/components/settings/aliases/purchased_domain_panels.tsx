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
import { PageLoadingNotice } from "@/components/common/page_loading_notice";
import type { DomainOrder } from "@/services/api/domains";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircleIcon,
  ShieldCheckIcon,
  ServerStackIcon,
  CreditCardIcon,
  GlobeAltIcon,
  AtSymbolIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/solid";
import {
  Badge,
  Button,
  Island,
  IslandEmpty,
  IslandRow,
  IslandSection,
  IslandSections,
  SettingNote,
} from "@aster/ui";

import {
  list_domain_orders,
  set_domain_auto_renew,
} from "@/services/api/domains";
import { Input } from "@/components/ui/input";
import { use_i18n } from "@/lib/i18n/context";
import { format_registry_day } from "@/components/settings/aliases/registry_date";
import { DomainsWordmark } from "@/components/settings/aliases/domain_purchase_flow/domains_wordmark";

export const PURCHASED_DOMAINS_SETTINGS_PATH = "/settings/domains";

function is_registered(order: DomainOrder): boolean {
  return order.status === "complete" && order.order_type === "registration";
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

function NoDomains({
  on_buy,
  description,
}: {
  on_buy: () => void;
  description?: string;
}) {
  const { t } = use_i18n();

  return (
    <IslandEmpty
      action={
        <Button variant="depth" onClick={on_buy}>
          {t("settings.domain_purchase_title")}
        </Button>
      }
      description={description}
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
    date: format_registry_day(order.expires_at),
  });
}

const DOMAIN_FILTER_THRESHOLD = 6;
const EXPIRY_WARNING_MS = 30 * 24 * 60 * 60 * 1000;

export function expires_soon(order: DomainOrder, now = Date.now()): boolean {
  if (!order.expires_at || order.auto_renew) return false;
  const expires = Date.parse(order.expires_at);

  return Number.isFinite(expires) && expires - now <= EXPIRY_WARNING_MS;
}

const PREVIEW_RECORDS = [
  { type: "MX", name: "@", key: "settings.domain_dns_preview_mx" },
  { type: "TXT", name: "@", key: "settings.domain_dns_preview_spf" },
  {
    type: "TXT",
    name: "aster._domainkey",
    key: "settings.domain_dns_preview_dkim",
  },
  { type: "TXT", name: "_dmarc", key: "settings.domain_dns_preview_dmarc" },
] as const;

const DIVIDER = "border-[var(--aster-island-divider,var(--border-secondary))]";

const ACCENT_TEXT = "text-[var(--accent-color,var(--color-primary))]";

function DnsRecordsPreview() {
  const { t } = use_i18n();

  return (
    <Island className="overflow-hidden" padding="none">
      <div className={`border-b px-5 py-4 ${DIVIDER}`}>
        <h3 className="text-[15px] font-semibold leading-6 text-txt-primary">
          {t("settings.domain_dns_preview_title")}
        </h3>
        <p className="mt-1 text-[13px] leading-5 text-txt-secondary">
          {t("settings.domain_dns_preview_desc")}
        </p>
      </div>
      <div data-testid="dns-records-preview" role="table">
        {PREVIEW_RECORDS.map((record, index) => (
          <div
            key={record.type + record.name}
            className={`grid grid-cols-[52px_minmax(0,1fr)] items-center gap-x-4 gap-y-1 px-5 py-3.5 @2xl:grid-cols-[52px_minmax(0,150px)_minmax(0,1fr)_auto] ${index > 0 ? `border-t ${DIVIDER}` : ""}`}
            role="row"
          >
            <span role="cell">
              <Badge className="font-mono" color="blue">
                {record.type}
              </Badge>
            </span>
            <span
              className="truncate font-mono text-[13px] font-medium text-txt-primary"
              role="cell"
            >
              {record.name}
            </span>
            <span
              className="col-span-2 text-[13px] leading-5 text-txt-secondary @2xl:col-span-1"
              role="cell"
            >
              {t(record.key)}
            </span>
            <span
              className={`hidden items-center gap-1.5 text-[13px] font-medium @2xl:flex ${ACCENT_TEXT}`}
              role="cell"
            >
              <CheckCircleIcon aria-hidden="true" className="h-4 w-4" />
              {t("settings.domain_purchase_summary_included")}
            </span>
          </div>
        ))}
      </div>
    </Island>
  );
}

export function DnsIncluded() {
  const { t } = use_i18n();
  const items = [
    {
      title: t("settings.domain_purchase_summary_dns"),
      description: t("settings.domain_purchase_included_dns_desc"),
    },
    {
      title: t("settings.domain_purchase_summary_whois"),
      description: t("settings.domain_purchase_included_privacy_desc"),
    },
    {
      title: t("settings.domain_purchase_included_addresses_title"),
      description: t("settings.domain_purchase_included_addresses_desc"),
    },
    {
      title: t("settings.domain_purchase_renewal_heading"),
      description: t("settings.domain_purchase_included_renewal_desc"),
    },
  ];

  return (
    <Island
      className="overflow-hidden"
      data-testid="dns-hub-included"
      padding="none"
    >
      <div className={`border-b px-5 py-4 ${DIVIDER}`}>
        <h3 className="text-[15px] font-semibold leading-6 text-txt-primary">
          {t("settings.domain_purchase_included_heading")}
        </h3>
      </div>
      <dl>
        {items.map((item, index) => (
          <div
            key={item.title}
            className={`relative ps-14 pe-5 py-3.5 ${index > 0 ? `border-t ${DIVIDER}` : ""}`}
          >
            <dt className="text-[14px] font-medium leading-5 text-txt-primary">
              <span
                aria-hidden="true"
                className="absolute start-5 top-4 text-txt-secondary"
              >
                {
                  [
                    <ServerStackIcon key="dns" className="size-5" />,
                    <ShieldCheckIcon key="privacy" className="size-5" />,
                    <AtSymbolIcon key="address" className="size-5" />,
                    <ArrowPathIcon key="renew" className="size-5" />,
                  ][index]
                }
              </span>
              {item.title}
            </dt>
            <dd className="mt-0.5 text-[13px] leading-5 text-txt-secondary">
              {item.description}
            </dd>
          </div>
        ))}
      </dl>
    </Island>
  );
}

function DnsHubHeader({
  empty,
  on_buy,
}: {
  empty: boolean;
  on_buy: () => void;
}) {
  const { t } = use_i18n();

  return (
    <Island
      className="bg-surf-secondary"
      data-testid="dns-hub-header"
      padding="none"
    >
      <div className="flex flex-col gap-5 px-6 py-6 @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:px-8 @2xl:py-7">
        <div className="min-w-0">
          <DomainsWordmark className="h-7" />
          {empty && (
            <h3 className="mt-4 text-[20px] font-semibold leading-7 tracking-[-0.01em] text-txt-primary">
              {t("settings.domain_purchase_purchased_empty")}
            </h3>
          )}
          <p
            className={`max-w-[60ch] text-[14px] leading-6 text-txt-secondary ${empty ? "mt-1" : "mt-3"}`}
          >
            {empty
              ? t("settings.domain_purchase_dns_empty_desc")
              : t("settings.domain_purchase_dns_desc")}
          </p>
        </div>
        <Button
          className="flex-shrink-0 self-start @2xl:self-center"
          size={empty ? "lg" : "md"}
          variant={empty ? "depth" : "outline"}
          onClick={on_buy}
        >
          {t("settings.domain_purchase_title")}
        </Button>
      </div>
    </Island>
  );
}

function DomainDefaults() {
  const { t } = use_i18n();

  return (
    <IslandSection divided title={t("settings.domain_settings_defaults_title")}>
      <IslandRow
        description={t("settings.domain_purchase_included_privacy_desc")}
        icon={<ShieldCheckIcon className="size-5" />}
        label={t("settings.domain_purchase_summary_whois")}
        trailing={
          <span className="text-sm text-txt-muted">
            {t("settings.domain_purchase_summary_included")}
          </span>
        }
      />
      <IslandRow
        description={t("settings.domain_purchase_included_dns_desc")}
        icon={<ServerStackIcon className="size-5" />}
        label={t("settings.domain_purchase_summary_dns")}
        trailing={
          <span className="text-sm text-txt-muted">
            {t("settings.domain_purchase_summary_included")}
          </span>
        }
      />
      <IslandRow
        description={t("settings.domain_settings_registrar_desc")}
        icon={<GlobeAltIcon className="size-5" />}
        label={t("settings.domain_settings_registrar")}
      />
      <IslandRow
        description={t("settings.domain_purchase_card_note")}
        icon={<CreditCardIcon className="size-5" />}
        label={t("settings.domain_settings_payments")}
      />
    </IslandSection>
  );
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
    <div className="@container flex flex-col gap-4" data-testid="dns-hub">
      {orders !== null && (
        <DnsHubHeader empty={orders.length === 0} on_buy={on_buy} />
      )}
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
      {(orders === null || orders.length > 0) && (
        <IslandSection divided>
          {orders === null ? (
            <PageLoadingNotice />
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
                          date: format_registry_day(order.expires_at),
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
      )}
      <div className="grid grid-cols-1 items-start gap-4 @4xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <DnsRecordsPreview />
        <DnsIncluded />
      </div>
    </div>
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
          <PageLoadingNotice />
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
      <DomainDefaults />
    </IslandSections>
  );
}

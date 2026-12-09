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
import type {
  CustomDomain,
  DnsRecord,
  DomainOrder,
} from "@/services/api/domains";
import type { TranslationKey } from "@/lib/i18n/types";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  get_dns_records,
  list_domain_orders,
  list_domains,
  set_domain_auto_renew,
  trigger_verification,
} from "@/services/api/domains";
import { Input } from "@/components/ui/input";
import { ButtonSpinner } from "@/components/ui/spinner";
import { DnsRecordRows } from "@/components/settings/aliases/dns_record_rows";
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

function is_connected(domain: CustomDomain, orders: DomainOrder[]): boolean {
  if (domain.purchased || domain.is_purchased || domain.is_shared) return false;
  const name = domain.domain_name.toLowerCase();

  return !orders.some(
    (order) =>
      order.custom_domain_id === domain.id ||
      order.domain.toLowerCase() === name,
  );
}

export function connected_record_counts(domain: CustomDomain): {
  found: number;
  total: number;
} {
  const checks = [
    domain.txt_verified,
    domain.mx_verified,
    domain.spf_verified,
    domain.dkim_verified,
    domain.dmarc_configured,
  ];

  return { found: checks.filter(Boolean).length, total: checks.length };
}

export function record_found(domain: CustomDomain, record: DnsRecord): boolean {
  switch (record.purpose) {
    case "verification":
      return domain.txt_verified;
    case "mx":
      return domain.mx_verified;
    case "spf":
      return domain.spf_verified;
    case "dkim":
      return domain.dkim_verified;
    case "dmarc":
      return domain.dmarc_configured;
    default:
      return record.is_verified;
  }
}

const PURPOSE_TITLE_KEYS: Record<string, TranslationKey> = {
  verification: "settings.domain_step_ownership_title",
  mx: "settings.domain_step_mx_title",
  spf: "settings.domain_step_spf_title",
  dkim: "settings.domain_step_dkim_title",
  dmarc: "settings.domain_step_dmarc_title",
};

function use_connected_domains() {
  const [domains, set_domains] = useState<CustomDomain[] | null>(null);
  const [failed, set_failed] = useState(false);

  useEffect(() => {
    let active = true;

    list_domains()
      .then((response) => {
        if (!active) return;
        if (response.data) {
          set_domains(response.data.domains);
        } else {
          set_failed(true);
          set_domains([]);
        }
      })
      .catch(() => {
        if (!active) return;
        set_failed(true);
        set_domains([]);
      });

    return () => {
      active = false;
    };
  }, []);

  return { domains, set_domains, failed };
}

function ConnectedDomainRecords({
  domain,
  on_checked,
}: {
  domain: CustomDomain;
  on_checked: (patch: Partial<CustomDomain>) => void;
}) {
  const { t } = use_i18n();
  const [records, set_records] = useState<DnsRecord[] | null>(null);
  const [load_failed, set_load_failed] = useState(false);
  const [checking, set_checking] = useState(false);
  const [check_message, set_check_message] = useState<string | null>(null);
  const seq = useRef(0);

  const load = useCallback(async () => {
    const current = ++seq.current;

    set_load_failed(false);
    try {
      const response = await get_dns_records(domain.id);

      if (current !== seq.current) return;
      if (response.data) {
        set_records(response.data.records);
      } else {
        set_load_failed(true);
      }
    } catch {
      if (current === seq.current) set_load_failed(true);
    }
  }, [domain.id]);

  useEffect(() => {
    void load();

    return () => {
      seq.current += 1;
    };
  }, [load]);

  const check = async () => {
    if (checking) return;
    set_checking(true);
    set_check_message(null);
    try {
      const response = await trigger_verification(domain.id);

      if (response.data) {
        on_checked({
          status: response.data.status,
          txt_verified: response.data.txt_verified,
          mx_verified: response.data.mx_verified,
          spf_verified: response.data.spf_verified,
          dkim_verified: response.data.dkim_verified,
          dmarc_configured: response.data.dmarc_configured,
        });
        set_check_message(t("settings.domain_dns_checked"));
        await load();
      } else {
        set_check_message(
          response.error ?? t("common.something_went_wrong_try_again"),
        );
      }
    } catch {
      set_check_message(t("common.something_went_wrong_try_again"));
    } finally {
      set_checking(false);
    }
  };

  if (load_failed) {
    return (
      <div className="flex items-center justify-between gap-3 px-4 pb-4">
        <p className="text-[13px] text-txt-muted" role="alert">
          {t("settings.domain_dns_records_load_failed")}
        </p>
        <Button size="sm" variant="outline" onClick={() => void load()}>
          {t("common.retry")}
        </Button>
      </div>
    );
  }

  if (records === null) return <RowsSkeleton />;

  return (
    <div
      className="space-y-5 px-4 pb-4"
      data-testid={`connected-dns-records-${domain.id}`}
    >
      {records.map((record, index) => {
        const title_key = PURPOSE_TITLE_KEYS[record.purpose];
        const found = record_found(domain, record);

        return (
          <div
            key={`${record.purpose}-${record.record_type}-${index}`}
            className="space-y-3"
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[13px] font-medium text-txt-primary">
                {title_key ? t(title_key) : record.record_type}
              </p>
              <p
                className={`flex-shrink-0 text-[12px] ${found ? "text-txt-secondary" : "text-[var(--color-warning)]"}`}
              >
                {found
                  ? t("settings.domain_dns_record_found")
                  : t("settings.domain_dns_record_missing")}
              </p>
            </div>
            <DnsRecordRows
              domain={domain.domain_name}
              provider={null}
              record={record}
            />
          </div>
        );
      })}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          disabled={checking}
          size="sm"
          variant="depth"
          onClick={() => void check()}
        >
          {checking && (
            <span className="me-1.5 inline-flex">
              <ButtonSpinner size="xs" />
            </span>
          )}
          {t("settings.domain_dns_check_records")}
        </Button>
        {check_message && (
          <p aria-live="polite" className="text-[12px] text-txt-muted">
            {check_message}
          </p>
        )}
      </div>
    </div>
  );
}

export function PurchasedDnsPanel({ on_buy }: { on_buy: () => void }) {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const { orders, failed } = use_registered_orders();
  const {
    domains,
    set_domains,
    failed: domains_failed,
  } = use_connected_domains();
  const [filter, set_filter] = useState("");
  const [open_id, set_open_id] = useState<string | null>(null);

  const connected = useMemo(
    () =>
      domains && orders
        ? domains.filter((domain) => is_connected(domain, orders))
        : null,
    [domains, orders],
  );

  const needle = filter.trim().toLowerCase();
  const show_filter =
    (orders?.length ?? 0) + (connected?.length ?? 0) >= DOMAIN_FILTER_THRESHOLD;
  const visible_orders = useMemo(
    () =>
      orders && needle
        ? orders.filter((order) => order.domain.toLowerCase().includes(needle))
        : orders,
    [orders, needle],
  );
  const visible_connected = useMemo(
    () =>
      connected && needle
        ? connected.filter((domain) =>
            domain.domain_name.toLowerCase().includes(needle),
          )
        : connected,
    [connected, needle],
  );

  const loading = orders === null || connected === null;
  const nothing_at_all =
    !loading && orders.length === 0 && connected.length === 0;
  const filter_empty =
    !loading &&
    !nothing_at_all &&
    needle.length > 0 &&
    (visible_orders?.length ?? 0) === 0 &&
    (visible_connected?.length ?? 0) === 0;

  const patch_domain = (id: string, patch: Partial<CustomDomain>) =>
    set_domains((current) =>
      current
        ? current.map((domain) =>
            domain.id === id ? { ...domain, ...patch } : domain,
          )
        : current,
    );

  const connect_domain = () =>
    navigate("/domains/manage", {
      state: { domain_purchase_pushed: true, open_add_domain: true },
    });

  return (
    <IslandSections>
      {(failed || domains_failed) && (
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
      {loading ? (
        <IslandSection divided title={t("settings.domain_purchase_nav_dns")}>
          <RowsSkeleton />
        </IslandSection>
      ) : nothing_at_all ? (
        <IslandSection divided title={t("settings.domain_purchase_nav_dns")}>
          <IslandEmpty
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Button variant="depth" onClick={on_buy}>
                  {t("settings.domain_purchase_title")}
                </Button>
                <Button variant="outline" onClick={connect_domain}>
                  {t("settings.domain_dns_connect_domain")}
                </Button>
              </div>
            }
            description={t("settings.domain_dns_empty_desc")}
            title={t("settings.domain_dns_empty_title")}
          />
        </IslandSection>
      ) : filter_empty ? (
        <IslandSection divided title={t("settings.domain_purchase_nav_dns")}>
          <IslandEmpty title={t("settings.domain_dns_filter_empty")} />
        </IslandSection>
      ) : (
        <>
          {visible_orders && visible_orders.length > 0 && (
            <IslandSection
              divided
              description={t("settings.domain_purchase_dns_desc")}
              title={t("settings.domain_purchase_purchased_label")}
            >
              {visible_orders.map((order) => (
                <IslandRow
                  key={order.id}
                  description={
                    expires_soon(order) && order.expires_at ? (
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
                  trailing={
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {expires_soon(order) && (
                        <Button
                          aria-label={`${t("settings.domain_purchase_renew")} ${order.domain}`}
                          size="sm"
                          variant="depth"
                          onClick={() =>
                            navigate(
                              `/domains/manage/${encodeURIComponent(order.id)}?tab=registration`,
                              { state: { domain_purchase_pushed: true } },
                            )
                          }
                        >
                          {t("settings.domain_purchase_renew")}
                        </Button>
                      )}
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
                    </div>
                  }
                />
              ))}
            </IslandSection>
          )}
          {visible_connected && visible_connected.length > 0 && (
            <IslandSection
              divided
              description={t("settings.domain_dns_connected_desc")}
              title={t("settings.domain_dns_connected_title")}
            >
              {visible_connected.map((domain) => {
                const { found, total } = connected_record_counts(domain);
                const expanded = open_id === domain.id;

                return (
                  <div key={domain.id}>
                    <IslandRow
                      description={
                        found === total
                          ? t("settings.domain_dns_status_ready")
                          : t("settings.domain_dns_status_partial", {
                              found,
                              total,
                            })
                      }
                      label={domain.domain_name}
                      trailing={
                        <Button
                          aria-controls={`connected-dns-${domain.id}`}
                          aria-expanded={expanded}
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            set_open_id(expanded ? null : domain.id)
                          }
                        >
                          {expanded
                            ? t("settings.domain_dns_hide_records")
                            : t("settings.domain_dns_show_records")}
                        </Button>
                      }
                    />
                    {expanded && (
                      <div id={`connected-dns-${domain.id}`}>
                        <ConnectedDomainRecords
                          domain={domain}
                          on_checked={(patch) => patch_domain(domain.id, patch)}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </IslandSection>
          )}
          {!needle && (
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={on_buy}>
                {t("settings.domain_purchase_title")}
              </Button>
              <Button size="sm" variant="outline" onClick={connect_domain}>
                {t("settings.domain_dns_connect_domain")}
              </Button>
            </div>
          )}
        </>
      )}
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

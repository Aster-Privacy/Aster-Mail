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

import { readable_error } from "@/lib/readable_error";
import {
  ArrowPathIcon,
  ArrowRightStartOnRectangleIcon,
  EnvelopeIcon,
  LifebuoyIcon,
} from "@/components/icons/theme_icons";
import {
  ArrowPathIcon as RenewalSectionIcon,
  IdentificationIcon,
  LifebuoyIcon as SupportSectionIcon,
} from "@heroicons/react/24/solid";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Checkbox,
  IslandEmpty,
  IslandSection,
  IslandSections,
  Skeleton,
  Switch,
} from "@aster/ui";

import {
  TURNSTILE_SITE_KEY,
  TurnstileWidget,
} from "@/components/auth/turnstile_widget";
import { ButtonSpinner } from "@/components/ui/spinner";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { PurchasedDnsEditor } from "@/components/settings/aliases/purchased_dns_editor";
import { format_price, open_payment_url } from "@/services/api/billing";
import {
  get_domain_order,
  renew_domain_order,
  set_domain_auto_renew,
} from "@/services/api/domains";
import { is_tauri_env } from "@/services/api/client/helpers";
import { checked_payment_url } from "@/lib/payment_url";
import { escape_html } from "@/hooks/editor_utils";
import { use_i18n } from "@/lib/i18n/context";
import { FLOATING_ROW_CLASS } from "@/components/settings/aliases/domain_purchase_flow/shared";
import { format_registry_day } from "@/components/settings/aliases/registry_date";
import { app_locale, get_display_time_zone } from "@/utils/date_format";

const SUPPORT_ADDRESS = "hello@aster.me";
const EXPIRING_SOON_DAYS = 30;
const TRANSFER_LOCK_DAYS = 60;
const MAIL_SETUP_PATH = "/domains/manage";
const ROW_DIVIDER =
  "1px solid color-mix(in srgb, var(--text-primary) 8%, transparent)";
const FLOATING_ROW = `min-h-[84px] px-5 py-3.5 ${FLOATING_ROW_CLASS}`;

export type ManageTab = "dns" | "registration";

function format_day(value: string): string {
  return new Date(value).toLocaleDateString(app_locale(), {
    timeZone: get_display_time_zone(),
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function days_until(value: string): number {
  const ms = new Date(value).getTime() - Date.now();

  return Math.ceil(ms / 86_400_000);
}

function is_registration_complete(order: DomainOrder): boolean {
  return order.status === "complete" && order.order_type === "registration";
}

export function default_manage_tab(order: DomainOrder): ManageTab {
  return is_registration_complete(order) ? "dns" : "registration";
}

export function manage_summary(
  order: DomainOrder,
  t: ReturnType<typeof use_i18n>["t"],
): string {
  if (!order.expires_at)
    return t("settings.domain_purchase_manage_description");
  const remaining = days_until(order.expires_at);
  const date = format_registry_day(order.expires_at);

  if (order.status === "lapsed" || remaining < 0) {
    return t("settings.domain_manage_summary_lapsed", { date });
  }

  return order.auto_renew
    ? t("settings.domain_manage_summary_renews", { date })
    : t("settings.domain_manage_summary_expires", { date });
}

interface PurchasedDomainManageViewProps {
  order: DomainOrder;
  tab: ManageTab;
  on_tab_change: (tab: ManageTab) => void;
  on_order_change?: (order: DomainOrder) => void;
  captcha_pending: boolean;
  renewing: boolean;
  renew_error?: string;
  on_renew: (auto_renew: boolean, captcha_token?: string) => void;
}

export function PurchasedDomainManageView({
  order,
  tab,
  on_tab_change,
  on_order_change,
  captcha_pending,
  renewing,
  renew_error,
  on_renew,
}: PurchasedDomainManageViewProps) {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const [auto_renew, set_auto_renew] = useState(order.auto_renew);
  const [auto_renew_saving, set_auto_renew_saving] = useState(false);
  const [auto_renew_error, set_auto_renew_error] = useState<string | null>(
    null,
  );
  const [renew_opt_in, set_renew_opt_in] = useState(false);
  const [transfer_open, set_transfer_open] = useState(false);
  const [dns_blocking, set_dns_blocking] = useState(false);
  const dns_close_request = useRef<(() => void) | null>(null);
  const registered = is_registration_complete(order);

  useEffect(() => {
    set_auto_renew(order.auto_renew);
    set_auto_renew_error(null);
  }, [order.id, order.auto_renew]);

  useEffect(() => {
    set_renew_opt_in(false);
    set_transfer_open(false);
    set_dns_blocking(false);
  }, [order.id]);

  useEffect(() => {
    if (captcha_pending || renew_error) on_tab_change("registration");
  }, [captcha_pending, renew_error]);

  const handle_blocking = useCallback(
    (blocking: boolean) => set_dns_blocking(blocking),
    [],
  );

  const can_auto_renew = order.auto_renew_available || auto_renew;
  const renew_with_opt_in = !can_auto_renew && renew_opt_in;
  const renew_busy = renewing || captcha_pending;

  const toggle_auto_renew = async (enabled: boolean) => {
    set_auto_renew(enabled);
    set_auto_renew_saving(true);
    set_auto_renew_error(null);
    const response = await set_domain_auto_renew(order.id, enabled);

    set_auto_renew_saving(false);
    if (response.data) {
      set_auto_renew(response.data.auto_renew);
      on_order_change?.({ ...order, auto_renew: response.data.auto_renew });
    } else {
      set_auto_renew(!enabled);
      set_auto_renew_error(
        response.error ?? t("settings.domain_purchase_manage_auto_renew_error"),
      );
    }
  };

  const remaining_days = order.expires_at ? days_until(order.expires_at) : null;
  const is_lapsed =
    order.status === "lapsed" ||
    (remaining_days !== null && remaining_days < 0);
  const is_expiring_soon =
    !is_lapsed &&
    remaining_days !== null &&
    remaining_days <= EXPIRING_SOON_DAYS;

  const status_label = is_lapsed
    ? t("settings.domain_purchase_purchased_lapsed")
    : is_expiring_soon
      ? t("settings.domain_purchase_manage_status_expiring")
      : t("settings.domain_purchase_manage_status_active");

  const rows: { label: string; value: string; danger?: boolean }[] = [
    {
      label: t("settings.domain_purchase_manage_status"),
      value: status_label,
      danger: is_lapsed,
    },
    {
      label: t("settings.domain_purchase_manage_registered"),
      value: format_day(order.created_at),
    },
  ];

  if (order.expires_at) {
    rows.push({
      label: t("settings.domain_purchase_manage_expires"),
      value: format_registry_day(order.expires_at),
      danger: is_lapsed,
    });
  }

  rows.push({
    label: t("settings.domain_purchase_manage_term"),
    value:
      order.years === 1
        ? t("settings.domain_purchase_one_year")
        : t("settings.domain_purchase_n_years", { count: order.years }),
  });

  rows.push({
    label: t("settings.domain_purchase_manage_paid"),
    value: format_price(order.price_cents, order.currency),
  });

  const transfer_unlocks_at =
    new Date(order.created_at).getTime() + TRANSFER_LOCK_DAYS * 86_400_000;
  const transfer_locked = Date.now() < transfer_unlocks_at;
  const can_transfer = registered && !is_lapsed;

  const open_compose = (subject: string, body: string) => {
    window.dispatchEvent(
      new CustomEvent("aster:open-compose-prefilled", {
        detail: {
          to: [SUPPORT_ADDRESS],
          subject,
          body: body
            .split(/\r?\n/)
            .map((line) =>
              line.trim() === "" ? "<br>" : `<p>${escape_html(line)}</p>`,
            )
            .join(""),
        },
      }),
    );
  };

  const request_transfer = () => {
    set_transfer_open(false);
    if (transfer_locked) return;
    open_compose(
      t("settings.domain_transfer_email_subject", { domain: order.domain }),
      t("settings.domain_transfer_email_body", {
        domain: order.domain,
        order_id: order.id,
      }),
    );
  };

  const contact_support = () => {
    open_compose(
      t("settings.domain_purchase_manage_support_subject", {
        domain: order.domain,
      }),
      "",
    );
  };

  const select_tab = (next: ManageTab) => {
    if (next === tab || dns_blocking) return;
    if (tab === "dns" && dns_close_request.current) {
      const request = dns_close_request.current;

      dns_close_request.current = null;
      request();

      return;
    }
    on_tab_change(next);
  };

  const tabs: { id: ManageTab; label: string }[] = [
    { id: "dns", label: t("settings.purchased_dns_title") },
    { id: "registration", label: t("settings.domain_manage_tab_registration") },
  ];

  const render_dns = () => {
    if (registered) {
      return (
        <PurchasedDnsEditor
          embedded
          is_open
          close_request_ref={dns_close_request}
          on_blocking_change={handle_blocking}
          on_close={() => on_tab_change("registration")}
          order={order}
        />
      );
    }

    return (
      <IslandEmpty
        action={
          order.custom_domain_id ? (
            <Button
              variant="secondary"
              onClick={() => navigate(MAIL_SETUP_PATH)}
            >
              {t("settings.domain_manage_open_mail_setup")}
            </Button>
          ) : undefined
        }
        description={t("settings.domain_manage_dns_unavailable")}
        icon={<EnvelopeIcon />}
        title={t("settings.domain_manage_dns_unavailable_title")}
      />
    );
  };

  const action_row = (
    title: string,
    hint: string,
    control: React.ReactNode,
  ) => (
    <div className={`flex items-center justify-between gap-4 ${FLOATING_ROW}`}>
      <div className="min-w-0">
        <p className="text-[14px] font-medium leading-5 text-txt-primary">
          {title}
        </p>
        <p className="mt-0.5 text-[13px] leading-5 text-txt-secondary">
          {hint}
        </p>
      </div>
      {control}
    </div>
  );

  const render_registration = () => (
    <IslandSections>
      <IslandSection
        bare
        icon={<IdentificationIcon className="size-5" />}
        title={t("settings.domain_manage_details_title")}
      >
        <dl className="flex flex-col gap-0.5">
          {rows.map((row) => (
            <div
              key={row.label}
              className={`flex flex-col justify-center ${FLOATING_ROW}`}
            >
              <dt className="text-[14px] font-medium leading-5 text-txt-primary">
                {row.label}
              </dt>
              <dd
                className={`mt-0.5 text-[13px] leading-5 ${
                  row.danger
                    ? "text-red-600 dark:text-red-400"
                    : "text-txt-secondary"
                }`}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </IslandSection>

      <IslandSection
        bare
        icon={<RenewalSectionIcon className="size-5" />}
        title={t("settings.domain_manage_renewal_title")}
      >
        <div className="flex flex-col gap-0.5">
          {can_auto_renew ? (
            action_row(
              t("settings.domain_purchase_auto_renew_label"),
              auto_renew
                ? t("settings.domain_purchase_manage_auto_renew_on_note")
                : t("settings.domain_purchase_manage_auto_renew_note"),
              <Switch
                aria-label={t("settings.domain_purchase_auto_renew_label")}
                checked={auto_renew}
                disabled={auto_renew_saving}
                size="lg"
                onCheckedChange={toggle_auto_renew}
              />,
            )
          ) : (
            <label
              className={`flex cursor-pointer select-none items-start gap-3 ${FLOATING_ROW}`}
              htmlFor="purchased-domain-renew-opt-in"
            >
              <Checkbox
                checked={renew_opt_in}
                className="mt-0.5"
                disabled={renew_busy}
                id="purchased-domain-renew-opt-in"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  set_renew_opt_in(e.target.checked)
                }
              />
              <span className="min-w-0">
                <span className="block text-[14px] font-medium leading-5 text-txt-primary">
                  {t("settings.domain_purchase_auto_renew_label")}
                </span>
                <span className="mt-0.5 block text-[13px] leading-5 text-txt-secondary">
                  {t("settings.domain_purchase_manage_auto_renew_note")}{" "}
                  {t("settings.domain_purchase_auto_renew_hint")}
                </span>
              </span>
            </label>
          )}
          {action_row(
            t("settings.domain_manage_renew_title"),
            t("settings.domain_manage_renew_hint"),
            <Button
              className="shrink-0"
              data-testid="domain-manage-renew"
              disabled={renew_busy}
              size="sm"
              variant="depth"
              onClick={() => on_renew(renew_with_opt_in)}
            >
              {renew_busy ? (
                <span className="me-1.5 inline-flex">
                  <ButtonSpinner size="xs" />
                </span>
              ) : (
                <ArrowPathIcon className="me-1.5 h-4 w-4" />
              )}
              {t("settings.domain_purchase_renew")}
            </Button>,
          )}
        </div>
        {auto_renew_error && (
          <p
            className="px-1 pt-2 text-xs text-red-600 dark:text-red-400"
            role="alert"
          >
            {auto_renew_error}
          </p>
        )}
        {captcha_pending && !renewing && (
          <TurnstileWidget
            class_name="flex justify-center pt-2"
            on_verify={(token) => on_renew(renew_with_opt_in, token)}
          />
        )}
        {renew_error && (
          <p
            className="px-1 pt-2 text-xs text-red-600 dark:text-red-400"
            role="alert"
          >
            {renew_error}
          </p>
        )}
      </IslandSection>

      <IslandSection
        bare
        icon={<SupportSectionIcon className="size-5" />}
        title={t("settings.domain_manage_help_title")}
      >
        <div className="flex flex-col gap-0.5">
          {can_transfer &&
            action_row(
              t("settings.domain_transfer_title"),
              t("settings.domain_transfer_hint"),
              <Button
                className="shrink-0"
                size="sm"
                variant="secondary"
                onClick={() => set_transfer_open(true)}
              >
                <ArrowRightStartOnRectangleIcon className="me-1.5 h-4 w-4" />
                {t("settings.domain_transfer_button")}
              </Button>,
            )}
          {action_row(
            t("common.contact_support"),
            t("settings.domain_manage_support_hint"),
            <Button
              className="shrink-0"
              data-testid="domain-manage-support"
              size="sm"
              variant="secondary"
              onClick={contact_support}
            >
              <LifebuoyIcon className="me-1.5 h-4 w-4" />
              {t("common.contact_support")}
            </Button>,
          )}
        </div>
      </IslandSection>
    </IslandSections>
  );

  return (
    <div className="space-y-6" data-testid="domain-manage-page">
      <div
        aria-label={order.domain}
        className="flex gap-6"
        role="tablist"
        style={{ borderBottom: ROW_DIVIDER }}
      >
        {tabs.map((item) => {
          const active = item.id === tab;

          return (
            <button
              key={item.id}
              aria-controls={`domain-manage-panel-${item.id}`}
              aria-selected={active}
              className={`relative -mb-px pb-2.5 pt-1 text-[13px] font-medium transition-colors ${
                active
                  ? "text-txt-primary"
                  : "text-txt-muted hover:text-txt-secondary"
              }`}
              data-testid={`domain-manage-tab-${item.id}`}
              disabled={dns_blocking && !active}
              id={`domain-manage-tab-${item.id}`}
              role="tab"
              type="button"
              onClick={() => select_tab(item.id)}
            >
              {item.label}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full transition-opacity"
                style={{
                  background: "var(--accent-blue)",
                  opacity: active ? 1 : 0,
                }}
              />
            </button>
          );
        })}
      </div>
      <div
        aria-labelledby="domain-manage-tab-dns"
        hidden={tab !== "dns"}
        id="domain-manage-panel-dns"
        role="tabpanel"
      >
        {registered && (
          <p className="mb-4 text-[13px] leading-relaxed text-txt-muted">
            {t("settings.domain_manage_dns_note")}
          </p>
        )}
        {render_dns()}
      </div>
      <div
        aria-labelledby="domain-manage-tab-registration"
        hidden={tab !== "registration"}
        id="domain-manage-panel-registration"
        role="tabpanel"
      >
        {render_registration()}
      </div>
      <ConfirmationModal
        cancel_text={t("common.cancel")}
        confirm_text={
          transfer_locked
            ? t("common.ok")
            : t("settings.domain_transfer_confirm")
        }
        is_open={transfer_open}
        message={
          transfer_locked
            ? t("settings.domain_transfer_locked_message", {
                count: TRANSFER_LOCK_DAYS,
                date: format_day(new Date(transfer_unlocks_at).toISOString()),
                domain: order.domain,
              })
            : t("settings.domain_transfer_message", { domain: order.domain })
        }
        on_cancel={() => set_transfer_open(false)}
        on_confirm={request_transfer}
        show_cancel={!transfer_locked}
        title={t("settings.domain_transfer_title")}
        variant="info"
      />
    </div>
  );
}

export function use_domain_order(order_id: string) {
  const [order, set_order] = useState<DomainOrder | null>(null);
  const [status, set_status] = useState<"loading" | "ready" | "missing">(
    "loading",
  );
  const [reload, set_reload] = useState(0);

  useEffect(() => {
    let active = true;

    get_domain_order(order_id).then((response) => {
      if (!active) return;
      if (response.data) {
        set_order(response.data);
        set_status("ready");

        return;
      }
      set_status((current) => (current === "ready" ? current : "missing"));
    });

    return () => {
      active = false;
    };
  }, [order_id, reload]);

  const refresh = useCallback(() => set_reload((value) => value + 1), []);

  return { order, set_order, status, refresh };
}

export function ManageSkeleton() {
  return (
    <div aria-busy="true" className="space-y-6" role="status">
      <div className="flex gap-6">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-24" />
      </div>
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-48 w-full" />
    </div>
  );
}

interface PurchasedDomainManageProps {
  order: DomainOrder;
  tab: ManageTab;
  on_tab_change: (tab: ManageTab) => void;
  on_order_change: (order: DomainOrder) => void;
  on_refresh: () => void;
}

export function PurchasedDomainManage({
  order,
  tab,
  on_tab_change,
  on_order_change,
  on_refresh,
}: PurchasedDomainManageProps) {
  const { t } = use_i18n();
  const [renewing, set_renewing] = useState(false);
  const [captcha_pending, set_captcha_pending] = useState(false);
  const [renew_error, set_renew_error] = useState<string | undefined>();
  const pending_desktop_renew = useRef(false);

  useEffect(() => {
    if (!is_tauri_env()) return;
    const handle_focus = () => {
      if (!pending_desktop_renew.current) return;
      pending_desktop_renew.current = false;
      on_refresh();
    };

    window.addEventListener("focus", handle_focus);

    return () => window.removeEventListener("focus", handle_focus);
  }, [on_refresh]);

  const renew = async (auto_renew: boolean, captcha_token?: string) => {
    if (TURNSTILE_SITE_KEY && !captcha_token) {
      set_renew_error(undefined);
      set_captcha_pending(true);

      return;
    }
    set_renewing(true);
    set_renew_error(undefined);
    try {
      const response = await renew_domain_order(
        order.id,
        1,
        captcha_token,
        auto_renew,
      );
      const checkout_url = checked_payment_url(response.data?.checkout_url);

      if (checkout_url) {
        await open_payment_url(checkout_url);
        if (is_tauri_env()) pending_desktop_renew.current = true;

        return;
      }
      set_renew_error(
        response.error ?? t("common.something_went_wrong_try_again"),
      );
    } catch (err) {
      set_renew_error(
        readable_error(err, t("common.something_went_wrong_try_again")),
      );
    } finally {
      set_renewing(false);
      set_captcha_pending(false);
    }
  };

  return (
    <PurchasedDomainManageView
      captcha_pending={captcha_pending}
      on_order_change={on_order_change}
      on_renew={(auto_renew, token) => void renew(auto_renew, token)}
      on_tab_change={on_tab_change}
      order={order}
      renew_error={renew_error}
      renewing={renewing}
      tab={tab}
    />
  );
}

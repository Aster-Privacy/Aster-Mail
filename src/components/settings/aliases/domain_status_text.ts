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
import type { TranslationKey } from "@/lib/i18n/types";
import type { CustomDomain, DomainOrder } from "@/services/api/domains";

import { format_registry_day } from "@/components/settings/aliases/registry_date";

export type domain_tone = "default" | "warning" | "danger";

type translate = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

export function is_listed_order(order: DomainOrder): boolean {
  return (
    order.order_type === "registration" &&
    !["expired", "refunded", "failed"].includes(order.status)
  );
}

export function domains_without_orders(
  domains: CustomDomain[],
  orders: DomainOrder[],
): CustomDomain[] {
  const ordered = new Set(orders.map((order) => order.domain.toLowerCase()));

  return domains.filter(
    (domain) =>
      !(
        (domain.purchased || domain.is_purchased) &&
        ordered.has(domain.domain_name.toLowerCase())
      ),
  );
}

export function domain_needs_setup(domain: CustomDomain): boolean {
  return (
    !domain.is_shared &&
    ["pending", "dns_pending", "failed"].includes(domain.status)
  );
}

export function domain_records_missing(domain: CustomDomain): boolean {
  return (
    !domain.txt_verified ||
    !domain.mx_verified ||
    !domain.spf_verified ||
    !domain.dkim_verified
  );
}

export function domain_status_text(domain: CustomDomain, t: translate): string {
  if (domain.status === "active") {
    return domain_records_missing(domain)
      ? t("settings.domains_status_attention")
      : t("settings.domains_status_ready");
  }
  if (domain.status === "verifying") {
    return t("settings.domains_status_checking");
  }
  if (domain.status === "suspended") {
    return t("settings.domains_status_suspended");
  }

  return t("settings.domains_status_setup");
}

export function domain_status_tone(domain: CustomDomain): domain_tone {
  if (domain.status === "suspended") return "danger";
  if (domain.status === "active" && !domain_records_missing(domain)) {
    return "default";
  }

  return "warning";
}

export function order_status_text(
  order: DomainOrder,
  t: translate,
  domains: CustomDomain[] = [],
): string {
  if (order.status === "complete") {
    const linked = domains.find(
      (domain) =>
        domain.id === order.custom_domain_id ||
        ((domain.purchased || domain.is_purchased) &&
          domain.domain_name.toLowerCase() === order.domain.toLowerCase()),
    );
    const status = linked
      ? domain_status_text(linked, t)
      : t("settings.domains_status_ready");

    return order.expires_at
      ? `${status}, ${t("settings.domain_purchase_purchased_expires", {
          date: format_registry_day(order.expires_at),
        })}`
      : status;
  }
  if (order.status === "lapsed") {
    return t("settings.domain_purchase_purchased_lapsed");
  }
  if (order.status === "pending_payment") {
    return t("settings.domain_purchase_purchased_awaiting");
  }

  return t("settings.domain_purchase_purchased_in_progress");
}

export function order_status_tone(order: DomainOrder): domain_tone {
  if (order.status === "lapsed") return "danger";

  return order.status === "pending_payment" ? "warning" : "default";
}

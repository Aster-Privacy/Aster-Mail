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
import type { ApiErrorCode } from "@/services/api/client";

import { CHECKOUT_KEY } from "./purchase_storage";

import { use_i18n } from "@/lib/i18n/context";
import { type DomainSearchResult } from "@/services/api/domains";
import { ignore_error } from "@/lib/ignore_error";
import { marketing_url } from "@/lib/site_hosts";

const PENDING_ORDER_KEY = "aster_pending_domain_order";

export type PurchaseView = "search" | "confirm" | "progress";

export const FLOATING_ROW_CLASS =
  "rounded-[4px] bg-[var(--settings-surface,var(--bg-secondary))] first:rounded-t-[20px] last:rounded-b-[20px]";

const OPTION_CARD_CLASS =
  "flex h-full w-full flex-col items-start rounded-[var(--aster-island-radius,16px)] border-2 bg-[var(--island-bg,color-mix(in_srgb,var(--bg-primary)_96%,#000000))] dark:bg-[var(--island-bg,color-mix(in_srgb,var(--bg-primary)_94.5%,#ffffff))] px-4 py-4 text-start transition-[border-color,background-color] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]";

export function option_card_class(selected: boolean): string {
  return selected
    ? `${OPTION_CARD_CLASS} border-[var(--accent-color)]`
    : `${OPTION_CARD_CLASS} border-transparent hover:bg-[var(--island-bg,color-mix(in_srgb,var(--bg-primary)_92%,#000000))] dark:hover:bg-[var(--island-bg,color-mix(in_srgb,var(--bg-primary)_90%,#ffffff))]`;
}

export function RadioMark({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
        checked
          ? "border-[var(--accent-color)] bg-[var(--accent-color)]"
          : "border-[color-mix(in_srgb,var(--text-primary)_28%,transparent)]"
      }`}
    >
      {checked && <span className="h-2 w-2 rounded-full bg-white" />}
    </span>
  );
}

export const TERMINAL_ORDER_STATUSES = new Set([
  "complete",
  "failed",
  "refund_pending",
  "refunded",
  "expired",
  "lapsed",
]);

export function checkout_error_key(
  code?: ApiErrorCode,
  server_code?: string,
  several = false,
) {
  if (server_code === "PLAN_LIMIT_EXCEEDED")
    return "settings.domain_purchase_error_limit" as const;
  if (server_code === "SERVICE_UNAVAILABLE")
    return "settings.domain_purchase_error_paused" as const;
  if (code === "CONFLICT")
    return "settings.domain_purchase_error_taken" as const;
  if (code === "FORBIDDEN")
    return several
      ? ("settings.domain_purchase_error_order_not_allowed" as const)
      : ("settings.domain_purchase_error_not_allowed" as const);
  if (code === "RATE_LIMIT_EXCEEDED")
    return "settings.domain_purchase_error_slow_down" as const;

  return "settings.domain_purchase_error" as const;
}

export interface DomainPurchaseFlowProps {
  initial_order_id?: string | null;
  initial_query?: string | null;
  initial_tld?: string | null;
  on_done: () => void;
  on_purchased: () => void;
  on_create_address?: () => void;
  on_manage?: (order_id: string, tab: "dns" | "registration") => void;
}

const TLD_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

export function clean_tld(value: string | null | undefined): string | null {
  if (!value) return null;
  const tld = value.trim().toLowerCase().replace(/^\./, "");

  return TLD_PATTERN.test(tld) ? tld : null;
}

export const TERMS_LINKS: {
  key: "aster" | "registrar" | "icann";
  url: string;
}[] = [
  { key: "aster", url: marketing_url("/terms") },
  {
    key: "registrar",
    url: "https://www.namesilo.com/support/v2/articles/general-terms/terms-and-conditions",
  },
  {
    key: "icann",
    url: "https://www.icann.org/resources/pages/benefits-2013-09-16-en",
  },
];

export function use_terms_labels() {
  const { t } = use_i18n();

  return {
    aster: t("settings.domain_purchase_terms_aster"),
    registrar: t("settings.domain_purchase_terms_registrar"),
    icann: t("settings.domain_purchase_terms_icann"),
  };
}

export function TermsSentence({
  on_external,
  variant = "inline",
}: {
  on_external: (url: string) => void;
  variant?: "inline" | "agreement";
}) {
  const { t } = use_i18n();
  const terms_labels = use_terms_labels();
  const sentence =
    variant === "agreement"
      ? t("settings.domain_purchase_agree_label")
      : t("settings.domain_purchase_terms_inline");
  const parts = sentence.split(
    /(\{\{aster\}\}|\{\{registrar\}\}|\{\{icann\}\})/g,
  );

  return (
    <span
      className={
        variant === "agreement"
          ? "text-[13px] leading-5 text-txt-primary"
          : "block text-xs leading-relaxed text-txt-muted"
      }
    >
      {parts.map((part, index) => {
        const link = TERMS_LINKS.find(({ key }) => part === `{{${key}}}`);

        if (!link) {
          return <span key={index}>{part}</span>;
        }

        return (
          <a
            key={index}
            className={`${
              variant === "agreement"
                ? "text-[var(--accent-color)]"
                : "text-txt-muted"
            } underline underline-offset-2 decoration-current/30 transition-colors hover:text-[var(--accent-color)] hover:decoration-current`}
            href={link.url}
            rel="noopener noreferrer"
            target="_blank"
            onClick={(event) => {
              event.preventDefault();
              on_external(link.url);
            }}
          >
            {terms_labels[link.key]}
          </a>
        );
      })}
    </span>
  );
}

export { CHECKOUT_KEY };

export type checkout_draft = {
  items: DomainSearchResult[];
  years: number;
};

export const CHECKOUT_MAX_ITEMS = 5;

const DRAFT_DOMAIN_PATTERN =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9-]{2,63}$/;

function is_price(value: unknown): boolean {
  return (
    value === null ||
    value === undefined ||
    (typeof value === "number" && Number.isSafeInteger(value) && value >= 0)
  );
}

export function is_draft_result(value: unknown): value is DomainSearchResult {
  if (typeof value !== "object" || value === null) return false;
  const result = value as Record<string, unknown>;

  return (
    typeof result.domain === "string" &&
    DRAFT_DOMAIN_PATTERN.test(result.domain) &&
    result.available === true &&
    typeof result.price_cents === "number" &&
    is_price(result.price_cents) &&
    is_price(result.renewal_price_cents) &&
    (result.currency === undefined || typeof result.currency === "string")
  );
}

export function sanitize_checkout_items(value: unknown): DomainSearchResult[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const items: DomainSearchResult[] = [];

  for (const entry of value) {
    if (items.length >= CHECKOUT_MAX_ITEMS) break;
    if (!is_draft_result(entry) || seen.has(entry.domain)) continue;
    seen.add(entry.domain);
    items.push(entry);
  }

  return items;
}

export function read_checkout_draft(): checkout_draft | null {
  try {
    const raw = sessionStorage.getItem(CHECKOUT_KEY);

    if (!raw) return null;
    const parsed = JSON.parse(raw) as
      (Partial<checkout_draft> & { selected?: unknown }) | null;
    const items = sanitize_checkout_items(
      parsed?.items ?? (parsed?.selected ? [parsed.selected] : []),
    );

    if (items.length === 0) return null;
    const years =
      Number.isInteger(parsed?.years) &&
      (parsed?.years as number) >= 1 &&
      (parsed?.years as number) <= 3
        ? (parsed?.years as number)
        : 1;

    return { items, years };
  } catch {
    return null;
  }
}

export function write_checkout_draft(draft: checkout_draft | null) {
  try {
    if (!draft) sessionStorage.removeItem(CHECKOUT_KEY);
    else sessionStorage.setItem(CHECKOUT_KEY, JSON.stringify(draft));
  } catch (caught) {
    ignore_error(
      "components/settings/aliases/domain_purchase_flow/shared:write_checkout_draft",
      caught,
    );
  }
}

export function clear_pending_order(order_id: string) {
  try {
    if (sessionStorage.getItem(PENDING_ORDER_KEY) === order_id) {
      sessionStorage.removeItem(PENDING_ORDER_KEY);
    }
  } catch (caught) {
    ignore_error("domain_purchase_flow/shared:clear_pending_order", caught);
  }
}

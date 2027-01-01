// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
import type { CustomDomain, DomainOrder } from "@/services/api/domains";

import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { GlobeAltIcon, PlusCircleIcon } from "@heroicons/react/24/solid";
import { Island, IslandSection, IslandSections } from "@aster/ui";

import {
  DomainChoices,
  DomainHelp,
  DomainRow,
  DomainRowsSkeleton,
  DomainsLoadFailed,
} from "@/components/settings/aliases/domain_list_parts";
import {
  fetch_domain_orders,
  read_domain_orders_cache,
} from "@/components/settings/aliases/domain_orders_cache";
import {
  domain_needs_setup,
  domain_status_text,
  domain_status_tone,
  domains_without_orders,
  is_listed_order,
  order_status_text,
  order_status_tone,
} from "@/components/settings/aliases/domain_status_text";
import { use_i18n } from "@/lib/i18n/context";
import { ignore_error } from "@/lib/ignore_error";
import { list_domains } from "@/services/api/domains";
import { safe_session_get } from "@/lib/safe_storage";

const DOMAIN_PURCHASE_SESSION_KEY = "alias_domains_purchase_open";
const DOMAIN_ROUTE_STATE_KEYS = [
  "domain_purchase_pushed",
  "open_create_address",
  "open_domain_setup",
];

type load_status = "loading" | "ready" | "failed";

function use_domain_overview() {
  const [domains, set_domains] = useState<CustomDomain[]>([]);
  const [orders, set_orders] = useState<DomainOrder[]>(
    () => read_domain_orders_cache()?.filter(is_listed_order) ?? [],
  );
  const [domains_status, set_domains_status] = useState<load_status>("loading");
  const [orders_status, set_orders_status] = useState<load_status>("loading");
  const [attempt, set_attempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    list_domains()
      .then((response) => {
        if (cancelled) return;
        if (response.data) set_domains(response.data.domains);
        set_domains_status(response.data ? "ready" : "failed");
      })
      .catch((caught) => {
        if (cancelled) return;
        set_domains_status("failed");
        ignore_error("components/settings/domains_app_card:domains", caught);
      });

    fetch_domain_orders()
      .then((response) => {
        if (cancelled) return;
        if (response.data) {
          set_orders(response.data.orders.filter(is_listed_order));
        }
        set_orders_status(response.data ? "ready" : "failed");
      })
      .catch((caught) => {
        if (cancelled) return;
        set_orders_status("failed");
        ignore_error("components/settings/domains_app_card:orders", caught);
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = () => {
    set_domains_status("loading");
    set_orders_status("loading");
    set_attempt((value) => value + 1);
  };

  return {
    all_domains: domains,
    domains: domains_without_orders(domains, orders),
    orders,
    loading: domains_status === "loading" || orders_status === "loading",
    failed: domains_status === "failed" || orders_status === "failed",
    retry,
  };
}

function DomainsOverview() {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const { all_domains, domains, orders, loading, failed, retry } =
    use_domain_overview();
  const has_domains = domains.length + orders.length > 0;

  const open = (to: string, state: Record<string, unknown> = {}) =>
    navigate(to, { state: { domain_purchase_pushed: true, ...state } });

  const open_domain = (domain: CustomDomain) =>
    open(
      "/domains/manage",
      domain_needs_setup(domain)
        ? { open_domain_setup: domain.id }
        : { open_domain: domain.id },
    );

  const open_order = (order: DomainOrder) => {
    if (order.status === "complete") {
      open(`/domains/manage/${encodeURIComponent(order.id)}`);

      return;
    }
    const key = ["lapsed", "pending_payment"].includes(order.status)
      ? `q=${encodeURIComponent(order.domain)}`
      : `domain_order=${encodeURIComponent(order.id)}`;

    open(`/domains?${key}`);
  };

  const order_action = (order: DomainOrder) => {
    if (order.status === "complete") {
      return t("settings.domain_purchase_manage");
    }

    return order.status === "pending_payment"
      ? t("settings.domain_purchase_complete_cta")
      : undefined;
  };

  const domain_action = (domain: CustomDomain) => {
    if (domain.is_shared) return undefined;

    return domain_needs_setup(domain)
      ? t("settings.continue_setup")
      : t("settings.domain_purchase_manage");
  };

  const choices = (
    <DomainChoices
      on_add={() => open("/domains/manage?add=1")}
      on_buy={() => open("/domains")}
    />
  );

  if (!has_domains && !loading && !failed) {
    const empty_title = t("settings.no_domains_yet");

    return (
      <IslandSections>
        <IslandSection
          bare
          data-testid="domains-empty"
          description={t("settings.domains_empty_desc")}
          icon={<GlobeAltIcon />}
          title={empty_title}
        >
          {choices}
        </IslandSection>
        <DomainHelp />
      </IslandSections>
    );
  }

  return (
    <IslandSections>
      <IslandSection
        bare
        data-testid="domains-yours"
        icon={<GlobeAltIcon />}
        title={t("settings.domains_yours_title")}
      >
        {failed && !loading && <DomainsLoadFailed on_retry={retry} />}
        {has_domains ? (
          <Island divided>
            {orders.map((order) => (
              <DomainRow
                key={order.id}
                action={order_action(order)}
                name={order.domain}
                on_open={() => open_order(order)}
                status={order_status_text(order, t, all_domains)}
                tone={order_status_tone(order)}
              />
            ))}
            {domains.map((domain) => (
              <DomainRow
                key={domain.id}
                action={domain_action(domain)}
                name={domain.domain_name}
                on_open={() => open_domain(domain)}
                status={
                  domain.is_shared && domain.shared_from
                    ? `${domain_status_text(domain, t)}, ${t(
                        "settings.domain_shared_by",
                        { owner: domain.shared_from },
                      )}`
                    : domain_status_text(domain, t)
                }
                tone={domain_status_tone(domain)}
              />
            ))}
          </Island>
        ) : (
          loading && <DomainRowsSkeleton />
        )}
      </IslandSection>
      {has_domains && (
        <IslandSection
          bare
          icon={<PlusCircleIcon />}
          title={t("settings.domains_add_title")}
        >
          {choices}
        </IslandSection>
      )}
      <DomainHelp />
    </IslandSections>
  );
}

export function DomainsAppCard({ active = true }: { active?: boolean } = {}) {
  const location = useLocation();
  const has_deep_link =
    active &&
    (Array.from(new URLSearchParams(location.search).keys()).some(
      (key) => key !== "tab",
    ) ||
      Boolean(location.hash) ||
      DOMAIN_ROUTE_STATE_KEYS.some((key) =>
        Boolean((location.state as Record<string, unknown> | null)?.[key]),
      ) ||
      safe_session_get(DOMAIN_PURCHASE_SESSION_KEY) === "1");

  if (has_deep_link) {
    return (
      <Navigate
        replace
        state={location.state}
        to={{
          pathname: "/domains/manage",
          search: location.search,
          hash: location.hash,
        }}
      />
    );
  }

  return <DomainsOverview />;
}

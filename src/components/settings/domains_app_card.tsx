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
import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import {
  ArrowsRightLeftIcon,
  AtSymbolIcon,
  CalendarDaysIcon,
  CreditCardIcon,
  IdentificationIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  ReceiptRefundIcon,
  ServerStackIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import {
  InfoPopover,
  Island,
  IslandRow,
  IslandSection,
  IslandSections,
} from "@aster/ui";

import { DomainsWordmark } from "@/components/settings/aliases/domain_purchase_flow/domains_wordmark";
import { use_i18n } from "@/lib/i18n/context";
import { list_domains } from "@/services/api/domains";
import { safe_session_get } from "@/lib/safe_storage";
import { marketing_url } from "@/lib/site_hosts";

const TERMS_URL = marketing_url("/terms");
const DOMAIN_PURCHASE_SESSION_KEY = "alias_domains_purchase_open";
const DOMAIN_ROUTE_STATE_KEYS = [
  "domain_purchase_pushed",
  "open_create_address",
  "open_domain_setup",
];

export function DomainsAppCard() {
  const { t } = use_i18n();
  const location = useLocation();
  const [has_domains, set_has_domains] = useState(false);

  useEffect(() => {
    let cancelled = false;

    list_domains()
      .then((response) => {
        if (!cancelled && response.data) {
          set_has_domains(response.data.domains.length > 0);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);
  const base = window.location.pathname.match(/^\/u\/\d+/)?.[0] ?? "";
  const steps = [
    {
      key: "choose",
      Icon: MagnifyingGlassIcon,
      title: t("settings.domains_app_step_choose_title"),
      description: t("settings.domains_app_step_choose_desc"),
    },
    {
      key: "register",
      Icon: CreditCardIcon,
      title: t("settings.domains_app_step_register_title"),
      description: t("settings.domains_app_step_register_desc"),
    },
    {
      key: "dns",
      Icon: ServerStackIcon,
      title: t("settings.domains_app_step_dns_title"),
      description: t("settings.domains_app_step_dns_desc"),
      info: t("settings.domains_app_info_dns"),
    },
    {
      key: "address",
      Icon: AtSymbolIcon,
      title: t("settings.domains_app_step_address_title"),
      description: t("settings.domains_app_step_address_desc"),
    },
    {
      key: "renew",
      Icon: CalendarDaysIcon,
      title: t("settings.domains_app_step_renew_title"),
      description: t("settings.domains_app_step_renew_desc"),
    },
  ];

  const know = [
    [
      "middleman",
      ArrowsRightLeftIcon,
      t("settings.domains_app_know_middleman_title"),
      t("settings.domains_app_know_middleman_desc"),
    ],
    [
      "privacy",
      ShieldCheckIcon,
      t("settings.domains_app_know_privacy_title"),
      t("settings.domains_app_know_privacy_desc"),
      t("settings.domains_app_info_whois"),
    ],
    [
      "accurate",
      IdentificationIcon,
      t("settings.domains_app_know_accurate_title"),
      t("settings.domains_app_know_accurate_desc"),
      t("settings.domains_app_info_icann"),
    ],
    [
      "transfer",
      LockClosedIcon,
      t("settings.domains_app_know_transfer_title"),
      t("settings.domains_app_know_transfer_desc"),
      t("settings.domains_app_info_lock"),
    ],
    [
      "renew",
      CalendarDaysIcon,
      t("settings.domains_app_know_renew_title"),
      t("settings.domains_app_know_renew_desc"),
    ],
    [
      "refund",
      ReceiptRefundIcon,
      t("settings.domains_app_know_refund_title"),
      t("settings.domains_app_know_refund_desc"),
    ],
  ];

  const has_deep_link =
    Boolean(location.search) ||
    Boolean(location.hash) ||
    DOMAIN_ROUTE_STATE_KEYS.some((key) =>
      Boolean((location.state as Record<string, unknown> | null)?.[key]),
    ) ||
    safe_session_get(DOMAIN_PURCHASE_SESSION_KEY) === "1";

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

  return (
    <IslandSections>
      <Island padding="lg">
        <div className="flex flex-col items-start gap-5 p-2 sm:p-4">
          <DomainsWordmark className="h-9" />
          <p className="max-w-[52ch] text-[15px] leading-relaxed text-txt-secondary">
            {t("settings.domains_app_intro")}
          </p>
          {has_domains && (
            <div className="flex flex-col items-start gap-3">
              <p className="max-w-[52ch] text-[14px] font-medium leading-5 text-txt-primary">
                {t("settings.domains_app_moved_note")}
              </p>
              <a
                className="aster_btn aster_btn_lg aster_btn_depth inline-flex items-center"
                href={`${base}/domains/manage`}
              >
                {t("settings.domains_app_manage_cta")}
              </a>
            </div>
          )}
          <p className="pt-2 text-[16px] font-semibold text-txt-primary">
            {t("settings.domains_app_path_heading")}
          </p>
          <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
            {[
              [
                "own",
                t("settings.domains_app_path_own_title"),
                t("settings.domains_app_path_own_desc"),
                t("settings.domains_app_path_own_cta"),
                `${base}/domains/manage?add=1`,
              ],
              [
                "buy",
                t("settings.domains_app_path_buy_title"),
                t("settings.domains_app_path_buy_desc"),
                t("settings.domains_app_path_buy_cta"),
                `${base}/domains`,
              ],
            ].map(([key, title, description, cta, href]) => (
              <div
                key={key}
                className="flex flex-col items-start gap-4 rounded-[16px] bg-[var(--settings-surface,var(--bg-secondary))] p-5"
              >
                <div>
                  <p className="text-[17px] font-semibold leading-6 text-txt-primary">
                    {title}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-5 text-txt-secondary">
                    {description}
                  </p>
                </div>
                <a
                  className="aster_btn aster_btn_lg aster_btn_depth mt-auto inline-flex items-center"
                  href={href}
                >
                  {cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </Island>
      <IslandSection title={t("settings.domains_app_process_heading")}>
        <Island padding="lg">
          <ol className="flex flex-col p-3 sm:p-5">
            {steps.map(({ key, Icon, title, description, info }, index) => (
              <li
                key={key}
                className={`relative ps-14 ${index < steps.length - 1 ? "pb-11" : ""}`}
              >
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 start-0 top-9 flex w-6 flex-col items-center text-txt-muted"
                  >
                    <span className="w-0.5 flex-1 rounded-full bg-current" />
                    <svg
                      className="-mt-[6px] h-2 w-3 shrink-0"
                      fill="none"
                      viewBox="0 0 12 8"
                    >
                      <path
                        d="M1.5 1.5 6 6 10.5 1.5"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </span>
                )}
                <Icon
                  aria-hidden="true"
                  className="absolute start-0 top-0 size-6 text-txt-primary"
                  strokeWidth={1.5}
                />
                <p className="flex items-center gap-1.5 text-[16px] font-semibold leading-6 text-txt-primary">
                  {title}
                  {info && <InfoPopover description={info} title={title} />}
                </p>
                <p className="mt-1 text-[14px] leading-5 text-txt-secondary">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </Island>
      </IslandSection>
      <IslandSection divided title={t("settings.domains_app_know_heading")}>
        {know.map(([key, icon, title, description, info]) => {
          const Icon = icon as React.ElementType;

          return (
            <IslandRow
              key={key as string}
              description={description as string}
              icon={<Icon aria-hidden="true" />}
              label={title as string}
              trailing={
                info ? (
                  <InfoPopover
                    description={info as string}
                    title={title as string}
                  />
                ) : undefined
              }
            />
          );
        })}
      </IslandSection>
      <p className="px-2 text-[13px] leading-5 text-txt-muted">
        {t("settings.domains_app_more_note")}{" "}
        <a
          className="font-medium text-[var(--accent-color)] hover:underline"
          href={TERMS_URL}
          rel="noopener noreferrer"
          target="_blank"
        >
          {t("settings.domains_app_terms")}
        </a>
      </p>
    </IslandSections>
  );
}

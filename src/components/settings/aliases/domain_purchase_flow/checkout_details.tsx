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
import type { ComponentType, ReactNode, SVGProps } from "react";
import type { DomainSearchResult } from "@/services/api/domains";

import {
  BuildingOffice2Icon as BuildingOffice2IconSolid,
  CalendarDaysIcon as CalendarDaysIconSolid,
  GlobeAltIcon as GlobeAltIconSolid,
  ReceiptRefundIcon as ReceiptRefundIconSolid,
  LinkIcon as LinkIconSolid,
} from "@heroicons/react/24/solid";
import { Island } from "@aster/ui";
import {
  ArrowPathIcon,
  ArrowRightIcon,
  BoltIcon,
  BuildingOffice2Icon,
  CalendarDaysIcon,
  ChevronDownIcon,
  ClockIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  EyeSlashIcon,
  GlobeAltIcon,
  LockClosedIcon,
  ServerStackIcon,
  TagIcon,
} from "@heroicons/react/24/outline";

import { tld_description } from "./domain_rows";
import { get_tld_info } from "./tld_info";

import { use_i18n } from "@/lib/i18n/context";
import { domain_tld } from "@/components/settings/aliases/domain_results_utils";

const DIVIDER = "border-[var(--aster-island-divider,var(--border-secondary))]";

type SpecIcon = ComponentType<SVGProps<SVGSVGElement>>;

export const SUPPORTED_RECORD_TYPES = [
  "A",
  "AAAA",
  "CNAME",
  "MX",
  "TXT",
  "SRV",
  "CAA",
];

function SpecRow({
  label,
  icon: RowIcon,
  first,
  children,
}: {
  label: string;
  icon: SpecIcon;
  first: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-x-6 gap-y-0.5 px-5 py-3 @lg:grid-cols-[210px_minmax(0,1fr)] ${first ? "" : `border-t ${DIVIDER}`}`}
      data-testid="domain-spec-row"
    >
      <dt className="flex items-start gap-2.5 text-[13px] leading-5 text-txt-muted">
        <RowIcon aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0" />
        {label}
      </dt>
      <dd className="min-w-0 ps-[26px] @lg:ps-0 break-words text-[13px] font-medium leading-5 text-txt-primary">
        {children}
      </dd>
    </div>
  );
}

export function DomainSpecSheet({
  items,
  term,
  expires,
  renewal,
  whois_included,
}: {
  items: DomainSearchResult[];
  term: string;
  expires: string;
  renewal: string;
  whois_included: boolean;
}) {
  const { t } = use_i18n();
  const single = items.length === 1 ? items[0] : null;
  const included = t("settings.domain_purchase_summary_included");
  const rows: { label: string; icon: SpecIcon; value: ReactNode }[] = [
    {
      label: t("settings.domain_purchase_col_domain"),
      icon: GlobeAltIcon,
      value: items.map((item) => item.domain).join(", "),
    },
  ];

  if (single) {
    rows.push({
      label: t("settings.domain_purchase_col_ending"),
      icon: TagIcon,
      value: (
        <>
          .{domain_tld(single.domain)}
          <span className="mt-0.5 block font-normal text-txt-secondary">
            {tld_description(get_tld_info(single.domain), t)}
          </span>
        </>
      ),
    });
  }

  rows.push(
    {
      label: t("settings.domain_settings_registrar"),
      icon: BuildingOffice2Icon,
      value: t("settings.domain_purchase_spec_registrar_value"),
    },
    {
      label: t("settings.domain_purchase_detail_term"),
      icon: DocumentTextIcon,
      value: term,
    },
    {
      label: t("settings.domain_purchase_manage_expires"),
      icon: CalendarDaysIcon,
      value: expires,
    },
    {
      label: t("settings.domain_purchase_detail_renewal"),
      icon: ArrowPathIcon,
      value: t("settings.domain_purchase_renews_at", { price: renewal }),
    },
    {
      label: t("settings.domain_purchase_summary_whois"),
      icon: EyeSlashIcon,
      value: whois_included
        ? included
        : t("settings.domain_purchase_summary_not_available"),
    },
    {
      label: t("settings.domain_purchase_summary_dns"),
      icon: BoltIcon,
      value: included,
    },
    {
      label: t("settings.domain_purchase_spec_records"),
      icon: ServerStackIcon,
      value: (
        <span className="font-mono text-[12px]">
          {SUPPORTED_RECORD_TYPES.join("  ")}
        </span>
      ),
    },
    {
      label: t("settings.domain_purchase_detail_email"),
      icon: EnvelopeIcon,
      value: t("settings.domain_purchase_detail_email_value"),
    },
    {
      label: t("settings.domain_purchase_spec_transfer"),
      icon: LockClosedIcon,
      value: t("settings.domain_purchase_spec_transfer_value"),
    },
    {
      label: t("settings.domain_purchase_spec_setup"),
      icon: ClockIcon,
      value: t("settings.domain_purchase_spec_setup_value"),
    },
  );

  return (
    <Island
      className="@container overflow-hidden"
      data-testid="domain-spec-sheet"
      padding="none"
    >
      <dl>
        {rows.map((row, index) => (
          <SpecRow
            key={row.label}
            first={index === 0}
            icon={row.icon}
            label={row.label}
          >
            {row.value}
          </SpecRow>
        ))}
      </dl>
    </Island>
  );
}

export function AfterPaySteps() {
  const { t } = use_i18n();
  const steps = [
    t("settings.domain_purchase_step_payment"),
    t("settings.domain_purchase_step_registering"),
    t("settings.domain_purchase_step_dns"),
    t("settings.domain_purchase_step_activating"),
    t("settings.domain_purchase_step_done"),
  ];

  return (
    <Island
      className="@container overflow-hidden"
      data-testid="domain-after-pay"
      padding="none"
    >
      <ol className="flex flex-col gap-x-2.5 gap-y-2 px-5 py-4 @2xl:flex-row @2xl:items-center @2xl:justify-between">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex min-w-0 items-center gap-2.5 text-[13px] font-medium leading-5 text-txt-primary"
          >
            {step}
            {index < steps.length - 1 ? (
              <ArrowRightIcon
                aria-hidden="true"
                className="hidden h-3.5 w-3.5 flex-shrink-0 text-txt-muted @2xl:block rtl:rotate-180"
              />
            ) : null}
          </li>
        ))}
      </ol>
      <p
        className={`border-t px-5 py-3 text-[13px] leading-5 text-txt-secondary ${DIVIDER}`}
      >
        {t("settings.domain_purchase_how_live_desc")}
      </p>
    </Island>
  );
}

export function DomainFaq() {
  const { t } = use_i18n();
  const items = [
    {
      icon: BuildingOffice2IconSolid,
      question: t("settings.domain_purchase_faq_registrar_q"),
      answer: t("settings.domain_purchase_faq_registrar_a"),
    },
    {
      icon: CalendarDaysIconSolid,
      question: t("settings.domain_purchase_faq_renew_q"),
      answer: t("settings.domain_purchase_faq_renew_a"),
    },
    {
      icon: GlobeAltIconSolid,
      question: t("settings.domain_purchase_faq_web_q"),
      answer: t("settings.domain_purchase_faq_web_a"),
    },
    {
      icon: ReceiptRefundIconSolid,
      question: t("settings.domain_purchase_faq_refund_q"),
      answer: t("settings.domain_purchase_faq_refund_a"),
    },
    {
      icon: LinkIconSolid,
      question: t("settings.domain_purchase_faq_own_q"),
      answer: t("settings.domain_purchase_faq_own_a"),
    },
  ];

  return (
    <Island
      className="divide-y divide-[var(--aster-island-divider,var(--border-secondary))]"
      data-testid="domain-faq"
      padding="none"
    >
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-medium text-txt-primary [&::-webkit-details-marker]:hidden">
            <item.icon
              aria-hidden="true"
              className="size-5 shrink-0 text-txt-secondary"
            />
            <span className="flex-1">{item.question}</span>
            <ChevronDownIcon
              aria-hidden="true"
              className="h-4 w-4 flex-shrink-0 text-txt-muted group-open:rotate-180"
            />
          </summary>
          <p className="max-w-[72ch] ps-14 pe-5 pb-5 text-[14px] leading-relaxed text-txt-secondary">
            {item.answer}
          </p>
        </details>
      ))}
    </Island>
  );
}

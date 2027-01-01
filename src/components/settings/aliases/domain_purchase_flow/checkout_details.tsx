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

import { useId, useState } from "react";
import {
  BuildingOffice2Icon as BuildingOffice2IconSolid,
  CalendarIcon as CalendarIconSolid,
  ChatBubbleLeftRightIcon as ChatBubbleLeftRightIconSolid,
  GlobeAltIcon as GlobeAltIconSolid,
  KeyIcon as KeyIconSolid,
  ReceiptRefundIcon as ReceiptRefundIconSolid,
} from "@heroicons/react/24/solid";
import { Island, IslandRow } from "@aster/ui";
import {
  ArrowPathIcon,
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
} from "@/components/icons/theme_icons";

import { tld_description } from "./domain_rows";
import { get_tld_info } from "./tld_info";

import { use_i18n } from "@/lib/i18n/context";
import { domain_tld } from "@/components/settings/aliases/domain_results_utils";
import { StepFlow } from "@/components/settings/step_flow";
import { FLOATING_ROW_CLASS } from "./shared";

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
  children,
}: {
  label: string;
  icon: SpecIcon;
  children: ReactNode;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-x-6 gap-y-0.5 px-5 py-3 @lg:grid-cols-[210px_minmax(0,1fr)] ${FLOATING_ROW_CLASS}`}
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
      className="@container overflow-hidden !bg-transparent"
      data-testid="domain-spec-sheet"
      padding="none"
    >
      <dl className="grid gap-0.5">
        {rows.map((row) => (
          <SpecRow key={row.label} icon={row.icon} label={row.label}>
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
      className="@container overflow-hidden !bg-transparent"
      data-testid="domain-after-pay"
      padding="none"
    >
      <div className="rounded-[4px] rounded-t-[20px] bg-[var(--settings-surface,var(--bg-secondary))] px-5 py-4">
        <StepFlow steps={steps} />
      </div>
      <p className="mt-0.5 rounded-[4px] rounded-b-[20px] bg-[var(--settings-surface,var(--bg-secondary))] px-5 py-3 text-[13px] leading-5 text-txt-secondary">
        {t("settings.domain_purchase_how_live_desc")}
      </p>
    </Island>
  );
}

function FaqRow({
  icon: RowIcon,
  question,
  answer,
}: {
  icon: SpecIcon;
  question: string;
  answer: string;
}) {
  const [is_open, set_is_open] = useState(false);
  const answer_id = useId();

  return (
    <div className="domain_faq_row" data-testid="domain-faq-item">
      <IslandRow
        aria-controls={is_open ? answer_id : undefined}
        aria-expanded={is_open}
        icon={<RowIcon />}
        label={question}
        on_press={() => set_is_open((open) => !open)}
        trailing={
          <ChevronDownIcon
            aria-hidden="true"
            className={`h-[18px] w-[18px] text-txt-muted ${is_open ? "rotate-180" : ""}`}
          />
        }
      />
      {is_open && (
        <p
          className="text-pretty pb-[var(--aster-island-row-pad-y,14px)] pe-[var(--aster-island-row-pad-x,16px)] ps-[calc(var(--aster-island-row-pad-x,16px)+36px)] text-[14px] leading-relaxed text-txt-secondary"
          id={answer_id}
        >
          {answer}
        </p>
      )}
    </div>
  );
}

export function DomainFaq({
  on_transfer,
  hide_own_domain = false,
}: { on_transfer?: () => void; hide_own_domain?: boolean } = {}) {
  const { t } = use_i18n();
  const transfer_label = t("settings.domain_transfer_in_support");
  const items = [
    {
      icon: BuildingOffice2IconSolid,
      question: t("settings.domain_purchase_faq_registrar_q"),
      answer: t("settings.domain_purchase_faq_registrar_a"),
    },
    {
      icon: CalendarIconSolid,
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
    ...(hide_own_domain
      ? []
      : [
          {
            icon: KeyIconSolid,
            question: t("settings.domain_purchase_faq_own_q"),
            answer: t("settings.domain_purchase_faq_own_a"),
          },
        ]),
  ];

  return (
    <Island className="domain_faq_rows" data-testid="domain-faq" padding="none">
      {items.map((item) => (
        <FaqRow key={item.question} {...item} />
      ))}
      {on_transfer && (
        <div className="domain_faq_row">
          <IslandRow
            data-testid="domain-transfer-in"
            icon={<ChatBubbleLeftRightIconSolid />}
            label={transfer_label}
            on_press={on_transfer}
          />
        </div>
      )}
    </Island>
  );
}

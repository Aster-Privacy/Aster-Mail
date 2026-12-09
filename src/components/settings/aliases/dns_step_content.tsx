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
import type { TranslationKey } from "@/lib/i18n/types";
import type { DnsProvider } from "@/data/dns_providers";
import type { StepStatus } from "./dns_checklist";
import type { DnsRecord } from "@/services/api/domains";

import {
  ArrowPathIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";
import { SettingNote } from "@aster/ui";

import { DnsRecordRows } from "./dns_record_rows";

import { use_i18n } from "@/lib/i18n/context";

interface WizardStep {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  instructions: string[];
  optional?: boolean;
}

interface DnsStepContentProps {
  step: WizardStep;
  step_index: number;
  total_steps: number;
  records: DnsRecord[];
  status: StepStatus;
  provider: DnsProvider | null;
  domain_name: string;
  domain_id?: string | null;
  on_record_replaced?: (record: DnsRecord) => void;
}

const PROVIDER_INSTRUCTIONS: Record<
  string,
  Record<string, TranslationKey[]>
> = {
  cloudflare: {
    verification: [
      "settings.provider_cf_login",
      "settings.provider_cf_select_domain",
      "settings.provider_cf_add_record",
      "settings.provider_cf_save",
    ],
    mx: [
      "settings.provider_cf_login",
      "settings.provider_cf_select_domain",
      "settings.provider_cf_add_mx",
      "settings.provider_cf_save",
    ],
    spf: [
      "settings.provider_cf_login",
      "settings.provider_cf_select_domain",
      "settings.provider_cf_add_txt_record",
      "settings.provider_cf_save",
    ],
    dkim: [
      "settings.provider_cf_login",
      "settings.provider_cf_select_domain",
      "settings.provider_cf_add_txt_record",
      "settings.provider_cf_save",
    ],
    dmarc: [
      "settings.provider_cf_login",
      "settings.provider_cf_select_domain",
      "settings.provider_cf_add_txt_record",
      "settings.provider_cf_save",
    ],
  },
  godaddy: {
    verification: [
      "settings.provider_gd_login",
      "settings.provider_gd_manage_dns",
      "settings.provider_gd_add_record",
      "settings.provider_gd_save",
    ],
    mx: [
      "settings.provider_gd_login",
      "settings.provider_gd_manage_dns",
      "settings.provider_gd_add_mx",
      "settings.provider_gd_save",
    ],
    spf: [
      "settings.provider_gd_login",
      "settings.provider_gd_manage_dns",
      "settings.provider_gd_add_txt",
      "settings.provider_gd_save",
    ],
    dkim: [
      "settings.provider_gd_login",
      "settings.provider_gd_manage_dns",
      "settings.provider_gd_add_txt",
      "settings.provider_gd_save",
    ],
    dmarc: [
      "settings.provider_gd_login",
      "settings.provider_gd_manage_dns",
      "settings.provider_gd_add_txt",
      "settings.provider_gd_save",
    ],
  },
  namecheap: {
    verification: [
      "settings.provider_nc_login",
      "settings.provider_nc_advanced_dns",
      "settings.provider_nc_add_record",
      "settings.provider_nc_save",
    ],
    mx: [
      "settings.provider_nc_login",
      "settings.provider_nc_advanced_dns",
      "settings.provider_nc_add_mx",
      "settings.provider_nc_save",
    ],
    spf: [
      "settings.provider_nc_login",
      "settings.provider_nc_advanced_dns",
      "settings.provider_nc_add_txt",
      "settings.provider_nc_save",
    ],
    dkim: [
      "settings.provider_nc_login",
      "settings.provider_nc_advanced_dns",
      "settings.provider_nc_add_txt",
      "settings.provider_nc_save",
    ],
    dmarc: [
      "settings.provider_nc_login",
      "settings.provider_nc_advanced_dns",
      "settings.provider_nc_add_txt",
      "settings.provider_nc_save",
    ],
  },
};

function get_provider_instructions(
  provider_key: string,
  step_id: string,
): TranslationKey[] | null {
  return PROVIDER_INSTRUCTIONS[provider_key]?.[step_id] ?? null;
}

const STEP_ERROR_TIPS: Record<string, TranslationKey> = {
  verification: "settings.error_tip_txt",
  mx: "settings.error_tip_mx",
  spf: "settings.error_tip_spf",
  dkim: "settings.error_tip_dkim",
  dmarc: "settings.error_tip_dmarc",
};

function StepStatusLine({ status }: { status: StepStatus }) {
  const { t } = use_i18n();

  if (status === "verified") {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent-color)]"
        data-testid="dns-step-status"
      >
        <CheckCircleIcon className="h-4 w-4" />
        {t("settings.domain_connect_status_found")}
      </span>
    );
  }

  if (status === "failed") {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-warning,#d97706)]"
        data-testid="dns-step-status"
      >
        <ExclamationCircleIcon className="h-4 w-4" />
        {t("settings.domain_connect_status_missing")}
      </span>
    );
  }

  if (status === "checking") {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-[13px] text-txt-muted"
        data-testid="dns-step-status"
      >
        <ArrowPathIcon className="h-4 w-4 animate-spin" />
        {t("settings.domain_connect_status_checking")}
      </span>
    );
  }

  return (
    <span className="text-[13px] text-txt-muted" data-testid="dns-step-status">
      {t("settings.domain_connect_status_waiting")}
    </span>
  );
}

export function DnsStepContent({
  step,
  step_index,
  total_steps,
  records,
  status,
  provider,
  domain_name,
  domain_id,
  on_record_replaced,
}: DnsStepContentProps) {
  const { t } = use_i18n();

  const provider_instructions = provider
    ? get_provider_instructions(provider.instructions_key, step.id)
    : null;

  const instructions = provider_instructions
    ? provider_instructions.map((key) => t(key))
    : step.instructions;

  const step_label = [
    t("common.step_x_of_y", { current: step_index + 1, total: total_steps }),
    step.optional ? t("settings.optional_step") : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="space-y-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="text-[12px] font-medium text-txt-muted">{step_label}</p>
          <StepStatusLine status={status} />
        </div>
        <h3 className="mt-1 text-[17px] font-semibold leading-6 text-txt-primary">
          {step.title}
        </h3>
      </div>

      {status === "failed" && (
        <SettingNote tone="warning">
          <span className="block font-medium">
            {t("settings.record_not_detected")}
          </span>
          {STEP_ERROR_TIPS[step.id] && (
            <span className="mt-0.5 block">{t(STEP_ERROR_TIPS[step.id])}</span>
          )}
        </SettingNote>
      )}

      <section>
        <div className="space-y-3">
          {records.map((record, index) => (
            <DnsRecordRows
              key={`${record.purpose}-${record.record_type}-${index}`}
              domain={domain_name}
              domain_id={domain_id ?? undefined}
              provider={provider}
              record={record}
              on_record_replaced={on_record_replaced}
            />
          ))}
        </div>
      </section>

      <details className="group">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-[13px] font-medium text-[var(--accent-color)] [&::-webkit-details-marker]:hidden">
          {provider
            ? t("settings.instructions_for_provider", {
                provider: provider.name,
              })
            : t("settings.domain_connect_how_to")}
          <ChevronDownIcon className="h-3.5 w-3.5 flex-shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <ol className="mt-3 space-y-1.5">
          {instructions.map((instruction, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-[13px] leading-5 text-txt-secondary"
            >
              <span className="w-4 flex-shrink-0 text-end tabular-nums text-txt-muted">
                {i + 1}.
              </span>
              <span>{instruction}</span>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}

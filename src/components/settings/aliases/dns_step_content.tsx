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

import { ChevronDownIcon, ClockIcon } from "@/components/icons/theme_icons";
import { CheckCircleIcon } from "@heroicons/react/20/solid";
import { Skeleton } from "@aster/ui";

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
  records: DnsRecord[];
  status: StepStatus;
  provider: DnsProvider | null;
  domain_name: string;
  domain_id?: string | null;
  on_record_replaced?: (record: DnsRecord) => void;
  advancing?: boolean;
  is_loading?: boolean;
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

function StepResult({
  status,
  step_id,
  advancing,
}: {
  status: StepStatus;
  step_id: string;
  advancing: boolean;
}) {
  const { t } = use_i18n();

  if (status === "failed") {
    const tip = STEP_ERROR_TIPS[step_id];

    return (
      <div
        aria-live="polite"
        className="flex gap-3"
        data-testid="dns-step-status"
      >
        <ClockIcon
          className="mt-px h-5 w-5 flex-shrink-0 text-txt-muted"
          strokeWidth={1.75}
        />
        <div className="min-w-0">
          <p className="text-[14px] font-medium leading-5 text-txt-primary">
            {t("settings.domain_connect_not_found_title")}
          </p>
          <p className="mt-0.5 text-[13px] leading-5 text-txt-muted">
            {t("settings.domain_connect_not_found_body")}
          </p>
          {tip && (
            <p className="mt-2 text-[13px] leading-5 text-txt-secondary">
              {t(tip)}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (status !== "verified") return null;

  return (
    <div
      aria-live="polite"
      className="flex gap-3"
      data-testid="dns-step-status"
    >
      <CheckCircleIcon className="mt-px h-5 w-5 flex-shrink-0 text-[var(--accent-color)]" />
      <div className="min-w-0">
        <p className="text-[14px] font-medium leading-5 text-txt-primary">
          {t("settings.domain_connect_record_found")}
        </p>
        {advancing && (
          <p className="mt-0.5 text-[13px] leading-5 text-txt-muted">
            {t("settings.domain_connect_moving_next")}
          </p>
        )}
      </div>
    </div>
  );
}

export function DnsStepContent({
  step,
  records,
  status,
  provider,
  domain_name,
  domain_id,
  on_record_replaced,
  advancing = false,
  is_loading = false,
}: DnsStepContentProps) {
  const { t } = use_i18n();

  const provider_instructions = provider
    ? get_provider_instructions(provider.instructions_key, step.id)
    : null;

  const instructions = provider_instructions
    ? provider_instructions.map((key) => t(key))
    : step.instructions;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-[18px] font-semibold leading-6 tracking-[-0.01em] text-txt-primary">
          {step.title}
          {step.optional && (
            <span className="ms-2 text-[13px] font-normal tracking-normal text-txt-muted">
              {t("settings.optional_step")}
            </span>
          )}
        </h3>
        <p className="mt-1.5 text-[13px] leading-5 text-txt-muted">
          {step.description}
        </p>
      </div>

      {is_loading ? (
        <div
          aria-busy="true"
          className="space-y-4"
          data-testid="dns-records-loading"
        >
          {["w-24", "w-16"].map((label_width) => (
            <div key={label_width}>
              <Skeleton className={`mb-1.5 h-[18px] ${label_width}`} />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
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
      )}

      <StepResult advancing={advancing} status={status} step_id={step.id} />

      <div>
        <details className="group" open={step.id === "verification"}>
          <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-md text-[13px] font-medium text-txt-secondary transition-colors hover:text-txt-primary [&::-webkit-details-marker]:hidden">
            {provider
              ? t("settings.instructions_for_provider", {
                  provider: provider.name,
                })
              : t("settings.domain_connect_how_to")}
            <ChevronDownIcon className="h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ease-out group-open:rotate-180" />
          </summary>
          <ol className="mt-3 space-y-2.5">
            {instructions.map((instruction, i) => (
              <li key={i} className="flex items-baseline gap-3">
                <span className="w-4 flex-shrink-0 text-[13px] font-medium leading-5 tabular-nums text-txt-muted">
                  {i + 1}
                </span>
                <span className="min-w-0 text-[13px] leading-5 text-txt-secondary">
                  {instruction}
                </span>
              </li>
            ))}
          </ol>
        </details>
      </div>
    </div>
  );
}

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
import type { DnsRecord } from "@/services/api/domains";

import { useCallback } from "react";
import { ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import { Button } from "@aster/ui";

import { copy_text_or_throw } from "@/utils/copy_text";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { describe_record_host, type DnsProvider } from "@/data/dns_providers";
import { DkimShortKeyAction } from "@/components/settings/aliases/dkim_short_key_action";

export const CAVEAT_KEYS: Record<string, TranslationKey> = {
  mx_replaces_existing: "common.dns_caveat_mx_replaces_existing",
  spf_single_record_other_senders:
    "common.dns_caveat_spf_single_record_other_senders",
  dmarc_add_after_spf_dkim: "common.dns_caveat_dmarc_add_after_spf_dkim",
  dkim_long_value: "common.dns_caveat_dkim_long_value",
};

export const DNS_TXT_STRING_LIMIT = 255;

const DEFAULT_SPF_INCLUDE = "include:spf.astermail.org";

export function caveat_params(record: DnsRecord): Record<string, string> {
  return {
    include: record.value.match(/include:\S+/)?.[0] ?? DEFAULT_SPF_INCLUDE,
  };
}

interface DnsRecordCardProps {
  record: DnsRecord;
  domain?: string;
  provider?: DnsProvider | null;
  domain_id?: string;
  on_record_replaced?: (record: DnsRecord) => void;
  offer_shorter_key?: boolean;
}

export function DnsRecordCard({
  record,
  domain,
  provider,
  domain_id,
  on_record_replaced,
  offer_shorter_key = false,
}: DnsRecordCardProps) {
  const { t } = use_i18n();
  const caveat = record.caveat_key ? CAVEAT_KEYS[record.caveat_key] : undefined;
  const host_names = describe_record_host(record, domain, provider ?? null);
  const display_host = host_names.host;
  const host_is_blank = display_host === "";
  const can_shorten =
    record.purpose === "dkim" &&
    record.value.length > DNS_TXT_STRING_LIMIT &&
    (offer_shorter_key ||
      (record.caveat_key === "dkim_long_value" && !record.is_verified)) &&
    !!domain_id &&
    !!on_record_replaced;

  const copy_to_clipboard = useCallback(
    async (text: string) => {
      try {
        await copy_text_or_throw(text);
        show_toast(t("common.copied"), "success");
      } catch {
        show_toast(t("common.failed_to_copy"), "error");
      }
    },
    [t],
  );

  return (
    <div className="p-3 rounded-[var(--aster-radius-field)] bg-[var(--aster-field-bg)]">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--aster-field-hover)] text-txt-secondary">
          {record.record_type}
        </span>
        {record.priority != null && (
          <span className="text-xs text-txt-muted">
            {t("common.priority")}: {record.priority}
          </span>
        )}
        <span
          className={`inline-flex items-center rounded-xl border px-2 py-0.5 text-[12px] font-medium ${
            record.required === false ? "text-txt-muted" : "text-txt-secondary"
          }`}
          style={{
            borderColor:
              "color-mix(in srgb, var(--text-primary) 14%, transparent)",
          }}
        >
          {record.required === false
            ? t("common.dns_recommended")
            : t("common.dns_required")}
        </span>
      </div>

      {caveat && (
        <p className="text-xs mb-2 text-txt-muted">
          {t(caveat, caveat_params(record))}
        </p>
      )}
      {can_shorten && domain_id && on_record_replaced && (
        <div className="mb-2">
          <DkimShortKeyAction
            domain_id={domain_id}
            on_record_replaced={on_record_replaced}
          />
        </div>
      )}

      <div className="mb-2">
        <label className="text-xs block mb-1 text-txt-muted">
          {t("common.host_name")}
        </label>
        <div
          className="flex items-center gap-2 group cursor-pointer rounded transition-colors hover:bg-[var(--aster-field-hover)]"
          onClick={() => copy_to_clipboard(display_host)}
        >
          <code className="flex-1 p-2 rounded text-xs font-mono break-all text-txt-primary">
            {host_is_blank ? (
              <span className="italic text-txt-muted">
                {t("common.dns_host_leave_blank")}
              </span>
            ) : (
              display_host
            )}
          </code>
          {!host_is_blank && (
            <Button
              className="row_icon_action h-7 w-7 flex-shrink-0 opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
              size="icon"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                copy_to_clipboard(display_host);
              }}
            >
              <ClipboardDocumentIcon className="w-3.5 h-3.5 text-txt-muted" />
            </Button>
          )}
        </div>
        {provider && display_host !== host_names.zone_relative_host && (
          <p className="text-[11px] mt-1 text-txt-muted">
            {t("common.dns_host_provider_hint", { provider: provider.name })}
          </p>
        )}
        {host_names.zone && (
          <p
            className="text-[11px] mt-1 text-txt-muted"
            data-testid="dns-host-zone-hint"
          >
            {t("common.dns_host_zone_hint", { zone: host_names.zone })}
          </p>
        )}
        {host_names.fqdn && host_names.fqdn !== display_host && (
          <div className="mt-1" data-testid="dns-full-record-name">
            <span className="text-[11px] text-txt-muted">
              {t("common.dns_full_record_name")}
            </span>
            <code className="block p-2 rounded text-xs font-mono break-all text-txt-secondary">
              {host_names.fqdn}
            </code>
          </div>
        )}
      </div>

      <div>
        <label className="text-xs block mb-1 text-txt-muted">
          {t("common.value")}
        </label>
        <div
          className="flex items-center gap-2 group cursor-pointer rounded transition-colors hover:bg-[var(--aster-field-hover)]"
          onClick={() => copy_to_clipboard(record.value)}
        >
          <code className="flex-1 p-2 rounded text-xs font-mono break-all text-txt-primary">
            {record.value}
          </code>
          <Button
            className="row_icon_action h-7 w-7 flex-shrink-0 opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
            size="icon"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              copy_to_clipboard(record.value);
            }}
          >
            <ClipboardDocumentIcon className="w-3.5 h-3.5 text-txt-muted" />
          </Button>
        </div>
      </div>
    </div>
  );
}

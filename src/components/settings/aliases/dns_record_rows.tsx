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
import type { ReactNode } from "react";
import type { DnsRecord } from "@/services/api/domains";

import { useCallback, useEffect, useState } from "react";
import { CheckIcon, ClipboardDocumentIcon } from "@heroicons/react/24/outline";

import {
  CAVEAT_KEYS,
  DNS_TXT_STRING_LIMIT,
  caveat_params,
} from "./dns_record_card";

import { copy_text_or_throw } from "@/utils/copy_text";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { describe_record_host, type DnsProvider } from "@/data/dns_providers";
import { DkimShortKeyAction } from "@/components/settings/aliases/dkim_short_key_action";

const COPIED_RESET_MS = 2000;
const NOWRAP_TOKEN_MAX = 32;

export function split_value(value: string): string[] {
  return value.split(/(\s+)/).filter((part) => part.length > 0);
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const { t } = use_i18n();
  const [copied, set_copied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => set_copied(false), COPIED_RESET_MS);

    return () => clearTimeout(timer);
  }, [copied]);

  const handle_copy = useCallback(async () => {
    try {
      await copy_text_or_throw(text);
      set_copied(true);
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  }, [text, label, t]);

  return (
    <button
      aria-label={`${t("common.copy")} ${label}`}
      className="-my-1.5 -me-1.5 inline-flex h-8 flex-shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-[12px] font-medium text-txt-secondary transition-[background-color,color,transform] duration-150 ease-out hover:bg-[color-mix(in_srgb,var(--text-primary)_7%,transparent)] hover:text-txt-primary active:scale-[0.97]"
      data-testid="dns-copy-button"
      type="button"
      onClick={handle_copy}
    >
      {copied ? (
        <CheckIcon className="h-4 w-4 text-[var(--accent-color)]" />
      ) : (
        <ClipboardDocumentIcon className="h-4 w-4" />
      )}
      <span aria-live="polite" className="grid">
        <span className={`[grid-area:1/1] ${copied ? "invisible" : ""}`}>
          {t("common.copy")}
        </span>
        <span className={`[grid-area:1/1] ${copied ? "" : "invisible"}`}>
          {t("common.copied")}
        </span>
      </span>
    </button>
  );
}

function RecordField({
  label,
  children,
  copy_text,
  hints,
  className = "",
}: {
  label: string;
  children: ReactNode;
  copy_text?: string;
  hints?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <span className="mb-1.5 block text-[12px] font-medium text-txt-muted">
        {label}
      </span>
      <div
        className="flex min-h-12 items-start gap-3 rounded-xl bg-[var(--aster-field-bg)] px-3.5 py-3.5"
        data-testid="dns-record-field"
      >
        <div className="min-w-0 flex-1">{children}</div>
        {copy_text !== undefined && (
          <CopyButton label={label} text={copy_text} />
        )}
      </div>
      {hints}
    </div>
  );
}

const CODE_CLASS =
  "block break-all font-mono text-[13px] leading-5 text-txt-primary";

interface DnsRecordRowsProps {
  record: DnsRecord;
  domain: string;
  provider: DnsProvider | null;
  domain_id?: string;
  on_record_replaced?: (record: DnsRecord) => void;
}

export function DnsRecordRows({
  record,
  domain,
  provider,
  domain_id,
  on_record_replaced,
}: DnsRecordRowsProps) {
  const { t } = use_i18n();
  const caveat = record.caveat_key ? CAVEAT_KEYS[record.caveat_key] : undefined;
  const host_names = describe_record_host(record, domain, provider);
  const display_host = host_names.host;
  const host_is_blank = display_host === "";
  const can_shorten =
    record.purpose === "dkim" &&
    record.value.length > DNS_TXT_STRING_LIMIT &&
    record.caveat_key === "dkim_long_value" &&
    !record.is_verified &&
    !!domain_id &&
    !!on_record_replaced;

  const host_hints = (
    <>
      {provider && display_host !== host_names.zone_relative_host && (
        <p className="mt-1.5 text-[12px] leading-4 text-txt-muted">
          {t("common.dns_host_provider_hint", { provider: provider.name })}
        </p>
      )}
      {display_host === "@" && (
        <p
          className="mt-1.5 text-[12px] leading-4 text-txt-muted"
          data-testid="dns-host-at-hint"
        >
          {t("settings.domain_connect_at_hint", { domain })}
        </p>
      )}
      {host_names.zone && (
        <p
          className="mt-1.5 text-[12px] leading-4 text-txt-muted"
          data-testid="dns-host-zone-hint"
        >
          {t("common.dns_host_zone_hint", { zone: host_names.zone })}
        </p>
      )}
      {host_names.fqdn && host_names.fqdn !== display_host && (
        <p
          className="mt-1.5 break-all text-[12px] leading-4 text-txt-muted"
          data-testid="dns-full-record-name"
        >
          {t("common.dns_full_record_name")}{" "}
          <code className="font-mono">{host_names.fqdn}</code>
        </p>
      )}
    </>
  );

  const type_field = (
    <RecordField
      className="w-20 flex-shrink-0"
      label={t("settings.domain_connect_field_type")}
    >
      <code className={`${CODE_CLASS} font-semibold`}>
        {record.record_type}
      </code>
    </RecordField>
  );

  const host_field = (
    <RecordField
      className="flex-1"
      copy_text={host_is_blank ? undefined : display_host}
      hints={host_hints}
      label={t("common.host_name")}
    >
      {host_is_blank ? (
        <span className="block text-[13px] leading-5 text-txt-secondary">
          {t("settings.domain_connect_host_blank")}
        </span>
      ) : (
        <code className={CODE_CLASS}>{display_host}</code>
      )}
    </RecordField>
  );

  return (
    <div className="space-y-3">
      <div className="space-y-4" data-testid="dns-record-rows">
        <div className="flex gap-3">
          {type_field}
          {record.priority != null && (
            <RecordField
              className="w-20 flex-shrink-0"
              label={t("common.priority")}
            >
              <code className={CODE_CLASS}>{record.priority}</code>
            </RecordField>
          )}
          {host_field}
        </div>
        <RecordField copy_text={record.value} label={t("common.value")}>
          <code className={CODE_CLASS} data-testid="dns-record-value">
            {split_value(record.value).map((part, index) =>
              part.length > 1 && part.length <= NOWRAP_TOKEN_MAX ? (
                <span key={index} className="whitespace-nowrap">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </code>
        </RecordField>
      </div>
      {caveat && (
        <p
          className={`text-[13px] leading-5 ${record.caveat_key === "mx_replaces_existing" ? "font-medium text-txt-primary" : "text-txt-muted"}`}
          data-testid="dns-record-caveat"
        >
          {t(caveat, caveat_params(record))}
        </p>
      )}
      {can_shorten && domain_id && on_record_replaced && (
        <DkimShortKeyAction
          domain_id={domain_id}
          on_record_replaced={on_record_replaced}
        />
      )}
    </div>
  );
}

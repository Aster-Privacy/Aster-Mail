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

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckIcon, ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import { Island, SettingNote } from "@aster/ui";

import { CAVEAT_KEYS, DNS_TXT_STRING_LIMIT } from "./dns_record_card";

import { copy_text_or_throw } from "@/utils/copy_text";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { describe_record_host, type DnsProvider } from "@/data/dns_providers";
import { DkimShortKeyAction } from "@/components/settings/aliases/dkim_short_key_action";

const ROW_DIVIDER =
  "1px solid color-mix(in srgb, var(--text-primary) 8%, transparent)";
const COPIED_RESET_MS = 1600;

function CopyButton({ text, label }: { text: string; label: string }) {
  const { t } = use_i18n();
  const [copied, set_copied] = useState(false);
  const timer_ref = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer_ref.current) clearTimeout(timer_ref.current);
    },
    [],
  );

  const handle_copy = useCallback(async () => {
    try {
      await copy_text_or_throw(text);
      set_copied(true);
      if (timer_ref.current) clearTimeout(timer_ref.current);
      timer_ref.current = setTimeout(() => set_copied(false), COPIED_RESET_MS);
    } catch {
      show_toast(t("common.failed_to_copy"), "error");
    }
  }, [text, t]);

  return (
    <button
      aria-label={`${t("common.copy")} ${label}`}
      className="inline-flex h-8 flex-shrink-0 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors text-txt-secondary hover:text-txt-primary bg-[var(--aster-field-bg)] hover:bg-[var(--aster-field-hover)]"
      data-testid="dns-copy-button"
      type="button"
      onClick={handle_copy}
    >
      {copied ? (
        <CheckIcon className="h-3.5 w-3.5 text-[var(--accent-color)]" />
      ) : (
        <ClipboardDocumentIcon className="h-3.5 w-3.5" />
      )}
      <span>{copied ? t("common.copied") : t("common.copy")}</span>
    </button>
  );
}

function RecordRow({
  label,
  children,
  copy_text,
  hints,
  index,
}: {
  label: string;
  children: ReactNode;
  copy_text?: string;
  hints?: ReactNode;
  index: number;
}) {
  return (
    <div
      className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-start sm:gap-4"
      style={{ borderTop: index > 0 ? ROW_DIVIDER : "none" }}
    >
      <span className="w-20 flex-shrink-0 pt-1.5 text-[13px] text-txt-muted">
        {label}
      </span>
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <div className="min-w-0 flex-1 pt-1">
          {children}
          {hints}
        </div>
        {copy_text !== undefined && (
          <CopyButton label={label} text={copy_text} />
        )}
      </div>
    </div>
  );
}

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
        <p className="mt-1 text-[12px] text-txt-muted">
          {t("common.dns_host_provider_hint", { provider: provider.name })}
        </p>
      )}
      {host_names.zone && (
        <p
          className="mt-1 text-[12px] text-txt-muted"
          data-testid="dns-host-zone-hint"
        >
          {t("common.dns_host_zone_hint", { zone: host_names.zone })}
        </p>
      )}
      {host_names.fqdn && host_names.fqdn !== display_host && (
        <p
          className="mt-1 break-all text-[12px] text-txt-muted"
          data-testid="dns-full-record-name"
        >
          {t("common.dns_full_record_name")}{" "}
          <code className="font-mono">{host_names.fqdn}</code>
        </p>
      )}
    </>
  );

  const rows: {
    key: string;
    label: string;
    content: ReactNode;
    copy?: string;
    hints?: ReactNode;
  }[] = [
    {
      key: "type",
      label: t("settings.domain_connect_field_type"),
      content: (
        <code className="font-mono text-[13px] font-medium text-txt-primary">
          {record.record_type}
        </code>
      ),
    },
    {
      key: "host",
      label: t("common.host_name"),
      content: host_is_blank ? (
        <span className="text-[13px] text-txt-secondary">
          {t("settings.domain_connect_host_blank")}
        </span>
      ) : (
        <code className="block break-all font-mono text-[13px] text-txt-primary">
          {display_host}
        </code>
      ),
      copy: host_is_blank ? undefined : display_host,
      hints: host_hints,
    },
  ];

  if (record.priority != null) {
    rows.push({
      key: "priority",
      label: t("common.priority"),
      content: (
        <code className="font-mono text-[13px] text-txt-primary">
          {record.priority}
        </code>
      ),
      copy: String(record.priority),
    });
  }

  rows.push({
    key: "value",
    label: t("common.value"),
    content: (
      <code
        className="block break-all font-mono text-[13px] leading-5 text-txt-primary"
        data-testid="dns-record-value"
      >
        {record.value}
      </code>
    ),
    copy: record.value,
  });

  return (
    <div className="space-y-2">
      {caveat && <SettingNote tone="muted">{t(caveat)}</SettingNote>}
      {can_shorten && domain_id && on_record_replaced && (
        <DkimShortKeyAction
          domain_id={domain_id}
          on_record_replaced={on_record_replaced}
        />
      )}
      <Island className="overflow-hidden" data-testid="dns-record-rows">
        {rows.map((row, index) => (
          <RecordRow
            key={row.key}
            copy_text={row.copy}
            hints={row.hints}
            index={index}
            label={row.label}
          >
            {row.content}
          </RecordRow>
        ))}
      </Island>
    </div>
  );
}

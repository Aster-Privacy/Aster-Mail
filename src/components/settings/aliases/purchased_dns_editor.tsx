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
import type { MutableRefObject } from "react";
import type { StepUpCredentials } from "@/services/api/step_up";
import type { TranslationKey } from "@/lib/i18n/types";
import type {
  DomainOrder,
  PurchasedDnsRecord,
  PurchasedDnsRecordType,
  PurchasedDnsResponse,
} from "@/services/api/domains";
import type {
  DraftError,
  DraftField,
  PurchasedDnsDraft,
} from "@/components/settings/aliases/purchased_dns_validation";

import {
  DocumentDuplicateIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/icons/theme_icons";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button, Island, IslandEmpty } from "@aster/ui";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { StepUpModal } from "@/components/settings/step_up_modal";
import { show_toast } from "@/components/toast/simple_toast";
import { copy_text } from "@/utils/copy_text";
import {
  add_purchased_dns,
  delete_purchased_dns,
  list_purchased_dns,
  unlock_purchased_dns,
  update_purchased_dns,
} from "@/services/api/domains";
import {
  MAX_TXT_LENGTH,
  PURCHASED_DNS_TTL_OPTIONS,
  PURCHASED_DNS_TYPES,
  draft_from_record,
  draft_to_input,
  empty_draft,
  find_conflict,
  format_ttl_parts,
  load_error_key,
  record_content,
  server_error_key,
  sort_records,
  strip_quotes,
  validate_draft,
} from "@/components/settings/aliases/purchased_dns_validation";
import { use_i18n } from "@/lib/i18n/context";

const ROW_DIVIDER =
  "1px solid color-mix(in srgb, var(--text-primary) 8%, transparent)";
const GRID =
  "grid grid-cols-[52px_minmax(0,1fr)_88px] items-center gap-3 sm:grid-cols-[64px_minmax(0,1fr)_minmax(0,1.7fr)_80px_112px]";
const ICON_BUTTON =
  "inline-flex h-8 w-8 items-center justify-center rounded-md text-txt-muted outline-none transition-[background-color,color,transform] duration-150 ease-out hover:bg-[var(--aster-field-hover)] hover:text-txt-primary active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] disabled:opacity-40";
const TEXT_ACTION =
  "inline-flex h-8 items-center rounded-md px-2.5 text-[13px] font-medium text-[var(--accent-text)] outline-none transition-[background-color,transform] duration-150 ease-out hover:bg-[var(--aster-field-hover)] active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] disabled:pointer-events-none disabled:opacity-40";
const ROW_HOVER =
  "hover:bg-[color-mix(in_srgb,var(--text-primary)_3%,transparent)]";

const LOCK_REASON_KEYS: Record<string, TranslationKey> = {
  frozen: "settings.purchased_dns_lock_frozen",
  payment: "settings.purchased_dns_lock_payment",
  lapsed: "settings.purchased_dns_lock_lapsed",
  suspended: "settings.purchased_dns_lock_suspended",
  editing_off: "settings.purchased_dns_lock_editing_off",
};

const VALUE_LABEL_KEYS: Partial<
  Record<PurchasedDnsRecordType, TranslationKey>
> = {
  A: "settings.purchased_dns_field_ipv4",
  AAAA: "settings.purchased_dns_field_ipv6",
  CNAME: "settings.purchased_dns_field_target",
  TXT: "settings.purchased_dns_field_content",
  MX: "settings.purchased_dns_field_mail_server",
  CAA: "settings.purchased_dns_field_caa_value",
};

const VALUE_PLACEHOLDERS: Partial<Record<PurchasedDnsRecordType, string>> = {
  A: "203.0.113.10",
  AAAA: "2001:db8::10",
  CNAME: "example.net",
  TXT: "site-verification=abc123",
  MX: "mail.example.net",
  CAA: "letsencrypt.org",
};

type EditorState =
  | { mode: "add"; draft: PurchasedDnsDraft; initial: PurchasedDnsDraft }
  | {
      mode: "edit";
      record_id: string;
      draft: PurchasedDnsDraft;
      initial: PurchasedDnsDraft;
    };

const same_draft = (a: PurchasedDnsDraft, b: PurchasedDnsDraft) =>
  (Object.keys(a) as (keyof PurchasedDnsDraft)[]).every(
    (key) => a[key] === b[key],
  );

interface PurchasedDnsEditorProps {
  is_open: boolean;
  on_close: () => void;
  order: DomainOrder | null;
  initial?: PurchasedDnsResponse | null;
  embedded?: boolean;
  close_request_ref?: MutableRefObject<(() => void) | null>;
  on_blocking_change?: (blocking: boolean) => void;
}

export function PurchasedDnsEditor({
  is_open,
  on_close,
  order,
  initial,
  close_request_ref,
  on_blocking_change,
}: PurchasedDnsEditorProps) {
  const { t } = use_i18n();
  const [data, set_data] = useState<PurchasedDnsResponse | null>(
    initial ?? null,
  );
  const [loading, set_loading] = useState(!initial);
  const [load_error, set_load_error] = useState<string | null>(null);
  const [no_zone, set_no_zone] = useState(false);
  const [editor, set_editor] = useState<EditorState | null>(null);
  const [form_error, set_form_error] = useState<DraftError | null>(null);
  const [server_error, set_server_error] = useState<string | null>(null);
  const [saving, set_saving] = useState(false);
  const [delete_target, set_delete_target] =
    useState<PurchasedDnsRecord | null>(null);
  const [deleting, set_deleting] = useState(false);
  const [deleting_id, set_deleting_id] = useState<string | null>(null);
  const [expanded_id, set_expanded_id] = useState<string | null>(null);
  const [unlock_open, set_unlock_open] = useState(false);
  const [unlock_deadline, set_unlock_deadline] = useState<number | null>(null);
  const [filter, set_filter] = useState("");
  const [discard_open, set_discard_open] = useState(false);
  const order_id = order?.id ?? null;
  const request_seq = useRef(0);
  const pending_save = useRef(false);
  const pending_delete = useRef<PurchasedDnsRecord | null>(null);
  const has_data = useRef(false);
  const return_focus = useRef<HTMLElement | null>(null);
  has_data.current = data !== null;

  const set_deadline = useCallback((expires_in: number | null | undefined) => {
    set_unlock_deadline(expires_in ? Date.now() + expires_in * 1000 : null);
  }, []);

  const apply_response = useCallback(
    (response: PurchasedDnsResponse) => {
      set_data(response);
      set_deadline(response.verified ? response.unlock_expires_in : null);
    },
    [set_deadline],
  );

  const reload = useCallback(async () => {
    if (!order_id) {
      set_loading(false);

      return;
    }
    const seq = ++request_seq.current;
    const response = await list_purchased_dns(order_id);

    if (seq !== request_seq.current) return;
    set_loading(false);
    set_no_zone(response.server_code === "DNS_NO_ZONE");
    if (response.data) {
      set_load_error(null);
      apply_response(response.data);
    } else if (has_data.current) {
      set_server_error(t(load_error_key(response.status)));
    } else {
      set_load_error(t(load_error_key(response.status)));
    }
  }, [order_id, apply_response, t]);

  const open_deps = useRef({ initial, apply_response, reload, set_deadline });

  open_deps.current = { initial, apply_response, reload, set_deadline };

  useEffect(() => {
    if (!is_open) return;
    const latest = open_deps.current;

    request_seq.current += 1;
    pending_save.current = false;
    pending_delete.current = null;
    set_editor(null);
    set_form_error(null);
    set_server_error(null);
    set_no_zone(false);
    set_delete_target(null);
    set_discard_open(false);
    set_expanded_id(null);
    set_filter("");
    if (latest.initial) {
      set_loading(false);
      set_load_error(null);
      latest.apply_response(latest.initial);
    } else {
      set_data(null);
      latest.set_deadline(null);
      set_loading(true);
      void latest.reload();
    }
  }, [is_open, order_id]);

  useEffect(() => {
    if (!is_open || unlock_deadline === null) return;
    const timer = window.setTimeout(
      () => {
        set_unlock_deadline(null);
        set_data((prev) => (prev ? { ...prev, verified: false } : prev));
      },
      Math.max(0, unlock_deadline - Date.now()),
    );

    return () => window.clearTimeout(timer);
  }, [is_open, unlock_deadline]);

  const editor_key = editor
    ? editor.mode === "edit"
      ? `edit:${editor.record_id}`
      : "add"
    : null;

  useEffect(() => {
    if (editor_key) {
      const target = document.getElementById(
        editor_key === "add" ? "pdns-type" : "pdns-host",
      );

      target?.focus();

      return;
    }
    const previous = return_focus.current;

    return_focus.current = null;
    if (previous && previous.isConnected) previous.focus();
  }, [editor_key]);

  const domain = data?.domain ?? order?.domain ?? "";
  const locked_reason = data?.lock_reason ?? null;
  const can_edit = !!data && !locked_reason;
  const busy = saving || deleting;

  const all_records = useMemo(() => sort_records(data?.records ?? []), [data]);

  const has_managed = all_records.some((r) => r.protected);

  const at_limit = !!data && data.records.length >= data.limits.max_records;

  const visible_records = useMemo(() => {
    const needle = filter.trim().toLowerCase();

    if (!needle) return all_records;

    return all_records.filter(
      (r) =>
        (editor?.mode === "edit" && editor.record_id === r.id) ||
        r.type.toLowerCase().includes(needle) ||
        r.name.toLowerCase().includes(needle) ||
        record_content(r).toLowerCase().includes(needle),
    );
  }, [all_records, filter, editor]);

  const is_dirty = !!editor && !same_draft(editor.draft, editor.initial);

  const close_editor = () => {
    pending_save.current = false;
    set_editor(null);
    set_form_error(null);
    set_server_error(null);
  };

  const handle_failure = (
    response: {
      server_code?: string;
      status?: number;
      retry_after_secs?: number;
    },
    from_save = false,
  ) => {
    if (response.server_code === "STEP_UP_REQUIRED") {
      set_data((prev) => (prev ? { ...prev, verified: false } : prev));
      set_unlock_deadline(null);
      pending_save.current = from_save;
      set_unlock_open(true);

      return;
    }
    if (response.server_code === "DNS_LOCKED") {
      close_editor();
      void reload();
    } else if (response.status === 404) {
      if (editor?.mode === "edit") close_editor();
      void reload();
    }
    const key = server_error_key(response.server_code, response.status);

    if (
      response.retry_after_secs &&
      (response.server_code === "DNS_REGISTRAR_BUSY" ||
        response.status === 429 ||
        response.status === 503)
    ) {
      set_server_error(
        t("settings.purchased_dns_error_retry_in", {
          message: t(key),
          count: response.retry_after_secs,
        }),
      );

      return;
    }
    set_server_error(t(key));
  };

  const remember_focus = () => {
    return_focus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
  };

  const start_add = () => {
    remember_focus();
    set_form_error(null);
    set_server_error(null);
    const draft = empty_draft("A");

    set_editor({ mode: "add", draft, initial: draft });
  };

  const start_edit = (record: PurchasedDnsRecord) => {
    const draft = draft_from_record(record);

    if (!draft) return;
    remember_focus();
    set_form_error(null);
    set_server_error(null);
    set_editor({ mode: "edit", record_id: record.id, draft, initial: draft });
  };

  const update_draft = (patch: Partial<PurchasedDnsDraft>) => {
    set_editor((prev) =>
      prev ? { ...prev, draft: { ...prev.draft, ...patch } } : prev,
    );
    set_form_error((prev) =>
      prev && Object.keys(patch).includes(prev.field) ? null : prev,
    );
    set_server_error(null);
  };

  const change_type = (type: PurchasedDnsRecordType) => {
    set_editor((prev) =>
      prev && prev.mode === "add"
        ? {
            ...prev,
            draft: {
              ...empty_draft(type),
              host: prev.draft.host,
              ttl: prev.draft.ttl,
            },
          }
        : prev,
    );
    set_form_error(null);
    set_server_error(null);
  };

  const save = async (after_unlock = false) => {
    if (!editor || !order_id || saving) return;
    const error = validate_draft(editor.draft, domain);

    if (error) {
      set_form_error(error);

      return;
    }
    const conflict = find_conflict(
      editor.draft,
      data?.records ?? [],
      domain,
      editor.mode === "edit" ? editor.record_id : null,
    );

    if (conflict) {
      set_form_error(conflict);

      return;
    }
    if (editor.mode === "edit" && same_draft(editor.draft, editor.initial)) {
      close_editor();

      return;
    }
    if (!after_unlock && data && !data.verified) {
      pending_save.current = true;
      set_unlock_open(true);

      return;
    }
    set_saving(true);
    set_server_error(null);
    const input = draft_to_input(editor.draft, domain);
    const response =
      editor.mode === "add"
        ? await add_purchased_dns(order_id, input)
        : await update_purchased_dns(order_id, editor.record_id, input);

    set_saving(false);
    if (response.error || !response.data) {
      handle_failure(response, true);

      return;
    }
    show_toast(
      t(
        editor.mode === "add"
          ? "settings.purchased_dns_added"
          : "settings.purchased_dns_updated",
      ),
      "success",
    );
    close_editor();
    await reload();
  };

  const perform_delete = async (
    target: PurchasedDnsRecord,
    after_unlock = false,
  ) => {
    if (!order_id || deleting) return;
    if (!after_unlock && data && !data.verified) {
      pending_delete.current = target;
      set_delete_target(null);
      set_unlock_open(true);

      return;
    }
    set_deleting(true);
    set_deleting_id(target.id);
    set_delete_target(null);
    const response = await delete_purchased_dns(order_id, target.id);

    set_deleting(false);
    set_deleting_id(null);
    if (response.error) {
      if (response.server_code === "STEP_UP_REQUIRED") {
        pending_delete.current = target;
      }
      handle_failure(response);

      return;
    }
    if (editor?.mode === "edit" && editor.record_id === target.id) {
      close_editor();
    }
    show_toast(t("settings.purchased_dns_deleted"), "success");
    await reload();
    document.getElementById("pdns-add-record")?.focus();
  };

  const unlock = async (credentials: StepUpCredentials) => {
    if (!order_id) return;
    const response = await unlock_purchased_dns(order_id, credentials);

    if (response.error || !response.data) {
      throw new Error(
        response.status === 429
          ? t("settings.purchased_dns_error_rate_limited")
          : response.status === 400 ||
              response.status === 401 ||
              response.status === 403
            ? t("common.step_up_error")
            : t("settings.purchased_dns_error_unlock_failed"),
      );
    }
    set_unlock_open(false);
    set_data((prev) => (prev ? { ...prev, verified: true } : prev));
    set_deadline(response.data.expires_in);
    set_server_error(null);
    const resume = pending_save.current;
    const resume_delete = pending_delete.current;

    pending_save.current = false;
    pending_delete.current = null;
    if (resume) {
      await save(true);

      return;
    }
    if (resume_delete) {
      await perform_delete(resume_delete, true);

      return;
    }
    await reload();
  };

  const request_close = () => {
    if (busy) return;
    if (is_dirty) {
      set_discard_open(true);

      return;
    }
    on_close();
  };

  if (close_request_ref) close_request_ref.current = request_close;

  const blocking = busy || unlock_open || !!delete_target || discard_open;

  useEffect(() => {
    on_blocking_change?.(blocking);
  }, [blocking, on_blocking_change]);

  const ttl_label = (ttl: number) => {
    const { unit, count } = format_ttl_parts(ttl);

    if (unit === "seconds") {
      return t("settings.purchased_dns_ttl_seconds", { count });
    }
    if (unit === "days") {
      return count === 1
        ? t("settings.purchased_dns_ttl_one_day")
        : t("settings.purchased_dns_ttl_days", { count });
    }

    return count === 1
      ? t("settings.purchased_dns_ttl_one_hour")
      : t("settings.purchased_dns_ttl_hours", { count });
  };

  const copy_value = async (value: string) => {
    const copied = await copy_text(value);

    show_toast(
      copied
        ? t("common.copied_to_clipboard")
        : t("common.failed_to_copy_to_clipboard"),
      copied ? "success" : "error",
    );
  };

  const render_row = (record: PurchasedDnsRecord, index: number) => {
    const managed = record.protected;
    const editable = !managed && can_edit && draft_from_record(record) !== null;
    const is_editing =
      editor?.mode === "edit" && editor.record_id === record.id;
    const content = record_content(record);
    const expanded = expanded_id === record.id;
    const label_args = { type: record.type, name: record.name };

    return (
      <div
        key={record.id}
        aria-busy={deleting_id === record.id || undefined}
        className={
          deleting_id === record.id
            ? "pointer-events-none opacity-50 transition-opacity"
            : undefined
        }
        style={{ borderTop: index > 0 ? ROW_DIVIDER : "none" }}
      >
        <div
          className={`${GRID} min-h-[52px] px-4 py-2 transition-colors duration-150 ${expanded ? "items-start" : ""} ${is_editing ? "" : ROW_HOVER}`}
          data-managed={managed || undefined}
          data-testid="purchased-dns-row"
        >
          <span className="font-mono text-[12px] font-semibold text-txt-primary">
            {record.type}
          </span>
          <div className="flex min-w-0 flex-col gap-1 sm:contents">
            <span className="min-w-0">
              <span
                className="block truncate font-mono text-[12.5px] text-txt-primary"
                title={record.name}
              >
                {record.host}
              </span>
              {managed && (
                <span className="mt-0.5 block truncate text-[11px] text-txt-muted">
                  {t("settings.purchased_dns_managed")}
                </span>
              )}
            </span>
            <button
              aria-expanded={expanded}
              data-testid="purchased-dns-content"
              className={`min-w-0 rounded-sm text-start font-mono text-[12.5px] text-txt-secondary outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] ${
                expanded ? "whitespace-pre-wrap break-all" : "truncate"
              }`}
              title={expanded ? undefined : content}
              type="button"
              onClick={() => set_expanded_id(expanded ? null : record.id)}
            >
              {record.type === "MX" && record.priority !== undefined ? (
                <>
                  <span
                    className="me-2 tabular-nums text-txt-muted"
                    data-testid="purchased-dns-priority"
                    title={t("settings.purchased_dns_field_priority")}
                  >
                    {record.priority}
                  </span>
                  {record.value}
                </>
              ) : (
                content
              )}
            </button>
          </div>
          <span className="hidden text-[12px] tabular-nums text-txt-muted sm:block">
            {ttl_label(record.ttl)}
          </span>
          <span className="flex items-center justify-end gap-0.5">
            <button
              aria-label={t("settings.purchased_dns_copy_record", label_args)}
              className={ICON_BUTTON}
              type="button"
              onClick={() => void copy_value(content)}
            >
              <DocumentDuplicateIcon className="h-4 w-4" />
            </button>
            {editable && (
              <button
                aria-label={t("settings.purchased_dns_edit_record", label_args)}
                className={TEXT_ACTION}
                disabled={busy || (!!editor && !is_editing)}
                type="button"
                onClick={() =>
                  is_editing ? close_editor() : start_edit(record)
                }
              >
                {t("common.edit")}
              </button>
            )}
          </span>
        </div>
        {is_editing && (
          <div
            className="px-4 pb-4 pt-1"
            data-testid="purchased-dns-edit-panel"
          >
            {render_form()}
          </div>
        )}
      </div>
    );
  };

  const header_row = (
    <div
      className={`${GRID} px-4 py-2 text-[11px] max-sm:hidden font-medium uppercase tracking-wide text-txt-muted`}
      style={{ borderTop: ROW_DIVIDER }}
    >
      <span>{t("settings.purchased_dns_col_type")}</span>
      <span>{t("settings.purchased_dns_col_name")}</span>
      <span>{t("settings.purchased_dns_col_content")}</span>
      <span className="hidden sm:block">
        {t("settings.purchased_dns_col_ttl")}
      </span>
      <span className="sr-only">{t("settings.purchased_dns_col_actions")}</span>
    </div>
  );

  const error_id = (field: DraftField) => `pdns-${field}-error`;

  const described_by = (field: DraftField, hint?: string) =>
    [hint, form_error?.field === field ? error_id(field) : null]
      .filter(Boolean)
      .join(" ") || undefined;

  const field_error = (field: DraftField) =>
    form_error?.field === field ? (
      <p
        className="mt-1 text-[11px] text-red-600 dark:text-red-400"
        id={error_id(field)}
        role="alert"
      >
        {t(form_error.key)}
      </p>
    ) : null;

  const text_field = (
    field: DraftField,
    label: TranslationKey,
    placeholder: string,
    options: { numeric?: boolean; mono?: boolean } = {},
  ) => {
    if (!editor) return null;
    const id = `pdns-${field}`;

    return (
      <div className="min-w-0">
        <label
          className="mb-1 block text-[12px] font-medium text-txt-secondary"
          htmlFor={id}
        >
          {t(label)}
        </label>
        <Input
          aria-describedby={described_by(field)}
          aria-invalid={form_error?.field === field}
          autoCapitalize="off"
          autoComplete="off"
          className={options.mono ? "font-mono" : undefined}
          disabled={saving}
          id={id}
          inputMode={options.numeric ? "numeric" : undefined}
          maxLength={options.numeric ? 5 : 300}
          placeholder={placeholder}
          spellCheck={false}
          value={editor.draft[field]}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            update_draft({
              [field]: e.target.value,
            } as Partial<PurchasedDnsDraft>)
          }
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter") {
              e.preventDefault();
              void save();
            }
          }}
        />
        {field_error(field)}
      </div>
    );
  };

  const render_form = () => {
    if (!editor) return null;
    const { draft } = editor;
    const value_label = VALUE_LABEL_KEYS[draft.type];
    const ttl_options = PURCHASED_DNS_TTL_OPTIONS.includes(draft.ttl)
      ? PURCHASED_DNS_TTL_OPTIONS
      : [...PURCHASED_DNS_TTL_OPTIONS, draft.ttl].sort((a, b) => a - b);

    return (
      <div
        className="space-y-3"
        data-testid="purchased-dns-form"
        onKeyDown={(e) => {
          if (e.key !== "Escape" || saving || e.defaultPrevented) return;
          if (!e.currentTarget.contains(e.target as Node)) return;
          if (is_dirty) return;
          e.preventDefault();
          e.stopPropagation();
          close_editor();
        }}
      >
        <p className="text-[13px] font-semibold text-txt-primary">
          {editor.mode === "add"
            ? t("settings.purchased_dns_add_title")
            : t("settings.purchased_dns_edit_title")}
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[120px_minmax(0,1fr)_140px]">
          <div>
            <span className="mb-1 block text-[12px] font-medium text-txt-secondary">
              {t("settings.purchased_dns_col_type")}
            </span>
            <Select
              disabled={editor.mode === "edit" || saving}
              value={draft.type}
              onValueChange={(v) => change_type(v as PurchasedDnsRecordType)}
            >
              <SelectTrigger
                aria-label={t("settings.purchased_dns_col_type")}
                className="h-10 w-full"
                id="pdns-type"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PURCHASED_DNS_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="min-w-0">
            <label
              className="mb-1 block text-[12px] font-medium text-txt-secondary"
              htmlFor="pdns-host"
            >
              {t("settings.purchased_dns_col_name")}
            </label>
            <div className="flex min-w-0 items-center gap-2">
              <Input
                aria-describedby={described_by("host", "pdns-host-hint")}
                aria-invalid={form_error?.field === "host"}
                autoCapitalize="off"
                autoComplete="off"
                className="font-mono"
                disabled={saving}
                id="pdns-host"
                maxLength={300}
                placeholder={draft.type === "SRV" ? "_sip._tcp" : "@"}
                spellCheck={false}
                value={draft.host}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  update_draft({ host: e.target.value })
                }
              />
              <span
                className="max-w-[45%] shrink-0 truncate font-mono text-[12px] text-txt-muted"
                title={`.${domain}`}
              >
                .{domain}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-txt-muted" id="pdns-host-hint">
              {t("settings.purchased_dns_host_hint")}
            </p>
            {field_error("host")}
          </div>
          <div>
            <span className="mb-1 block text-[12px] font-medium text-txt-secondary">
              {t("settings.purchased_dns_col_ttl")}
            </span>
            <Select
              disabled={saving}
              value={String(draft.ttl)}
              onValueChange={(v) => update_draft({ ttl: Number(v) })}
            >
              <SelectTrigger
                aria-label={t("settings.purchased_dns_col_ttl")}
                className="h-10 w-full"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ttl_options.map((ttl) => (
                  <SelectItem key={ttl} value={String(ttl)}>
                    {ttl_label(ttl)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {draft.type === "SRV" ? (
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-[1fr_1fr_1fr_minmax(0,2fr)] [&>*:last-child]:col-span-3 sm:[&>*:last-child]:col-span-1">
            {text_field(
              "priority",
              "settings.purchased_dns_field_priority",
              "10",
              { numeric: true },
            )}
            {text_field("weight", "settings.purchased_dns_field_weight", "5", {
              numeric: true,
            })}
            {text_field("port", "settings.purchased_dns_field_port", "5060", {
              numeric: true,
            })}
            {text_field(
              "target",
              "settings.purchased_dns_field_target",
              "sip.example.net",
              { mono: true },
            )}
          </div>
        ) : draft.type === "CAA" ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-[120px_160px_minmax(0,1fr)] [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1">
            <div>
              <span className="mb-1 block text-[12px] font-medium text-txt-secondary">
                {t("settings.purchased_dns_field_flags")}
              </span>
              <Select
                disabled={saving}
                value={draft.flags}
                onValueChange={(v) => update_draft({ flags: v })}
              >
                <SelectTrigger
                  aria-label={t("settings.purchased_dns_field_flags")}
                  className="h-10 w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0</SelectItem>
                  <SelectItem value="128">128</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <span className="mb-1 block text-[12px] font-medium text-txt-secondary">
                {t("settings.purchased_dns_field_tag")}
              </span>
              <Select
                disabled={saving}
                value={draft.tag}
                onValueChange={(v) => update_draft({ tag: v })}
              >
                <SelectTrigger
                  aria-label={t("settings.purchased_dns_field_tag")}
                  className="h-10 w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="issue">issue</SelectItem>
                  <SelectItem value="issuewild">issuewild</SelectItem>
                  <SelectItem value="iodef">iodef</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {text_field(
              "value",
              "settings.purchased_dns_field_caa_value",
              VALUE_PLACEHOLDERS.CAA ?? "",
              { mono: true },
            )}
          </div>
        ) : draft.type === "TXT" ? (
          <div>
            <label
              className="mb-1 block text-[12px] font-medium text-txt-secondary"
              htmlFor="pdns-value"
            >
              {t("settings.purchased_dns_field_content")}
            </label>
            <textarea
              aria-describedby={described_by("value")}
              aria-invalid={form_error?.field === "value"}
              className="aster_input min-h-[72px] w-full resize-y rounded-[var(--aster-radius-control)] bg-[var(--aster-field-bg)] px-3 py-2 font-mono text-[12px] text-txt-primary outline-none transition-colors placeholder:text-txt-muted focus:bg-[var(--aster-field-hover)]"
              disabled={saving}
              id="pdns-value"
              maxLength={MAX_TXT_LENGTH + 128}
              placeholder={VALUE_PLACEHOLDERS.TXT}
              spellCheck={false}
              value={draft.value}
              onChange={(e) => update_draft({ value: e.target.value })}
            />
            <div className="mt-1 flex justify-between gap-2">
              <div className="min-w-0">{field_error("value")}</div>
              <span
                className={`shrink-0 text-[11px] tabular-nums ${
                  strip_quotes(draft.value).length > MAX_TXT_LENGTH
                    ? "text-red-600 dark:text-red-400"
                    : "text-txt-muted"
                }`}
                data-testid="purchased-dns-txt-count"
              >
                {strip_quotes(draft.value).length} / {MAX_TXT_LENGTH}
              </span>
            </div>
          </div>
        ) : draft.type === "MX" ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[120px_minmax(0,1fr)]">
            {text_field(
              "priority",
              "settings.purchased_dns_field_priority",
              "10",
              { numeric: true },
            )}
            {text_field(
              "value",
              "settings.purchased_dns_field_mail_server",
              VALUE_PLACEHOLDERS.MX ?? "",
              { mono: true },
            )}
          </div>
        ) : (
          value_label &&
          text_field(
            "value",
            value_label,
            VALUE_PLACEHOLDERS[draft.type] ?? "",
            {
              mono: true,
            },
          )
        )}

        {server_error && (
          <p
            className="text-[12px] text-red-600 dark:text-red-400"
            data-testid="purchased-dns-server-error"
            role="alert"
          >
            {server_error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {editor.mode === "edit" ? (
            <Button
              className="text-red-600 dark:text-red-400 disabled:opacity-50"
              data-testid="purchased-dns-delete"
              disabled={saving || deleting}
              variant="ghost"
              onClick={() => {
                const target = data?.records.find(
                  (r) => r.id === editor.record_id,
                );

                if (target) set_delete_target(target);
              }}
            >
              <TrashIcon className="me-1.5 h-4 w-4" />
              {t("common.delete")}
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button
              className="disabled:opacity-50"
              disabled={saving}
              variant="ghost"
              onClick={close_editor}
            >
              {t("common.cancel")}
            </Button>
            <Button
              className="disabled:opacity-50"
              data-testid="purchased-dns-save"
              disabled={
                saving ||
                (editor.mode === "edit" &&
                  same_draft(editor.draft, editor.initial))
              }
              variant="depth"
              onClick={() => void save()}
            >
              {saving && <ButtonSpinner size="xs" />}
              {t("common.save")}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  const render_body = () => {
    if (loading) {
      return (
        <div className="flex justify-center py-16">
          <Spinner size="md" />
        </div>
      );
    }
    if (no_zone) {
      return (
        <Island data-testid="purchased-dns-no-zone">
          <IslandEmpty
            description={t("settings.purchased_dns_no_zone")}
            title={t("settings.domain_manage_dns_unavailable_title")}
          />
        </Island>
      );
    }
    if (load_error || !data) {
      return (
        <Island className="flex flex-col items-center gap-3 px-6 py-10 text-center">
          <ExclamationTriangleIcon className="h-6 w-6 text-[var(--color-warning)]" />
          <p className="text-[13px] text-txt-secondary">
            {load_error ?? t("settings.purchased_dns_load_failed")}
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              set_loading(true);
              void reload();
            }}
          >
            {t("common.retry")}
          </Button>
        </Island>
      );
    }

    const count = data.records.length;

    return (
      <div className="space-y-3">
        {locked_reason && (
          <div
            className="flex items-start gap-3 rounded-[var(--aster-radius-control)] px-4 py-3"
            data-testid="purchased-dns-lock-banner"
            role="status"
            style={{
              background:
                "color-mix(in srgb, var(--color-warning) 12%, transparent)",
            }}
          >
            <ExclamationTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-warning)]" />
            <p className="text-[12px] leading-relaxed text-txt-primary">
              {t(
                Object.prototype.hasOwnProperty.call(
                  LOCK_REASON_KEYS,
                  locked_reason,
                )
                  ? LOCK_REASON_KEYS[locked_reason]
                  : "settings.purchased_dns_lock_frozen",
              )}
            </p>
          </div>
        )}

        {server_error && !editor && (
          <p
            className="text-[12px] text-red-600 dark:text-red-400"
            data-testid="purchased-dns-server-error"
            role="alert"
          >
            {server_error}
          </p>
        )}

        <Island className="overflow-hidden" padding="none">
          <div className="flex flex-wrap items-center gap-3 px-4 py-3">
            <div className="relative min-w-0 flex-1 basis-[220px] sm:max-w-[340px]">
              <MagnifyingGlassIcon
                aria-hidden="true"
                className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-txt-muted"
              />
              <Input
                aria-label={t("settings.purchased_dns_filter_placeholder")}
                autoCapitalize="off"
                autoComplete="off"
                className="h-9 ps-9 text-[13px]"
                data-testid="purchased-dns-filter"
                placeholder={t("settings.purchased_dns_filter_placeholder")}
                spellCheck={false}
                type="search"
                value={filter}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  set_filter(e.target.value)
                }
              />
            </div>
            <span
              className="ms-auto text-[12px] tabular-nums text-txt-muted"
              data-testid="purchased-dns-count"
            >
              {filter.trim() && visible_records.length !== count
                ? t("settings.purchased_dns_records_filtered", {
                    shown: visible_records.length,
                    count,
                  })
                : t("settings.purchased_dns_records_count", { count })}
            </span>
            {can_edit && (
              <Button
                className="disabled:cursor-not-allowed disabled:opacity-50"
                disabled={busy || !!editor || at_limit}
                id="pdns-add-record"
                title={
                  at_limit
                    ? t("settings.purchased_dns_error_too_many")
                    : undefined
                }
                variant="depth"
                onClick={start_add}
              >
                <PlusIcon className="me-1.5 h-4 w-4" />
                {t("settings.purchased_dns_add")}
              </Button>
            )}
          </div>

          {editor?.mode === "add" && (
            <div
              className="px-4 py-4"
              data-testid="purchased-dns-add-panel"
              style={{ borderTop: ROW_DIVIDER }}
            >
              {render_form()}
            </div>
          )}

          {header_row}
          <div style={{ borderTop: ROW_DIVIDER }}>
            {all_records.length === 0 ? (
              <p
                className="px-4 py-10 text-center text-[13px] text-txt-muted"
                data-testid="purchased-dns-empty"
              >
                {t("settings.purchased_dns_empty")}
              </p>
            ) : visible_records.length === 0 ? (
              <p
                className="px-4 py-10 text-center text-[13px] text-txt-muted"
                data-testid="purchased-dns-filter-empty"
              >
                {t("settings.purchased_dns_filter_no_results")}
              </p>
            ) : (
              visible_records.map((r, i) => render_row(r, i))
            )}
          </div>
        </Island>

        {(has_managed || (at_limit && can_edit)) && (
          <div className="space-y-1 px-1">
            {has_managed && (
              <p className="text-[12px] leading-5 text-txt-muted">
                {t("settings.purchased_dns_mail_group_tip")}
              </p>
            )}
            {at_limit && can_edit && (
              <p
                className="text-[12px] leading-5 text-txt-muted"
                data-testid="purchased-dns-limit-note"
              >
                {t("settings.purchased_dns_limit_reached", {
                  count: data.limits.max_records,
                })}
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {render_body()}

      <StepUpModal
        allow_security_key
        confirm_label={t("common.confirm")}
        description={t("settings.purchased_dns_unlock_description")}
        is_open={unlock_open}
        on_close={() => {
          pending_save.current = false;
          pending_delete.current = null;
          set_unlock_open(false);
        }}
        on_confirm={unlock}
        title={t("settings.purchased_dns_unlock_title")}
      />

      <ConfirmationModal
        confirm_text={t("common.delete")}
        is_open={delete_target !== null}
        message={
          delete_target
            ? t("settings.purchased_dns_delete_message", {
                type: delete_target.type,
                name: delete_target.name,
              })
            : ""
        }
        on_cancel={() => set_delete_target(null)}
        on_confirm={() => {
          if (delete_target) void perform_delete(delete_target);
        }}
        title={t("settings.purchased_dns_delete_title")}
        variant="danger"
      />

      <ConfirmationModal
        cancel_text={t("settings.purchased_dns_keep_editing")}
        confirm_text={t("common.discard")}
        is_open={discard_open}
        message={t("common.discard_changes_message")}
        on_cancel={() => set_discard_open(false)}
        on_confirm={() => {
          set_discard_open(false);
          close_editor();
          on_close();
        }}
        title={t("common.discard_changes_title")}
        variant="danger"
      />
    </>
  );
}

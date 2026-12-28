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
import type { ContactFormData, ContactGroup } from "@/types/contacts";
import type { CsvFieldTarget } from "@/services/api/contact_sync";
import type { TranslationKey } from "@/lib/i18n/types";

import {
  useState,
  useCallback,
  useRef,
  useMemo,
  useEffect,
  useId,
} from "react";
import {
  XMarkIcon,
  DocumentArrowUpIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  ArrowPathIcon,
  ExclamationCircleIcon,
  PhoneIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { Checkbox } from "@aster/ui";

import {
  Modal,
  ModalBody,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
} from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { ContactAvatar } from "@/components/common/contacts/contact_avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { use_i18n } from "@/lib/i18n/context";
import { use_unsaved_changes_guard } from "@/hooks/use_unsaved_changes_guard";
import { format_number } from "@/lib/utils";
import {
  import_csv,
  parse_vcard,
  parse_csv,
  auto_map_csv_headers,
  csv_mapping_rows,
} from "@/services/api/contact_sync";
import {
  decrypt_contacts,
  list_all_contacts,
  list_contact_groups,
} from "@/services/api/contacts";
import { phone_only_key } from "@/utils/contact_identity";
import {
  assign_imported_groups,
  resolve_group_ids,
} from "@/utils/contact_group_import";
import { parse_csv_records } from "@/utils/contact_utils";
import { user_facing_error } from "@/utils/user_facing_error";
import { prepare_imported_avatar } from "@/utils/contact_avatar_image";
import {
  contacts_changed_by_import,
  import_preview_details,
} from "@/components/contacts/contact_import_result";

const PREVIEW_PAGE_SIZE = 60;
const IMPORT_BATCH_SIZE = 25;
const NO_GROUP_VALUE = "__none__";
const IMPORT_RETRY_LIMIT = 2;

interface ContactImportModalProps {
  on_close: () => void;
  on_import_complete: (imported_count: number) => void;
}

type ImportStep = "select" | "preview" | "mapping" | "importing" | "complete";
type FileType = "vcard" | "csv";

function get_csv_field_options(t: (key: TranslationKey) => string): {
  value: CsvFieldTarget | null;
  label: string;
}[] {
  return [
    { value: null, label: t("common.skip") },
    { value: "full_name", label: t("common.name") },
    { value: "name_prefix", label: t("common.title") },
    { value: "first_name", label: t("common.first_name") },
    { value: "middle_name", label: t("common.middle_name") },
    { value: "last_name", label: t("common.last_name") },
    { value: "name_suffix", label: t("common.name_suffix") },
    { value: "nickname", label: t("common.nickname") },
    { value: "pronouns", label: t("common.pronouns") },
    { value: "emails", label: t("common.email") },
    { value: "phone", label: t("common.phone") },
    { value: "company", label: t("common.company") },
    { value: "job_title", label: t("common.job_title") },
    { value: "department", label: t("common.department") },
    { value: "street", label: t("common.street") },
    { value: "city", label: t("common.city") },
    { value: "state", label: t("common.state") },
    { value: "postal_code", label: t("common.postal_code") },
    { value: "country", label: t("common.country") },
    { value: "website", label: t("common.website") },
    { value: "birthday", label: t("common.birthday") },
    { value: "event", label: t("common.event") },
    { value: "related_person", label: t("common.related_person") },
    { value: "instant_messenger", label: t("common.instant_messenger") },
    { value: "groups", label: t("common.groups") },
    { value: "notes", label: t("common.notes") },
    { value: "is_favorite", label: t("common.favorite") },
  ];
}

export function ContactImportModal({
  on_close,
  on_import_complete,
}: ContactImportModalProps) {
  const { t } = use_i18n();
  const [step, set_step] = useState<ImportStep>("select");
  const [file_type, set_file_type] = useState<FileType | null>(null);
  const [raw_content, set_raw_content] = useState<string>("");
  const [parsed_contacts, set_parsed_contacts] = useState<ContactFormData[]>(
    [],
  );
  const [skipped_records, set_skipped_records] = useState<number[]>([]);
  const [mapping_rows, set_mapping_rows] = useState<
    ReturnType<typeof csv_mapping_rows>
  >([]);
  const [csv_mapping, set_csv_mapping] = useState<
    Record<string, CsvFieldTarget | null>
  >({});
  const csv_options = useMemo(() => get_csv_field_options(t), [t]);
  const [is_importing, set_is_importing] = useState(false);
  const [import_progress, set_import_progress] = useState<{
    current: number;
    total: number;
  } | null>(null);
  const [import_result, set_import_result] = useState<{
    imported: number;
    updated: number;
    skipped: number;
    failed: number;
  } | null>(null);
  const [preview_query, set_preview_query] = useState("");
  const [excluded_rows, set_excluded_rows] = useState<Set<number>>(new Set());
  const [preview_limit, set_preview_limit] = useState(PREVIEW_PAGE_SIZE);
  const [groups, set_groups] = useState<ContactGroup[]>([]);
  const [target_group, set_target_group] = useState<string>("");
  const [error, set_error] = useState<string | null>(null);
  const [is_drag_active, set_is_drag_active] = useState(false);
  const input_ref = useRef<HTMLInputElement>(null);
  const row_id = useId();
  const [file_name, set_file_name] = useState("");

  const show_preview = useCallback(
    (contacts: ContactFormData[], skipped: number[]) => {
      set_preview_query("");
      set_excluded_rows(new Set());
      set_skipped_records(skipped);
      set_parsed_contacts(contacts);
      set_step("preview");
    },
    [],
  );

  const handle_file = useCallback(
    async (file: File) => {
      set_error(null);

      try {
        const content = await file.text();

        set_file_name(file.name);
        set_raw_content(content);

        const is_vcard =
          /\.(vcf|vcard)$/i.test(file.name) || /^BEGIN:VCARD/im.test(content);

        if (is_vcard) {
          set_file_type("vcard");
          const skipped: number[] = [];
          const contacts = parse_vcard(content, (record) =>
            skipped.push(record),
          );

          show_preview(contacts, skipped);
        } else {
          set_file_type("csv");
          const records = parse_csv_records(content);

          if (records.length > 1) {
            const headers = records[0];

            set_mapping_rows(csv_mapping_rows(headers, records.slice(1, 51)));
            set_csv_mapping(auto_map_csv_headers(headers));
            set_step("mapping");
          } else {
            set_error(t("common.csv_file_empty"));
          }
        }
      } catch (err) {
        set_error(user_facing_error(err, t("common.failed_to_read_file")));
      }

      if (input_ref.current) {
        input_ref.current.value = "";
      }
    },
    [t, show_preview],
  );

  const handle_file_select = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];

      if (!file) return;

      void handle_file(file);
    },
    [handle_file],
  );

  const handle_drop = useCallback(
    (e: React.DragEvent<HTMLElement>) => {
      e.preventDefault();
      set_is_drag_active(false);

      const file = e.dataTransfer.files?.[0];

      if (!file) return;

      void handle_file(file);
    },
    [handle_file],
  );

  const handle_drag_over = useCallback((e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    set_is_drag_active(true);
  }, []);

  const handle_drag_leave = useCallback((e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    set_is_drag_active(false);
  }, []);

  const handle_apply_csv_mapping = useCallback(() => {
    const skipped: number[] = [];
    const contacts = parse_csv(raw_content, csv_mapping, (record) =>
      skipped.push(record),
    );

    show_preview(contacts, skipped);
  }, [raw_content, csv_mapping, show_preview]);

  const selected_contacts = useMemo(
    () => parsed_contacts.filter((_, index) => !excluded_rows.has(index)),
    [parsed_contacts, excluded_rows],
  );

  const visible_rows = useMemo(() => {
    const needle = preview_query.trim().toLowerCase();
    const rows = parsed_contacts.map((contact, index) => ({ contact, index }));

    if (!needle) return rows;

    return rows.filter(({ contact }) =>
      [...Object.values(import_preview_details(contact)), contact.nickname]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [parsed_contacts, preview_query]);

  const all_visible_included = useMemo(
    () =>
      visible_rows.length > 0 &&
      visible_rows.every(({ index }) => !excluded_rows.has(index)),
    [visible_rows, excluded_rows],
  );

  const toggle_row = useCallback((index: number) => {
    set_excluded_rows((prev) => {
      const next = new Set(prev);

      if (next.has(index)) next.delete(index);
      else next.add(index);

      return next;
    });
  }, []);

  const toggle_all_visible = useCallback(() => {
    set_excluded_rows((prev) => {
      const next = new Set(prev);
      const should_exclude = visible_rows.every(
        ({ index }) => !next.has(index),
      );

      for (const { index } of visible_rows) {
        if (should_exclude) next.add(index);
        else next.delete(index);
      }

      return next;
    });
  }, [visible_rows]);

  const handle_import = useCallback(async () => {
    if (selected_contacts.length === 0) return;

    set_is_importing(true);
    set_error(null);
    set_import_progress({ current: 0, total: selected_contacts.length });

    try {
      const batch_size = IMPORT_BATCH_SIZE;
      const group_ids_by_name = await resolve_group_ids(
        selected_contacts.flatMap((contact) => contact.groups ?? []),
      );
      const payload = selected_contacts.map((contact) => {
        const ids = (contact.groups ?? [])
          .map((name) => group_ids_by_name.get(name.trim().toLowerCase()))
          .filter((id): id is string => Boolean(id));

        if (target_group) ids.push(target_group);

        const unique = Array.from(new Set(ids));

        return { ...contact, groups: unique.length > 0 ? unique : undefined };
      });
      const stored_keys = new Set<string>();

      if (payload.some((contact) => phone_only_key(contact))) {
        const stored = await list_all_contacts();

        for (const contact of await decrypt_contacts(stored.data ?? [])) {
          stored_keys.add(phone_only_key(contact));
        }
      }
      const fresh = payload.filter((contact) => {
        const key = phone_only_key(contact);

        return !key || !stored_keys.has(key);
      });
      const total = fresh.length;
      let imported = 0;
      let updated = 0;
      let skipped = skipped_records.length + payload.length - fresh.length;
      let failed = 0;
      let last_error: string | null = null;

      for (let i = 0; i < fresh.length; i += batch_size) {
        const batch: typeof payload = [];

        for (const contact of fresh.slice(i, i + batch_size)) {
          batch.push({
            ...contact,
            avatar_url: await prepare_imported_avatar(contact.avatar_url),
          });
        }
        const processed = Math.min(i + batch.length, total);
        let response = await import_csv(batch);
        let attempt = 0;

        while (
          attempt < IMPORT_RETRY_LIMIT &&
          (response.code === "TIMEOUT_ERROR" ||
            response.code === "NETWORK_ERROR" ||
            response.code === "RATE_LIMIT_EXCEEDED")
        ) {
          attempt += 1;
          await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
          response = await import_csv(batch);
        }

        if (response.error || !response.data) {
          last_error = response.error || t("common.import_failed");
          failed += batch.length;
          set_import_progress({ current: processed, total });
          continue;
        }

        imported += response.data.imported ?? 0;
        updated += response.data.updated ?? 0;
        skipped += response.data.skipped ?? 0;
        failed += response.data.failed ?? 0;
        set_import_progress({ current: processed, total });

        const errors = response.data.errors ?? [];

        if (errors.length > 0) last_error = errors[0];
      }

      try {
        await assign_imported_groups(payload);
      } catch (group_err) {
        last_error = user_facing_error(group_err, t("common.import_failed"));
      }

      if (last_error && (failed > 0 || imported + updated === 0)) {
        set_error(last_error);
      }

      set_import_result({ imported, updated, skipped, failed });
      set_step("complete");
    } catch (err) {
      set_error(user_facing_error(err, t("common.import_failed")));
    } finally {
      set_is_importing(false);
      set_import_progress(null);
    }
  }, [selected_contacts, target_group, t, skipped_records]);

  const preview_rows = useMemo(
    () => visible_rows.slice(0, preview_limit),
    [visible_rows, preview_limit],
  );

  useEffect(() => {
    set_preview_limit(PREVIEW_PAGE_SIZE);
  }, [preview_query, parsed_contacts]);

  useEffect(() => {
    if (step !== "preview") return;

    let cancelled = false;

    void (async () => {
      const response = await list_contact_groups();

      if (cancelled || response.error || !response.data) return;
      set_groups(response.data.groups);
    })();

    return () => {
      cancelled = true;
    };
  }, [step]);

  use_unsaved_changes_guard(is_importing);

  const request_close = useCallback(() => {
    if (is_importing) return;
    if (contacts_changed_by_import(import_result) > 0) {
      on_import_complete(contacts_changed_by_import(import_result));
    }
    on_close();
  }, [is_importing, import_result, on_import_complete, on_close]);

  const import_failed = Boolean(
    import_result && !contacts_changed_by_import(import_result) && error,
  );
  const selected_visible = visible_rows.some(
    ({ index }) => !excluded_rows.has(index),
  );
  const skipped_note = skipped_records.length > 0 && (
    <div
      className="flex items-start gap-2 px-1 text-[13px] leading-5 text-txt-secondary"
      role="status"
    >
      <InformationCircleIcon className="mt-0.5 size-4 shrink-0 text-txt-secondary" />
      <p className="max-h-24 overflow-y-auto">
        {t("common.contact_import_skips", {
          records: skipped_records
            .map((n) => `#${format_number(n)}`)
            .join(", "),
        })}
      </p>
    </div>
  );

  return (
    <Modal
      is_open
      close_on_escape={!is_importing}
      close_on_overlay={!is_importing}
      on_close={request_close}
      show_close_button={!is_importing}
      size={step === "select" || step === "complete" ? "md" : "xl"}
      z_index={70}
    >
      <ModalHeader>
        <ModalTitle>
          {step === "complete"
            ? t(
                import_failed
                  ? "common.import_failed"
                  : "common.import_complete",
              )
            : t("common.import_contacts")}
        </ModalTitle>
        {step !== "select" && (
          <ModalDescription className="truncate" title={file_name}>
            {file_name}
          </ModalDescription>
        )}
      </ModalHeader>
      <ModalBody>
        {step === "select" && (
          <div className="space-y-4">
            <div
              className={`flex flex-col items-center gap-3 contact_import_drop px-5 py-7 text-center transition-colors ${is_drag_active ? "ring-2 ring-inset ring-brand" : ""}`}
              onDragLeave={handle_drag_leave}
              onDragOver={handle_drag_over}
              onDrop={handle_drop}
            >
              <DocumentArrowUpIcon className="size-8 text-txt-secondary" />
              <div>
                <p className="text-sm font-medium text-txt-primary">
                  {t("settings.drop_files_here")}
                </p>
                <p className="mt-0.5 text-xs text-txt-muted">
                  CSV · vCard (.vcf)
                </p>
              </div>
              <Button
                type="button"
                variant="depth"
                onClick={() => input_ref.current?.click()}
              >
                {t("settings.alias_import_choose_file")}
              </Button>
            </div>
            <p className="text-[13px] leading-5 text-txt-secondary">
              {t("common.contact_import_hint")}
            </p>
            <input
              ref={input_ref}
              accept=".vcf,.vcard,.csv"
              className="hidden"
              type="file"
              onChange={handle_file_select}
            />
          </div>
        )}
        {step === "mapping" && (
          <div className="flex min-h-0 flex-col gap-4">
            <p className="text-sm text-txt-secondary">
              {t("common.map_csv_columns")}
            </p>

            <div className="contact_import_grid">
              {mapping_rows.map(
                (
                  { header, title, automatic, orphan, target, sample, context },
                  header_index,
                ) => {
                  const example =
                    context && csv_mapping[header] === target
                      ? [context, sample].join(" · ")
                      : sample;

                  return (
                    <div
                      key={`${header}_${header_index}`}
                      className="flex min-h-[60px] items-center gap-2 px-3 py-2 sm:gap-3 sm:px-5"
                    >
                      <div className="min-w-0 flex-1">
                        <div
                          className="truncate text-sm font-medium text-txt-primary"
                          title={header}
                        >
                          {title}
                        </div>
                        {example && (
                          <div
                            className="truncate text-xs text-txt-secondary"
                            title={example}
                          >
                            {example}
                          </div>
                        )}
                      </div>
                      <ArrowRightIcon className="w-4 h-4 text-txt-muted rtl:-scale-x-100" />
                      {automatic ? (
                        <span className="w-2/5 truncate px-4 text-[13px] text-txt-secondary">
                          {orphan
                            ? t("common.skip")
                            : t("common.contact_import_auto")}
                        </span>
                      ) : (
                        <Select
                          value={csv_mapping[header] ?? "__skip__"}
                          onValueChange={(value) => {
                            const target =
                              csv_options.find(
                                (option) => option.value === value,
                              )?.value ?? null;

                            set_csv_mapping((prev) => ({
                              ...prev,
                              [header]: target,
                            }));
                          }}
                        >
                          <SelectTrigger
                            aria-label={header}
                            className="w-2/5 min-w-0 !bg-surf-primary"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {csv_options.map((opt) => (
                              <SelectItem
                                key={opt.value ?? "__skip__"}
                                value={opt.value ?? "__skip__"}
                              >
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  );
                },
              )}
            </div>
          </div>
        )}

        {step === "preview" && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="quick_contacts_search flex h-9 min-w-[175px] flex-1 items-center gap-2 rounded-[var(--aster-radius-control)] px-3 focus-within:ring-2 focus-within:ring-brand/40">
                <MagnifyingGlassIcon className="h-4 w-4 flex-shrink-0 text-txt-muted" />
                <input
                  aria-label={t("common.import_search_placeholder")}
                  className="min-w-0 flex-1 bg-transparent text-[13.5px] text-txt-primary outline-none placeholder:text-txt-muted"
                  disabled={is_importing}
                  placeholder={t("common.import_search_placeholder")}
                  type="text"
                  value={preview_query}
                  onChange={(e) => set_preview_query(e.target.value)}
                />
                {preview_query && (
                  <button
                    aria-label={t("common.clear")}
                    className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                    type="button"
                    onClick={() => set_preview_query("")}
                  >
                    <XMarkIcon className="h-3.5 w-3.5 text-txt-muted" />
                  </button>
                )}
              </div>
              <Select
                disabled={is_importing}
                value={target_group || NO_GROUP_VALUE}
                onValueChange={(value) =>
                  set_target_group(value === NO_GROUP_VALUE ? "" : value)
                }
              >
                <SelectTrigger
                  aria-label={t("common.import_add_to_group")}
                  className="h-9 w-full min-w-0 sm:w-2/5"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <UserGroupIcon className="h-4 w-4 flex-shrink-0 text-txt-muted" />
                    <SelectValue />
                  </span>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NO_GROUP_VALUE}>
                    {t("common.import_no_group")}
                  </SelectItem>
                  {groups.map((group) => (
                    <SelectItem key={group.id} value={group.id}>
                      {group.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {skipped_note}
            <div className="contact_import_grid">
              <div className="flex items-center justify-between gap-3 px-3 py-3 text-[13px] sm:px-5 text-txt-secondary">
                <Checkbox
                  checked={all_visible_included}
                  disabled={is_importing || !visible_rows.length}
                  indeterminate={selected_visible && !all_visible_included}
                  label={t("common.select_all")}
                  onChange={toggle_all_visible}
                />
                <span className="tabular-nums">
                  {t("common.import_selected_count", {
                    selected: selected_contacts.length,
                    total: parsed_contacts.length,
                  })}
                </span>
              </div>
              {preview_rows.length === 0 ? (
                <p className="px-3 py-8 text-center text-[13px] text-txt-muted">
                  {preview_query.trim()
                    ? t("common.no_contacts_match", {
                        query: preview_query.trim(),
                      })
                    : t("common.no_contacts")}
                </p>
              ) : (
                preview_rows.map(({ contact, index }) => {
                  const {
                    title,
                    subtitle,
                    details: meta,
                  } = import_preview_details(contact);
                  const name = title || t("common.unnamed_contact");
                  const is_included = !excluded_rows.has(index);

                  return (
                    <div
                      key={index}
                      className="contact_import_row flex min-h-[60px] w-full items-center gap-3 px-3 text-start sm:px-5"
                    >
                      <Checkbox
                        aria-label={name}
                        checked={is_included}
                        disabled={is_importing}
                        id={`${row_id}-${index}`}
                        onChange={() => toggle_row(index)}
                      />
                      <label
                        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 py-2.5"
                        htmlFor={`${row_id}-${index}`}
                      >
                        {!contact.first_name &&
                        !contact.middle_name &&
                        !contact.last_name &&
                        !contact.company &&
                        !contact.nickname &&
                        !contact.emails[0] &&
                        (contact.phone || contact.phone_entries?.length) &&
                        !contact.avatar_url ? (
                          <PhoneIcon className="mx-2 size-5 shrink-0 text-txt-secondary" />
                        ) : (
                          <ContactAvatar
                            avatar_url={contact.avatar_url}
                            email={contact.emails[0]}
                            name={name}
                            size_px={36}
                          />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">
                            {name}
                          </span>
                          {subtitle && (
                            <span className="block truncate text-[12px] text-txt-secondary">
                              {subtitle}
                            </span>
                          )}
                          {meta && (
                            <span className="block [overflow-wrap:anywhere] text-[13px] text-txt-secondary">
                              {meta}
                            </span>
                          )}
                        </span>
                      </label>
                    </div>
                  );
                })
              )}
              {preview_limit < visible_rows.length && (
                <div className="pt-1">
                  <Button
                    className="w-full"
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      set_preview_limit((limit) => limit + PREVIEW_PAGE_SIZE)
                    }
                  >
                    {t("common.and_n_more", {
                      count: visible_rows.length - preview_limit,
                    })}
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
        {step === "complete" && import_result && (
          <div className="space-y-4">
            <dl className="grid grid-cols-2 gap-4 py-1">
              {[
                {
                  label: t("common.imported"),
                  value: import_result.imported,
                  icon: CheckCircleIcon,
                  tone: "text-emerald-700 dark:text-emerald-400",
                },
                {
                  label: t("common.contacts_updated_stat"),
                  value: import_result.updated,
                  icon: ArrowPathIcon,
                  tone: "text-brand",
                },
                {
                  label: t("common.skipped"),
                  value: import_result.skipped,
                  icon: InformationCircleIcon,
                  tone: "text-amber-700 dark:text-amber-400",
                },
                {
                  label: t("common.failed"),
                  value: import_result.failed,
                  icon: ExclamationCircleIcon,
                  tone: "text-red-700 dark:text-red-400",
                },
              ]
                .filter(
                  ({ value }, index) =>
                    value > 0 ||
                    (index === 0 &&
                      !Object.values(import_result).some(Boolean)),
                )
                .map(({ label, value, icon: Icon, tone }) => (
                  <div key={label} className="flex min-w-0 flex-col gap-1">
                    <dt className="flex items-center gap-2 text-[13px] font-medium text-txt-primary [overflow-wrap:anywhere]">
                      <Icon
                        className={`size-5 shrink-0 ${tone}`}
                        strokeWidth={2}
                      />
                      {label}
                    </dt>
                    <dd className="ps-7 text-3xl font-semibold tabular-nums text-txt-primary">
                      {format_number(value)}
                    </dd>
                  </div>
                ))}
            </dl>
            {skipped_note}
          </div>
        )}
        {error && (
          <p className="mt-3 text-sm text-txt-primary" role="alert">
            {error}
          </p>
        )}
      </ModalBody>
      {step !== "select" && (
        <ModalFooter>
          {step === "complete" ? (
            <Button variant="depth" onClick={request_close}>
              {t("common.done")}
            </Button>
          ) : (
            <>
              {import_progress && (
                <span
                  aria-live="polite"
                  className="me-auto text-xs text-txt-secondary"
                >
                  {t("common.importing_progress", {
                    current: format_number(import_progress.current),
                    total: format_number(import_progress.total),
                  })}
                </span>
              )}
              <Button
                disabled={is_importing}
                variant="ghost"
                onClick={() => {
                  set_error(null);
                  set_step(
                    step === "preview" && file_type === "csv"
                      ? "mapping"
                      : "select",
                  );
                }}
              >
                {t("common.back")}
              </Button>
              {step === "mapping" ? (
                <Button variant="depth" onClick={handle_apply_csv_mapping}>
                  {t("common.continue")}
                </Button>
              ) : (
                <Button
                  disabled={is_importing || selected_contacts.length === 0}
                  is_loading={is_importing}
                  variant="depth"
                  onClick={handle_import}
                >
                  {selected_contacts.length === 1
                    ? t("common.import_one_contact")
                    : t("common.import_n_contacts", {
                        count: selected_contacts.length,
                      })}
                </Button>
              )}
            </>
          )}
        </ModalFooter>
      )}
    </Modal>
  );
}

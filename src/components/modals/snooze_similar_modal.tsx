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
import type { SnoozeTargetId } from "@/utils/snooze_targets";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ClockIcon,
  CalendarIcon,
  CheckIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { Button } from "@aster/ui";
import { Checkbox } from "@aster/ui";

import { format_datetime_hint } from "@/utils/date_format";
import { compute_snooze_target } from "@/utils/snooze_targets";
import { FaviconOrInitial } from "@/components/ui/favicon_or_initial";
import { take_checkbox_row_click } from "@/lib/checkbox_row_click";
import { Spinner } from "@/components/ui/spinner";
import { CustomSnoozeModal } from "@/components/modals/custom_snooze_modal";
import {
  scan_received_items,
  DECRYPT_YIELD_CHUNK,
  decrypt_items_metadata_for_action,
} from "@/services/bulk_mail_scan";
import { yield_to_browser } from "@/lib/scheduling";
import { bulk_snooze_emails } from "@/services/api/snooze";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { normalize_envelope_from } from "@/services/crypto/envelope";
import { get_favicon_url } from "@/lib/favicon_url";
import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import { get_email_username, get_email_domain } from "@/lib/utils";
import { safe_sender_name } from "@/lib/sender_trust_store";
import { has_protected_folder_label } from "@/hooks/use_folders";
import {
  emit_mail_changed,
  emit_mail_items_removed,
  emit_snoozed_changed,
} from "@/hooks/mail_events";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import {
  remove_ids as remove_index_ids,
  reindex_ids,
} from "@/services/category_index";
import { Input } from "@/components/ui/input";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { use_escape_layer } from "@/lib/overlay_layer_stack";

interface DecryptedEnvelope {
  from: { name: string; email: string };
}

interface SenderGroup {
  email: string;
  name: string;
  count: number;
  ids: string[];
}

interface SnoozeSimilarModalProps {
  is_open: boolean;
  on_close: () => void;
}

function get_snooze_options(
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
) {
  return [
    { label: t("common.later_today"), id: "later_today" as const },
    { label: t("common.tomorrow"), id: "tomorrow" as const },
    { label: t("common.this_weekend"), id: "this_weekend" as const },
    { label: t("common.next_week"), id: "next_week" as const },
    { label: t("common.next_month"), id: "next_month" as const },
  ];
}

function calculate_snooze_date(option: {
  label: string;
  id: SnoozeTargetId;
}): Date {
  return compute_snooze_target(option.id);
}

async function decrypt_envelope_local(
  encrypted: string,
  nonce: string,
  item_id: string,
): Promise<DecryptedEnvelope | null> {
  const raw = await decrypt_mail_envelope<Record<string, unknown>>(
    encrypted,
    nonce,
    item_id,
  );

  if (!raw) return null;

  const from = normalize_envelope_from(raw.from);

  if (!from?.email) return null;

  return { from };
}

export function SnoozeSimilarModal({
  is_open,
  on_close,
}: SnoozeSimilarModalProps) {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const snooze_options = get_snooze_options(t);
  const [senders, set_senders] = useState<SenderGroup[]>([]);
  const [selected_senders, set_selected_senders] = useState<Set<string>>(
    new Set(),
  );
  const [snooze_date, set_snooze_date] = useState<Date | null>(null);
  const [snooze_label, set_snooze_label] = useState<string | null>(null);
  const [show_custom_picker, set_show_custom_picker] = useState(false);
  const [search_query, set_search_query] = useState("");
  const [is_loading, set_is_loading] = useState(true);
  const [is_executing, set_is_executing] = useState(false);
  const [show_success, set_show_success] = useState(false);
  const [snoozed_count, set_snoozed_count] = useState(0);

  const [scan_failed, set_scan_failed] = useState(false);

  const load_senders = useCallback(async (signal?: AbortSignal) => {
    set_is_loading(true);
    set_scan_failed(false);
    try {
      const { items: all_items, failed } = await scan_received_items(signal);

      if (signal?.aborted) return;

      set_scan_failed(failed);

      if (signal?.aborted) return;

      if (all_items.length > 0) {
        await decrypt_items_metadata_for_action(all_items, signal);
        const sender_map = new Map<string, SenderGroup>();

        let scanned = 0;

        for (const item of all_items) {
          if (signal?.aborted) return;

          scanned += 1;
          if (scanned % DECRYPT_YIELD_CHUNK === 0) await yield_to_browser();

          if (item.metadata?.is_trashed || item.metadata?.is_archived) continue;
          if (has_protected_folder_label(item.labels)) continue;
          try {
            const envelope = await decrypt_envelope_local(
              item.encrypted_envelope,
              item.envelope_nonce,
              item.id,
            );

            if (!envelope) continue;
            const email = envelope.from?.email || "unknown@unknown.com";
            const name =
              safe_sender_name(envelope.from?.name, email) ||
              get_email_username(email);

            if (sender_map.has(email)) {
              const existing = sender_map.get(email)!;

              existing.count++;
              existing.ids.push(item.id);
            } else {
              sender_map.set(email, { email, name, count: 1, ids: [item.id] });
            }
          } catch (error) {
            if (import.meta.env.DEV) console.error(error);
            continue;
          }
        }

        const sorted = Array.from(sender_map.values())
          .filter((s) => s.count > 1)
          .sort((a, b) => b.count - a.count);

        set_senders(sorted);
      }
    } finally {
      set_is_loading(false);
    }
  }, []);

  useEffect(() => {
    if (is_open) {
      set_selected_senders(new Set());
      set_snooze_date(null);
      set_snooze_label(null);
      set_show_custom_picker(false);
      set_search_query("");
      set_show_success(false);
      set_snoozed_count(0);
      const controller = new AbortController();

      load_senders(controller.signal);

      return () => controller.abort();
    }
  }, [is_open, load_senders]);

  const filtered_senders = useMemo(() => {
    if (!search_query.trim()) return senders;
    const query = search_query.toLowerCase();

    return senders.filter(
      (s) =>
        s.email.toLowerCase().includes(query) ||
        s.name.toLowerCase().includes(query),
    );
  }, [senders, search_query]);

  const handle_select_sender = (email: string) => {
    const new_selected = new Set(selected_senders);

    if (new_selected.has(email)) {
      new_selected.delete(email);
    } else {
      new_selected.add(email);
    }
    set_selected_senders(new_selected);
  };

  const all_selected =
    filtered_senders.length > 0 &&
    filtered_senders.every((s) => selected_senders.has(s.email));

  const handle_select_all = () => {
    const next = new Set(selected_senders);

    if (all_selected) {
      for (const sender of filtered_senders) next.delete(sender.email);
    } else {
      for (const sender of filtered_senders) next.add(sender.email);
    }
    set_selected_senders(next);
  };

  const handle_pick_preset = (option: {
    label: string;
    id: SnoozeTargetId;
  }) => {
    set_snooze_date(calculate_snooze_date(option));
    set_snooze_label(option.label);
  };

  const handle_custom_snooze = async (date: Date) => {
    set_snooze_date(date);
    set_snooze_label(format_datetime_hint(date));
    set_show_custom_picker(false);
  };

  const is_custom_snooze =
    snooze_label !== null &&
    !snooze_options.some((option) => option.label === snooze_label);
  const snooze_time_text = is_custom_snooze
    ? snooze_label
    : (snooze_label ?? t("common.later")).toLowerCase();

  const handle_snooze = async () => {
    if (selected_senders.size === 0 || !snooze_date) return;

    set_is_executing(true);
    try {
      const selected = senders.filter((s) => selected_senders.has(s.email));
      const all_ids = selected.flatMap((s) => s.ids);

      const result = await bulk_snooze_emails(all_ids, snooze_date);

      if (result.error || !result.data || result.data.snoozed_count === 0) {
        show_toast(t("common.failed_to_snooze_emails"), "error");

        return;
      }

      const { snoozed_count, failed_count } = result.data;

      set_snoozed_count(snoozed_count);
      set_show_success(true);
      emit_snoozed_changed();
      invalidate_mail_stats();

      if (failed_count > 0) {
        reindex_ids(all_ids);
        emit_mail_changed();
        show_toast(
          t("common.bulk_action_partially_applied", {
            count: snoozed_count,
            total: all_ids.length,
          }),
          "warning",
        );

        return;
      }

      remove_index_ids(all_ids);
      reindex_ids(all_ids);
      emit_mail_items_removed({ ids: all_ids });

      show_action_toast({
        message: t("common.emails_snoozed_until", {
          count: snoozed_count,
          time: snooze_time_text,
        }),
        action_type: "snooze",
        email_ids: all_ids,
      });
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
      show_toast(t("common.failed_to_snooze_emails"), "error");
    } finally {
      set_is_executing(false);
    }
  };

  const total_selected_emails = senders
    .filter((s) => selected_senders.has(s.email))
    .reduce((sum, s) => sum + s.count, 0);

  const can_execute = selected_senders.size > 0 && snooze_date !== null;

  use_escape_layer(is_open, on_close, "snooze_similar_modal");

  return (
    <>
      <AnimatePresence>
        {is_open && (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            exit={{ opacity: 0 }}
            initial={reduce_motion ? false : { opacity: 0 }}
            transition={{ duration: reduce_motion ? 0 : 0.15 }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ backgroundColor: "var(--modal-overlay)" }}
              onClick={() => {
                if (!is_executing) on_close();
              }}
            />
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative w-full max-w-md overflow-hidden rounded-[var(--aster-radius-floating)] bg-[var(--aster-floating-bg,var(--modal-bg))] shadow-[var(--aster-floating-shadow)]"
              exit={{ opacity: 0, scale: 0.96, y: 0 }}
              initial={
                reduce_motion ? false : { opacity: 0, scale: 0.96, y: 0 }
              }
              transition={{
                duration: reduce_motion ? 0 : 0.15,
                ease: "easeOut",
              }}
            >
              <div className="flex items-center justify-between px-6 py-5">
                <h2 className="text-[16px] font-semibold text-txt-primary">
                  {t("mail.snooze_similar_emails")}
                </h2>
                <button
                  aria-label={t("common.close")}
                  className="p-1.5 rounded-xl transition-colors hover:bg-[var(--aster-hover)] text-txt-muted"
                  onClick={on_close}
                >
                  <XMarkIcon className="w-4 h-4" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {show_success ? (
                  <motion.div
                    key="success"
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center px-6 py-12"
                    exit={{ opacity: 0 }}
                    initial={reduce_motion ? false : { opacity: 0 }}
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                      style={{ backgroundColor: "rgba(34, 197, 94, 0.1)" }}
                    >
                      <CheckCircleIcon className="w-8 h-8 text-green-500" />
                    </div>
                    <p className="text-[15px] font-medium mb-1 text-txt-primary">
                      {t("common.emails_snoozed")}
                    </p>
                    <p className="text-[12px] text-center mb-6 text-txt-muted">
                      {t("common.emails_will_reappear", {
                        count: snoozed_count,
                        time: snooze_time_text,
                      })}
                    </p>
                    <Button variant="depth" onClick={on_close}>
                      {t("common.done")}
                    </Button>
                  </motion.div>
                ) : is_executing ? (
                  <motion.div
                    key="loading"
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-16"
                    exit={{ opacity: 0 }}
                    initial={reduce_motion ? false : { opacity: 0 }}
                  >
                    <Spinner className="mb-3 text-brand" size="lg" />
                    <p className="text-[13px] text-txt-muted">
                      {t("common.snoozing_emails")}
                    </p>
                  </motion.div>
                ) : (
                  <div key="content" className="flex flex-col">
                    <div className="px-4 pb-3">
                      <div className="relative">
                        <MagnifyingGlassIcon className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-txt-muted" />
                        <Input
                          className="w-full"
                          placeholder={t("common.search_senders")}
                          style={{
                            paddingInlineStart: "40px",
                            paddingInlineEnd: "16px",
                          }}
                          type="text"
                          value={search_query}
                          onChange={(e) => set_search_query(e.target.value)}
                        />
                      </div>
                    </div>

                    <div
                      className="max-h-48 overflow-y-auto"
                      style={{ scrollbarWidth: "thin" }}
                    >
                      {is_loading ? (
                        <div className="flex items-center justify-center py-12">
                          <Spinner className="text-txt-muted" size="md" />
                        </div>
                      ) : filtered_senders.length === 0 ? (
                        <div className="py-8 text-center">
                          <p className="text-[13px] text-txt-muted">
                            {search_query
                              ? t("common.no_senders_found")
                              : scan_failed
                                ? t("common.something_went_wrong_try_again")
                                : t("common.no_senders_with_multiple_emails")}
                          </p>
                          {scan_failed && !search_query && (
                            <button
                              className="mt-2 text-[12px] font-medium text-brand hover:underline"
                              type="button"
                              onClick={() => void load_senders()}
                            >
                              {t("common.retry")}
                            </button>
                          )}
                        </div>
                      ) : (
                        filtered_senders.map((sender) => {
                          const is_selected = selected_senders.has(
                            sender.email,
                          );

                          return (
                            <button
                              key={sender.email}
                              className="w-full flex items-center gap-3 px-4 py-2.5 transition-colors"
                              style={{ backgroundColor: "transparent" }}
                              onClick={(e) => {
                                if (take_checkbox_row_click(e))
                                  handle_select_sender(sender.email);
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "var(--bg-hover)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "transparent";
                              }}
                            >
                              <Checkbox
                                checked={is_selected}
                                onCheckedChange={() =>
                                  handle_select_sender(sender.email)
                                }
                                onClick={(e) => e.stopPropagation()}
                              />
                              <div className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden bg-black/[0.03] dark:bg-white/[0.04]">
                                <FaviconOrInitial
                                  initial={sender.name.charAt(0)}
                                  initial_class_name="text-[11px] font-medium text-txt-muted"
                                  src={get_favicon_url(
                                    get_email_domain(
                                      sender.email,
                                    ).toLowerCase(),
                                  )}
                                />
                              </div>
                              <div className="flex-1 min-w-0 text-start">
                                <p className="text-[13px] font-medium truncate text-txt-primary">
                                  {sender.name}
                                </p>
                                <p className="text-[11px] truncate text-txt-muted">
                                  {sender.email}
                                </p>
                              </div>
                              <span className="text-[11px] tabular-nums flex-shrink-0 text-txt-muted">
                                {sender.count === 1
                                  ? t("common.one_email")
                                  : t("common.count_emails", {
                                      count: sender.count,
                                    })}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>

                    <div className="px-1 py-1 border-t border-edge-secondary">
                      <p className="text-[12px] font-medium px-3 pt-2 pb-1 text-txt-secondary">
                        {t("common.snooze_until")}
                      </p>
                      {snooze_options.map((option) => {
                        const is_selected = snooze_label === option.label;

                        return (
                          <button
                            key={option.label}
                            className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-[var(--aster-radius-control)] text-[13px] transition-colors ${is_selected ? "" : "text-txt-primary"}`}
                            style={
                              is_selected
                                ? { color: "var(--accent-color)" }
                                : undefined
                            }
                            onClick={() => handle_pick_preset(option)}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "var(--bg-hover)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "transparent";
                            }}
                          >
                            <ClockIcon className="w-4 h-4 flex-shrink-0 text-txt-muted" />
                            <span className="flex-1 text-start">
                              {option.label}
                            </span>
                            {is_selected && (
                              <CheckIcon
                                className="w-4 h-4 flex-shrink-0"
                                style={{ color: "var(--accent-color)" }}
                              />
                            )}
                          </button>
                        );
                      })}
                      <button
                        className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-[var(--aster-radius-control)] text-[13px] transition-colors ${snooze_label && !snooze_options.some((o) => o.label === snooze_label) ? "" : "text-txt-primary"}`}
                        style={
                          snooze_label &&
                          !snooze_options.some((o) => o.label === snooze_label)
                            ? { color: "var(--accent-color)" }
                            : undefined
                        }
                        onClick={() => set_show_custom_picker(true)}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor =
                            "var(--bg-hover)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                      >
                        <CalendarIcon className="w-4 h-4 flex-shrink-0 text-txt-muted" />
                        <span className="flex-1 text-start">
                          {snooze_label &&
                          !snooze_options.some((o) => o.label === snooze_label)
                            ? snooze_label
                            : t("mail.pick_date_time")}
                        </span>
                        {snooze_label &&
                          !snooze_options.some(
                            (o) => o.label === snooze_label,
                          ) && (
                            <CheckIcon
                              className="w-4 h-4 flex-shrink-0"
                              style={{ color: "var(--accent-color)" }}
                            />
                          )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between px-4 py-3 border-t border-edge-secondary">
                      <button
                        className="flex items-center gap-3 text-[12px] font-medium text-txt-muted"
                        onClick={(e) => {
                          if (take_checkbox_row_click(e)) handle_select_all();
                        }}
                      >
                        <Checkbox
                          checked={all_selected}
                          onCheckedChange={handle_select_all}
                        />
                        {selected_senders.size > 0
                          ? t("common.senders_emails_count", {
                              senders: t("common.sender_count", {
                                count: selected_senders.size,
                              }),
                              emails: t("common.email_count", {
                                count: total_selected_emails,
                              }),
                            })
                          : t("common.select_all")}
                      </button>
                      <Button
                        disabled={!can_execute}
                        variant="depth"
                        onClick={handle_snooze}
                      >
                        {t("mail.snooze")}
                        {total_selected_emails > 0
                          ? ` (${total_selected_emails})`
                          : ""}
                      </Button>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CustomSnoozeModal
        is_open={is_open && show_custom_picker}
        on_close={() => set_show_custom_picker(false)}
        on_snooze={handle_custom_snooze}
      />
    </>
  );
}

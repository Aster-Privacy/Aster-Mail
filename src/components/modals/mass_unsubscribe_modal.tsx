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
import type { UnsubscribeInfo } from "@/types/email";
import type { MailItem } from "@/services/api/mail";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlassIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Button } from "@aster/ui";
import { Checkbox } from "@aster/ui";

import { FaviconOrInitial } from "@/components/ui/favicon_or_initial";
import { take_checkbox_row_click } from "@/lib/checkbox_row_click";
import { use_shift_range_select } from "@/lib/use_shift_range_select";
import { Modal, ModalBody } from "@/components/ui/modal";
import { Spinner } from "@/components/ui/spinner";
import { batched_bulk_patch_metadata } from "@/services/api/mail";
import {
  scan_received_items,
  DECRYPT_YIELD_CHUNK,
  decrypt_items_metadata_for_action,
} from "@/services/bulk_mail_scan";
import { yield_to_browser } from "@/lib/scheduling";
import { batched_archive } from "@/services/api/archive";
import { stale_all_view_caches } from "@/hooks/email_list_cache";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { normalize_envelope_from } from "@/services/crypto/envelope";
import { get_favicon_url } from "@/lib/favicon_url";
import { use_lockdown_held } from "@/hooks/use_lockdown_held";
import {
  encrypt_mail_metadata,
  metadata_flag_patch,
} from "@/services/crypto/mail_metadata";
import { get_email_username, get_email_domain } from "@/lib/utils";
import { safe_sender_name } from "@/lib/sender_trust_store";
import { has_protected_folder_label } from "@/hooks/use_folders";
import { emit_mail_items_removed } from "@/hooks/mail_events";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import { Input } from "@/components/ui/input";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import {
  detect_unsubscribe_info,
  execute_unsubscribe,
  type UnsubscribeDelivery,
} from "@/utils/unsubscribe_detector";
import {
  build_listed_unsubscribe_delivery,
  envelope_recipient_addresses,
} from "@/utils/unsubscribe_delivery";
import { confirm_unsubscribe_bulk } from "@/components/modals/unsubscribe_confirmation_modal";
import {
  load_unsubscribe_facts,
  save_unsubscribe_facts,
  type UnsubscribeFact,
  type UnsubscribeFacts,
} from "@/services/unsubscribe_index";
import { map_in_chunks } from "@/lib/scheduling";
import { list_blocked_senders } from "@/services/api/blocked_senders";
import {
  build_blocked_sender_index,
  without_blocked_senders,
} from "@/utils/blocked_subscriptions";

const UNSUBSCRIBE_BATCH_SIZE = 5;

interface Subscription {
  id: string;
  sender_email: string;
  sender_name: string;
  domain: string;
  email_count: number;
  mail_ids: string[];
  items: MailItem[];
  unsub_info: UnsubscribeInfo;
}

interface MassUnsubscribeModalProps {
  is_open: boolean;
  on_close: () => void;
}

interface DecryptedEnvelope {
  from: { name: string; email: string };
  body_html?: string;
  body_text?: string;
  list_unsubscribe?: string;
  list_unsubscribe_post?: string;
}

async function latest_delivery(
  items: MailItem[],
  needs_recipients: boolean,
): Promise<UnsubscribeDelivery> {
  let latest: MailItem | undefined;

  for (const item of items) {
    if (item.item_type !== "received") continue;
    if (!latest || item.created_at > latest.created_at) latest = item;
  }

  if (!latest || latest.routing_token || !needs_recipients) {
    return build_listed_unsubscribe_delivery(latest?.routing_token, []);
  }

  const envelope = await decrypt_mail_envelope<Record<string, unknown>>(
    latest.encrypted_envelope,
    latest.envelope_nonce,
    latest.id,
  ).catch(() => null);

  return build_listed_unsubscribe_delivery(
    undefined,
    envelope_recipient_addresses(envelope),
  );
}

async function resolve_unsubscribe_fact(
  item: MailItem,
  known_facts: UnsubscribeFacts,
): Promise<UnsubscribeFact | null> {
  const known = known_facts.get(item.id);

  if (known) return known;

  try {
    const envelope = await decrypt_envelope_local(
      item.encrypted_envelope,
      item.envelope_nonce,
      item.id,
    );

    if (!envelope?.from?.email) return null;

    const unsub_info = detect_unsubscribe_info(
      envelope.body_html || "",
      envelope.body_text || "",
      {
        list_unsubscribe: envelope.list_unsubscribe,
        list_unsubscribe_post: envelope.list_unsubscribe_post,
      },
    );
    const email = envelope.from.email.toLowerCase();

    return {
      email,
      name:
        safe_sender_name(envelope.from.name, email) ||
        get_email_username(email),
      unsub: unsub_info.has_unsubscribe ? unsub_info : null,
    };
  } catch (error) {
    if (import.meta.env.DEV) console.error(error);

    return null;
  }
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

  return {
    from,
    body_html: (raw.body_html ?? raw.html_body) as string | undefined,
    body_text: (raw.body_text ?? raw.text_body) as string | undefined,
    list_unsubscribe: raw.list_unsubscribe as string | undefined,
    list_unsubscribe_post: raw.list_unsubscribe_post as string | undefined,
  };
}

export function MassUnsubscribeModal({
  is_open,
  on_close,
}: MassUnsubscribeModalProps) {
  const { t } = use_i18n();

  use_lockdown_held();
  const reduce_motion = use_should_reduce_motion();
  const [subscriptions, set_subscriptions] = useState<Subscription[]>([]);
  const [selected_ids, set_selected_ids] = useState<Set<string>>(new Set());
  const [search_query, set_search_query] = useState("");
  const [is_loading, set_is_loading] = useState(true);
  const [is_unsubscribing, set_is_unsubscribing] = useState(false);
  const [completed_count, set_completed_count] = useState(0);
  const [link_opened_count, set_link_opened_count] = useState(0);
  const [failed_count, set_failed_count] = useState(0);
  const [progress, set_progress] = useState<{
    completed: number;
    total: number;
  } | null>(null);
  const [show_success, set_show_success] = useState(false);

  const [scan_failed, set_scan_failed] = useState(false);

  const fetch_subscriptions = useCallback(async (signal?: AbortSignal) => {
    set_is_loading(true);
    set_scan_failed(false);
    try {
      const { items: all_items, failed } = await scan_received_items(signal);

      if (signal?.aborted) return;

      set_scan_failed(failed);

      if (signal?.aborted) return;

      if (all_items.length > 0) {
        await decrypt_items_metadata_for_action(all_items, signal);

        const candidates = all_items.filter(
          (item) =>
            !item.metadata?.is_trashed &&
            !item.metadata?.is_archived &&
            !has_protected_folder_label(item.labels),
        );

        const known_facts = await load_unsubscribe_facts();
        const blocked_result = await list_blocked_senders().catch(() => null);
        const blocked_index = build_blocked_sender_index(
          blocked_result?.data ?? [],
        );

        if (signal?.aborted) return;

        const next_facts: UnsubscribeFacts = new Map();
        const sender_map = new Map<
          string,
          {
            email: string;
            name: string;
            count: number;
            ids: string[];
            items: MailItem[];
            unsub_info: UnsubscribeInfo;
          }
        >();

        const build_subscriptions = () =>
          without_blocked_senders(
            Array.from(sender_map.values()).map(
              (sender) =>
                ({
                  id: sender.email,
                  sender_email: sender.email,
                  sender_name: sender.name,
                  domain: get_email_domain(sender.email) || sender.email,
                  email_count: sender.count,
                  mail_ids: sender.ids,
                  items: sender.items,
                  unsub_info: sender.unsub_info,
                }) as Subscription,
            ),
            blocked_index,
          );

        for (let i = 0; i < candidates.length; i += DECRYPT_YIELD_CHUNK) {
          if (signal?.aborted) return;

          const chunk = candidates.slice(i, i + DECRYPT_YIELD_CHUNK);
          const facts = await Promise.all(
            chunk.map((item) => resolve_unsubscribe_fact(item, known_facts)),
          );

          if (signal?.aborted) return;

          for (let index = 0; index < chunk.length; index += 1) {
            const fact = facts[index];

            if (!fact) continue;

            const item = chunk[index];

            next_facts.set(item.id, fact);

            if (!fact.unsub) continue;

            const existing = sender_map.get(fact.email);

            if (existing) {
              existing.count += 1;
              existing.ids.push(item.id);
              existing.items.push(item);
            } else {
              sender_map.set(fact.email, {
                email: fact.email,
                name: fact.name,
                count: 1,
                ids: [item.id],
                items: [item],
                unsub_info: fact.unsub,
              });
            }
          }

          set_subscriptions(build_subscriptions());

          if (sender_map.size > 0) set_is_loading(false);

          await yield_to_browser();
        }

        if (signal?.aborted) return;

        set_subscriptions(build_subscriptions());
        await save_unsubscribe_facts(next_facts);
      }
    } finally {
      set_is_loading(false);
    }
  }, []);

  useEffect(() => {
    if (is_open) {
      const controller = new AbortController();

      fetch_subscriptions(controller.signal);
      set_selected_ids(new Set());
      set_search_query("");
      set_show_success(false);
      set_completed_count(0);
      set_link_opened_count(0);
      set_failed_count(0);
      set_progress(null);

      return () => controller.abort();
    }
  }, [is_open, fetch_subscriptions]);

  const filtered_subscriptions = useMemo(() => {
    if (!search_query)
      return [...subscriptions].sort((a, b) => b.email_count - a.email_count);

    const query = search_query.toLowerCase();

    return subscriptions
      .filter(
        (sub) =>
          sub.sender_name.toLowerCase().includes(query) ||
          sub.sender_email.toLowerCase().includes(query) ||
          sub.domain.toLowerCase().includes(query),
      )
      .sort((a, b) => b.email_count - a.email_count);
  }, [subscriptions, search_query]);

  const all_selected =
    filtered_subscriptions.length > 0 &&
    filtered_subscriptions.every((sub) => selected_ids.has(sub.id));

  const handle_select_all = () => {
    const next = new Set(selected_ids);

    if (all_selected) {
      for (const sub of filtered_subscriptions) next.delete(sub.id);
    } else {
      for (const sub of filtered_subscriptions) next.add(sub.id);
    }
    set_selected_ids(next);
  };

  const handle_select = use_shift_range_select(
    filtered_subscriptions,
    (sub) => sub.id,
    selected_ids,
    set_selected_ids,
  );

  const handle_unsubscribe = async () => {
    if (selected_ids.size === 0) return;

    const confirmed = await confirm_unsubscribe_bulk(selected_ids.size);

    if (!confirmed) return;

    set_is_unsubscribing(true);

    try {
      const selected_subs = subscriptions.filter((sub) =>
        selected_ids.has(sub.id),
      );
      const all_mail_ids = selected_subs.flatMap((sub) => sub.mail_ids);
      const all_items = selected_subs.flatMap((sub) => sub.items);

      let api_count = 0;
      let links_opened = 0;
      let failures = 0;
      let handled = 0;

      set_progress({ completed: 0, total: selected_subs.length });

      for (let i = 0; i < selected_subs.length; i += UNSUBSCRIBE_BATCH_SIZE) {
        const batch = selected_subs.slice(i, i + UNSUBSCRIBE_BATCH_SIZE);
        const results = await Promise.allSettled(
          batch.map(async (sub) =>
            execute_unsubscribe(
              sub.unsub_info,
              await latest_delivery(
                sub.items,
                !!sub.unsub_info.unsubscribe_mailto,
              ),
              { retry_on_rate_limit: true },
            ),
          ),
        );

        for (const result of results) {
          if (result.status === "fulfilled") {
            if (result.value === "api") {
              api_count++;
            } else {
              links_opened++;
            }
          } else {
            failures++;
          }
        }

        handled += batch.length;
        set_progress({ completed: handled, total: selected_subs.length });
      }

      set_link_opened_count(links_opened);
      set_failed_count(failures);
      set_progress(null);

      const metadata_updates = await map_in_chunks(all_items, async (item) => {
        const updated_metadata = {
          ...item.metadata!,
          is_archived: true,
          is_trashed: false,
          is_spam: false,
        };
        const encrypted = await encrypt_mail_metadata(updated_metadata);

        return encrypted
          ? {
              id: item.id,
              ...encrypted,
              ...metadata_flag_patch(updated_metadata),
            }
          : null;
      });

      const valid_updates = metadata_updates.filter(
        (u): u is NonNullable<typeof u> => u !== null,
      );

      let cleanup_failed = false;

      if (valid_updates.length > 0) {
        const patch_result = await batched_bulk_patch_metadata(valid_updates);

        cleanup_failed = patch_result.failed_ids.length > 0;
      }

      stale_all_view_caches();
      const archive_result = await batched_archive(all_mail_ids, "hot");

      if (archive_result.succeeded_ids.length > 0) {
        emit_mail_items_removed({ ids: archive_result.succeeded_ids });
        invalidate_mail_stats();
      }

      if (archive_result.failed_ids.length > 0) {
        cleanup_failed = true;
      }

      if (cleanup_failed) {
        show_toast(t("settings.some_messages_not_archived"), "error");
      }

      set_completed_count(api_count + links_opened);
      set_subscriptions((prev) =>
        prev.filter((sub) => !selected_ids.has(sub.id)),
      );
      set_selected_ids(new Set());
      set_show_success(true);
    } finally {
      set_is_unsubscribing(false);
      set_progress(null);
    }
  };

  return (
    <Modal
      close_on_overlay={!is_unsubscribing}
      is_open={is_open}
      on_close={on_close}
      show_close_button={false}
      size="md"
    >
      <div className="flex flex-col" style={{ height: "520px" }}>
        <div className="flex items-center justify-between px-6 py-5 flex-shrink-0">
          <h2
            className="text-[16px] font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {t("settings.bulk_unsubscribe")}
          </h2>
          <button
            aria-label={t("common.close")}
            className="p-1.5 rounded-xl transition-colors hover:bg-[var(--aster-hover)]"
            style={{ color: "var(--text-muted)" }}
            onClick={on_close}
          >
            <XMarkIcon className="w-4 h-4" />
          </button>
        </div>

        <ModalBody className="p-0 flex-1 overflow-hidden flex flex-col">
          <AnimatePresence mode="wait">
            {show_success ? (
              <motion.div
                key="success"
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center flex-1 px-6"
                exit={{ opacity: 0 }}
                initial={reduce_motion ? false : { opacity: 0 }}
              >
                <CheckCircleIcon className="w-8 h-8 text-green-500 mb-4" />
                <p
                  className="text-[15px] font-medium mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {t("common.all_done")}
                </p>
                <p
                  className="text-[12px] text-center"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t("settings.senders_unsubscribed", {
                    count: completed_count,
                  })}
                </p>
                {link_opened_count > 0 && (
                  <p
                    className="text-[11px] text-center mt-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {t("settings.opened_in_browser", {
                      count: link_opened_count,
                    })}
                  </p>
                )}
                {failed_count > 0 && (
                  <p
                    className="text-[11px] text-center mt-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {t("settings.could_not_unsubscribe", {
                      count: failed_count,
                    })}
                  </p>
                )}
                <div className="mt-6" />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      set_show_success(false);
                      fetch_subscriptions();
                    }}
                  >
                    {t("common.continue_label")}
                  </Button>
                  <Button variant="depth" onClick={on_close}>
                    {t("common.done")}
                  </Button>
                </div>
              </motion.div>
            ) : is_unsubscribing ? (
              <motion.div
                key="loading"
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center flex-1"
                exit={{ opacity: 0 }}
                initial={reduce_motion ? false : { opacity: 0 }}
              >
                <Spinner
                  className="mb-3 text-[var(--accent-color)]"
                  size="lg"
                />
                <p
                  className="text-[13px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {progress
                    ? t("common.processing_count", {
                        completed: progress.completed,
                        total: progress.total,
                      })
                    : t("settings.unsubscribing")}
                </p>
              </motion.div>
            ) : (
              <div
                key="content"
                className="flex flex-col flex-1 overflow-hidden"
              >
                <div className="px-3 py-2.5 flex-shrink-0">
                  <div className="relative">
                    <MagnifyingGlassIcon
                      className="absolute start-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
                      style={{ color: "var(--text-muted)" }}
                    />
                    <Input
                      className="w-full"
                      placeholder={t("common.search") + "..."}
                      style={{
                        paddingInlineStart: "34px",
                        paddingInlineEnd: "12px",
                      }}
                      value={search_query}
                      onChange={(e) => set_search_query(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                  {is_loading ? (
                    <div className="flex flex-col items-center justify-center h-full">
                      <Spinner
                        className="mb-2 text-[var(--text-muted)]"
                        size="md"
                      />
                      <p
                        className="text-[12px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {t("settings.scanning")}
                      </p>
                    </div>
                  ) : filtered_subscriptions.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full px-6">
                      <MagnifyingGlassIcon
                        className="w-6 h-6 mb-2"
                        style={{ color: "var(--text-muted)" }}
                      />
                      <p
                        className="text-[13px] font-medium mb-0.5"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {search_query
                          ? t("common.no_results")
                          : t("settings.all_clear")}
                      </p>
                      <p
                        className="text-[11px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {search_query
                          ? t("settings.try_different_search")
                          : scan_failed
                            ? t("common.something_went_wrong_try_again")
                            : t("settings.no_subscriptions_found")}
                      </p>
                      {scan_failed && !search_query && (
                        <button
                          className="mt-2 text-[12px] font-medium text-brand hover:underline"
                          type="button"
                          onClick={() => void fetch_subscriptions()}
                        >
                          {t("common.retry")}
                        </button>
                      )}
                    </div>
                  ) : (
                    filtered_subscriptions.map((sub, index) => {
                      const is_selected = selected_ids.has(sub.id);

                      return (
                        <button
                          key={sub.id}
                          className="w-full flex items-center gap-3 px-4 py-2 cursor-pointer select-none transition-colors"
                          style={{ backgroundColor: "transparent" }}
                          onClick={(e) => {
                            if (take_checkbox_row_click(e))
                              handle_select(index);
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
                            onCheckedChange={() => handle_select(index)}
                            onClick={(e) => e.stopPropagation()}
                          />
                          <div className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden bg-black/[0.03] dark:bg-white/[0.04]">
                            <FaviconOrInitial
                              initial={sub.sender_name.charAt(0)}
                              initial_class_name="text-[11px] font-medium"
                              initial_style={{ color: "var(--text-muted)" }}
                              src={get_favicon_url(sub.domain.toLowerCase())}
                            />
                          </div>
                          <div className="flex-1 min-w-0 text-start">
                            <p
                              className="text-[13px] font-medium truncate"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {sub.sender_name}
                            </p>
                            <p
                              className="text-[11px] truncate"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {sub.sender_email}
                            </p>
                          </div>
                          <span
                            className="text-[11px] tabular-nums flex-shrink-0"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {sub.email_count}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>

                <div
                  className="flex items-center justify-between px-4 py-3 flex-shrink-0"
                  style={{ borderTop: "1px solid var(--border-secondary)" }}
                >
                  <button
                    className="flex items-center gap-3 text-[12px] font-medium"
                    style={{ color: "var(--text-muted)" }}
                    onClick={(e) => {
                      if (take_checkbox_row_click(e)) handle_select_all();
                    }}
                  >
                    <Checkbox
                      checked={all_selected}
                      onCheckedChange={handle_select_all}
                    />
                    {selected_ids.size > 0
                      ? `${selected_ids.size} ${t("common.selected")}`
                      : t("common.select_all")}
                  </button>
                  <Button
                    disabled={selected_ids.size === 0}
                    variant="depth"
                    onClick={handle_unsubscribe}
                  >
                    {t("mail.unsubscribe")}
                    {selected_ids.size > 0 ? ` (${selected_ids.size})` : ""}
                  </Button>
                </div>
              </div>
            )}
          </AnimatePresence>
        </ModalBody>
      </div>
    </Modal>
  );
}

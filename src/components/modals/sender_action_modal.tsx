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
import type { MailItem } from "@/services/api/mail";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ArchiveBoxIcon,
  TrashIcon,
  FolderArrowDownIcon,
  FolderIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import { Checkbox } from "@aster/ui";

import { Button } from "@/components/ui/button";
import { FaviconOrInitial } from "@/components/ui/favicon_or_initial";
import { take_checkbox_row_click } from "@/lib/checkbox_row_click";
import { yield_to_browser } from "@/lib/scheduling";
import {
  scan_received_items,
  DECRYPT_YIELD_CHUNK,
  decrypt_items_metadata_for_action,
} from "@/services/bulk_mail_scan";
import { Spinner } from "@/components/ui/spinner";
import { bulk_add_folder, bulk_patch_metadata } from "@/services/api/mail";
import { batch_archive, batch_unarchive } from "@/services/api/archive";
import { stale_all_view_caches } from "@/hooks/email_list_cache";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { normalize_envelope_from } from "@/services/crypto/envelope";
import { get_favicon_url } from "@/lib/favicon_url";
import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import {
  encrypt_mail_metadata,
  metadata_flag_patch,
} from "@/services/crypto/mail_metadata";
import { use_auth } from "@/contexts/auth_context";
import { get_email_username, get_email_domain } from "@/lib/utils";
import { safe_sender_name } from "@/lib/sender_trust_store";
import { has_protected_folder_label } from "@/hooks/use_folders";
import { folder_option_indent } from "@/hooks/use_folders/tree";
import {
  emit_mail_items_removed,
  emit_mail_soft_refresh,
} from "@/hooks/mail_events";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import { Input } from "@/components/ui/input";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { map_in_chunks } from "@/lib/scheduling";
import { use_escape_layer } from "@/lib/overlay_layer_stack";

interface DecryptedEnvelope {
  from: { name: string; email: string };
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

type ActionType = "archive" | "delete" | "move";

interface SenderInfo {
  email: string;
  name: string;
  count: number;
  ids: string[];
  items: MailItem[];
}

interface Folder {
  token: string;
  name: string;
  color?: string;
  depth?: number;
}

interface SenderActionModalProps {
  is_open: boolean;
  on_close: () => void;
  action_type: ActionType;
  folders?: Folder[];
}

function get_action_config(
  action_type: ActionType,
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
) {
  const configs: Record<
    ActionType,
    {
      title: string;
      icon: React.ComponentType<{
        className?: string;
        style?: React.CSSProperties;
      }>;
      button_text: string;
    }
  > = {
    archive: {
      title: t("common.archive_emails_from_sender"),
      icon: ArchiveBoxIcon,
      button_text: t("mail.archive_action"),
    },
    delete: {
      title: t("common.delete_emails_from_sender"),
      icon: TrashIcon,
      button_text: t("common.delete"),
    },
    move: {
      title: t("common.move_emails_from_sender"),
      icon: FolderArrowDownIcon,
      button_text: t("mail.move_to"),
    },
  };

  return configs[action_type];
}

export function SenderActionModal({
  is_open,
  on_close,
  action_type,
  folders = [],
}: SenderActionModalProps) {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const { vault } = use_auth();
  const [senders, set_senders] = useState<SenderInfo[]>([]);
  const [selected_senders, set_selected_senders] = useState<Set<string>>(
    new Set(),
  );
  const [selected_folder, set_selected_folder] = useState<string | null>(null);
  const [search_query, set_search_query] = useState("");
  const [is_loading, set_is_loading] = useState(true);
  const [is_executing, set_is_executing] = useState(false);
  const [confirm_delete_open, set_confirm_delete_open] = useState(false);
  const [scan_failed, set_scan_failed] = useState(false);
  const config = get_action_config(action_type, t);
  const Icon = config.icon;

  const load_senders = useCallback(
    async (signal?: AbortSignal) => {
      if (!vault) {
        set_is_loading(false);

        return;
      }
      set_is_loading(true);
      set_scan_failed(false);
      try {
        const { items: all_items, failed } = await scan_received_items(signal);

        if (signal?.aborted) return;

        set_scan_failed(failed);

        if (signal?.aborted) return;

        if (all_items.length > 0) {
          await decrypt_items_metadata_for_action(all_items, signal);
          const sender_map = new Map<string, SenderInfo>();

          let scanned = 0;

          for (const item of all_items) {
            if (signal?.aborted) return;

            scanned += 1;
            if (scanned % DECRYPT_YIELD_CHUNK === 0) await yield_to_browser();

            if (item.metadata?.is_trashed) continue;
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
                existing.items.push(item);
              } else {
                sender_map.set(email, {
                  email,
                  name,
                  count: 1,
                  ids: [item.id],
                  items: [item],
                });
              }
            } catch (error) {
              if (import.meta.env.DEV) console.error(error);
              continue;
            }
          }

          const sorted = Array.from(sender_map.values()).sort(
            (a, b) => b.count - a.count,
          );

          set_senders(sorted);
        }
      } finally {
        set_is_loading(false);
      }
    },
    [vault],
  );

  useEffect(() => {
    if (is_open) {
      set_selected_senders(new Set());
      set_selected_folder(null);
      set_search_query("");
      set_confirm_delete_open(false);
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

  const handle_select = (email: string) => {
    const next = new Set(selected_senders);

    if (next.has(email)) {
      next.delete(email);
    } else {
      next.add(email);
    }
    set_selected_senders(next);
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

  const execute_action = async () => {
    if (selected_senders.size === 0) return;
    const selected = senders.filter((s) => selected_senders.has(s.email));
    const all_ids = selected.flatMap((s) => s.ids);
    const all_items = selected.flatMap((s) => s.items);
    const total_count = selected.reduce((sum, s) => sum + s.count, 0);

    set_is_executing(true);
    try {
      if (action_type === "archive") {
        const metadata_updates = await map_in_chunks(
          all_items,
          async (item) => {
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
          },
        );
        const valid_updates = metadata_updates.filter(
          (u) => u !== null,
        ) as Array<{
          id: string;
          encrypted_metadata: string;
          metadata_nonce: string;
        }>;

        if (valid_updates.length > 0) {
          const patch_result = await bulk_patch_metadata({
            items: valid_updates,
          });

          if (patch_result.error) {
            show_toast(t("common.something_went_wrong_try_again"), "error");

            return;
          }
        }
        stale_all_view_caches();
        const archive_result = await batch_archive({
          ids: all_ids,
          tier: "hot",
        });

        if (archive_result.error) {
          show_toast(t("common.something_went_wrong_try_again"), "error");

          return;
        }
        emit_mail_items_removed({ ids: all_ids });
        invalidate_mail_stats();
        show_action_toast({
          message: t("common.emails_from_senders_archived", {
            count: total_count,
            senders: t("common.sender_count", { count: selected.length }),
          }),
          action_type: "archive",
          email_ids: all_ids,
          on_undo: async () => {
            const undo_updates = await map_in_chunks(
              all_items,
              async (item) => {
                const restored_metadata = {
                  ...item.metadata!,
                  is_archived: false,
                };
                const encrypted =
                  await encrypt_mail_metadata(restored_metadata);

                return encrypted
                  ? {
                      id: item.id,
                      ...encrypted,
                      ...metadata_flag_patch(restored_metadata),
                    }
                  : null;
              },
            );
            const valid_undo = undo_updates.filter((u) => u !== null) as Array<{
              id: string;
              encrypted_metadata: string;
              metadata_nonce: string;
            }>;

            if (valid_undo.length > 0) {
              const undo_patch_result = await bulk_patch_metadata({
                items: valid_undo,
              });

              if (undo_patch_result.error) {
                show_toast(t("common.something_went_wrong_try_again"), "error");

                return;
              }
            }
            const unarchive_result = await batch_unarchive({ ids: all_ids });

            if (unarchive_result.error) {
              show_toast(t("common.something_went_wrong_try_again"), "error");

              return;
            }
            invalidate_mail_stats();
            window.dispatchEvent(
              new CustomEvent("astermail:mail-soft-refresh"),
            );
          },
        });
      } else if (action_type === "delete") {
        const metadata_updates = await map_in_chunks(
          all_items,
          async (item) => {
            const updated_metadata = { ...item.metadata!, is_trashed: true };
            const encrypted = await encrypt_mail_metadata(updated_metadata);

            return encrypted
              ? {
                  id: item.id,
                  ...encrypted,
                  ...metadata_flag_patch(updated_metadata),
                }
              : null;
          },
        );
        const valid_updates = metadata_updates.filter(
          (u) => u !== null,
        ) as Array<{
          id: string;
          encrypted_metadata: string;
          metadata_nonce: string;
        }>;

        if (valid_updates.length > 0) {
          const patch_result = await bulk_patch_metadata({
            items: valid_updates,
          });

          if (patch_result.error) {
            show_toast(t("common.something_went_wrong_try_again"), "error");

            return;
          }
        }
        emit_mail_items_removed({ ids: all_ids });
        invalidate_mail_stats();
        show_action_toast({
          message: t("common.emails_from_senders_deleted", {
            count: total_count,
            senders: t("common.sender_count", { count: selected.length }),
          }),
          action_type: "trash",
          email_ids: all_ids,
          on_undo: async () => {
            const undo_updates = await map_in_chunks(
              all_items,
              async (item) => {
                const restored_metadata = {
                  ...item.metadata!,
                  is_trashed: false,
                };
                const encrypted =
                  await encrypt_mail_metadata(restored_metadata);

                return encrypted
                  ? {
                      id: item.id,
                      ...encrypted,
                      ...metadata_flag_patch(restored_metadata),
                    }
                  : null;
              },
            );
            const valid_undo = undo_updates.filter((u) => u !== null) as Array<{
              id: string;
              encrypted_metadata: string;
              metadata_nonce: string;
            }>;

            if (valid_undo.length > 0) {
              const undo_patch_result = await bulk_patch_metadata({
                items: valid_undo,
              });

              if (undo_patch_result.error) {
                show_toast(t("common.something_went_wrong_try_again"), "error");

                return;
              }
            }
            invalidate_mail_stats();
            window.dispatchEvent(
              new CustomEvent("astermail:mail-soft-refresh"),
            );
          },
        });
      } else if (action_type === "move" && selected_folder) {
        const move_result = await bulk_add_folder(all_ids, selected_folder);

        if (move_result.error) {
          show_toast(t("common.something_went_wrong_try_again"), "error");

          return;
        }
        const folder = folders.find((f) => f.token === selected_folder);

        invalidate_mail_stats();
        emit_mail_soft_refresh();
        show_action_toast({
          message: t("common.emails_added_to_folder", {
            count: total_count,
            folder: folder?.name || t("mail.folder"),
          }),
          action_type: "archive",
          email_ids: all_ids,
        });
      }
      on_close();
    } finally {
      set_is_executing(false);
    }
  };

  const selected_email_total = senders
    .filter((s) => selected_senders.has(s.email))
    .reduce((sum, s) => sum + s.count, 0);

  const handle_execute = () => {
    if (action_type === "delete") {
      set_confirm_delete_open(true);

      return;
    }
    execute_action();
  };

  const handle_confirm_delete = () => {
    set_confirm_delete_open(false);
    execute_action();
  };

  const can_execute =
    selected_senders.size > 0 && (action_type !== "move" || selected_folder);

  use_escape_layer(is_open, on_close, "sender_action_modal");

  return (
    <>
      <ConfirmationModal
        confirm_text={t("mail.move_to_trash")}
        is_open={confirm_delete_open}
        message={`${t("common.email_count", {
          count: selected_email_total,
        })}. ${t("mail.trash_messages_confirmation")}`}
        on_cancel={() => set_confirm_delete_open(false)}
        on_confirm={handle_confirm_delete}
        title={t("mail.delete_messages_title")}
        variant="danger"
      />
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
              onClick={on_close}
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
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-txt-secondary" />
                  <h2 className="text-[16px] font-semibold text-txt-primary">
                    {config.title}
                  </h2>
                </div>
                <button
                  aria-label={t("common.close")}
                  className="p-1.5 rounded-xl transition-colors hover:bg-[var(--aster-hover)] text-txt-muted"
                  onClick={on_close}
                >
                  <XMarkIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4">
                <div className="relative mb-3">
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

                <div className="rounded-lg overflow-hidden mb-3 border border-edge-secondary">
                  <div
                    className="max-h-64 overflow-y-auto"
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
                              : t("common.no_emails_to_process")}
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
                        const is_selected = selected_senders.has(sender.email);

                        return (
                          <button
                            key={sender.email}
                            className="w-full flex items-center gap-3 px-4 py-2 cursor-pointer select-none transition-colors"
                            style={{ backgroundColor: "transparent" }}
                            onClick={(e) => {
                              if (take_checkbox_row_click(e))
                                handle_select(sender.email);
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
                                handle_select(sender.email)
                              }
                              onClick={(e) => e.stopPropagation()}
                            />
                            <div className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden bg-black/[0.03] dark:bg-white/[0.04]">
                              <FaviconOrInitial
                                initial={sender.name.charAt(0)}
                                initial_class_name="text-[11px] font-medium text-txt-muted"
                                src={get_favicon_url(
                                  get_email_domain(sender.email).toLowerCase(),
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
                              {sender.count}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {action_type === "move" && selected_senders.size > 0 && (
                  <div className="mb-3">
                    <p className="text-[12px] font-medium mb-2 text-txt-secondary">
                      {t("common.select_destination_folder")}
                    </p>
                    <div className="rounded-lg overflow-hidden border border-edge-secondary">
                      <div
                        className="max-h-32 overflow-y-auto"
                        style={{ scrollbarWidth: "thin" }}
                      >
                        {folders.length === 0 ? (
                          <div className="py-4 text-center">
                            <p className="text-[12px] text-txt-muted">
                              {t("common.no_folders_available")}
                            </p>
                          </div>
                        ) : (
                          folders.map((folder) => {
                            const is_selected =
                              selected_folder === folder.token;

                            return (
                              <button
                                key={folder.token}
                                className={`w-full flex items-center gap-2.5 px-3 py-2 transition-colors ${is_selected ? "bg-surf-secondary" : ""}`}
                                onClick={() =>
                                  set_selected_folder(folder.token)
                                }
                              >
                                {folder.depth ? (
                                  <span
                                    aria-hidden="true"
                                    className="flex-shrink-0"
                                    style={{
                                      width: folder_option_indent(folder.depth),
                                    }}
                                  />
                                ) : null}
                                <FolderIcon
                                  className="w-4 h-4 flex-shrink-0"
                                  style={{ color: folder.color || "#3b82f6" }}
                                />
                                <span className="text-[13px] flex-1 text-start truncate text-txt-primary">
                                  {folder.name}
                                </span>
                                {is_selected && (
                                  <CheckIcon className="w-4 h-4 flex-shrink-0 text-brand" />
                                )}
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>
                )}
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
                    ? `${selected_senders.size} ${t("common.selected")}`
                    : t("common.select_all")}
                </button>
                <Button
                  disabled={!can_execute}
                  is_loading={is_executing}
                  size="xl"
                  variant="depth"
                  onClick={handle_execute}
                >
                  {config.button_text}
                  {selected_senders.size > 0
                    ? ` (${selected_senders.size})`
                    : ""}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

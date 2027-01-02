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
import { useState, useCallback, useRef, useEffect, useId } from "react";
import {
  CheckCircleIcon,
  DocumentArrowUpIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { AnimatePresence, motion } from "framer-motion";
import { Button, Island, IslandRow, Radio, UpgradeBtn } from "@aster/ui";

import {
  DEFAULT_IMPORT_TRASH_MODE,
  ImportModalProps,
  ImportPlacementSummary,
  ImportStep,
  ImportTrashMode,
  PICKER_REOPEN_DELAY_MS,
  build_thread_map,
  classify_import_email,
  derive_manual_import_source,
  detect_item_type,
  extract_source_folders,
  extract_source_tags,
  folder_for_email,
  import_placement_flags,
  summarize_import_placement,
  tag_tokens_for_email,
} from "./helpers";
import {
  IMPORT_FAILURE_CAUSES,
  IMPORT_FAILURE_LABEL_KEYS,
  type ImportFailureCause,
  type ImportFailureReason,
} from "./import_failures";
import { find_import_tag, resolve_import_tags } from "./import_tags";
import { find_import_folder, resolve_import_folders } from "./import_folders";

import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { use_auth } from "@/contexts/auth_context";
import { use_folders } from "@/hooks/use_folders";
import { use_tags } from "@/hooks/use_tags";
import { use_should_reduce_motion } from "@/provider";
import {
  compute_message_id_hash,
  type ParsedEmail,
  type ParseProgress,
} from "@/services/import/parser";
import {
  build_import_collection,
  type ImportCollection,
} from "@/services/import/import_collection";
import {
  IMPORT_SKIP_REASON_KEYS,
  build_import_report_csv,
  create_import_outcomes,
  store_result_outcomes,
  type ImportSkippedEntry,
} from "@/services/import/import_report";
import { trigger_download } from "@/utils/download_blob";
import {
  encrypt_imported_email,
  type EncryptedImportEmail,
} from "@/services/import/encrypt";
import {
  MAX_IMPORT_BATCH_ATTACHMENT_BYTES,
  encrypt_import_attachments,
  import_email_bytes,
  import_request_fit,
} from "@/services/import/attachments";
import { MAX_SINGLE_EMAIL_SIZE, size_limit_mb } from "@/services/import/types";
import {
  count_attachment_messages,
  count_store_outcome,
  import_attachment_notice,
  plan_import_fills,
  should_review_attachments,
  store_with_rate_limit_retry,
  should_flush_import_batch,
  type ImportAttachmentNotice,
} from "@/services/import/import_fill";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import {
  create_import_job,
  update_import_job,
  store_imported_emails,
  check_duplicates,
  link_imported_routing,
  type ImportSource,
  type LinkRoutingEntry,
} from "@/services/api/email_import";
import { emit_mail_changed } from "@/hooks/mail_events";
import { invalidate_mail_cache } from "@/hooks/use_email_list";
import { thread_imported_emails } from "@/services/import/repair_threads";
import {
  ImportJobInterruptedError,
  is_job_lost_response,
} from "@/services/import/job_state";
import {
  start_import_job_keepalive,
  type ImportJobKeepalive,
} from "@/services/import/job_keepalive";
import { hold_import_unload_guard } from "@/services/import/unload_guard";
import { use_i18n } from "@/lib/i18n/context";
import {
  collect_files_from_data_transfer,
  import_display_name,
  split_supported_files,
} from "@/services/import/file_collection";
import { list_aliases, decrypt_aliases } from "@/services/api/aliases";
import {
  list_domains,
  list_domain_addresses,
  decrypt_domain_addresses,
  compute_address_routing_hash,
} from "@/services/api/domains";
import {
  build_import_hash_map,
  is_owned_import_address,
  resolve_import_routing,
  type ImportAddressEntry,
} from "./import_routing";
import { ignore_error } from "@/lib/ignore_error";
import {
  show_storage_full_upgrade,
  show_upgrade_plans,
} from "@/stores/upgrade_store";
import { user_facing_error } from "@/utils/user_facing_error";
import { normalize_address_ignoring_dots } from "@/utils/address_dots";
import { api_client } from "@/services/api/client";
import { import_msgid_hash } from "@/services/import/msgid_hash";
import { is_account_domain, is_new_domain_live } from "@/lib/mail_domains";

const IMPORT_REPORT_FILE_NAME = "aster-import-report.csv";

export function ImportModal({
  is_open,
  on_close,
  on_imported,
  provider,
}: ImportModalProps) {
  const { t } = use_i18n();
  const { vault, user } = use_auth();
  const folders = use_folders();
  const folders_ref = useRef(folders);

  folders_ref.current = folders;
  const tags = use_tags();
  const tags_ref = useRef(tags);

  tags_ref.current = tags;
  const { plan_code } = use_plan_limits();
  const plan_code_ref = useRef(plan_code);

  plan_code_ref.current = plan_code;

  const reduce_motion = use_should_reduce_motion();
  const dialog_ref = useRef<HTMLDivElement>(null);
  const title_id = useId();
  // Retain the last selected provider so the content stays stable while the
  // modal plays its exit animation (when `provider` is cleared to null).
  const [active_provider, set_active_provider] = useState<ImportSource>(
    provider ?? "mbox",
  );
  const [step, set_step] = useState<ImportStep>("upload");
  const [is_processing, set_is_processing] = useState(false);
  const [progress, set_progress] = useState<ParseProgress | null>(null);
  const [import_result, set_import_result] = useState<{
    imported: number;
    duplicates: number;
    drafts_skipped: number;
    invalid: number;
    failed: number;
    too_large?: number;
    attachments_filled?: number;
    attachment_daily_limit?: boolean;
    attachments_skipped?: number;
    attachment_notice?: ImportAttachmentNotice;
    quota_exceeded?: boolean;
    folders_skipped?: number;
    labels_created?: number;
    labels_skipped?: number;
    trash_count?: number;
    trash_mode?: ImportTrashMode;
    warnings?: string[];
    failure_reasons?: ImportFailureReason[];
    retry_count?: number;
    skipped?: ImportSkippedEntry[];
  } | null>(null);
  const last_import_ref = useRef<{
    collection: ImportCollection;
    source: ImportSource;
    trash_mode: ImportTrashMode;
  } | null>(null);
  const retry_indices_ref = useRef<Set<number>>(new Set());
  const [pending_import, set_pending_import] = useState<{
    collection: ImportCollection;
    source: ImportSource;
    summary: ImportPlacementSummary;
    attachment_messages: number;
  } | null>(null);
  const [trash_mode, set_trash_mode] = useState<ImportTrashMode>(
    DEFAULT_IMPORT_TRASH_MODE,
  );
  const [parse_warnings, set_parse_warnings] = useState<string[]>([]);
  const [folder_prep_status, set_folder_prep_status] = useState<{
    folder_count: number;
    new_labels: number;
  } | null>(null);
  const [error, set_error] = useState<string | null>(null);
  const [is_dragging, set_is_dragging] = useState(false);
  const [is_cancelling, set_is_cancelling] = useState(false);
  const file_input_ref = useRef<HTMLInputElement>(null);
  const folder_input_ref = useRef<HTMLInputElement>(null);
  const cancel_ref = useRef(false);
  const picker_open_ref = useRef(false);

  const has_imported =
    step === "complete" &&
    (import_result?.imported ?? 0) + (import_result?.duplicates ?? 0) > 0;

  useEffect(() => {
    if (has_imported) on_imported?.();
  }, [has_imported]);

  const reset_state = useCallback(() => {
    set_step("upload");
    set_is_processing(false);
    set_progress(null);
    set_import_result(null);
    set_error(null);
    set_is_dragging(false);
    set_is_cancelling(false);
    set_parse_warnings([]);
    set_folder_prep_status(null);
    set_pending_import(null);
    set_trash_mode(DEFAULT_IMPORT_TRASH_MODE);
    cancel_ref.current = false;
  }, []);

  const handle_close = useCallback(() => {
    if (step === "progress") return;
    cancel_ref.current = true;
    // Reset happens on the next open (see effect below), so the current content
    // stays put while the modal animates out instead of flashing the upload view.
    on_close();
  }, [step, on_close]);

  useEffect(() => {
    if (provider) set_active_provider(provider);
  }, [provider]);

  useEffect(() => {
    if (!is_open) return;

    const on_key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      handle_close();
    };

    window.addEventListener("keydown", on_key);

    return () => window.removeEventListener("keydown", on_key);
  }, [is_open, handle_close]);

  useEffect(() => {
    if (!is_open) return;

    const previously_focused = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => dialog_ref.current?.focus());

    return () => {
      cancelAnimationFrame(frame);
      previously_focused?.focus?.();
    };
  }, [is_open]);

  const handle_cancel = useCallback(() => {
    cancel_ref.current = true;
    set_is_cancelling(true);
  }, []);

  const process_emails = useCallback(
    async (
      collection: ImportCollection,
      source: ImportSource,
      chosen_trash_mode: ImportTrashMode = DEFAULT_IMPORT_TRASH_MODE,
      only_indices: Set<number> | null = null,
    ) => {
      const emails = collection.summaries;
      const outcomes = create_import_outcomes(collection.sources);
      const candidate_indices = only_indices
        ? [...only_indices]
        : emails.map((_, index) => index);
      const skipped_report = () => [
        ...(only_indices ? [] : collection.skipped),
        ...outcomes.skipped_entries(),
      ];

      last_import_ref.current = {
        collection,
        source,
        trash_mode: chosen_trash_mode,
      };

      if (!vault) {
        set_error(t("common.encryption_vault_not_available"));
        set_is_processing(false);

        return;
      }

      set_step("progress");
      set_is_processing(true);
      set_error(null);

      const user_addresses = new Set<string>();
      const address_entries: ImportAddressEntry[] = [];

      if (user?.email) {
        user_addresses.add(user.email.toLowerCase());
        user_addresses.add(normalize_address_ignoring_dots(user.email));
        const domain = user.email.split("@")[1];

        if (domain) {
          const local = user.email.split("@")[0];

          if (is_account_domain(domain)) {
            for (const variant of new Set([local, local.replace(/\./g, "")])) {
              user_addresses.add(`${variant}@astermail.org`);
              user_addresses.add(`${variant}@aster.cx`);
              if (is_new_domain_live()) {
                user_addresses.add(`${variant}@aster.me`);
              }
            }
          }
        }
      }

      try {
        const alias_response = await list_aliases({ limit: 100 });

        if (alias_response.data?.aliases) {
          const decrypted = await decrypt_aliases(alias_response.data.aliases);

          for (const alias of decrypted) {
            if (alias.full_address && alias.alias_address_hash) {
              address_entries.push({
                address: alias.full_address,
                hash: alias.alias_address_hash,
              });
            }
            if (alias.is_enabled && alias.full_address) {
              user_addresses.add(alias.full_address.toLowerCase());
            }
          }
        }
      } catch {
        // proceed with primary address only
      }

      try {
        const domains_response = await list_domains();
        const active_domains = (domains_response.data?.domains ?? []).filter(
          (d) => d.status === "active",
        );

        for (const domain of active_domains) {
          const addr_response = await list_domain_addresses(domain.id);

          if (!addr_response.data) continue;

          const decrypted_addresses = await decrypt_domain_addresses(
            addr_response.data.addresses,
          );

          for (const addr of decrypted_addresses) {
            const full_address = `${addr.local_part}@${domain.domain_name}`;
            const hash = await compute_address_routing_hash(
              addr.local_part,
              domain.domain_name,
            );

            address_entries.push({ address: full_address, hash });
            user_addresses.add(full_address.toLowerCase());
          }
        }
      } catch (caught) {
        ignore_error(
          "components/settings/import_modal/modal:domain_addresses",
          caught,
        );
      }

      const address_hash_map = build_import_hash_map(address_entries);

      const folder_token_map = new Map<string, string>();

      let job_id: string | null = null;
      let keepalive: ImportJobKeepalive | null = null;

      try {
        const job_response = await create_import_job({
          source,
          total_emails: emails.length,
        });

        if (job_response.error || !job_response.data) {
          throw new Error(
            job_response.error || t("settings.failed_create_import_job"),
          );
        }

        job_id = job_response.data.id;

        const update_response = await update_import_job(job_id!, {
          status: "processing",
        });

        if (update_response.error) {
          throw new Error(update_response.error);
        }

        const active_job_id = job_id;
        const job_calls = start_import_job_keepalive(async () => {
          const touch_response = await update_import_job(active_job_id, {});

          if (!touch_response.error) return "alive";

          return is_job_lost_response(touch_response) ? "lost" : "error";
        });

        keepalive = job_calls;

        const ensure_job_alive = () => {
          if (job_calls.is_lost()) throw new ImportJobInterruptedError();
        };

        const update_active_job = async (
          request: Parameters<typeof update_import_job>[1],
        ) => {
          const response = await job_calls.run(() =>
            update_import_job(active_job_id, request),
          );

          if (is_job_lost_response(response)) {
            throw new ImportJobInterruptedError();
          }

          return response;
        };

        const finish_cancelled = async () => {
          await update_active_job({
            status: "cancelled",
            processed_emails: 0,
            skipped_emails: 0,
            failed_emails: 0,
          });

          outcomes.fill_missing(candidate_indices, "cancelled");
          set_import_result({
            imported: 0,
            duplicates: 0,
            drafts_skipped: 0,
            invalid: 0,
            failed: 0,
            skipped: skipped_report(),
          });
          set_step("complete");
        };

        const message_id_hashes = new Map<string, string>();

        for (const email of emails) {
          if (cancel_ref.current) {
            await finish_cancelled();

            return;
          }

          const hash = await compute_message_id_hash(
            email.message_id,
            vault.identity_key,
          );

          message_id_hashes.set(email.message_id, hash);
        }

        const all_hashes = Array.from(message_id_hashes.values());
        const DUPLICATE_CHECK_BATCH_SIZE = 1000;
        const existing_hashes = new Set<string>();
        const missing_attachment_hashes = new Set<string>();
        let attachments_allowed = false;

        for (
          let i = 0;
          i < all_hashes.length;
          i += DUPLICATE_CHECK_BATCH_SIZE
        ) {
          if (cancel_ref.current) {
            await finish_cancelled();

            return;
          }
          ensure_job_alive();

          const hash_batch = all_hashes.slice(
            i,
            i + DUPLICATE_CHECK_BATCH_SIZE,
          );
          const duplicates_response = await check_duplicates(
            job_id!,
            hash_batch,
          );

          if (duplicates_response.data?.duplicates) {
            for (const hash of duplicates_response.data.duplicates) {
              existing_hashes.add(hash);
            }
          }
          if (duplicates_response.data?.attachments_allowed) {
            attachments_allowed = true;
          }
          for (const hash of duplicates_response.data?.missing_attachments ??
            []) {
            missing_attachment_hashes.add(hash);
          }
        }

        const fill_indices = plan_import_fills(
          emails,
          message_id_hashes,
          missing_attachment_hashes,
          attachments_allowed,
        );

        const seen_hashes = new Set<string>();
        const indices_to_import = new Set<number>();
        const emails_to_import: ParsedEmail[] = [];
        let duplicate_count = 0;
        let drafts_skipped_count = 0;
        let trash_count = 0;

        const linked_hashes = new Set<string>();
        const link_entries: LinkRoutingEntry[] = [];
        const organize_candidates: { hash: string; email: ParsedEmail }[] = [];

        emails.forEach((email, index) => {
          if (only_indices && !only_indices.has(index)) return;

          const hash = message_id_hashes.get(email.message_id);

          if (hash && existing_hashes.has(hash) && !linked_hashes.has(hash)) {
            linked_hashes.add(hash);
            const is_sent =
              detect_item_type(email, user_addresses) === "sent" ||
              classify_import_email(email).sent ||
              is_owned_import_address(email.from, address_hash_map);
            const routing = resolve_import_routing(
              email,
              is_sent,
              address_hash_map,
            );

            if (routing.routing_token || routing.sender_alias_hash) {
              link_entries.push({ message_id_hash: hash, ...routing });
            }

            const duplicate_disposition = classify_import_email(email);

            if (
              !duplicate_disposition.skip &&
              !duplicate_disposition.is_trashed &&
              (duplicate_disposition.custom_labels.length > 0 ||
                duplicate_disposition.tag_names.length > 0)
            ) {
              organize_candidates.push({ hash, email });
            }
          }

          if (hash && fill_indices.has(index) && !seen_hashes.has(hash)) {
            seen_hashes.add(hash);
            indices_to_import.add(index);
            emails_to_import.push(email);

            return;
          }

          if (!hash || existing_hashes.has(hash) || seen_hashes.has(hash)) {
            duplicate_count++;
            outcomes.record(index, "duplicate");

            return;
          }
          const disposition = classify_import_email(email);

          if (disposition.skip) {
            drafts_skipped_count++;
            outcomes.record(index, "draft_skipped");

            return;
          }
          if (disposition.is_trashed) {
            trash_count++;
            if (chosen_trash_mode === "skip") {
              outcomes.record(index, "trash_skipped");

              return;
            }
          }

          seen_hashes.add(hash);
          indices_to_import.add(index);
          emails_to_import.push(email);
        });

        for (
          let i = 0;
          i < link_entries.length;
          i += DUPLICATE_CHECK_BATCH_SIZE
        ) {
          try {
            const link_response = await link_imported_routing(
              job_id!,
              link_entries.slice(i, i + DUPLICATE_CHECK_BATCH_SIZE),
            );

            if ((link_response.data?.linked_count ?? 0) > 0) {
              invalidate_mail_cache();
            }
          } catch (caught) {
            ignore_error(
              "components/settings/import_modal/modal:link_routing",
              caught,
            );
          }
        }

        const thread_map = await build_thread_map(emails_to_import);

        let imported_count = 0;
        let failed_count = 0;
        let too_large_count = 0;
        let store_duplicate_count = 0;
        let invalid_count = 0;
        const failures = new Map<number, ImportFailureCause>();
        const failure_counts = new Map<ImportFailureCause, number>();
        const note_failure = (
          cause: ImportFailureCause,
          index: number | null,
          amount = 1,
        ) => {
          if (index !== null) failures.set(index, cause);
          failure_counts.set(cause, (failure_counts.get(cause) ?? 0) + amount);
        };

        const source_folders = extract_source_folders([
          ...emails_to_import,
          ...organize_candidates.map((candidate) => candidate.email),
        ]);
        let new_label_count = 0;
        let skipped_folder_count = 0;

        if (source_folders.length > 0) {
          if (folders_ref.current.state.is_loading) {
            await folders_ref.current.refresh();
            await new Promise((resolve) => setTimeout(resolve, 0));
          }

          const folder_resolution = await resolve_import_folders({
            paths: source_folders,
            existing_folders: folders_ref.current.state.folders,
            create_folder: (name, parent_token) =>
              folders_ref.current.create_new_folder(
                name,
                undefined,
                parent_token,
                { append: true },
              ),
            should_stop: () => cancel_ref.current,
            find_existing: (name, parent_token) =>
              find_import_folder(
                folders_ref.current.state.folders,
                name,
                parent_token,
              ),
          });

          if (cancel_ref.current) {
            await finish_cancelled();

            return;
          }

          for (const [key, token] of folder_resolution.folder_map) {
            folder_token_map.set(key, token);
          }
          new_label_count = folder_resolution.created;
          skipped_folder_count = folder_resolution.skipped;
        }

        if (folder_token_map.size > 0) {
          set_folder_prep_status({
            folder_count: folder_token_map.size,
            new_labels: new_label_count,
          });
        }

        const source_tags = extract_source_tags([
          ...emails_to_import,
          ...organize_candidates.map((candidate) => candidate.email),
        ]);
        let tag_token_map = new Map<string, string>();
        let created_label_count = 0;
        let skipped_label_count = 0;

        if (source_tags.length > 0) {
          let current_tags = tags_ref.current.state.tags;

          if (tags_ref.current.state.is_loading) {
            const refreshed_tags = await tags_ref.current.refresh();

            await new Promise((resolve) => setTimeout(resolve, 0));
            current_tags = Array.isArray(refreshed_tags)
              ? refreshed_tags
              : tags_ref.current.state.tags;
          }

          const resolution = await resolve_import_tags({
            names: source_tags,
            existing_tags: current_tags.filter((tag) => !tag.is_undecryptable),
            create_tag: (name, parent_token) =>
              tags_ref.current.create_new_tag(
                name,
                undefined,
                undefined,
                parent_token,
              ),
            should_stop: () => cancel_ref.current,
            find_existing: async (name, parent_token) => {
              const refreshed_tags = await tags_ref.current.refresh();
              const readable_tags = (
                Array.isArray(refreshed_tags)
                  ? refreshed_tags
                  : tags_ref.current.state.tags
              ).filter((tag) => !tag.is_undecryptable);

              return find_import_tag(readable_tags, name, parent_token);
            },
          });

          if (cancel_ref.current) {
            await finish_cancelled();

            return;
          }

          tag_token_map = resolution.tag_map;
          created_label_count = resolution.created;
          skipped_label_count = resolution.skipped;
        }

        const organize_entries: LinkRoutingEntry[] = [];

        for (const candidate of organize_candidates) {
          const folder_token = folder_for_email(
            candidate.email,
            folder_token_map,
          );
          const tag_tokens = tag_tokens_for_email(
            candidate.email,
            tag_token_map,
          );

          if (!folder_token && tag_tokens.length === 0) continue;

          organize_entries.push({
            message_id_hash: candidate.hash,
            ...(folder_token ? { folder_token } : {}),
            ...(tag_tokens.length > 0 ? { tag_tokens } : {}),
          });
        }

        for (
          let i = 0;
          i < organize_entries.length;
          i += DUPLICATE_CHECK_BATCH_SIZE
        ) {
          try {
            const organize_response = await link_imported_routing(
              job_id!,
              organize_entries.slice(i, i + DUPLICATE_CHECK_BATCH_SIZE),
            );

            if ((organize_response.data?.linked_count ?? 0) > 0) {
              invalidate_mail_cache();
            }
          } catch (caught) {
            ignore_error(
              "components/settings/import_modal/modal:organize_duplicates",
              caught,
            );
          }
        }

        if (emails_to_import.length === 0) {
          await update_active_job({
            status: "completed",
            processed_emails: 0,
            skipped_emails:
              duplicate_count +
              drafts_skipped_count +
              (chosen_trash_mode === "skip" ? trash_count : 0),
            failed_emails: 0,
          });

          set_import_result({
            imported: 0,
            duplicates: duplicate_count,
            drafts_skipped: drafts_skipped_count,
            invalid: 0,
            failed: 0,
            trash_count,
            trash_mode: chosen_trash_mode,
            skipped: skipped_report(),
          });
          set_step("complete");

          return;
        }

        const BATCH_SIZE = 10;
        let quota_exceeded = false;
        let attempted_count = 0;
        let attachments_filled = 0;
        let attachment_daily_limit = false;
        let encrypted_batch: EncryptedImportEmail[] = [];
        let encrypted_batch_indices: number[] = [];
        let encrypted_batch_bytes = 0;

        const report_store_progress = () => {
          set_progress({
            current: attempted_count,
            total: emails_to_import.length,
            percentage: Math.round(
              (attempted_count / emails_to_import.length) * 100,
            ),
          });
        };

        const flush_batch = async () => {
          const batch = encrypted_batch;
          const batch_indices = encrypted_batch_indices;

          encrypted_batch = [];
          encrypted_batch_indices = [];
          encrypted_batch_bytes = 0;
          if (batch.length === 0) return;

          const store_response = await store_with_rate_limit_retry(
            () =>
              job_calls.run(() => store_imported_emails(active_job_id, batch)),
            () => cancel_ref.current,
          );

          if (is_job_lost_response(store_response)) {
            throw new ImportJobInterruptedError();
          }

          if (store_response.data) {
            const { stored_count, duplicate_count } = store_response.data;

            imported_count += stored_count;
            store_duplicate_count += duplicate_count;
            attachments_filled +=
              store_response.data.attachments_filled_count ?? 0;
            const outcome = count_store_outcome(
              batch.length,
              store_response.data,
            );

            failed_count += outcome.failed;
            too_large_count += outcome.too_large;
            store_result_outcomes(batch.length, store_response.data).forEach(
              (result, position) => {
                const index = batch_indices[position];

                outcomes.record(
                  index,
                  result === "duplicate" && fill_indices.has(index)
                    ? "imported"
                    : result,
                );
              },
            );
            if (outcome.failed > 0) {
              note_failure("server_rejected", null, outcome.failed);
              for (const index of batch_indices) {
                failures.set(index, "server_rejected");
              }
            }

            if (store_response.data.quota_exceeded) {
              quota_exceeded = true;
            }
            if (store_response.data.attachment_daily_limit_reached) {
              attachment_daily_limit = true;
            }
          } else {
            failed_count += batch.length;
            note_failure("upload_failed", null, batch.length);
            for (const index of batch_indices) {
              failures.set(index, "upload_failed");
              outcomes.record(index, "upload_failed");
            }
          }

          report_store_progress();
        };

        for await (const item of collection.load(indices_to_import, {
          attachment_content: attachments_allowed,
        })) {
          if (cancel_ref.current || quota_exceeded) break;
          ensure_job_alive();

          attempted_count++;

          const summary = emails[item.index];
          const hash = message_id_hashes.get(summary.message_id);

          if (item.status === "invalid") {
            invalid_count++;
            outcomes.record(item.index, item.reason ?? "empty_message");
          } else if (!item.email || !hash) {
            failed_count++;
            note_failure("read_failed", item.index);
            outcomes.record(item.index, item.reason ?? "read_failed");
          } else {
            try {
              const email = item.email;
              const encrypted = await encrypt_imported_email(
                email,
                vault,
                source,
                hash,
              );

              const msgid_hash = import_msgid_hash(
                api_client.get_cached_user_info()?.user_id,
                email.raw_headers,
              );

              if (msgid_hash) {
                encrypted.msgid_hash = msgid_hash;
              }

              const token = thread_map.get(summary.message_id);

              if (token) {
                encrypted.thread_token = token;
              }

              const disposition = classify_import_email(email);
              const type = detect_item_type(email, user_addresses);

              const is_sent =
                type === "sent" ||
                disposition.sent ||
                is_owned_import_address(email.from, address_hash_map);

              if (is_sent) {
                encrypted.item_type = "sent";
              }

              const routing = resolve_import_routing(
                email,
                is_sent,
                address_hash_map,
              );

              if (routing.routing_token) {
                encrypted.routing_token = routing.routing_token;
              }
              if (routing.sender_alias_hash) {
                encrypted.sender_alias_hash = routing.sender_alias_hash;
              }

              const target_folder = folder_for_email(email, folder_token_map);

              if (target_folder) {
                encrypted.folder_token = target_folder;
              }

              const tag_tokens = tag_tokens_for_email(email, tag_token_map);

              if (tag_tokens.length > 0) {
                encrypted.tag_tokens = tag_tokens;
              }

              if (disposition.is_read !== undefined) {
                encrypted.is_read = disposition.is_read;
              }
              if (disposition.is_starred) encrypted.is_starred = true;
              Object.assign(
                encrypted,
                import_placement_flags(
                  disposition,
                  Boolean(target_folder),
                  chosen_trash_mode,
                ),
              );

              if (attachments_allowed && !attachment_daily_limit) {
                try {
                  const attachments = await encrypt_import_attachments(email);

                  if (attachments.length > 0) {
                    encrypted.attachments = attachments;
                  }
                } catch (caught) {
                  ignore_error(
                    "components/settings/import_modal/modal:attachments",
                    caught,
                  );
                }
              }

              const email_bytes = import_email_bytes(encrypted);

              if (import_request_fit(encrypted) === "too_large") {
                too_large_count++;
                outcomes.record(item.index, "too_large");
              } else {
                if (
                  should_flush_import_batch(
                    encrypted_batch.length,
                    encrypted_batch_bytes,
                    email_bytes,
                    MAX_IMPORT_BATCH_ATTACHMENT_BYTES,
                  )
                ) {
                  await flush_batch();
                }

                encrypted_batch.push(encrypted);
                encrypted_batch_indices.push(item.index);
                encrypted_batch_bytes += email_bytes;
              }
            } catch (error) {
              if (import.meta.env.DEV) console.error(error);
              failed_count++;
              note_failure("prepare_failed", item.index);
              outcomes.record(item.index, "encryption_failed");
            }
          }

          if (
            encrypted_batch.length >= BATCH_SIZE ||
            encrypted_batch_bytes >= MAX_IMPORT_BATCH_ATTACHMENT_BYTES
          ) {
            await flush_batch();
          } else if (attempted_count % BATCH_SIZE === 0) {
            report_store_progress();
          }
        }

        if (!cancel_ref.current && !quota_exceeded) {
          await flush_batch();
        }

        outcomes.fill_missing(
          indices_to_import,
          cancel_ref.current
            ? "cancelled"
            : quota_exceeded
              ? "storage_full"
              : "unconfirmed",
        );

        const final_status = cancel_ref.current ? "cancelled" : "completed";
        const total_duplicates = duplicate_count + store_duplicate_count;
        const skipped_count =
          total_duplicates +
          drafts_skipped_count +
          invalid_count +
          (chosen_trash_mode === "skip" ? trash_count : 0);

        ensure_job_alive();

        await update_active_job({
          status: final_status,
          processed_emails: imported_count,
          skipped_emails: skipped_count,
          failed_emails: failed_count + too_large_count,
        });

        const attachments_skipped = attachments_allowed
          ? 0
          : count_attachment_messages(emails);

        retry_indices_ref.current = new Set(failures.keys());

        set_import_result({
          imported: imported_count,
          failure_reasons: IMPORT_FAILURE_CAUSES.filter((cause) =>
            failure_counts.has(cause),
          ).map((cause) => ({
            cause,
            count: failure_counts.get(cause) ?? 0,
          })),
          retry_count: failures.size,
          duplicates: Math.max(0, total_duplicates - attachments_filled),
          attachments_filled,
          attachment_daily_limit,
          attachments_skipped,
          attachment_notice: import_attachment_notice(
            attachments_skipped,
            attachments_allowed,
            plan_code_ref.current,
          ),
          drafts_skipped: drafts_skipped_count,
          invalid: invalid_count,
          failed: failed_count,
          too_large: too_large_count,
          quota_exceeded,
          folders_skipped: skipped_folder_count,
          labels_created: created_label_count,
          labels_skipped: skipped_label_count,
          trash_count,
          trash_mode: chosen_trash_mode,
          skipped: skipped_report(),
        });
        set_step("complete");

        if (imported_count > 0 || attachments_filled > 0) {
          invalidate_mail_cache();
          emit_mail_changed();
          thread_imported_emails({ relink_all: true })
            .then((count) => {
              if (count > 0) {
                invalidate_mail_cache();
                emit_mail_changed();
              }
            })
            .catch((caught) =>
              ignore_error(
                "components/settings/import_modal/modal:on_key",
                caught,
              ),
            );
        }
      } catch (err) {
        const interrupted = err instanceof ImportJobInterruptedError;

        if (job_id && !interrupted) {
          const failed_job_id = job_id;
          const mark_failed = () =>
            update_import_job(failed_job_id, {
              status: "failed",
              error_message:
                err instanceof Error
                  ? err.message
                  : t("settings.import_failed"),
            });

          try {
            await (keepalive ? keepalive.run(mark_failed) : mark_failed());
          } catch (error) {
            if (import.meta.env.DEV) console.error(error);
          }
        }
        set_error(
          interrupted
            ? t("settings.import_interrupted_error")
            : user_facing_error(err, t("settings.import_failed")),
        );
        set_step("upload");
      } finally {
        if (keepalive) await keepalive.stop();
        set_is_processing(false);
      }
    },
    [vault, user, t],
  );

  const handle_file_select = useCallback(
    async (
      input: FileList | File[] | null,
      from_folder = false,
      unreadable: string[] = [],
    ) => {
      if (!input) return;

      let files = Array.from(input);
      const pre_skipped: ImportSkippedEntry[] = unreadable.map((file_name) => ({
        file_name,
        reason: "read_failed",
      }));

      if (from_folder) {
        const split = split_supported_files(files);

        files = split.supported;
        for (const file of split.unsupported) {
          pre_skipped.push({
            file_name: import_display_name(file),
            reason: "unsupported_file",
          });
        }
      }

      if (files.length === 0) {
        if (pre_skipped.length > 0) {
          set_import_result({
            imported: 0,
            duplicates: 0,
            drafts_skipped: 0,
            invalid: 0,
            failed: 0,
            skipped: pre_skipped,
          });
          set_step("complete");
        } else if (from_folder) {
          set_error(t("settings.no_emails_in_file"));
        }

        return;
      }

      set_is_processing(true);
      set_error(null);
      set_progress(null);
      set_parse_warnings([]);
      set_is_cancelling(false);
      cancel_ref.current = false;

      const release_unload_guard = hold_import_unload_guard();

      try {
        const built = await build_import_collection(
          files,
          set_progress,
          () => cancel_ref.current,
        );
        const collection: ImportCollection = {
          ...built,
          skipped: [...pre_skipped, ...built.skipped],
        };

        if (cancel_ref.current) {
          set_is_processing(false);

          return;
        }

        if (
          collection.summaries.length === 0 &&
          collection.skipped.length > 0 &&
          files.length + pre_skipped.length > 1
        ) {
          set_import_result({
            imported: 0,
            duplicates: 0,
            drafts_skipped: 0,
            invalid: 0,
            failed: 0,
            skipped: collection.skipped,
          });
          set_progress(null);
          set_is_processing(false);
          set_step("complete");

          return;
        }

        if (collection.summaries.length === 0) {
          const error_message =
            collection.errors.length > 0
              ? collection.errors[0]
              : t("settings.no_emails_in_file");

          throw new Error(error_message);
        }

        if (collection.warnings.length > 0) {
          set_parse_warnings(collection.warnings);
        }

        const effective_source: ImportSource =
          active_provider === "mbox"
            ? derive_manual_import_source(files)
            : active_provider;

        if (cancel_ref.current) {
          set_is_processing(false);

          return;
        }

        const summary = summarize_import_placement(collection.summaries);
        const attachment_messages = count_attachment_messages(
          collection.summaries,
        );

        if (
          summary.trashed > 0 ||
          should_review_attachments(attachment_messages, plan_code_ref.current)
        ) {
          set_pending_import({
            collection,
            source: effective_source,
            summary,
            attachment_messages,
          });
          set_trash_mode(DEFAULT_IMPORT_TRASH_MODE);
          set_progress(null);
          set_is_processing(false);
          set_step("review");

          return;
        }

        await process_emails(collection, effective_source);
      } catch (err) {
        set_error(
          err instanceof Error
            ? err.message
            : t("settings.failed_to_parse_file"),
        );
        set_is_processing(false);
      } finally {
        release_unload_guard();
      }
    },
    [active_provider, process_emails, t],
  );

  const handle_confirm_review = useCallback(async () => {
    if (!pending_import) return;

    const { collection, source } = pending_import;
    const release_unload_guard = hold_import_unload_guard();

    set_pending_import(null);
    cancel_ref.current = false;
    set_is_cancelling(false);

    try {
      await process_emails(collection, source, trash_mode);
    } finally {
      release_unload_guard();
    }
  }, [pending_import, process_emails, trash_mode]);

  const handle_retry_failed = useCallback(async () => {
    const last = last_import_ref.current;
    const indices = retry_indices_ref.current;

    if (!last || indices.size === 0) return;

    const release_unload_guard = hold_import_unload_guard();

    cancel_ref.current = false;
    set_is_cancelling(false);
    set_import_result(null);

    try {
      await process_emails(
        last.collection,
        last.source,
        last.trash_mode,
        new Set(indices),
      );
    } finally {
      release_unload_guard();
    }
  }, [process_emails]);

  const handle_download_report = useCallback(() => {
    const entries = import_result?.skipped ?? [];

    if (entries.length === 0) return;

    const csv = build_import_report_csv(entries, {
      file: t("settings.import_report_file"),
      message: t("settings.import_report_message"),
      reason: t("settings.import_report_reason"),
      reason_text: (reason) => t(IMPORT_SKIP_REASON_KEYS[reason]),
    });

    trigger_download(
      new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
      IMPORT_REPORT_FILE_NAME,
    );
  }, [import_result, t]);

  const handle_back_from_review = useCallback(() => {
    set_pending_import(null);
    set_trash_mode(DEFAULT_IMPORT_TRASH_MODE);
    set_step("upload");
  }, []);

  const handle_drag_over = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (!is_processing) set_is_dragging(true);
    },
    [is_processing],
  );

  const handle_drag_leave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    // Only clear the highlight when leaving the drop zone entirely, not when
    // the cursor moves over a child element (which would otherwise flicker).
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      set_is_dragging(false);
    }
  }, []);

  const handle_drop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      set_is_dragging(false);
      if (is_processing) return;

      const data_transfer = e.dataTransfer;
      const dropped_files = Array.from(data_transfer.files ?? []);

      collect_files_from_data_transfer(data_transfer)
        .then(({ files, from_directory, unreadable }) =>
          handle_file_select(files, from_directory, unreadable),
        )
        .catch(() => handle_file_select(dropped_files));
    },
    [handle_file_select, is_processing],
  );

  const handle_file_input_change = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handle_file_select(e.target.files);
      e.target.value = "";
    },
    [handle_file_select],
  );

  const handle_folder_input_change = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handle_file_select(e.target.files, true);
      e.target.value = "";
    },
    [handle_file_select],
  );

  const open_picker = useCallback(
    (target: React.RefObject<HTMLInputElement>) => {
      if (is_processing) return;
      if (picker_open_ref.current) return;
      picker_open_ref.current = true;
      window.setTimeout(() => {
        picker_open_ref.current = false;
      }, PICKER_REOPEN_DELAY_MS);
      target.current?.click();
    },
    [is_processing],
  );

  const handle_browse_click = useCallback(() => {
    open_picker(file_input_ref);
  }, [open_picker]);

  const handle_browse_folder_click = useCallback(() => {
    open_picker(folder_input_ref);
  }, [open_picker]);

  const trash_mode_options: Array<{
    mode: ImportTrashMode;
    label: string;
    hint: string;
  }> = [
    {
      mode: "archive",
      label: t("settings.import_trash_mode_archive"),
      hint: t("settings.import_trash_mode_archive_hint"),
    },
    {
      mode: "trash",
      label: t("settings.import_trash_mode_trash"),
      hint: t("settings.import_trash_mode_trash_hint"),
    },
    {
      mode: "skip",
      label: t("settings.import_trash_mode_skip"),
      hint: t("settings.import_trash_mode_skip_hint"),
    },
  ];

  const render_review = (
    summary: ImportPlacementSummary,
    attachment_messages: number,
  ) => (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-sm font-medium text-txt-primary">
          {t("settings.import_review_ready", { count: summary.total })}
        </p>
        {summary.trashed > 0 && (
          <p className="text-[13px] leading-relaxed text-txt-secondary">
            {t("settings.import_review_trash_found", {
              count: summary.trashed,
            })}
          </p>
        )}
      </div>

      {summary.trashed > 0 && (
        <Island
          divided
          aria-label={t("settings.import_review_trash_label")}
          className="overflow-hidden"
          role="radiogroup"
        >
          {trash_mode_options.map((option) => (
            <IslandRow
              key={option.mode}
              aria-checked={trash_mode === option.mode}
              description={option.hint}
              label={option.label}
              on_press={() => set_trash_mode(option.mode)}
              role="radio"
              trailing={
                <span aria-hidden="true" className="pointer-events-none flex">
                  <Radio
                    readOnly
                    checked={trash_mode === option.mode}
                    tabIndex={-1}
                  />
                </span>
              }
            />
          ))}
        </Island>
      )}

      {should_review_attachments(attachment_messages, plan_code) && (
        <div className="flex flex-col items-start gap-2">
          <p className="flex items-start gap-2 text-xs leading-relaxed text-amber-500">
            <InformationCircleIcon
              aria-hidden="true"
              className="w-4 h-4 mt-px flex-shrink-0"
            />
            <span>
              {t("settings.import_review_attachments_free", {
                count: attachment_messages,
              })}
            </span>
          </p>
          <UpgradeBtn
            size="sm"
            onClick={() => {
              handle_close();
              show_upgrade_plans();
            }}
          >
            {t("common.upgrade")}
          </UpgradeBtn>
        </div>
      )}

      {summary.spam > 0 && (
        <p className="flex items-start gap-2 text-xs leading-relaxed text-txt-muted">
          <InformationCircleIcon
            aria-hidden="true"
            className="w-4 h-4 mt-px flex-shrink-0"
          />
          <span>
            {t("settings.import_review_spam_note", { count: summary.spam })}
          </span>
        </p>
      )}

      <div className="flex justify-end gap-2">
        <Button size="md" variant="outline" onClick={handle_back_from_review}>
          {t("common.back")}
        </Button>
        <Button size="md" variant="depth" onClick={handle_confirm_review}>
          {t("settings.import_review_start")}
        </Button>
      </div>
    </div>
  );

  const render_step_content = () => {
    switch (step) {
      case "upload":
        return (
          <div className="space-y-4">
            <div
              aria-disabled={is_processing}
              className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors outline-none ${
                is_processing
                  ? "cursor-default bg-surf-secondary border-edge-secondary opacity-70"
                  : is_dragging
                    ? "cursor-pointer bg-surf-tertiary border-brand"
                    : "cursor-pointer bg-surf-secondary border-edge-secondary hover:border-brand/60 hover:bg-surf-tertiary/40 focus-visible:border-brand"
              }`}
              role="button"
              tabIndex={is_processing ? -1 : 0}
              onClick={handle_browse_click}
              onDragLeave={handle_drag_leave}
              onDragOver={handle_drag_over}
              onDrop={handle_drop}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handle_browse_click();
                }
              }}
            >
              <input
                ref={file_input_ref}
                multiple
                accept=".mbox,.mbx,.eml,.emlx,.csv,.tsv,.pst,.ost,.txt,.json"
                className="hidden"
                type="file"
                onChange={handle_file_input_change}
              />

              <input
                ref={folder_input_ref}
                multiple
                className="hidden"
                type="file"
                {...({ webkitdirectory: "", directory: "" } as Record<
                  string,
                  string
                >)}
                onChange={handle_folder_input_change}
              />

              <DocumentArrowUpIcon className="w-12 h-12 mx-auto mb-3 text-txt-muted" />

              <p className="text-sm mb-2 text-txt-primary">
                {is_dragging
                  ? t("settings.drop_files_here")
                  : t("settings.drag_drop_files")}
              </p>
              <p className="text-xs mb-4 text-txt-muted">
                {t("settings.supported_import_formats")}
              </p>

              <div className="flex items-center justify-center gap-2">
                <Button
                  disabled={is_processing}
                  size="md"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    handle_browse_click();
                  }}
                >
                  {t("settings.browse_files")}
                  {is_processing && <ButtonSpinner />}
                </Button>

                <Button
                  disabled={is_processing}
                  size="md"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    handle_browse_folder_click();
                  }}
                >
                  {t("settings.browse_folder")}
                </Button>
              </div>
            </div>

            {!is_processing && (
              <p className="flex items-start gap-2 text-xs leading-relaxed text-txt-muted">
                <InformationCircleIcon
                  aria-hidden="true"
                  className="w-4 h-4 mt-px flex-shrink-0"
                />
                <span>{t("settings.import_file_attachments_note")}</span>
              </p>
            )}

            {is_processing && progress && (
              <div className="space-y-1.5">
                <p className="text-xs text-center text-txt-muted">
                  {t("settings.emails_of_total", {
                    current: progress.current,
                    total: progress.total,
                  })}
                </p>
                <div className="w-full h-1.5 rounded-full overflow-hidden bg-surf-tertiary">
                  <div
                    className="h-full rounded-full bg-brand transition-all duration-300"
                    style={{ width: `${progress.percentage}%` }}
                  />
                </div>
              </div>
            )}

            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}
          </div>
        );

      case "review":
        return pending_import
          ? render_review(
              pending_import.summary,
              pending_import.attachment_messages,
            )
          : null;

      case "progress":
        return (
          <div className="py-8 text-center">
            <Spinner className="w-12 h-12 mx-auto mb-4 text-brand" size="lg" />
            <p className="text-sm mb-2 text-txt-primary">
              {t("settings.importing_emails_progress")}
            </p>
            {folder_prep_status && (
              <p className="text-xs mb-2 text-txt-muted">
                {t("settings.import_folder_prep_status", {
                  done: folder_prep_status.new_labels,
                  total: folder_prep_status.folder_count,
                })}
              </p>
            )}
            {progress && (
              <>
                <p className="text-xs mb-3 text-txt-muted">
                  {t("settings.emails_of_total", {
                    current: progress.current,
                    total: progress.total,
                  })}
                </p>
                <div className="w-full h-2 rounded-full overflow-hidden bg-surf-tertiary">
                  <div
                    className="h-full rounded-full transition-all duration-300 bg-brand"
                    style={{
                      width: `${progress.percentage}%`,
                    }}
                  />
                </div>
              </>
            )}
            <Button
              className="mt-4"
              disabled={is_cancelling}
              size="md"
              variant="outline"
              onClick={handle_cancel}
            >
              {is_cancelling ? (
                <>
                  {t("settings.cancelling")}
                  <ButtonSpinner />
                </>
              ) : (
                t("settings.cancel_import")
              )}
            </Button>
          </div>
        );

      case "complete":
        return (
          <div className="py-8 text-center">
            <CheckCircleIcon
              className="w-16 h-16 mx-auto mb-4"
              style={{ color: "var(--color-success)" }}
            />
            <h3 className="text-lg font-semibold mb-2 text-txt-primary">
              {t("common.import_complete")}
            </h3>
            {import_result && (
              <div className="space-y-1">
                <p className="text-sm text-txt-secondary">
                  {t("settings.emails_imported_count", {
                    count: import_result.imported,
                  })}
                </p>
                {(import_result.attachments_filled ?? 0) > 0 && (
                  <p className="text-xs text-txt-muted">
                    {t("settings.import_attachments_filled", {
                      count: import_result.attachments_filled ?? 0,
                    })}
                  </p>
                )}
                {import_result.duplicates > 0 && (
                  <p className="text-xs text-txt-muted">
                    {t("settings.duplicates_skipped", {
                      count: import_result.duplicates,
                    })}
                  </p>
                )}
                {import_result.drafts_skipped > 0 && (
                  <p className="text-xs text-txt-muted">
                    {t("settings.import_drafts_chats_skipped", {
                      count: import_result.drafts_skipped,
                    })}
                  </p>
                )}
                {import_result.invalid > 0 && (
                  <p className="text-xs text-txt-muted">
                    {t("settings.import_invalid_skipped", {
                      count: import_result.invalid,
                    })}
                  </p>
                )}
                {(import_result.trash_count ?? 0) > 0 && (
                  <p className="text-xs text-txt-muted">
                    {t(
                      import_result.trash_mode === "skip"
                        ? "settings.import_trash_skipped"
                        : import_result.trash_mode === "trash"
                          ? "settings.import_trash_kept"
                          : "settings.import_trash_archived",
                      { count: import_result.trash_count ?? 0 },
                    )}
                  </p>
                )}
                {(import_result.too_large ?? 0) > 0 && (
                  <p className="text-xs text-red-500">
                    {t("settings.import_too_large_skipped", {
                      count: import_result.too_large ?? 0,
                      limit: size_limit_mb(MAX_SINGLE_EMAIL_SIZE),
                    })}
                  </p>
                )}
                {import_result.failed > 0 && (
                  <p className="text-xs text-red-500">
                    {t("settings.n_failed_count", {
                      count: import_result.failed,
                    })}
                  </p>
                )}
                {(import_result.failure_reasons ?? []).map((reason) => (
                  <p key={reason.cause} className="text-xs text-txt-muted">
                    {t(IMPORT_FAILURE_LABEL_KEYS[reason.cause], {
                      count: reason.count,
                    })}
                  </p>
                ))}
                {(import_result.retry_count ?? 0) > 0 && (
                  <button
                    className="text-xs font-medium text-brand hover:underline"
                    type="button"
                    onClick={handle_retry_failed}
                  >
                    {t("settings.import_retry_failed")}
                  </button>
                )}
                {(import_result.folders_skipped ?? 0) > 0 && (
                  <p className="text-xs text-amber-500">
                    {t("settings.import_folders_skipped", {
                      count: import_result.folders_skipped ?? 0,
                    })}
                  </p>
                )}
                {(import_result.labels_created ?? 0) > 0 && (
                  <p className="text-xs text-txt-muted">
                    {t("settings.import_labels_created", {
                      count: import_result.labels_created ?? 0,
                    })}
                  </p>
                )}
                {(import_result.labels_skipped ?? 0) > 0 && (
                  <p className="text-xs text-amber-500">
                    {t("settings.import_labels_skipped", {
                      count: import_result.labels_skipped ?? 0,
                    })}
                  </p>
                )}
                {import_result.attachment_daily_limit && (
                  <p className="text-xs text-amber-500">
                    {t("settings.import_attachment_daily_limit")}
                  </p>
                )}
                {import_result.attachment_notice === "import_again" && (
                  <p className="text-xs text-amber-500">
                    {t("settings.import_attachments_skipped_retry", {
                      count: import_result.attachments_skipped ?? 0,
                    })}
                  </p>
                )}
                {import_result.attachment_notice === "upgrade" && (
                  <div className="mt-3 flex flex-col items-center gap-2">
                    <p className="text-xs text-amber-500">
                      {t("settings.import_attachments_skipped_free", {
                        count: import_result.attachments_skipped ?? 0,
                      })}
                    </p>
                    {!import_result.quota_exceeded && (
                      <UpgradeBtn
                        size="sm"
                        onClick={() => {
                          handle_close();
                          show_upgrade_plans();
                        }}
                      >
                        {t("common.upgrade")}
                      </UpgradeBtn>
                    )}
                  </div>
                )}
                {import_result.quota_exceeded && (
                  <div className="mt-3 flex flex-col items-center gap-2">
                    <p className="text-xs text-amber-500">
                      {t("settings.storage_quota_reached")}
                    </p>
                    <UpgradeBtn
                      size="sm"
                      onClick={() => {
                        handle_close();
                        show_storage_full_upgrade({});
                      }}
                    >
                      {t("common.upgrade")}
                    </UpgradeBtn>
                  </div>
                )}
                {import_result.imported > 0 && (
                  <p className="text-xs text-txt-muted mt-2">
                    {t("settings.import_folder_hint")}
                  </p>
                )}
                {(import_result.skipped ?? []).length > 0 && (
                  <div className="mt-3 text-start">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-txt-primary">
                        {t("settings.import_skipped_list_title", {
                          count: import_result.skipped?.length ?? 0,
                        })}
                      </p>
                      <button
                        className="text-xs font-medium text-brand hover:underline"
                        type="button"
                        onClick={handle_download_report}
                      >
                        {t("settings.import_download_report")}
                      </button>
                    </div>
                    <ul className="max-h-48 overflow-y-auto rounded-md bg-surf-tertiary p-2 space-y-1">
                      {(import_result.skipped ?? []).map((entry, i) => (
                        <li key={i} className="text-xs">
                          <p className="truncate text-txt-secondary">
                            {entry.file_name}
                            {entry.message_number !== undefined &&
                              ` (${t("settings.import_report_message_number", {
                                number: entry.message_number,
                              })})`}
                          </p>
                          <p className="text-txt-muted">
                            {t(IMPORT_SKIP_REASON_KEYS[entry.reason])}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {parse_warnings.length > 0 && (
                  <div className="mt-3 text-start max-h-24 overflow-y-auto rounded-md bg-surf-tertiary p-2">
                    {parse_warnings.map((w, i) => (
                      <p key={i} className="text-xs text-txt-muted truncate">
                        {w}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
            <Button className="mt-6" variant="depth" onClick={handle_close}>
              {t("common.done")}
            </Button>
          </div>
        );
    }
  };

  return (
    <AnimatePresence onExitComplete={reset_state}>
      {is_open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center"
          role="presentation"
          onClick={(e) => e.target === e.currentTarget && handle_close()}
        >
          <motion.div
            animate={{ opacity: 1 }}
            aria-hidden="true"
            className="absolute inset-0"
            exit={{ opacity: 0 }}
            initial={reduce_motion ? false : { opacity: 0 }}
            style={{ backgroundColor: "var(--modal-overlay)" }}
            transition={{ duration: reduce_motion ? 0 : 0.2 }}
            onClick={handle_close}
          />
          <motion.div
            ref={dialog_ref}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            aria-labelledby={title_id}
            aria-modal="true"
            className="relative w-full max-w-md overflow-hidden rounded-[var(--aster-radius-floating)] bg-[var(--aster-floating-bg,var(--modal-bg))] shadow-[var(--aster-floating-shadow)] outline-none"
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            initial={reduce_motion ? false : { opacity: 0, scale: 0.97, y: 4 }}
            role="dialog"
            tabIndex={-1}
            transition={{
              duration: reduce_motion ? 0 : 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 pt-5 pb-4">
              <h2
                className="text-[16px] font-semibold text-txt-primary"
                id={title_id}
              >
                {t("settings.import_emails_title")}
              </h2>
              {step !== "progress" && (
                <button
                  aria-label={t("common.close")}
                  className="p-1 rounded-[var(--aster-radius-control)] transition-colors hover:bg-[var(--aster-island-hover)]"
                  type="button"
                  onClick={handle_close}
                >
                  <XMarkIcon className="w-5 h-5 text-txt-muted" />
                </button>
              )}
            </div>

            <div className="px-6 pb-6">{render_step_content()}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

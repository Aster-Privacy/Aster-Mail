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

import type { DecryptedEnvelope, MailItemMetadata } from "@/types/email";

import {
  ENVELOPE_FETCH_CHUNK,
  ENVELOPE_PAGE_LIMIT,
  INDEX_CHECKPOINT_MS,
  INDEX_FETCH_RETRY_DELAYS_MS,
  INDEX_ITEM_DEADLINE_MS,
  INDEX_PAGE_LIMIT,
  INDEX_DECRYPT_CONCURRENCY,
  INDEX_YIELD_MS,
  MAX_RAM_INDEX_ITEMS,
} from "./constants";
import { admit_sender_lookup } from "./sender_lookup_budget";
import {
  decrypt_envelope_for_search,
  reset_legacy_migration_state,
} from "./envelope";
import { build_generation } from "./index_cache";
import {
  create_index_pacer,
  index_input_max_wait_ms,
  pause_for_index_work,
  wait_for_input_idle,
} from "./index_pacing";
import {
  build_search_haystack,
  envelope_attachments,
  searchable_body_source,
} from "./matching";
import { report_indexing_counts } from "./progress";
import { CachedIndex, DecryptedIndexEntry } from "./types";

import {
  list_encrypted_mail_items,
  list_mail_items,
  type MailItem,
} from "@/services/api/mail";
import {
  decrypt_mail_metadata,
  extract_metadata_from_server,
} from "@/services/crypto/mail_metadata";
import { filter_locked_mail_items } from "@/services/locked_folders";
import { html_to_preview_text } from "@/lib/html_text";
import { yield_to_next_paint } from "@/lib/scheduling";
import { create_work_slicer } from "@/lib/work_slicer";
import { create_background_slicer } from "@/lib/background_yield";
import {
  decrypt_body_text_with_bundle,
  is_ratchet_envelope,
} from "@/utils/email_crypto";
import {
  is_pending_decrypt_body,
  is_unreadable_body,
} from "@/utils/undecryptable_body";
import { capture_session_owner } from "@/services/crypto/ratchet_session_owner";
import { settle_bundle_subject } from "@/services/crypto/sealed_message_fields";
import { is_expired_mail } from "@/services/search/index_removals";
import {
  bound_index_body,
  is_purged_id,
  note_indexed_arrivals,
  purged_since,
  scope_purge_mark,
  MAX_INDEX_BODY_CHARS,
  metadata_fingerprint,
  slim_envelope_for_index,
  trim_item_for_index,
  type SnapshotWriter,
} from "@/services/search_index_store";
import { is_index_download_paused } from "@/services/search/index_download_control";
import { wait_for_background_window } from "@/services/api/client/request_governor";
import { add_vocabulary_entry } from "@/services/search/vocabulary";
import { build_body_terms } from "@/services/search_body_terms";

function attachment_names(envelope: DecryptedEnvelope): string[] {
  const names: string[] = [];

  for (const attachment of envelope_attachments(envelope) ?? []) {
    if (attachment.filename) names.push(attachment.filename);
  }

  return names;
}

function within_deadline<T>(work: Promise<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("search_index_item_timeout")),
      INDEX_ITEM_DEADLINE_MS,
    );

    work.then(resolve, reject).finally(() => clearTimeout(timer));
  });
}

export interface PipelineOptions {
  user_email: string;
  include_body: boolean;
  prior?: Map<string, DecryptedIndexEntry>;
  my_gen: number;
  start_cursor?: string;
  stop_at_ids?: ReadonlySet<string>;
  skip_known?: (id: string) => boolean;
  page_limit?: number;
  max_items: number;
  hot: CachedIndex | null;
  writer: SnapshotWriter | null;
  progress_run?: number;
  pausable?: boolean;
  progress_base?: number;
  checkpoint?: boolean;
  on_page?: () => void;
}

export interface PipelineResult {
  processed: number;
  next_cursor?: string;
  reached_boundary: boolean;
  fresh_count: number;
  paused: boolean;
}

export async function run_index_pipeline(
  options: PipelineOptions,
): Promise<PipelineResult> {
  const { user_email, include_body, prior, my_gen, hot, writer } = options;
  const owner = await capture_session_owner();
  const incremental = !!prior && prior.size > 0;
  const batch_size = include_body ? 8 : INDEX_DECRYPT_CONCURRENCY;
  const page_limit =
    options.page_limit ??
    (incremental ? INDEX_PAGE_LIMIT : ENVELOPE_PAGE_LIMIT);
  let cursor = options.start_cursor;
  let processed = 0;
  let fresh_count = 0;
  let reached_boundary = false;
  let last_checkpoint_at = Date.now();
  const slicer = create_work_slicer(INDEX_YIELD_MS, pause_for_index_work);
  const pacer = create_index_pacer(INDEX_YIELD_MS);
  const background = create_background_slicer(
    INDEX_YIELD_MS,
    index_input_max_wait_ms,
  );

  if (!incremental) reset_legacy_migration_state();

  const cancel = (): never => {
    throw new Error("search_index_cancelled");
  };

  const fail = (error: string): never => {
    throw new Error(`search_fetch_failed:${error}`);
  };

  const base = options.progress_base ?? 0;

  const pause_requested = (): boolean =>
    !!options.pausable && is_index_download_paused();

  const report = (in_batch = 0): void => {
    if (options.progress_run === undefined) return;

    report_indexing_counts(
      options.progress_run,
      base + processed + in_batch,
      0,
    );
  };

  const fetch_with_retry = async <R extends { error?: string }>(
    request: () => Promise<R>,
  ): Promise<R> => {
    let response = await request();

    for (const delay_ms of INDEX_FETCH_RETRY_DELAYS_MS) {
      if (my_gen !== build_generation) cancel();
      if (!response.error) break;

      await new Promise<void>((resolve) => setTimeout(resolve, delay_ms));

      if (my_gen !== build_generation) cancel();

      response = await request();
    }

    return response;
  };

  const is_reusable = (item: MailItem): boolean => {
    const prior_entry = prior?.get(item.id);
    const immutable =
      item.item_type === "received" || item.item_type === "sent";

    return (
      !!prior_entry &&
      !!prior_entry.envelope &&
      !prior_entry.body_deferred &&
      immutable &&
      (prior_entry.has_body || !include_body)
    );
  };

  const fetch_envelopes = async (
    ids: string[],
  ): Promise<Map<string, MailItem>> => {
    const by_id = new Map<string, MailItem>();

    for (let i = 0; i < ids.length; i += ENVELOPE_FETCH_CHUNK) {
      const response = await fetch_with_retry(() =>
        list_mail_items({ ids: ids.slice(i, i + ENVELOPE_FETCH_CHUNK) }),
      );

      if (my_gen !== build_generation) cancel();
      if (response.error) fail(response.error);

      for (const full of response.data?.items ?? []) {
        by_id.set(full.id, full);
      }
    }

    return by_id;
  };

  const index_metadata = async (item: MailItem): Promise<MailItemMetadata> => {
    let decrypted: MailItemMetadata | null = null;

    if (item.encrypted_metadata && item.metadata_nonce) {
      await pacer.checkpoint();
      decrypted = await within_deadline(
        decrypt_mail_metadata(
          item.encrypted_metadata,
          item.metadata_nonce,
          item.metadata_version,
        ),
      );
    }

    return extract_metadata_from_server(decrypted, {
      scheduled_at: item.scheduled_at,
      send_status: item.send_status,
      snoozed_until: item.snoozed_until,
      message_ts: item.message_ts,
      item_type: item.item_type,
      is_read: item.is_read,
      is_starred: item.is_starred,
      is_pinned: item.is_pinned,
      is_trashed: item.is_trashed,
      is_archived: item.is_archived,
      is_spam: item.is_spam,
      has_attachments: item.has_attachments,
      attachment_count: item.attachment_count,
      size_bytes: item.size_bytes,
    });
  };

  const unread_entry = (meta_fp: string): DecryptedIndexEntry => ({
    envelope: null,
    metadata: null,
    search_body_text: "",
    meta_fp,
    has_body: include_body,
    ...(include_body ? { index_terms: [] } : {}),
  });

  const save_checkpoint = async (
    done_items: MailItem[],
    entries: Map<string, DecryptedIndexEntry>,
  ): Promise<void> => {
    if (!options.checkpoint || !writer) return;
    if (Date.now() - last_checkpoint_at < INDEX_CHECKPOINT_MS) return;

    await writer.checkpoint({
      items: done_items.filter((item) => !is_purged_id(item.id)),
      entries,
      include_body,
      is_current: () => my_gen === build_generation,
    });
    last_checkpoint_at = Date.now();
  };

  const decrypt_item = async (
    item: MailItem,
    envelope_by_id: Map<string, MailItem> | null,
  ): Promise<{ id: string; entry: DecryptedIndexEntry; fresh: boolean }> => {
    await pacer.checkpoint();

    const meta_fp = metadata_fingerprint(item);
    const prior_entry = prior?.get(item.id);
    const immutable =
      item.item_type === "received" || item.item_type === "sent";

    if (
      prior_entry &&
      prior_entry.envelope &&
      !prior_entry.body_deferred &&
      immutable &&
      (prior_entry.has_body || !include_body)
    ) {
      if (prior_entry.meta_fp === meta_fp) {
        return { id: item.id, entry: prior_entry, fresh: false };
      }

      const refreshed_metadata = await index_metadata(item);

      return {
        id: item.id,
        entry: { ...prior_entry, metadata: refreshed_metadata, meta_fp },
        fresh: true,
      };
    }

    const source = envelope_by_id
      ? (envelope_by_id.get(item.id) ?? null)
      : item;

    if (!source?.encrypted_envelope) {
      return {
        id: item.id,
        entry: prior_entry ?? unread_entry(meta_fp),
        fresh: false,
      };
    }

    const envelope = await within_deadline(
      decrypt_envelope_for_search(
        source.encrypted_envelope,
        source.envelope_nonce,
        item.id,
        item.item_type,
      ),
    );

    let body_deferred = false;

    if (envelope?.body_text) {
      if (
        is_ratchet_envelope(envelope.body_text) &&
        !admit_sender_lookup(envelope.from?.email || "")
      ) {
        body_deferred = true;
        envelope.body_text = "";
      } else if (
        include_body ||
        !envelope.subject ||
        is_ratchet_envelope(envelope.body_text)
      ) {
        const sender_email = envelope.from?.email || "";

        await pacer.checkpoint();

        const bundle = await within_deadline(
          decrypt_body_text_with_bundle(
            envelope.body_text,
            user_email,
            sender_email,
            item.id,
            item.created_at,
            owner,
          ),
        ).catch(() => null);

        if (!bundle || is_pending_decrypt_body(bundle.body)) {
          if (prior_entry?.envelope) {
            return { id: item.id, entry: prior_entry, fresh: false };
          }

          body_deferred = true;
          envelope.body_text = "";
        } else {
          settle_bundle_subject(envelope, bundle);

          const unreadable = is_unreadable_body(bundle.body);

          body_deferred = unreadable || !!bundle.pgp_undecrypted;
          envelope.body_text = include_body && !unreadable ? bundle.body : "";
        }
      } else {
        envelope.body_text = "";
      }
    }
    if (envelope && !include_body) {
      envelope.body_html = "";
      envelope.html_body = "";
    }

    const metadata = await index_metadata(item);

    return slicer.run(() => {
      const stripped_body = envelope
        ? html_to_preview_text(
            searchable_body_source(envelope),
            MAX_INDEX_BODY_CHARS,
          )
        : "";
      const bounded_body = bound_index_body(stripped_body);
      const term_source =
        stripped_body.length > MAX_INDEX_BODY_CHARS
          ? stripped_body.slice(0, MAX_INDEX_BODY_CHARS)
          : stripped_body;
      const index_terms =
        !include_body || body_deferred
          ? undefined
          : envelope
            ? build_body_terms(term_source, attachment_names(envelope))
            : [];

      if (envelope) {
        envelope.body_text = bounded_body.preview_text;
      }

      return {
        id: item.id,
        entry: {
          envelope: envelope ? slim_envelope_for_index(envelope) : null,
          metadata,
          search_body_text: bounded_body.search_text,
          meta_fp,
          has_body: include_body && !body_deferred,
          ...(body_deferred ? { body_deferred } : {}),
          haystack: envelope ? build_search_haystack(envelope) : undefined,
          ...(index_terms ? { index_terms } : {}),
        },
        fresh: envelope !== null,
      };
    });
  };

  const pause_between_batches = async (): Promise<void> => {
    if (include_body) await yield_to_next_paint();
    if (background.should_yield()) await background.yield();
    await wait_for_input_idle();
  };

  const decrypt_page = async (
    page_items: MailItem[],
    envelope_by_id: Map<string, MailItem> | null,
  ): Promise<Map<string, DecryptedIndexEntry>> => {
    const page_entries = new Map<string, DecryptedIndexEntry>();

    for (let i = 0; i < page_items.length; i += batch_size) {
      const batch = page_items.slice(i, i + batch_size);

      let settled = 0;
      const results = await Promise.allSettled(
        batch.map((item) =>
          decrypt_item(item, envelope_by_id).finally(() => {
            settled++;
            if (my_gen === build_generation) report(settled);
          }),
        ),
      );

      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          if (result.value.fresh) fresh_count++;
          page_entries.set(result.value.id, result.value.entry);
          add_vocabulary_entry(
            result.value.entry.envelope,
            result.value.entry.search_body_text,
          );

          return;
        }

        const item = batch[index];

        page_entries.set(
          item.id,
          prior?.get(item.id) ?? unread_entry(metadata_fingerprint(item)),
        );
      });

      if (my_gen !== build_generation) cancel();

      processed += batch.length;
      report();
      await save_checkpoint(
        page_items.slice(0, i + batch.length),
        page_entries,
      );

      await pause_between_batches();

      if (my_gen !== build_generation) cancel();
    }

    return page_entries;
  };

  do {
    await wait_for_background_window();

    if (pause_requested()) {
      return {
        processed,
        next_cursor: cursor,
        reached_boundary,
        fresh_count,
        paused: true,
      };
    }

    const purge_mark = scope_purge_mark();
    const response = await fetch_with_retry(() =>
      list_encrypted_mail_items({
        cursor,
        limit: Math.min(page_limit, options.max_items - processed),
        include_envelope: incremental ? false : undefined,
      }),
    );

    if (my_gen !== build_generation) cancel();
    if (response.error) fail(response.error);
    if (!response.data?.items?.length) {
      cursor = undefined;
      break;
    }

    cursor = response.data.next_cursor;

    let page_items = response.data.items;

    const stop_ids = options.stop_at_ids;

    if (stop_ids && stop_ids.size > 0) {
      const boundary = page_items.findIndex((item) => stop_ids.has(item.id));

      if (boundary >= 0) {
        page_items = page_items.slice(0, boundary);
        reached_boundary = true;
      }
    }

    const { skip_known } = options;

    if (skip_known) {
      const unknown = page_items.filter((item) => !skip_known(item.id));

      if (unknown.length < page_items.length) reached_boundary = true;
      page_items = unknown;
    }

    page_items = filter_locked_mail_items(page_items).filter(
      (item) => !is_purged_id(item.id) && !is_expired_mail(item),
    );

    const envelope_by_id = incremental
      ? await fetch_envelopes(
          page_items.filter((item) => !is_reusable(item)).map((it) => it.id),
        )
      : null;

    const page_entries = await decrypt_page(page_items, envelope_by_id);

    page_items = page_items.filter(
      (item) => !is_purged_id(item.id) && !purged_since(item, purge_mark),
    );
    note_indexed_arrivals(page_items.map((item) => item.id));

    if (hot) {
      for (const item of page_items) {
        if (hot.items.length >= MAX_RAM_INDEX_ITEMS) break;

        const entry = page_entries.get(item.id);

        if (!entry) continue;

        hot.items.push(trim_item_for_index(item));
        hot.decrypted.set(item.id, entry);
      }
    }

    if (writer) {
      await wait_for_input_idle();
      await writer.add_page(page_items, page_entries);
    }

    page_entries.clear();
    options.on_page?.();

    if (!hot && writer?.storage_exhausted()) break;
  } while (cursor && !reached_boundary && processed < options.max_items);

  if (my_gen !== build_generation) cancel();

  return {
    processed,
    next_cursor: reached_boundary ? undefined : cursor,
    reached_boundary,
    fresh_count,
    paused: false,
  };
}

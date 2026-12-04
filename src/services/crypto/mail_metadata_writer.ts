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
import type { MailItemMetadata } from "@/types/email";

import {
  blob_only_update_fields,
  create_default_metadata,
  decrypt_mail_metadata,
  encrypt_mail_metadata,
  type MetadataUpdateOptions,
  type MetadataUpdateResult,
  type MetadataWriteResult,
} from "./mail_metadata_core";

import {
  ack_flag_intents,
  clear_flag_intents,
  is_read_ticket_current,
  note_flag_intents,
  peek_read_ticket,
  pick_flag_intents,
} from "@/services/read_intent";
import { with_rate_limit_retry } from "@/services/api/rate_limit_retry";

type UpdateResult = MetadataWriteResult;

function sync_index_pins(ids: string[], is_pinned: boolean | undefined): void {
  if (is_pinned === undefined || ids.length === 0) return;

  void import("@/services/category_index")
    .then((index) => index.set_ids_pinned(ids, is_pinned))
    .catch(() => undefined);
}

const in_flight_requests = new Map<string, Promise<UpdateResult>>();
const item_chains = new Map<string, Promise<UpdateResult>>();
const recently_completed = new Map<
  string,
  { result: UpdateResult; timestamp: number }
>();
const last_written_by_item = new Map<
  string,
  { version: number; encrypted: MetadataUpdateResult; timestamp: number }
>();
const last_issued_key_by_item = new Map<string, string>();
const DEDUP_WINDOW_MS = 2000;
const LAST_WRITTEN_TTL_MS = 60000;

function create_dedup_key(
  item_id: string,
  updates: Partial<MailItemMetadata>,
): string {
  const sorted_keys = Object.keys(updates).sort();
  const values = sorted_keys.map(
    (k) => `${k}:${updates[k as keyof MailItemMetadata]}`,
  );

  return `${item_id}|${values.join(",")}`;
}

function cleanup_completed_cache(): void {
  const now = Date.now();

  for (const [key, entry] of recently_completed) {
    if (now - entry.timestamp > DEDUP_WINDOW_MS) {
      recently_completed.delete(key);
    }
  }

  for (const [key, entry] of last_written_by_item) {
    if (now - entry.timestamp > LAST_WRITTEN_TTL_MS) {
      last_written_by_item.delete(key);
    }
  }
}

function get_last_written(
  item_id: string,
): { version: number; encrypted: MetadataUpdateResult } | null {
  const entry = last_written_by_item.get(item_id);

  if (!entry) {
    return null;
  }

  if (Date.now() - entry.timestamp > LAST_WRITTEN_TTL_MS) {
    last_written_by_item.delete(item_id);

    return null;
  }

  return entry;
}

function record_bulk_writes(
  items: Array<{ id: string; metadata_version?: number }>,
  succeeded_ids: string[],
  encrypted_by_id: Map<string, MetadataUpdateResult>,
): void {
  const succeeded = new Set(succeeded_ids);
  const now = Date.now();

  for (const item of items) {
    if (!succeeded.has(item.id)) continue;
    const item_prefix = `${item.id}|`;

    for (const key of recently_completed.keys()) {
      if (key.startsWith(item_prefix)) recently_completed.delete(key);
    }
    last_issued_key_by_item.delete(item.id);

    const encrypted = encrypted_by_id.get(item.id);

    if (!encrypted) continue;
    const previous_version = get_last_written(item.id)?.version ?? 0;

    last_written_by_item.set(item.id, {
      version: Math.max(previous_version, item.metadata_version ?? 0) + 1,
      encrypted,
      timestamp: now,
    });
  }
}

export async function update_item_metadata(
  item_id: string,
  current: MetadataUpdateOptions,
  updates: Partial<MailItemMetadata>,
  options?: { force?: boolean },
): Promise<UpdateResult> {
  const dedup_key = create_dedup_key(item_id, updates);
  const intent = pick_flag_intents(updates);
  const read_ticket =
    intent.is_read !== undefined ? peek_read_ticket(item_id) : null;
  const ticket_current = (): boolean =>
    read_ticket === null || is_read_ticket_current(item_id, read_ticket);
  const repeats_last_write =
    !options?.force && last_issued_key_by_item.get(item_id) === dedup_key;

  note_flag_intents([item_id], intent);
  last_issued_key_by_item.delete(item_id);
  last_issued_key_by_item.set(item_id, dedup_key);
  while (last_issued_key_by_item.size > 2000) {
    const oldest = last_issued_key_by_item.keys().next().value;

    if (oldest === undefined) break;
    last_issued_key_by_item.delete(oldest);
  }

  cleanup_completed_cache();

  if (options?.force) {
    recently_completed.delete(dedup_key);
  }

  const cached = repeats_last_write
    ? recently_completed.get(dedup_key)
    : undefined;

  if (cached && cached.result.success) {
    ack_flag_intents([item_id], intent);

    return cached.result;
  }

  const in_flight = repeats_last_write
    ? in_flight_requests.get(dedup_key)
    : undefined;

  if (in_flight) {
    return in_flight;
  }

  const prev_for_item = item_chains.get(item_id);

  const execute = async (): Promise<UpdateResult> => {
    let base: MetadataUpdateOptions = current;

    if (prev_for_item) {
      try {
        const prev = await prev_for_item;

        if (prev.success && prev.encrypted) {
          base = {
            encrypted_metadata: prev.encrypted.encrypted_metadata,
            metadata_nonce: prev.encrypted.metadata_nonce,
            metadata_version: prev.written_version,
          };
        }
      } catch {
        /* previous write failed; fall back to the caller snapshot */
      }
    }

    const last_written = get_last_written(item_id);

    if (last_written && (base.metadata_version ?? 0) < last_written.version) {
      base = {
        encrypted_metadata: last_written.encrypted.encrypted_metadata,
        metadata_nonce: last_written.encrypted.metadata_nonce,
        metadata_version: last_written.version,
      };
    }

    const { patch_mail_item_metadata, get_mail_item } =
      await import("@/services/api/mail");

    if (!base.encrypted_metadata || !base.metadata_nonce) {
      const fetched = await get_mail_item(item_id);

      if (!fetched.data) {
        return { success: false };
      }

      if (fetched.data.encrypted_metadata && fetched.data.metadata_nonce) {
        base = {
          encrypted_metadata: fetched.data.encrypted_metadata,
          metadata_nonce: fetched.data.metadata_nonce,
          metadata_version: fetched.data.metadata_version,
        };
      }
    }

    let current_metadata: MailItemMetadata | null = null;

    if (base.encrypted_metadata && base.metadata_nonce) {
      current_metadata = await decrypt_mail_metadata(
        base.encrypted_metadata,
        base.metadata_nonce,
        base.metadata_version,
      );
    }

    const is_undecryptable =
      !current_metadata && !!base.encrypted_metadata && !!base.metadata_nonce;
    const blob_only_fields = blob_only_update_fields(updates);

    if (is_undecryptable && blob_only_fields.length > 0) {
      return {
        success: false,
        undecryptable: true,
        unapplied_fields: blob_only_fields,
        written_version: base.metadata_version,
      };
    }

    if (!current_metadata) {
      current_metadata = create_default_metadata();
    }

    const previous = {
      category: current_metadata.category,
      category_pinned: current_metadata.category_pinned === true,
    };
    const updated_metadata: MailItemMetadata = {
      ...current_metadata,
      ...updates,
      updated_at: new Date().toISOString(),
    };

    if (updates.is_trashed === true && !updated_metadata.trashed_at) {
      updated_metadata.trashed_at = new Date().toISOString();
    } else if (updates.is_trashed === false) {
      updated_metadata.trashed_at = undefined;
    }

    const encrypted = is_undecryptable
      ? null
      : await encrypt_mail_metadata(updated_metadata);

    if (!encrypted && !is_undecryptable) {
      return { success: false };
    }

    const result = await patch_mail_item_metadata(item_id, {
      ...(encrypted && {
        encrypted_metadata: encrypted.encrypted_metadata,
        metadata_nonce: encrypted.metadata_nonce,
      }),
      ...(updates.is_read !== undefined && {
        is_read: updated_metadata.is_read,
      }),
      ...(updates.is_starred !== undefined && {
        is_starred: updated_metadata.is_starred,
      }),
      ...(updates.is_pinned !== undefined && {
        is_pinned: updated_metadata.is_pinned,
      }),
      ...(updates.is_trashed !== undefined && {
        is_trashed: updated_metadata.is_trashed,
      }),
      ...(updates.is_archived !== undefined && {
        is_archived: updated_metadata.is_archived,
      }),
      ...(updates.is_spam !== undefined && {
        is_spam: updated_metadata.is_spam,
      }),
    });

    return {
      success: !!result.data,
      encrypted: encrypted ?? undefined,
      written_version: encrypted
        ? (base.metadata_version ?? 0) + 1
        : base.metadata_version,
      previous,
    };
  };

  const promise = execute();
  const chained = promise.catch(() => ({ success: false }) as UpdateResult);

  in_flight_requests.set(dedup_key, promise);
  item_chains.set(item_id, chained);

  try {
    const result = await promise;

    if (!result.success && ticket_current()) {
      clear_flag_intents([item_id], intent);
    }

    if (result.success) {
      ack_flag_intents([item_id], intent);
      sync_index_pins([item_id], updates.is_pinned);
      const item_prefix = `${item_id}|`;

      for (const key of recently_completed.keys()) {
        if (key !== dedup_key && key.startsWith(item_prefix)) {
          recently_completed.delete(key);
        }
      }
      recently_completed.set(dedup_key, { result, timestamp: Date.now() });

      if (result.encrypted) {
        last_written_by_item.set(item_id, {
          version: result.written_version ?? 1,
          encrypted: result.encrypted,
          timestamp: Date.now(),
        });
      }
    }

    return result;
  } catch (caught) {
    if (ticket_current()) clear_flag_intents([item_id], intent);
    throw caught;
  } finally {
    if (Object.is(in_flight_requests.get(dedup_key), promise)) {
      in_flight_requests.delete(dedup_key);
    }
    if (item_chains.get(item_id) === chained) {
      item_chains.delete(item_id);
    }
  }
}

const WRITE_CRYPTO_CONCURRENCY = 8;
const BULK_FETCH_CONCURRENCY = 4;

export async function bulk_update_items_metadata(
  items: Array<{
    id: string;
    encrypted_metadata?: string;
    metadata_nonce?: string;
    metadata_version?: number;
  }>,
  updates: Partial<MailItemMetadata>,
  options?: {
    signal?: AbortSignal;
    on_progress?: (completed: number, total: number) => void;
  },
): Promise<{
  success: boolean;
  updated_count: number;
  failed_ids: string[];
  undecryptable_ids: string[];
  encrypted_by_id: Map<
    string,
    { encrypted_metadata: string; metadata_nonce: string }
  >;
}> {
  const intent = pick_flag_intents(updates);

  note_flag_intents(
    items.map((item) => item.id),
    intent,
  );

  const { batched_bulk_patch_metadata } = await import("@/services/api/mail");

  const bulk_items: Array<{
    id: string;
    encrypted_metadata: string;
    metadata_nonce: string;
    is_read?: boolean;
    is_starred?: boolean;
    is_pinned?: boolean;
    is_trashed?: boolean;
    is_archived?: boolean;
    is_spam?: boolean;
  }> = [];
  const flag_only_items: Array<{
    id: string;
    is_read?: boolean;
    is_starred?: boolean;
    is_pinned?: boolean;
    is_trashed?: boolean;
    is_archived?: boolean;
    is_spam?: boolean;
  }> = [];
  const failed_ids: string[] = [];
  const undecryptable_ids: string[] = [];
  const blob_only_fields = blob_only_update_fields(updates);
  const now = new Date().toISOString();

  const prepared: Array<
    | { kind: "failed"; undecryptable: boolean }
    | { kind: "flags"; metadata: MailItemMetadata }
    | {
        kind: "blob";
        metadata: MailItemMetadata;
        encrypted_metadata: string;
        metadata_nonce: string;
      }
  > = new Array(items.length);

  await run_limited(
    items.map((_, index) => index),
    WRITE_CRYPTO_CONCURRENCY,
    async (index) => {
      const item = items[index];

      if (options?.signal?.aborted) {
        prepared[index] = { kind: "failed", undecryptable: false };

        return;
      }

      let current_metadata: MailItemMetadata | null = null;

      if (item.encrypted_metadata && item.metadata_nonce) {
        current_metadata = await decrypt_mail_metadata(
          item.encrypted_metadata,
          item.metadata_nonce,
          item.metadata_version,
        );
      }

      const is_undecryptable =
        !current_metadata && !!item.encrypted_metadata && !!item.metadata_nonce;

      if (is_undecryptable && blob_only_fields.length > 0) {
        prepared[index] = { kind: "failed", undecryptable: true };

        return;
      }

      const updated_metadata: MailItemMetadata = {
        ...(current_metadata ?? create_default_metadata()),
        ...updates,
        updated_at: now,
      };

      if (updates.is_trashed === true && !updated_metadata.trashed_at) {
        updated_metadata.trashed_at = now;
      } else if (updates.is_trashed === false) {
        updated_metadata.trashed_at = undefined;
      }

      if (is_undecryptable) {
        prepared[index] = { kind: "flags", metadata: updated_metadata };

        return;
      }

      const encrypted = await encrypt_mail_metadata(updated_metadata);

      prepared[index] = encrypted
        ? {
            kind: "blob",
            metadata: updated_metadata,
            encrypted_metadata: encrypted.encrypted_metadata,
            metadata_nonce: encrypted.metadata_nonce,
          }
        : { kind: "failed", undecryptable: false };
    },
  );

  items.forEach((item, index) => {
    const outcome = prepared[index] ?? {
      kind: "failed" as const,
      undecryptable: false,
    };

    if (outcome.kind === "failed") {
      failed_ids.push(item.id);
      if (outcome.undecryptable) undecryptable_ids.push(item.id);

      return;
    }

    const updated_metadata = outcome.metadata;
    const flags = {
      ...(updates.is_read !== undefined && {
        is_read: updated_metadata.is_read,
      }),
      ...(updates.is_starred !== undefined && {
        is_starred: updated_metadata.is_starred,
      }),
      ...(updates.is_pinned !== undefined && {
        is_pinned: updated_metadata.is_pinned,
      }),
      ...(updates.is_trashed !== undefined && {
        is_trashed: updated_metadata.is_trashed,
      }),
      ...(updates.is_archived !== undefined && {
        is_archived: updated_metadata.is_archived,
      }),
      ...(updates.is_spam !== undefined && {
        is_spam: updated_metadata.is_spam,
      }),
    };

    if (outcome.kind === "flags") {
      flag_only_items.push({ id: item.id, ...flags });

      return;
    }

    bulk_items.push({
      id: item.id,
      encrypted_metadata: outcome.encrypted_metadata,
      metadata_nonce: outcome.metadata_nonce,
      ...flags,
    });
  });

  const encrypted_by_id = new Map<
    string,
    { encrypted_metadata: string; metadata_nonce: string }
  >();

  for (const item of bulk_items) {
    encrypted_by_id.set(item.id, {
      encrypted_metadata: item.encrypted_metadata,
      metadata_nonce: item.metadata_nonce,
    });
  }

  if (bulk_items.length === 0 && flag_only_items.length === 0) {
    clear_flag_intents([...failed_ids, ...undecryptable_ids], intent);

    return {
      success: false,
      updated_count: 0,
      failed_ids,
      undecryptable_ids,
      encrypted_by_id,
    };
  }

  const result = await batched_bulk_patch_metadata(
    [...bulk_items, ...flag_only_items],
    { signal: options?.signal, on_progress: options?.on_progress },
  );

  failed_ids.push(...result.failed_ids);
  for (const failed_id of result.failed_ids) {
    encrypted_by_id.delete(failed_id);
  }
  clear_flag_intents([...failed_ids, ...undecryptable_ids], intent);
  sync_index_pins(result.succeeded_ids, updates.is_pinned);
  record_bulk_writes(items, result.succeeded_ids, encrypted_by_id);

  return {
    success: failed_ids.length === 0 && !result.was_cancelled,
    updated_count: result.succeeded_ids.length,
    failed_ids,
    undecryptable_ids,
    encrypted_by_id,
  };
}

export async function bulk_update_metadata_by_ids(
  ids: string[],
  updates: Partial<MailItemMetadata>,
): Promise<{
  success: boolean;
  updated_count: number;
  failed_ids: string[];
  undecryptable_ids: string[];
}> {
  if (ids.length === 0) {
    return {
      success: true,
      updated_count: 0,
      failed_ids: [],
      undecryptable_ids: [],
    };
  }

  const intent = pick_flag_intents(updates);

  note_flag_intents(ids, intent);

  const { list_mail_items } = await import("@/services/api/mail");

  const unique_ids = Array.from(new Set(ids));
  const BATCH_FETCH_SIZE = 100;
  const fetched: Array<{
    id: string;
    encrypted_metadata?: string;
    metadata_nonce?: string;
    metadata_version?: number;
  }> = [];
  const failed_fetch: string[] = [];

  const slices: string[][] = [];

  for (let i = 0; i < unique_ids.length; i += BATCH_FETCH_SIZE) {
    slices.push(unique_ids.slice(i, i + BATCH_FETCH_SIZE));
  }

  const responses = new Array<Awaited<ReturnType<typeof list_mail_items>>>(
    slices.length,
  );

  await run_limited(
    slices.map((_, index) => index),
    BULK_FETCH_CONCURRENCY,
    async (index) => {
      responses[index] = await with_rate_limit_retry(() =>
        list_mail_items({ ids: slices[index] }),
      );
    },
  );

  slices.forEach((slice, index) => {
    const response = responses[index];

    if (!response?.data) {
      failed_fetch.push(...slice);

      return;
    }
    const got = new Set<string>();

    for (const item of response.data.items) {
      got.add(item.id);
      fetched.push({
        id: item.id,
        encrypted_metadata: item.encrypted_metadata,
        metadata_nonce: item.metadata_nonce,
        metadata_version: item.metadata_version,
      });
    }
    for (const sid of slice) {
      if (!got.has(sid)) failed_fetch.push(sid);
    }
  });

  if (fetched.length === 0) {
    clear_flag_intents(failed_fetch, intent);

    return {
      success: false,
      updated_count: 0,
      failed_ids: failed_fetch,
      undecryptable_ids: [],
    };
  }

  const result = await bulk_update_items_metadata(fetched, updates);

  clear_flag_intents(failed_fetch, intent);

  return {
    success: result.success && failed_fetch.length === 0,
    updated_count: result.updated_count,
    failed_ids: [...failed_fetch, ...result.failed_ids],
    undecryptable_ids: result.undecryptable_ids,
  };
}

export interface ItemMetadataWrite {
  id: string;
  current: MetadataUpdateOptions;
  updates: Partial<MailItemMetadata>;
}

const WRITE_FETCH_CHUNK = 100;

async function run_limited<T>(
  items: readonly T[],
  limit: number,
  worker: (item: T) => Promise<void>,
): Promise<void> {
  let cursor = 0;
  const next = async (): Promise<void> => {
    while (cursor < items.length) {
      const item = items[cursor];

      cursor += 1;
      await worker(item);
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, next),
  );
}

function forget_single_write_state(item_id: string): void {
  last_issued_key_by_item.delete(item_id);
  const item_prefix = `${item_id}|`;

  for (const key of recently_completed.keys()) {
    if (key.startsWith(item_prefix)) recently_completed.delete(key);
  }
}

async function settled_base(
  item_id: string,
  current: MetadataUpdateOptions,
  pending: Promise<UpdateResult> | undefined,
): Promise<MetadataUpdateOptions> {
  let base = current;

  if (pending) {
    const prev = await pending;

    if (prev.success && prev.encrypted) {
      base = {
        encrypted_metadata: prev.encrypted.encrypted_metadata,
        metadata_nonce: prev.encrypted.metadata_nonce,
        metadata_version: prev.written_version,
      };
    }
  }

  const last_written = get_last_written(item_id);

  if (last_written && (base.metadata_version ?? 0) < last_written.version) {
    base = {
      encrypted_metadata: last_written.encrypted.encrypted_metadata,
      metadata_nonce: last_written.encrypted.metadata_nonce,
      metadata_version: last_written.version,
    };
  }

  return base;
}

export async function write_items_metadata(
  writes: readonly ItemMetadataWrite[],
): Promise<Map<string, UpdateResult>> {
  const results = new Map<string, UpdateResult>();
  const unique = new Map<string, ItemMetadataWrite>();

  for (const write of writes) unique.set(write.id, write);
  if (unique.size === 0) return results;

  cleanup_completed_cache();

  const prior = new Map<string, Promise<UpdateResult> | undefined>();

  for (const id of unique.keys()) {
    prior.set(id, item_chains.get(id));
    forget_single_write_state(id);
  }

  const run = execute_items_write(unique, prior, results);

  for (const id of unique.keys()) {
    const chained = run.then(
      (done) => done.get(id) ?? ({ success: false } as UpdateResult),
      () => ({ success: false }) as UpdateResult,
    );

    item_chains.set(id, chained);
    void chained.then(() => {
      if (item_chains.get(id) === chained) item_chains.delete(id);
    });
  }

  return run;
}

async function execute_items_write(
  unique: Map<string, ItemMetadataWrite>,
  prior: Map<string, Promise<UpdateResult> | undefined>,
  results: Map<string, UpdateResult>,
): Promise<Map<string, UpdateResult>> {
  const { batched_bulk_patch_metadata, list_mail_items } =
    await import("@/services/api/mail");
  const bases = new Map<string, MetadataUpdateOptions>();

  await Promise.all(
    [...unique.values()].map(async (write) => {
      bases.set(
        write.id,
        await settled_base(write.id, write.current, prior.get(write.id)),
      );
    }),
  );

  const missing = [...unique.keys()].filter((id) => {
    const base = bases.get(id);

    return !base?.encrypted_metadata || !base.metadata_nonce;
  });
  const unfetchable = new Set<string>();
  const chunks: string[][] = [];

  for (let i = 0; i < missing.length; i += WRITE_FETCH_CHUNK) {
    chunks.push(missing.slice(i, i + WRITE_FETCH_CHUNK));
  }

  await Promise.all(
    chunks.map(async (chunk) => {
      const response = await with_rate_limit_retry(() =>
        list_mail_items({ ids: chunk }),
      ).catch(() => null);

      if (!response?.data) {
        for (const id of chunk) unfetchable.add(id);

        return;
      }

      const got = new Set<string>();

      for (const item of response.data.items) {
        got.add(item.id);
        if (item.encrypted_metadata && item.metadata_nonce) {
          bases.set(item.id, {
            encrypted_metadata: item.encrypted_metadata,
            metadata_nonce: item.metadata_nonce,
            metadata_version: item.metadata_version,
          });
        }
      }
      for (const id of chunk) {
        if (!got.has(id)) unfetchable.add(id);
      }
    }),
  );

  const prepared = new Map<
    string,
    {
      payload: {
        id: string;
        encrypted_metadata: string;
        metadata_nonce: string;
      };
      result: UpdateResult;
    }
  >();
  const now = new Date().toISOString();

  await run_limited(
    [...unique.values()],
    WRITE_CRYPTO_CONCURRENCY,
    async (write) => {
      if (unfetchable.has(write.id)) {
        results.set(write.id, { success: false });

        return;
      }

      const base = bases.get(write.id) ?? {};
      let current_metadata: MailItemMetadata | null = null;

      if (base.encrypted_metadata && base.metadata_nonce) {
        current_metadata = await decrypt_mail_metadata(
          base.encrypted_metadata,
          base.metadata_nonce,
          base.metadata_version,
        ).catch(() => null);

        if (!current_metadata) {
          results.set(write.id, {
            success: false,
            undecryptable: true,
            unapplied_fields: blob_only_update_fields(write.updates),
            written_version: base.metadata_version,
          });

          return;
        }
      }

      const metadata = current_metadata ?? create_default_metadata();
      const encrypted = await encrypt_mail_metadata({
        ...metadata,
        ...write.updates,
        updated_at: now,
      }).catch(() => null);

      if (!encrypted) {
        results.set(write.id, { success: false });

        return;
      }

      prepared.set(write.id, {
        payload: {
          id: write.id,
          encrypted_metadata: encrypted.encrypted_metadata,
          metadata_nonce: encrypted.metadata_nonce,
        },
        result: {
          success: true,
          encrypted,
          written_version: (base.metadata_version ?? 0) + 1,
          previous: {
            category: metadata.category,
            category_pinned: metadata.category_pinned === true,
          },
        },
      });
    },
  );

  if (prepared.size === 0) return results;

  const outcome = await batched_bulk_patch_metadata(
    [...prepared.values()].map((entry) => entry.payload),
  ).catch(() => null);
  const failed = new Set(
    outcome ? outcome.failed_ids : [...prepared.keys()],
  );
  const written_at = Date.now();

  for (const [id, entry] of prepared) {
    if (failed.has(id)) {
      results.set(id, { success: false });
      continue;
    }
    results.set(id, entry.result);
    if (entry.result.encrypted) {
      last_written_by_item.set(id, {
        version: entry.result.written_version ?? 1,
        encrypted: entry.result.encrypted,
        timestamp: written_at,
      });
    }
  }

  return results;
}

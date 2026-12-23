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
import type { InboxEmail } from "@/types/email";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";

import { use_i18n } from "@/lib/i18n/context";
import { use_attachment_keys_version } from "@/hooks/use_attachment_keys_version";
import { batch_attachment_meta } from "@/services/api/attachments";
import {
  resolve_attachment_meta,
  DEFAULT_ATTACHMENT_CONTENT_TYPE,
} from "@/services/crypto/attachment_crypto";
import {
  has_envelope_attachment_keys,
  listed_attachment_rows,
} from "@/services/crypto/inbound_attachment_keys";
import { is_decrypt_pending } from "@/services/crypto/decrypt_readiness";
import { get_type_label, get_type_color } from "@/lib/attachment_utils";

export interface AttachmentPreviewInfo {
  id: string;
  filename: string;
  content_type: string;
  size_bytes: number;
  type_label: string;
  type_color: string;
  is_inline?: boolean;
}

export interface AttachmentPreviewEntry {
  state: "loading" | "loaded" | "error";
  attachments: AttachmentPreviewInfo[];
  unresolved?: "with_keys" | "without_keys";
}

interface CacheEntry {
  entry: AttachmentPreviewEntry;
  timestamp: number;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_SIZE = 500;

const preview_cache = new Map<string, CacheEntry>();

export function clear_attachment_preview_cache(): void {
  preview_cache.clear();
}

function evict_stale_entries(): void {
  const now = Date.now();

  if (preview_cache.size <= MAX_CACHE_SIZE) return;

  const entries = Array.from(preview_cache.entries());

  entries.sort((a, b) => a[1].timestamp - b[1].timestamp);

  const to_remove = entries.slice(0, entries.length - MAX_CACHE_SIZE);

  for (const [key] of to_remove) {
    preview_cache.delete(key);
  }

  for (const [key, val] of preview_cache) {
    if (now - val.timestamp > CACHE_TTL_MS) {
      preview_cache.delete(key);
    }
  }
}

function build_initial_state(
  ids: string[],
): Map<string, AttachmentPreviewEntry> {
  const map = new Map<string, AttachmentPreviewEntry>();
  const now = Date.now();

  for (const id of ids) {
    const cached = preview_cache.get(id);

    if (cached && now - cached.timestamp < CACHE_TTL_MS) {
      map.set(id, cached.entry);
    }
  }

  return map;
}

const AWAITING_KEYS_ENTRY: AttachmentPreviewEntry = {
  state: "loading",
  attachments: [],
};

function settled_entry(
  mail_id: string,
  entry: AttachmentPreviewEntry | undefined,
  is_row_pending: boolean,
): AttachmentPreviewEntry | undefined {
  if (!entry?.unresolved) return entry;

  const is_awaiting_keys =
    is_row_pending ||
    is_decrypt_pending(mail_id) ||
    (entry.unresolved === "without_keys" &&
      has_envelope_attachment_keys(mail_id));

  return is_awaiting_keys ? AWAITING_KEYS_ENTRY : entry;
}

export function same_preview_entry(
  previous: AttachmentPreviewEntry,
  state: AttachmentPreviewEntry["state"],
  attachments: AttachmentPreviewInfo[],
): boolean {
  if (previous.state !== state) return false;
  if (previous.attachments.length !== attachments.length) return false;

  for (let i = 0; i < attachments.length; i++) {
    const before = previous.attachments[i];
    const next = attachments[i];

    if (
      before.id !== next.id ||
      before.filename !== next.filename ||
      before.content_type !== next.content_type ||
      before.size_bytes !== next.size_bytes ||
      before.type_label !== next.type_label ||
      before.type_color !== next.type_color ||
      before.is_inline !== next.is_inline
    ) {
      return false;
    }
  }

  return true;
}

export function use_attachment_previews(
  emails: InboxEmail[],
  enabled = true,
): Map<string, AttachmentPreviewEntry> {
  const group_map = useMemo(() => {
    const map = new Map<string, string[]>();

    for (const email of emails) {
      const ids =
        email.grouped_email_ids && email.grouped_email_ids.length > 0
          ? email.grouped_email_ids
          : [email.id];

      map.set(email.id, ids);
    }

    return map;
  }, [emails]);

  const all_ids = useMemo(() => {
    const set = new Set<string>();

    for (const ids of group_map.values()) {
      for (const id of ids) {
        set.add(id);
      }
    }

    const arr = Array.from(set);

    arr.sort();

    return arr;
  }, [group_map]);

  const ids_key = useMemo(() => all_ids.join(","), [all_ids]);
  const { t } = use_i18n();
  const attachment_keys_version = use_attachment_keys_version();

  const [raw_previews, set_raw_previews] = useState<
    Map<string, AttachmentPreviewEntry>
  >(() => (enabled ? build_initial_state(all_ids) : new Map()));
  const abort_ref = useRef<AbortController | null>(null);
  const fetching_ref = useRef<Set<string>>(new Set());
  const merged_ref = useRef<Map<string, AttachmentPreviewEntry>>(new Map());

  const fetch_previews = useCallback(
    async (ids_to_fetch: string[]) => {
      if (ids_to_fetch.length === 0) return;

      const controller = new AbortController();

      abort_ref.current = controller;

      try {
        const response = await batch_attachment_meta(ids_to_fetch);

        if (controller.signal.aborted) return;

        if (!response.data) {
          for (const id of ids_to_fetch) {
            fetching_ref.current.delete(id);
          }

          set_raw_previews((prev) => {
            const next = new Map(prev);

            for (const id of ids_to_fetch) {
              next.set(id, { state: "error", attachments: [] });
            }

            return next;
          });

          return;
        }

        const results = new Map<string, AttachmentPreviewEntry>();

        const resolve_row = async (mail_id: string) => {
          const had_keys = has_envelope_attachment_keys(mail_id);
          let is_unresolved = false;
          const items = listed_attachment_rows(
            response.data!.items[mail_id] || [],
            mail_id,
          );

          if (items.length === 0) {
            results.set(mail_id, { state: "loaded", attachments: [] });

            return;
          }

          const attachments: AttachmentPreviewInfo[] = await Promise.all(
            items.map(async (item) => {
              const meta = await resolve_attachment_meta({
                encrypted_meta: item.encrypted_meta,
                meta_nonce: item.meta_nonce,
                mail_item_id: item.mail_item_id,
                seq_num: item.seq_num,
                size_bytes: item.size_bytes,
              });

              if (meta.is_placeholder) is_unresolved = true;

              const filename =
                meta.filename ?? t("common.encrypted_attachment");
              const content_type =
                meta.content_type ?? DEFAULT_ATTACHMENT_CONTENT_TYPE;

              return {
                id: item.id,
                filename,
                content_type,
                size_bytes: meta.size_bytes || item.size_bytes,
                type_label: get_type_label(content_type, filename),
                type_color: get_type_color(content_type),
                is_inline: meta.is_inline === true,
              };
            }),
          );

          results.set(mail_id, {
            state: "loaded",
            attachments,
            unresolved: !is_unresolved
              ? undefined
              : had_keys
                ? "with_keys"
                : "without_keys",
          });
        };

        await Promise.allSettled(ids_to_fetch.map(resolve_row));

        const keyed_since = ids_to_fetch.filter(
          (mail_id) =>
            results.get(mail_id)?.unresolved === "without_keys" &&
            has_envelope_attachment_keys(mail_id),
        );

        await Promise.allSettled(keyed_since.map(resolve_row));

        if (controller.signal.aborted) return;

        const now = Date.now();

        for (const id of ids_to_fetch) {
          fetching_ref.current.delete(id);
        }

        set_raw_previews((prev) => {
          const next = new Map(prev);

          for (const [mail_id, entry] of results) {
            next.set(mail_id, entry);

            if (!entry.unresolved) {
              preview_cache.set(mail_id, { entry, timestamp: now });
            }
          }

          return next;
        });

        evict_stale_entries();
      } catch {
        if (controller.signal.aborted) return;

        for (const id of ids_to_fetch) {
          fetching_ref.current.delete(id);
        }

        set_raw_previews((prev) => {
          const next = new Map(prev);

          for (const id of ids_to_fetch) {
            next.set(id, { state: "error", attachments: [] });
          }

          return next;
        });
      }
    },
    [t],
  );

  useEffect(() => {
    if (!enabled) return;
    const now = Date.now();
    const email_ids = ids_key ? ids_key.split(",") : [];

    const uncached_ids: string[] = [];
    const cached_updates = new Map<string, AttachmentPreviewEntry>();

    for (const id of email_ids) {
      if (fetching_ref.current.has(id)) continue;

      const cached = preview_cache.get(id);

      if (cached && now - cached.timestamp < CACHE_TTL_MS) {
        cached_updates.set(id, cached.entry);
      } else {
        uncached_ids.push(id);
      }
    }

    if (cached_updates.size > 0) {
      set_raw_previews((prev) => {
        const next = new Map(prev);

        for (const [id, entry] of cached_updates) {
          next.set(id, entry);
        }

        return next;
      });
    }

    if (uncached_ids.length > 0) {
      for (const id of uncached_ids) {
        fetching_ref.current.add(id);
      }

      fetch_previews(uncached_ids);
    }
  }, [ids_key, fetch_previews, enabled, attachment_keys_version]);

  useEffect(() => {
    return () => {
      if (abort_ref.current) {
        abort_ref.current.abort();
      }
    };
  }, []);

  const pending_rows = useMemo(
    () =>
      new Set(
        emails.filter((row) => row.is_decrypt_pending).map((row) => row.id),
      ),
    [emails],
  );

  const merged = useMemo(() => {
    const result = new Map<string, AttachmentPreviewEntry>();

    for (const [email_id, member_ids] of group_map) {
      if (member_ids.length <= 1) {
        const entry = settled_entry(
          email_id,
          raw_previews.get(email_id),
          pending_rows.has(email_id),
        );

        if (entry) result.set(email_id, entry);
        continue;
      }

      const all_attachments: AttachmentPreviewInfo[] = [];
      const seen_ids = new Set<string>();
      let any_loading = false;
      let any_loaded = false;

      for (const mid of member_ids) {
        const entry = settled_entry(
          mid,
          raw_previews.get(mid),
          pending_rows.has(mid),
        );

        if (!entry) {
          any_loading = true;
          continue;
        }

        if (entry.state === "loading") any_loading = true;
        if (entry.state === "loaded") any_loaded = true;

        for (const att of entry.attachments) {
          if (!seen_ids.has(att.id)) {
            seen_ids.add(att.id);
            all_attachments.push(att);
          }
        }
      }

      const state =
        any_loaded || all_attachments.length > 0
          ? ("loaded" as const)
          : any_loading
            ? ("loading" as const)
            : ("error" as const);

      const previous = merged_ref.current.get(email_id);

      result.set(
        email_id,
        previous && same_preview_entry(previous, state, all_attachments)
          ? previous
          : { state, attachments: all_attachments },
      );
    }

    merged_ref.current = result;

    return result;
  }, [raw_previews, group_map]);

  return merged;
}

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
import type { EmailCategory } from "@/types/email";
import type { MailItem } from "@/services/api/mail";
import type { CategoryPreview } from "@/lib/category_preview_text";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

import {
  get_entry_preview,
  get_new_head_ids,
  get_index_generation,
  get_preview_version,
  get_version,
  subscribe,
} from "@/services/category_index";
import {
  are_keys_ready,
  on_keys_ready,
} from "@/services/crypto/memory_key_store";
import { list_mail_items } from "@/services/api/mail";
import { filter_locked_mail_items } from "@/services/locked_folders";
import { decrypt_envelope } from "@/hooks/email_list_helpers";
import { build_category_preview } from "@/lib/category_preview_text";
import { get_current_account } from "@/services/account_manager";
import { capture_session_owner } from "@/services/crypto/ratchet_session_owner";
import { is_ratchet_body_text } from "@/services/crypto/ratchet_types";
import { settle_bundle_subject } from "@/services/crypto/sealed_message_fields";
import { decrypt_body_text_with_bundle } from "@/utils/email_crypto";
import { envelope_display_sender } from "@/utils/forwarding_alias";

export type { CategoryPreview };

export {
  titlecase_localpart,
  preview_sender_label,
  domain_brand_label,
} from "@/lib/category_preview_text";

export type CategoryPreviews = Partial<Record<EmailCategory, CategoryPreview>>;

const MAX_PREVIEW_FETCH = 12;
const MAX_CACHE_ENTRIES = 120;
const MAX_ATTEMPTS = 2;

const preview_cache = new Map<string, CategoryPreview>();
const attempts = new Map<string, number>();
const in_flight = new Set<string>();

let cache_generation = -1;

const EMPTY_HEADS: ReadonlyMap<EmailCategory, string[]> = new Map();

function reset_if_stale(): void {
  const generation = get_index_generation();

  if (generation === cache_generation) return;
  cache_generation = generation;
  preview_cache.clear();
  attempts.clear();
  in_flight.clear();
}

export function clear_category_preview_cache(): void {
  cache_generation = -1;
  preview_cache.clear();
  attempts.clear();
  in_flight.clear();
}

function trim_cache(): void {
  while (preview_cache.size > MAX_CACHE_ENTRIES) {
    const oldest = preview_cache.keys().next().value;

    if (!oldest) return;
    preview_cache.delete(oldest);
  }
}

function note_attempt(id: string): void {
  attempts.set(id, (attempts.get(id) ?? 0) + 1);
}

function is_exhausted(id: string): boolean {
  return (attempts.get(id) ?? 0) >= MAX_ATTEMPTS;
}

function resolve_preview(id: string): CategoryPreview | undefined {
  return get_entry_preview(id) ?? preview_cache.get(id);
}

const MAX_HOVER_PREVIEWS = 5;

async function current_user_email(): Promise<string> {
  try {
    return (await get_current_account())?.user.email ?? "";
  } catch {
    return "";
  }
}

async function settled_category_preview(
  item: MailItem,
  owner: string | null,
): Promise<CategoryPreview | null> {
  const envelope = await decrypt_envelope(
    item.encrypted_envelope,
    item.envelope_nonce,
    item.id,
  );

  if (!envelope) return null;

  if (envelope.body_text) {
    const sealed_body = is_ratchet_body_text(envelope.body_text);

    try {
      const bundle = await decrypt_body_text_with_bundle(
        envelope.body_text,
        await current_user_email(),
        envelope.from?.email || "",
        item.id,
        item.created_at,
        owner,
      );

      if (sealed_body && bundle.sealed !== true) return null;
      settle_bundle_subject(envelope, bundle);
    } catch {
      if (sealed_body) return null;
    }
  }

  const sender = envelope_display_sender(envelope, item);

  return build_category_preview(sender.name, sender.email, envelope.subject);
}

async function fetch_previews(ids: string[]): Promise<boolean> {
  const generation = get_index_generation();

  for (const id of ids) {
    in_flight.add(id);
  }

  try {
    const owner = await capture_session_owner();
    const response = await list_mail_items({ ids });

    if (generation !== get_index_generation()) return false;
    if (!response.data) return false;

    const items = filter_locked_mail_items(response.data.items ?? []);

    for (const item of items) {
      const preview = await settled_category_preview(item, owner);

      if (generation !== get_index_generation()) return false;
      if (!preview) continue;

      preview_cache.set(item.id, preview);
      attempts.delete(item.id);
    }

    for (const id of ids) {
      if (!preview_cache.has(id)) note_attempt(id);
    }

    trim_cache();

    return true;
  } catch {
    return false;
  } finally {
    for (const id of ids) {
      in_flight.delete(id);
    }
  }
}

export function use_category_preview_list(
  category: EmailCategory | null,
): CategoryPreview[] {
  const version = useSyncExternalStore(subscribe, get_version, get_version);
  const preview_version = useSyncExternalStore(
    subscribe,
    get_preview_version,
    get_preview_version,
  );
  const [tick, set_tick] = useState(0);

  const ids = useMemo(() => {
    if (!category) return [] as string[];

    return (get_new_head_ids().get(category) ?? []).slice(
      0,
      MAX_HOVER_PREVIEWS,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, version]);

  const ids_key = ids.join(",");

  useEffect(() => {
    if (ids.length === 0) return;
    if (!are_keys_ready()) return;

    reset_if_stale();

    const missing = ids.filter(
      (id) => !resolve_preview(id) && !is_exhausted(id) && !in_flight.has(id),
    );

    if (missing.length === 0) return;

    let cancelled = false;

    void fetch_previews(missing).then((changed) => {
      if (changed && !cancelled) set_tick((value) => value + 1);
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids_key]);

  return useMemo(() => {
    const list: CategoryPreview[] = [];

    for (const id of ids) {
      const preview = resolve_preview(id);

      if (!preview?.sender) continue;
      list.push(preview);
    }

    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids_key, tick, preview_version]);
}

export function use_category_previews(enabled: boolean): CategoryPreviews {
  const version = useSyncExternalStore(subscribe, get_version, get_version);
  const preview_version = useSyncExternalStore(
    subscribe,
    get_preview_version,
    get_preview_version,
  );
  const [tick, set_tick] = useState(0);
  const [keys_ready, set_keys_ready] = useState(are_keys_ready);

  useEffect(() => {
    if (!enabled || keys_ready) return;

    return on_keys_ready(() => set_keys_ready(true));
  }, [enabled, keys_ready]);

  const heads = useMemo(
    () => (enabled ? get_new_head_ids() : EMPTY_HEADS),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [enabled, version],
  );

  useEffect(() => {
    if (!enabled) return;
    if (heads.size === 0) return;
    if (!keys_ready) return;

    reset_if_stale();

    const missing: string[] = [];

    for (const ids of heads.values()) {
      for (const id of ids) {
        if (resolve_preview(id) || is_exhausted(id) || in_flight.has(id))
          continue;
        if (!missing.includes(id)) missing.push(id);
      }
      if (missing.length >= MAX_PREVIEW_FETCH) break;
    }

    missing.splice(MAX_PREVIEW_FETCH);

    if (missing.length === 0) return;

    let cancelled = false;

    void (async () => {
      const generation = get_index_generation();

      for (const id of missing) {
        in_flight.add(id);
      }

      try {
        const owner = await capture_session_owner();
        const response = await list_mail_items({ ids: missing });

        if (cancelled || generation !== get_index_generation()) return;
        if (!response.data) return;

        const items = filter_locked_mail_items(response.data.items ?? []);

        for (const item of items) {
          const preview = await settled_category_preview(item, owner);

          if (cancelled || generation !== get_index_generation()) return;
          if (!preview) continue;

          preview_cache.set(item.id, preview);
          attempts.delete(item.id);
        }

        for (const id of missing) {
          if (!preview_cache.has(id)) note_attempt(id);
        }

        trim_cache();
        if (!cancelled) set_tick((value) => value + 1);
      } catch {
        return;
      } finally {
        for (const id of missing) {
          in_flight.delete(id);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [enabled, heads, keys_ready]);

  return useMemo(() => {
    const result: CategoryPreviews = {};

    for (const [category, ids] of heads) {
      for (const id of ids) {
        const preview = resolve_preview(id);

        if (!preview?.sender) continue;
        result[category] = preview;
        break;
      }
    }

    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [heads, tick, preview_version]);
}

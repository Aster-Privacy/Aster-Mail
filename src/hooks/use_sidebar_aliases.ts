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
import { useState, useCallback, useEffect, useMemo, useRef } from "react";

import {
  list_all_aliases,
  decrypt_aliases,
  get_alias_counts,
  get_alias_unread_counts,
  reencrypt_alias_local_part,
  compute_routing_hash,
  backfill_missing_routing_hashes,
  heal_legacy_routing_hashes,
  type DecryptedEmailAlias,
  type EmailAlias,
  type AliasCountsResponse,
} from "@/services/api/aliases";
import {
  list_domains,
  list_domain_addresses,
  decrypt_domain_addresses,
  compute_address_routing_hash,
} from "@/services/api/domains";
import {
  list_ghost_aliases,
  decrypt_ghost_aliases,
  type DecryptedGhostAlias,
} from "@/services/api/ghost_aliases";
import { list_my_groups } from "@/services/api/family_org";
import { update_sidebar_addresses } from "@/services/api/aliases/sidebar";
import {
  can_move_sidebar_alias,
  hidden_sidebar_aliases,
  plan_sidebar_alias_hidden,
  plan_sidebar_alias_move,
  visible_sidebar_aliases,
  type SidebarMoveDirection,
  type SidebarMovePlan,
} from "@/hooks/sidebar_alias_order";
import {
  has_passphrase_in_memory,
  get_derived_encryption_key,
  on_keys_ready,
} from "@/services/crypto/memory_key_store";
import { emit_aliases_changed, MAIL_EVENTS } from "@/hooks/mail_events";
import { use_auth_safe } from "@/contexts/auth_context";
import { ignore_error } from "@/lib/ignore_error";
import { subscribe_page_resume } from "@/lib/page_resume";
import { is_ghost_email } from "@/stores/ghost_alias_store";

let repair_attempted = false;

async function attempt_alias_repair(
  failed: EmailAlias[],
  merged: DecryptedEmailAlias[],
): Promise<void> {
  if (repair_attempted || failed.length === 0) return;
  repair_attempted = true;

  const recovery_candidates = [
    { local_part: "timo", domain: "aster.cx" },
    { local_part: "job", domain: "astermail.org" },
    { local_part: "social", domain: "aster.cx" },
    { local_part: "games", domain: "aster.cx" },
    { local_part: "trades", domain: "aster.cx" },
    { local_part: "support", domain: "astermail.org" },
    { local_part: "security", domain: "astermail.org" },
    { local_part: "legal", domain: "astermail.org" },
    { local_part: "abuse", domain: "astermail.org" },
    { local_part: "postmaster", domain: "astermail.org" },
    { local_part: "dmarc", domain: "astermail.org" },
    { local_part: "support", domain: "aster.cx" },
    { local_part: "abuse", domain: "aster.cx" },
    { local_part: "postmaster", domain: "aster.cx" },
  ];

  for (const alias of failed) {
    if (!alias.routing_address_hash) continue;

    for (const candidate of recovery_candidates) {
      try {
        const routing = await compute_routing_hash(
          candidate.local_part,
          candidate.domain,
        );

        if (routing === alias.routing_address_hash) {
          await reencrypt_alias_local_part(alias.id, candidate.local_part);

          merged.push({
            id: alias.id,
            local_part: candidate.local_part,
            alias_address_hash: alias.alias_address_hash,
            domain: alias.domain,
            full_address: `${candidate.local_part}@${alias.domain}`,
            is_enabled: alias.is_enabled,
            is_random: alias.is_random,
            created_at: alias.created_at,
            updated_at: alias.updated_at,
          });
          break;
        }
      } catch (caught) {
        ignore_error("hooks/use_sidebar_aliases:attempt_alias_repair", caught);
      }
    }
  }
}

const cached_aliases: { data: DecryptedEmailAlias[]; has_loaded: boolean } = {
  data: [],
  has_loaded: false,
};

let cached_ghost_aliases: DecryptedGhostAlias[] | null = null;
let ghost_generation = 0;

export function get_cached_ghost_aliases() {
  return cached_ghost_aliases;
}

export function is_own_ghost_address(address: string): boolean {
  const wanted = normalize_address(address);

  return (
    !!wanted &&
    (is_ghost_email(wanted) ||
      (cached_ghost_aliases ?? []).some(
        (ghost) => normalize_address(ghost.full_address) === wanted,
      ))
  );
}

export function begin_ghost_snapshot() {
  const generation = ghost_generation;

  return (aliases: DecryptedGhostAlias[]) => {
    if (generation !== ghost_generation) return false;
    cached_ghost_aliases = aliases;
    rebuild_alias_index();
    notify_alias_subscribers();

    return true;
  };
}

const alias_subscribers = new Set<() => void>();

function notify_alias_subscribers(): void {
  alias_subscribers.forEach((cb) => {
    try {
      cb();
    } catch {
      return;
    }
  });
}

export function get_cached_aliases(): DecryptedEmailAlias[] {
  return cached_aliases.data;
}

export function subscribe_aliases(cb: () => void): () => void {
  alias_subscribers.add(cb);

  return () => {
    alias_subscribers.delete(cb);
  };
}

export interface AliasDelivery {
  address: string;
  label: string;
}

export interface AliasDeliveryIndex {
  hash_by_address: Map<string, string>;
  delivery_by_hash: Map<string, AliasDelivery>;
  delivery_by_address: Map<string, AliasDelivery>;
}

function is_user_alias(alias: DecryptedEmailAlias): boolean {
  return !alias.id.startsWith("domain-") && !alias.id.startsWith("group-");
}

function normalize_address(address: string): string {
  return address.trim().toLowerCase();
}

export function build_alias_delivery_index(
  aliases: DecryptedEmailAlias[],
  ghost_aliases: DecryptedGhostAlias[],
): AliasDeliveryIndex {
  const hash_by_address = new Map<string, string>();
  const delivery_by_hash = new Map<string, AliasDelivery>();
  const delivery_by_address = new Map<string, AliasDelivery>();

  for (const alias of aliases) {
    const address = normalize_address(alias.full_address);

    if (address && alias.alias_address_hash && !hash_by_address.has(address)) {
      hash_by_address.set(address, alias.alias_address_hash);
    }

    if (!is_user_alias(alias)) continue;

    const label = alias.local_part;

    if (!label) continue;

    const delivery: AliasDelivery = { address: alias.full_address, label };

    if (
      alias.alias_address_hash &&
      !delivery_by_hash.has(alias.alias_address_hash)
    ) {
      delivery_by_hash.set(alias.alias_address_hash, delivery);
    }

    if (address && !delivery_by_address.has(address)) {
      delivery_by_address.set(address, delivery);
    }
  }

  for (const ghost of ghost_aliases) {
    const address = normalize_address(ghost.full_address);
    const label = ghost.local_part;

    if (!label) continue;

    const delivery: AliasDelivery = { address: ghost.full_address, label };

    if (
      ghost.alias_address_hash &&
      !delivery_by_hash.has(ghost.alias_address_hash)
    ) {
      delivery_by_hash.set(ghost.alias_address_hash, delivery);
    }

    if (address && !delivery_by_address.has(address)) {
      delivery_by_address.set(address, delivery);
    }
  }

  return { hash_by_address, delivery_by_hash, delivery_by_address };
}

let alias_index: AliasDeliveryIndex = build_alias_delivery_index([], []);

function rebuild_alias_index(): void {
  alias_index = build_alias_delivery_index(
    cached_aliases.data,
    cached_ghost_aliases ?? [],
  );
}

export function clear_sidebar_aliases_cache(): void {
  cached_aliases.data = [];
  cached_aliases.has_loaded = false;
  cached_ghost_aliases = null;
  ghost_generation++;
  alias_recovery.in_flight = false;
  alias_recovery.last_ms = -Infinity;
  rebuild_alias_index();
  notify_alias_subscribers();
}

async function refresh_ghost_alias_index(): Promise<void> {
  try {
    const save = begin_ghost_snapshot();
    const response = await list_ghost_aliases();

    if (!response.data) return;

    const decrypted = await decrypt_ghost_aliases(response.data.aliases);

    save(decrypted);
  } catch {
    return;
  }
}

export function get_alias_hash_by_address(address: string): string | null {
  return alias_index.hash_by_address.get(normalize_address(address)) ?? null;
}

export function resolve_alias_delivery_in(
  index: AliasDeliveryIndex,
  routing_token: string | undefined,
  addresses: string[],
): AliasDelivery | null {
  if (
    index.delivery_by_hash.size === 0 &&
    index.delivery_by_address.size === 0
  ) {
    return null;
  }

  if (routing_token) {
    const by_hash = index.delivery_by_hash.get(routing_token);

    if (by_hash) return by_hash;
  }

  for (const address of addresses) {
    const match = index.delivery_by_address.get(normalize_address(address));

    if (match) return match;
  }

  return null;
}

export function resolve_alias_delivery(
  routing_token: string | undefined,
  addresses: string[],
): AliasDelivery | null {
  return resolve_alias_delivery_in(alias_index, routing_token, addresses);
}

export function find_message_alias(
  routing_token: string | undefined,
  addresses: (string | null | undefined)[],
): DecryptedEmailAlias | null {
  const aliases = cached_aliases.data;
  const by_token = routing_token
    ? aliases.find((alias) => alias.alias_address_hash === routing_token)
    : undefined;

  if (by_token) return by_token;

  for (const address of addresses) {
    if (!address) continue;

    const wanted = normalize_address(address);
    const match = aliases.find(
      (alias) => normalize_address(alias.full_address) === wanted,
    );

    if (match) return match;
  }

  return null;
}

interface UseSidebarAliasesReturn {
  aliases: DecryptedEmailAlias[];
  enabled_aliases: DecryptedEmailAlias[];
  sidebar_aliases: DecryptedEmailAlias[];
  sidebar_hidden_aliases: DecryptedEmailAlias[];
  can_move_alias: (alias_id: string, direction: SidebarMoveDirection) => boolean;
  move_alias: (
    alias_id: string,
    direction: SidebarMoveDirection,
  ) => Promise<boolean>;
  set_alias_hidden: (alias_id: string, hidden: boolean) => Promise<boolean>;
  is_loading: boolean;
  load_failed: boolean;
  can_create: boolean;
  unread_counts: Record<string, number>;
  refresh: () => Promise<void>;
}

const ALIAS_RETRY_DELAYS_MS = [400, 1_200, 3_000];
const ALIAS_BACKGROUND_RETRY_DELAYS_MS = [8_000, 20_000, 45_000];
const ALIAS_FAILED_FETCH_RETRY_MS = 60_000;
const ALIAS_RECOVERY_MIN_INTERVAL_MS = 5_000;
const RESUME_UNREAD_MIN_MS = 30_000;

const alias_recovery = { in_flight: false, last_ms: -Infinity };

function can_retry_now(): boolean {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return false;
  }

  return document.visibilityState !== "hidden";
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const sidebar_writes = { epoch: 0, pending: 0 };

export function sidebar_write_snapshot(): number {
  return sidebar_writes.epoch;
}

export function sidebar_write_superseded(snapshot: number): boolean {
  return sidebar_writes.pending > 0 || sidebar_writes.epoch !== snapshot;
}

function replace_cached_aliases(next: DecryptedEmailAlias[]): void {
  cached_aliases.data = next;
  rebuild_alias_index();
  notify_alias_subscribers();
}

export function patch_cached_alias(
  alias_id: string,
  change: Partial<DecryptedEmailAlias>,
): void {
  replace_cached_aliases(
    cached_aliases.data.map((alias) =>
      alias.id === alias_id ? { ...alias, ...change } : alias,
    ),
  );
}

async function apply_sidebar_plan(
  plan: SidebarMovePlan | null,
): Promise<boolean> {
  if (!plan) return true;

  const previous = cached_aliases.data;

  sidebar_writes.epoch += 1;
  replace_cached_aliases(plan.aliases);

  if (plan.updates.length === 0) return true;

  sidebar_writes.pending += 1;

  try {
    const response = await update_sidebar_addresses(plan.updates);

    if (response.error) throw new Error(response.error);
  } catch {
    if (cached_aliases.data === plan.aliases) {
      replace_cached_aliases(previous);
    }

    return false;
  } finally {
    sidebar_writes.pending -= 1;
    sidebar_writes.epoch += 1;
  }

  emit_aliases_changed();

  return true;
}

async function load_domain_aliases(): Promise<DecryptedEmailAlias[]> {
  try {
    const domains_response = await list_domains();
    const active_domains = (domains_response.data?.domains ?? []).filter(
      (d) => d.status === "active",
    );

    const per_domain = await Promise.all(
      active_domains.map(async (domain) => {
        const addr_response = await list_domain_addresses(domain.id);

        if (!addr_response.data) return [];

        const decrypted_addresses = await decrypt_domain_addresses(
          addr_response.data.addresses,
        );

        return Promise.all(
          decrypted_addresses.map(async (addr) => {
            const full_address = `${addr.local_part}@${domain.domain_name}`;
            const alias_address_hash = await compute_address_routing_hash(
              addr.local_part,
              domain.domain_name,
            );

            const synthetic: DecryptedEmailAlias = {
              id: `domain-${addr.id}`,
              local_part: addr.local_part,
              display_name: addr.display_name,
              alias_address_hash,
              domain: domain.domain_name,
              domain_id: domain.id,
              websites: addr.websites,
              websites_unreadable: addr.websites_unreadable,
              full_address,
              is_enabled: addr.is_enabled,
              is_random: false,
              profile_picture: addr.profile_picture,
              sidebar_order: addr.sidebar_order ?? null,
              sidebar_hidden: addr.sidebar_hidden ?? false,
              created_at: addr.created_at,
              updated_at: addr.created_at,
            };

            return synthetic;
          }),
        );
      }),
    );

    return per_domain.flat();
  } catch (caught) {
    ignore_error("hooks/use_sidebar_aliases:load_domain_aliases", caught);

    return [];
  }
}

async function load_group_aliases(): Promise<DecryptedEmailAlias[]> {
  try {
    const groups_response = await list_my_groups();
    const groups: DecryptedEmailAlias[] = [];

    for (const g of groups_response.data ?? []) {
      if (!g.email_local_part || !g.domain_name) continue;
      const full_address = `${g.email_local_part}@${g.domain_name}`;

      if (groups.some((a) => a.full_address === full_address)) continue;
      groups.push({
        id: `group-${g.id}`,
        local_part: g.email_local_part,
        display_name: g.name,
        alias_address_hash: "",
        domain: g.domain_name,
        full_address,
        is_enabled: true,
        is_random: false,
        created_at: new Date(0).toISOString(),
        updated_at: new Date(0).toISOString(),
      });
    }

    return groups;
  } catch (caught) {
    ignore_error("hooks/use_sidebar_aliases:load_group_aliases", caught);

    return [];
  }
}

export function use_sidebar_aliases(): UseSidebarAliasesReturn {
  const auth = use_auth_safe();
  const user = auth?.user ?? null;
  const [aliases, set_aliases] = useState<DecryptedEmailAlias[]>(
    cached_aliases.data,
  );
  const [is_loading, set_is_loading] = useState(
    cached_aliases.data.length === 0 && !cached_aliases.has_loaded,
  );
  const [can_create, set_can_create] = useState(false);
  const [load_failed, set_load_failed] = useState(false);
  const [unread_counts, set_unread_counts] = useState<Record<string, number>>(
    {},
  );
  const prev_user_id_ref = useRef<string | null>(null);
  const fetch_ref = useRef<(() => Promise<void>) | null>(null);
  const fetch_unread_ref = useRef<(() => Promise<void>) | null>(null);
  const unread_generation_ref = useRef(0);
  const alias_generation_ref = useRef(0);

  const fetch_unread_counts = useCallback(async () => {
    if (!has_passphrase_in_memory() || !get_derived_encryption_key()) {
      return;
    }

    const this_generation = ++unread_generation_ref.current;

    try {
      const response = await get_alias_unread_counts();

      if (this_generation !== unread_generation_ref.current) return;

      if (response.data) {
        const next: Record<string, number> = {};

        for (const item of response.data.counts) {
          next[item.alias_address_hash] = item.count;
        }

        set_unread_counts(next);
      }
    } catch {
      return;
    }
  }, []);

  fetch_unread_ref.current = fetch_unread_counts;

  const fetch_aliases = useCallback(async () => {
    if (!has_passphrase_in_memory() || !get_derived_encryption_key()) {
      set_is_loading(true);

      return;
    }

    if (cached_aliases.data.length === 0 && !cached_aliases.has_loaded) {
      set_is_loading(true);
    }

    const this_generation = ++alias_generation_ref.current;
    const write_snapshot = sidebar_write_snapshot();

    const attempt_fetch = async (): Promise<"done" | "stale" | "retry"> => {
      if (!has_passphrase_in_memory() || !get_derived_encryption_key()) {
        return "retry";
      }

      try {
        const domain_aliases = load_domain_aliases();
        const group_aliases = load_group_aliases();
        const [list_response, counts_response] = await Promise.all([
          list_all_aliases(),
          get_alias_counts(),
        ]);

        const merged: DecryptedEmailAlias[] = [];
        const raw_alias_list = list_response.error
          ? null
          : list_response.aliases;

        if (raw_alias_list) {
          const raw_aliases = raw_alias_list;
          const decrypted = await decrypt_aliases(raw_aliases);

          const failed_placeholders = decrypted.filter(
            (a) => a.decryption_failed,
          );

          merged.push(...decrypted.filter((a) => !a.decryption_failed));

          if (failed_placeholders.length > 0) {
            const failed_raw = raw_aliases.filter((a) =>
              failed_placeholders.some((p) => p.id === a.id),
            );

            await attempt_alias_repair(failed_raw, merged);
          }
        }

        merged.push(...(await domain_aliases));

        for (const group of await group_aliases) {
          if (merged.some((a) => a.full_address === group.full_address)) {
            continue;
          }
          merged.push(group);
        }

        if (this_generation !== alias_generation_ref.current) return "stale";

        if (raw_alias_list === null) return "retry";

        if (sidebar_write_superseded(write_snapshot)) {
          set_is_loading(false);

          return "stale";
        }

        {
          cached_aliases.data = merged;
          cached_aliases.has_loaded = true;
          rebuild_alias_index();
          set_aliases(merged);
          notify_alias_subscribers();
        }

        void fetch_unread_ref.current?.();
        void backfill_missing_routing_hashes(raw_alias_list ?? undefined);
        void heal_legacy_routing_hashes(raw_alias_list ?? [])
          .then((changed) => {
            if (changed) emit_aliases_changed();
          })
          .catch((caught) =>
            ignore_error(
              "hooks/use_sidebar_aliases:heal_legacy_routing_hashes",
              caught,
            ),
          );
        void refresh_ghost_alias_index();

        if (counts_response.data) {
          const counts = counts_response.data as AliasCountsResponse;

          set_can_create(counts.can_create);
        }

        set_load_failed(false);
        set_is_loading(false);

        return "done";
      } catch {
        if (this_generation !== alias_generation_ref.current) return "stale";

        return "retry";
      }
    };

    for (let attempt = 0; ; attempt += 1) {
      const outcome = await attempt_fetch();

      if (outcome !== "retry") return;
      if (attempt >= ALIAS_RETRY_DELAYS_MS.length) break;

      await wait(ALIAS_RETRY_DELAYS_MS[attempt]);

      if (this_generation !== alias_generation_ref.current) return;
    }

    set_load_failed(cached_aliases.data.length === 0);
    set_is_loading(false);

    const retry_in_background = async (): Promise<void> => {
      for (const delay of ALIAS_BACKGROUND_RETRY_DELAYS_MS) {
        await wait(delay);

        if (this_generation !== alias_generation_ref.current) return;
        if (cached_aliases.has_loaded) return;
        if (!can_retry_now()) continue;
        if ((await attempt_fetch()) !== "retry") return;
      }

      for (;;) {
        await wait(ALIAS_FAILED_FETCH_RETRY_MS);

        if (this_generation !== alias_generation_ref.current) return;
        if (cached_aliases.has_loaded) return;
        if (!has_passphrase_in_memory()) return;
        if (!can_retry_now()) continue;
        if ((await attempt_fetch()) !== "retry") return;
      }
    };

    void retry_in_background();
  }, []);

  fetch_ref.current = fetch_aliases;

  useEffect(() => {
    const current_user_id = user?.id || null;
    const prev_user_id = prev_user_id_ref.current;

    if (
      prev_user_id !== null &&
      current_user_id !== null &&
      prev_user_id !== current_user_id
    ) {
      cached_aliases.data = [];
      cached_aliases.has_loaded = false;
      cached_ghost_aliases = null;
      ghost_generation++;
      rebuild_alias_index();
      set_aliases([]);
      set_is_loading(true);
      set_can_create(false);
      void fetch_ref.current?.();
    }

    if (current_user_id !== null) {
      prev_user_id_ref.current = current_user_id;
    }
  }, [user?.id]);

  useEffect(() => {
    return subscribe_aliases(() => {
      set_aliases(cached_aliases.data);

      if (cached_aliases.has_loaded) {
        set_load_failed(false);
        set_is_loading(false);
      }
    });
  }, []);

  useEffect(() => {
    const recover = () => {
      if (cached_aliases.has_loaded || alias_recovery.in_flight) return;
      if (!has_passphrase_in_memory() || !get_derived_encryption_key()) return;
      if (!can_retry_now()) return;

      const now = Date.now();

      if (now - alias_recovery.last_ms < ALIAS_RECOVERY_MIN_INTERVAL_MS) {
        return;
      }

      alias_recovery.in_flight = true;
      alias_recovery.last_ms = now;

      const run = fetch_ref.current?.() ?? Promise.resolve();

      void run.finally(() => {
        alias_recovery.in_flight = false;
      });
    };

    const handle_visibility = () => {
      if (document.visibilityState === "visible") recover();
    };

    window.addEventListener("online", recover);
    window.addEventListener("focus", recover);
    document.addEventListener("visibilitychange", handle_visibility);

    return () => {
      alias_generation_ref.current += 1;
      window.removeEventListener("online", recover);
      window.removeEventListener("focus", recover);
      document.removeEventListener("visibilitychange", handle_visibility);
    };
  }, []);

  useEffect(() => {
    return on_keys_ready(() => {
      fetch_aliases();
    });
  }, [fetch_aliases]);

  useEffect(() => {
    let unread_debounce: ReturnType<typeof setTimeout> | null = null;

    const handle_auth_ready = () => {
      fetch_ref.current?.();
    };

    const handle_aliases_changed = () => {
      fetch_ref.current?.();
    };

    const handle_mail_changed = () => {
      if (unread_debounce) clearTimeout(unread_debounce);
      unread_debounce = setTimeout(() => {
        fetch_unread_ref.current?.();
      }, 500);
    };

    const unsubscribe_resume = subscribe_page_resume(
      () => {
        handle_mail_changed();
      },
      { min_interval_ms: RESUME_UNREAD_MIN_MS },
    );

    window.addEventListener(MAIL_EVENTS.AUTH_READY, handle_auth_ready);
    window.addEventListener(
      MAIL_EVENTS.ALIASES_CHANGED,
      handle_aliases_changed,
    );
    window.addEventListener(MAIL_EVENTS.EMAIL_RECEIVED, handle_mail_changed);
    window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, handle_mail_changed);
    window.addEventListener(MAIL_EVENTS.MAIL_SOFT_REFRESH, handle_mail_changed);
    window.addEventListener(MAIL_EVENTS.MAIL_CHANGED, handle_mail_changed);
    window.addEventListener(MAIL_EVENTS.MAIL_ACTION, handle_mail_changed);
    window.addEventListener(MAIL_EVENTS.MAIL_STATS_STALE, handle_mail_changed);

    return () => {
      unsubscribe_resume();
      if (unread_debounce) clearTimeout(unread_debounce);
      window.removeEventListener(MAIL_EVENTS.AUTH_READY, handle_auth_ready);
      window.removeEventListener(
        MAIL_EVENTS.ALIASES_CHANGED,
        handle_aliases_changed,
      );
      window.removeEventListener(
        MAIL_EVENTS.EMAIL_RECEIVED,
        handle_mail_changed,
      );
      window.removeEventListener(
        MAIL_EVENTS.MAIL_ITEM_UPDATED,
        handle_mail_changed,
      );
      window.removeEventListener(
        MAIL_EVENTS.MAIL_SOFT_REFRESH,
        handle_mail_changed,
      );
      window.removeEventListener(MAIL_EVENTS.MAIL_CHANGED, handle_mail_changed);
      window.removeEventListener(MAIL_EVENTS.MAIL_ACTION, handle_mail_changed);
      window.removeEventListener(
        MAIL_EVENTS.MAIL_STATS_STALE,
        handle_mail_changed,
      );
    };
  }, []);

  const enabled_aliases = useMemo(
    () => aliases.filter((alias) => alias.is_enabled),
    [aliases],
  );

  const sidebar_aliases = useMemo(
    () => visible_sidebar_aliases(aliases),
    [aliases],
  );

  const sidebar_hidden_aliases = useMemo(
    () => hidden_sidebar_aliases(aliases),
    [aliases],
  );

  const can_move_alias = useCallback(
    (alias_id: string, direction: SidebarMoveDirection) =>
      can_move_sidebar_alias(aliases, alias_id, direction),
    [aliases],
  );

  const move_alias = useCallback(
    (alias_id: string, direction: SidebarMoveDirection) =>
      apply_sidebar_plan(
        plan_sidebar_alias_move(cached_aliases.data, alias_id, direction),
      ),
    [],
  );

  const set_alias_hidden = useCallback(
    (alias_id: string, hidden: boolean) =>
      apply_sidebar_plan(
        plan_sidebar_alias_hidden(cached_aliases.data, alias_id, hidden),
      ),
    [],
  );

  return {
    aliases,
    enabled_aliases,
    sidebar_aliases,
    sidebar_hidden_aliases,
    can_move_alias,
    move_alias,
    set_alias_hidden,
    is_loading,
    load_failed,
    can_create,
    unread_counts,
    refresh: fetch_aliases,
  };
}

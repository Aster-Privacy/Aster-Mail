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
import {
  domain_of_form,
  is_respelled_address,
  is_unreadable_address,
  own_address_form,
  own_custom_domain,
} from "./own_address_form";
import {
  released_own_addresses,
  remember_own_addresses,
  remembered_own_addresses,
  reset_remembered_own_addresses,
} from "./own_address_memory";
import {
  load_own_address_proof_keys,
  opens_sealed_local_part,
  proves_own_alias,
  proves_own_domain_address,
  type OwnAddressProofKeys,
  type SealedLocalPart,
} from "./own_address_proof";
import {
  announce_own_address_change,
  watch_own_address_changes,
  type OwnAddressChange,
} from "./own_address_release_signal";
import {
  bury_own_addresses,
  doubt_own_address_tombstones,
  is_buried_own_address,
  is_doubted_own_address,
  next_own_address_stamp,
  own_address_touches,
  reset_own_address_tombstones,
  settle_doubted_own_addresses,
  take_own_address_stamp,
  touch_every_own_address,
  touched_own_address_since,
  unbury_own_address,
  type OwnAddressStamp,
  type OwnAddressTombstone,
} from "./own_address_tombstones";
import {
  record_own_addresses_in_vault,
  seed_confirmed_own_addresses,
  vault_own_addresses,
} from "./own_address_vault_record";

export type OwnAddressStanding = "own" | "other" | "unknown";

interface OwnAddressSnapshot {
  account_id: string;
  proven: Set<string>;
  unproven: Set<string>;
  guarded_domains: Set<string>;
  proving_rows: Map<string, Set<string>>;
  recordable: Set<string>;
  repairable: Set<string>;
  complete: boolean;
  at: number;
  load: number;
}

export interface OwnAddressReleaseStart {
  account_id: Promise<string | null>;
  stamp: OwnAddressStamp;
  touches: number;
  loads: number;
  earlier: {
    account_id: string;
    proving_rows: Map<string, Set<string>>;
  } | null;
}

interface LoadTarget {
  account_id: string;
  started: number;
  keys: OwnAddressProofKeys | null;
  held: Set<string>;
  released: Set<string>;
  proven: Set<string>;
  unproven: Set<string>;
  guarded_domains: Set<string>;
  proving_rows: Map<string, Set<string>>;
  recordable: Set<string>;
  repairable: Set<string>;
}

interface ListedRowKind {
  seal: ((keys: OwnAddressProofKeys) => Promise<boolean>) | null;
  keep_unproven?: boolean;
  recordable?: boolean;
}

const FRESH_FOR_MISS_MS = 15 * 1000;
const KEEP_MS = 5 * 60 * 1000;
const RETRY_AFTER_FAILURE_MS = 15 * 1000;
const DOMAIN_LOADS_AT_ONCE = 4;

let snapshot: OwnAddressSnapshot | null = null;
let loads_begun = 0;
let in_flight: {
  account_id: string;
  load: number;
  promise: Promise<OwnAddressSnapshot>;
} | null = null;

export function reset_own_address_lookup(): void {
  snapshot = null;
  in_flight = null;
  reset_own_address_tombstones();
  reset_remembered_own_addresses();
}

function kept_for(account_id: string): (form: string) => boolean {
  return (form) => !is_buried_own_address(account_id, form);
}

function drop_snapshot_for(account_id: string): void {
  if (snapshot?.account_id === account_id) snapshot = null;
  in_flight = null;
}

function apply_release(
  account_id: string,
  tombstones: OwnAddressTombstone[],
  stamp: OwnAddressStamp,
): string[] {
  const taken = new Map<string, boolean>();

  for (const tombstone of tombstones) {
    if (taken.has(tombstone.form)) continue;
    taken.set(
      tombstone.form,
      take_own_address_stamp(account_id, tombstone.form, stamp),
    );
  }

  const forms = bury_own_addresses(
    account_id,
    tombstones.filter((tombstone) => taken.get(tombstone.form)),
  );

  if (snapshot?.account_id === account_id) {
    for (const form of forms) {
      snapshot.proven.delete(form);
      snapshot.recordable.delete(form);
      snapshot.repairable.delete(form);
      snapshot.proving_rows.delete(form);
    }
  }

  in_flight = null;

  return [...new Set(forms)];
}

function apply_create(
  account_id: string,
  forms: string[],
  stamp: OwnAddressStamp,
): void {
  for (const form of forms) {
    if (take_own_address_stamp(account_id, form, stamp)) {
      unbury_own_address(account_id, form);
    }
  }

  drop_snapshot_for(account_id);
}

function take_change(change: OwnAddressChange | null): void {
  if (!change) {
    touch_every_own_address();
    doubt_own_address_tombstones(Date.now());
    snapshot = null;
    in_flight = null;

    return;
  }

  if (change.kind === "create") {
    apply_create(change.account_id, change.forms, change.stamp);

    return;
  }

  apply_release(change.account_id, change.tombstones, change.stamp);
}

watch_own_address_changes(take_change);

export function begin_own_address_release(): OwnAddressReleaseStart {
  const stamp = next_own_address_stamp();
  const touches = own_address_touches();
  const loads = loads_begun;
  const earlier =
    snapshot && Date.now() - snapshot.at < FRESH_FOR_MISS_MS
      ? {
          account_id: snapshot.account_id,
          proving_rows: new Map(
            [...snapshot.proving_rows].map(([form, rows]) => [
              form,
              new Set(rows),
            ]),
          ),
        }
      : null;
  const account_id = current_account_id().catch(() => null);

  return { account_id, stamp, touches, loads, earlier };
}

export async function release_own_address_forms(
  tombstones: OwnAddressTombstone[],
  start: OwnAddressReleaseStart,
): Promise<string[]> {
  const account_id = await current_account_id();

  if (!account_id || account_id !== (await start.account_id)) return [];

  const unchanged = tombstones.filter(
    (tombstone) =>
      !touched_own_address_since(account_id, tombstone.form, start.touches),
  );
  const forms = apply_release(account_id, unchanged, start.stamp);
  const released = new Set(forms);

  announce_own_address_change({
    kind: "release",
    account_id,
    stamp: start.stamp,
    tombstones: tombstones.filter((tombstone) => released.has(tombstone.form)),
  });

  return forms;
}

async function current_account_id(): Promise<string | null> {
  const { get_current_account_id } = await import("@/services/account_manager");

  return get_current_account_id().catch(() => null);
}

async function primary_address_form(): Promise<string> {
  const { get_current_account } = await import("@/services/account_manager");
  const account = await get_current_account().catch(() => null);

  return own_address_form(account?.user?.email ?? "");
}

async function sort_listed(
  target: LoadTarget,
  row_key: string,
  address: string,
  proves: (keys: OwnAddressProofKeys) => Promise<boolean>,
  { seal, keep_unproven = true, recordable = true }: ListedRowKind,
): Promise<void> {
  const form = own_address_form(address);

  if (
    !form ||
    (is_buried_own_address(target.account_id, form) &&
      !is_doubted_own_address(target.account_id, form))
  ) {
    return;
  }

  const keys = target.keys;
  const proof = keys ? await proves(keys) : false;
  const held = target.held.has(form);
  const listed_as_new = proof && !held && !target.released.has(form);
  const opened = listed_as_new && keys && seal ? await seal(keys) : false;
  const proven = proof && (held || opened);

  if (proven) {
    target.proven.add(form);
    if (recordable) target.recordable.add(form);
    target.proving_rows.set(
      form,
      (target.proving_rows.get(form) ?? new Set()).add(row_key),
    );
  } else if (keep_unproven) {
    target.unproven.add(form);
    if (proof || !seal) target.repairable.add(form);
  }
}

interface ListedAliasForm {
  id?: string;
  full_address: string;
  local_part: string;
  domain: string;
  alias_address_hash: string;
  decryption_failed?: boolean;
  local_part_from_server?: boolean;
  is_random?: boolean;
  is_enabled?: boolean;
}

async function sort_aliases(
  target: LoadTarget,
  aliases: ListedAliasForm[],
  kind: string,
  seals: Map<string, SealedLocalPart>,
): Promise<void> {
  for (const alias of aliases) {
    if (alias.decryption_failed || alias.local_part_from_server) continue;

    await sort_listed(
      target,
      `${kind}:${alias.id}`,
      alias.full_address,
      (keys) =>
        proves_own_alias(
          keys,
          alias.local_part,
          alias.domain,
          alias.alias_address_hash,
        ),
      {
        seal:
          kind === "ghost" || !alias.is_random
            ? (keys) =>
                opens_sealed_local_part(
                  keys,
                  alias.id ? seals.get(alias.id) : undefined,
                  alias.local_part,
                )
            : null,
        recordable: kind !== "ghost" || alias.is_enabled !== false,
      },
    );
  }
}

async function load_alias_forms(target: LoadTarget): Promise<boolean> {
  const { list_all_aliases, decrypt_aliases } =
    await import("@/services/api/aliases");
  const listed = await list_all_aliases();

  if (listed.error) return false;

  await sort_aliases(
    target,
    await decrypt_aliases(listed.aliases),
    "alias",
    sealed_rows(listed.aliases),
  );

  return listed.aliases.length >= listed.total;
}

async function load_ghost_alias_forms(target: LoadTarget): Promise<boolean> {
  const { list_ghost_aliases, decrypt_ghost_aliases } =
    await import("@/services/api/ghost_aliases");
  const listed = await list_ghost_aliases();

  if (!listed.data) return false;

  await sort_aliases(
    target,
    await decrypt_ghost_aliases(listed.data.aliases ?? []),
    "ghost",
    sealed_rows(listed.data.aliases ?? []),
  );

  return true;
}

async function run_bounded<T>(
  items: T[],
  limit: number,
  run: (item: T) => Promise<boolean>,
): Promise<boolean> {
  let next = 0;
  let all_loaded = true;

  const worker = async (): Promise<void> => {
    while (next < items.length) {
      const item = items[next++];

      if (!(await run(item).catch(() => false))) all_loaded = false;
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker),
  );

  return all_loaded;
}

function sealed_rows(
  rows: ({ id?: string; is_random?: boolean } & SealedLocalPart)[],
): Map<string, SealedLocalPart> {
  const seen = new Map<string, number>();

  for (const row of rows) {
    if (row.id) seen.set(row.id, (seen.get(row.id) ?? 0) + 1);
  }

  return new Map(
    rows.flatMap((row) =>
      row.id && !row.is_random && row.local_part_nonce && seen.get(row.id) === 1
        ? [[row.id, row] as const]
        : [],
    ),
  );
}

async function load_domain_address_forms(target: LoadTarget): Promise<boolean> {
  const domains_api = await import("@/services/api/domains");
  const listed = await domains_api.list_domains();

  if (!listed.data) return false;

  const listed_domains = (listed.data.domains ?? []).filter((domain) =>
    own_custom_domain(domain.domain_name ?? ""),
  );

  return run_bounded(listed_domains, DOMAIN_LOADS_AT_ONCE, async (domain) => {
    const domain_form = own_custom_domain(domain.domain_name ?? "");
    const shared = Boolean(domain.is_shared || domain.shared_from);
    const addresses = await domains_api
      .list_domain_addresses(domain.id)
      .catch(() => null);
    const seals = sealed_rows(addresses?.data?.addresses ?? []);
    const opened = addresses?.data
      ? await domains_api
          .decrypt_domain_addresses(addresses.data.addresses ?? [])
          .catch(() => null)
      : null;

    if (!opened) {
      if (!shared) target.guarded_domains.add(domain_form);

      return false;
    }

    for (const address of opened) {
      await sort_listed(
        target,
        `domain:${domain.id}:${address.id}`,
        `${address.local_part}@${domain.domain_name}`,
        (keys) =>
          proves_own_domain_address(
            keys,
            address.local_part,
            domain.domain_name,
            address.local_part_hash,
          ),
        {
          seal:
            !shared && seals.has(address.id)
              ? (keys) =>
                  opens_sealed_local_part(
                    keys,
                    seals.get(address.id),
                    address.local_part,
                  )
              : null,
          keep_unproven: !shared,
        },
      );
    }

    return true;
  });
}

function drop_buried(target: LoadTarget): void {
  for (const form of [...target.proven]) {
    if (!is_buried_own_address(target.account_id, form)) continue;
    target.proven.delete(form);
    target.recordable.delete(form);
    target.proving_rows.delete(form);
  }
  for (const form of [...target.repairable]) {
    if (is_buried_own_address(target.account_id, form)) {
      target.repairable.delete(form);
    }
  }
}

async function load_snapshot(
  account_id: string,
  load: number,
): Promise<OwnAddressSnapshot> {
  const target: LoadTarget = {
    account_id,
    started: Date.now(),
    keys: await load_own_address_proof_keys().catch(() => null),
    held: new Set([
      ...vault_own_addresses(account_id),
      ...((await remembered_own_addresses(account_id)) ?? []),
    ]),
    released: await released_own_addresses(account_id),
    proven: new Set(),
    unproven: new Set(),
    guarded_domains: new Set(),
    proving_rows: new Map(),
    recordable: new Set(),
    repairable: new Set(),
  };
  const bound = (await current_account_id()) === account_id;
  const loads = bound
    ? await Promise.all([
        load_alias_forms(target).catch(() => false),
        load_ghost_alias_forms(target).catch(() => false),
        load_domain_address_forms(target).catch(() => false),
      ])
    : [false];
  const same_account = bound && (await current_account_id()) === account_id;

  if (same_account) {
    settle_doubted_own_addresses(
      account_id,
      target.started,
      target.proven,
      loads.every(Boolean),
    );
  }

  drop_buried(target);

  if (same_account) {
    const keep = kept_for(account_id);

    void record_own_addresses_in_vault(account_id, target.recordable, keep);
    await remember_own_addresses(account_id, target.recordable, keep);
  }

  return {
    account_id,
    proven: same_account ? target.proven : new Set(),
    unproven: same_account ? target.unproven : new Set(),
    guarded_domains: same_account ? target.guarded_domains : new Set(),
    proving_rows: same_account ? target.proving_rows : new Map(),
    recordable: same_account ? target.recordable : new Set(),
    repairable: same_account ? target.repairable : new Set(),
    complete: same_account && loads.every(Boolean),
    at: Date.now(),
    load,
  };
}

function usable(
  account_id: string,
  max_age_ms: number,
  after_load = 0,
): OwnAddressSnapshot | null {
  if (
    !snapshot ||
    snapshot.account_id !== account_id ||
    snapshot.load <= after_load
  ) {
    return null;
  }

  const age = Date.now() - snapshot.at;
  const limit = snapshot.complete ? max_age_ms : RETRY_AFTER_FAILURE_MS;

  return age < limit ? snapshot : null;
}

async function own_address_snapshot(
  account_id: string,
  max_age_ms: number,
  join_in_flight = true,
  after_load = 0,
): Promise<OwnAddressSnapshot> {
  const kept = usable(account_id, max_age_ms, after_load);

  if (kept) return kept;

  const joined =
    join_in_flight &&
    in_flight?.account_id === account_id &&
    in_flight.load > after_load
      ? in_flight
      : null;

  if (joined) return joined.promise;

  loads_begun += 1;

  const load = loads_begun;
  const promise = load_snapshot(account_id, load);
  const request = { account_id, load, promise };

  in_flight = request;
  promise
    .then((loaded) => {
      if (in_flight === request) snapshot = loaded;
    })
    .finally(() => {
      if (in_flight === request) in_flight = null;
    })
    .catch(() => undefined);

  return promise;
}

function standing_in(
  form: string,
  loaded: OwnAddressSnapshot,
  respelled: boolean,
): OwnAddressStanding {
  if (
    loaded.proven.has(form) &&
    !is_buried_own_address(loaded.account_id, form)
  ) {
    return "own";
  }
  if (loaded.unproven.has(form)) return "unknown";
  if (is_doubted_own_address(loaded.account_id, form)) return "unknown";

  return !respelled && loaded.guarded_domains.has(domain_of_form(form))
    ? "unknown"
    : "other";
}

export async function own_address_standing(
  address: string,
): Promise<OwnAddressStanding> {
  const form = own_address_form(address);

  if (!form) return is_unreadable_address(address) ? "unknown" : "other";

  if (form === (await primary_address_form())) return "own";

  const account_id = await current_account_id();

  if (!account_id) return "other";

  if (!is_buried_own_address(account_id, form)) {
    if (vault_own_addresses(account_id).has(form)) return "own";

    if ((await remembered_own_addresses(account_id))?.has(form)) return "own";
  }

  const respelled = is_respelled_address(address);
  const kept = standing_in(
    form,
    await own_address_snapshot(account_id, KEEP_MS),
    respelled,
  );

  if (kept !== "other") return kept;

  return standing_in(
    form,
    await own_address_snapshot(account_id, FRESH_FOR_MISS_MS),
    respelled,
  );
}

export async function own_address_repairable(
  address: string,
): Promise<boolean> {
  const standing = await own_address_standing(address);

  if (standing !== "unknown") return standing === "own";

  const form = own_address_form(address);

  if (!form) return false;

  const account_id = await current_account_id();

  if (!account_id || is_buried_own_address(account_id, form)) return false;

  const loaded = await own_address_snapshot(account_id, KEEP_MS);

  return loaded.account_id === account_id && loaded.repairable.has(form);
}

export async function record_proven_own_addresses(): Promise<void> {
  const account_id = await current_account_id();

  if (!account_id) return;

  const keep = kept_for(account_id);

  await seed_confirmed_own_addresses(
    account_id,
    (await remembered_own_addresses(account_id)) ?? [],
    keep,
  );

  const kept = usable(account_id, KEEP_MS);
  const held = vault_own_addresses(account_id);

  if (
    kept &&
    [...kept.recordable].every((form) => held.has(form) || !keep(form))
  ) {
    return;
  }

  const loaded = await own_address_snapshot(
    account_id,
    FRESH_FOR_MISS_MS,
    false,
  );

  if (loaded.account_id !== account_id) return;

  await record_own_addresses_in_vault(account_id, loaded.recordable, keep);
}

export async function held_own_address_forms(): Promise<Set<string>> {
  const account_id = await current_account_id();

  if (!account_id) return new Set();

  return new Set([
    ...vault_own_addresses(account_id),
    ...((await remembered_own_addresses(account_id)) ?? []),
  ]);
}

export interface ProvingRows {
  complete: boolean;
  rows: Set<string>;
}

export async function rows_proving_own_address(
  form: string,
  start: OwnAddressReleaseStart,
): Promise<ProvingRows> {
  const account_id = await current_account_id();

  if (!account_id || account_id !== (await start.account_id)) {
    return { complete: false, rows: new Set() };
  }

  const loaded = await own_address_snapshot(
    account_id,
    FRESH_FOR_MISS_MS,
    true,
    start.loads,
  );

  if (touched_own_address_since(account_id, form, start.touches)) {
    return { complete: false, rows: new Set() };
  }

  if (is_buried_own_address(account_id, form)) {
    return { complete: loaded.complete, rows: new Set() };
  }

  const earlier =
    start.earlier?.account_id === account_id
      ? (start.earlier.proving_rows.get(form) ?? [])
      : [];

  return {
    complete: loaded.complete && loaded.account_id === account_id,
    rows: new Set([...(loaded.proving_rows.get(form) ?? []), ...earlier]),
  };
}

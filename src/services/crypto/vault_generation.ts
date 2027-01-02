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
import type { EncryptedVault } from "./key_manager_core";

import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64 } from "./base64";
import { EARLIER_IDS_PREFIX, read_earlier_ids } from "./earlier_account_ids";
import { RETURN_ADDRESS_PREFIX } from "./return_address_note";
import {
  has_kept_contact_keys,
  KEPT_CONTACT_KEYS_PREFIX,
} from "./kept_contact_key_marker";
import { KEPT_CONTACT_OWNER_PREFIX } from "./kept_contact_key_owner";
import { raise_recovery_backup_floor } from "./recovery_backup_floor";
import {
  type KeyRecordVault,
  readable_vault_markers,
  recorded_vault_markers,
  vault_key_record,
} from "./vault_key_record";
import { type VaultMarkers, with_vault_markers } from "./vault_markers";

import { ignore_error } from "@/lib/ignore_error";

type GenerationVault = Pick<
  EncryptedVault,
  | "vault_generation"
  | "vault_generation_ready"
  | "retired_identity_fingerprints"
  | "identity_key"
  | "previous_keys"
  | "legacy_identity_keys"
  | "recovery_backup_generation"
> &
  KeyRecordVault;

const LINEAGE_DOMAIN = "aster-vault-lineage-v1:";
const MAX_LINEAGE_ENTRIES = 64;
const MAX_SERVER_WRITE_COUNT = 2 ** 40;
const RESET_GENERATION_STEP = 2 ** 16;

export const TOKEN_FLOOR_KEY_PREFIX = "astermail_account_key_floor:";

const HISTORY_KEY_PREFIXES = {
  account_key: TOKEN_FLOOR_KEY_PREFIX,
  pin: "astermail_vault_generation_",
  lineage: "astermail_vault_lineage_",
  retired: "astermail_vault_retired_lineage_",
  current: "astermail_vault_current_identity_",
  ready: "astermail_vault_generation_ready_",
  recovery_seen: "astermail_vault_recovery_seen_",
  recovery_reported: "astermail_vault_recovery_reported_",
  key_record: "astermail_vault_key_record_",
};

export const VAULT_HISTORY_KEY_PREFIXES: readonly string[] = [
  ...Object.values(HISTORY_KEY_PREFIXES),
  KEPT_CONTACT_KEYS_PREFIX,
  KEPT_CONTACT_OWNER_PREFIX,
  EARLIER_IDS_PREFIX,
  RETURN_ADDRESS_PREFIX,
];

export type VaultOwnership = "lineage" | "fresh" | "unproven";

interface VaultFacts {
  identity: string;
  fingerprints: string[];
  retired: string[];
  generation: number;
  ready: boolean;
  key_record?: string | null;
}

interface PendingRecovery {
  vault: VaultFacts;
  count: number;
  is_reset?: boolean;
}

const proven_owners = new Map<string, string>();
const unproven_vaults = new Map<string, VaultFacts>();
const pending_recoveries = new Map<string, PendingRecovery>();
const history_blocked = new Set<string>();
const last_vaults = new Map<string, VaultFacts>();
const open_generations = new Map<string, number>();

function pin_key(user_id: string): string {
  return `${HISTORY_KEY_PREFIXES.pin}${user_id}`;
}

function lineage_key(user_id: string): string {
  return `${HISTORY_KEY_PREFIXES.lineage}${user_id}`;
}

function retired_key(user_id: string): string {
  return `${HISTORY_KEY_PREFIXES.retired}${user_id}`;
}

function current_key(user_id: string): string {
  return `${HISTORY_KEY_PREFIXES.current}${user_id}`;
}

function ready_key(user_id: string): string {
  return `${HISTORY_KEY_PREFIXES.ready}${user_id}`;
}

function recovery_seen_key(user_id: string): string {
  return `${HISTORY_KEY_PREFIXES.recovery_seen}${user_id}`;
}

function recovery_reported_key(user_id: string): string {
  return `${HISTORY_KEY_PREFIXES.recovery_reported}${user_id}`;
}

function key_record_key(user_id: string): string {
  return `${HISTORY_KEY_PREFIXES.key_record}${user_id}`;
}

export function vault_generation(vault: GenerationVault): number {
  const value = vault.vault_generation;

  return typeof value === "number" && Number.isSafeInteger(value) && value > 0
    ? value
    : 0;
}

export function read_vault_generation_pin(user_id: string): number {
  try {
    const value = Number(localStorage.getItem(pin_key(user_id)));

    return Number.isSafeInteger(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}

function read_generation_ready(user_id: string): boolean {
  try {
    return localStorage.getItem(ready_key(user_id)) === "1";
  } catch {
    return false;
  }
}

function identity_fingerprint(key: string): string {
  return array_to_base64(
    sha256(new TextEncoder().encode(LINEAGE_DOMAIN + key)),
  );
}

function vault_fingerprints(vault: GenerationVault): string[] {
  const keys = [
    vault.identity_key,
    ...(vault.previous_keys ?? []),
    ...(vault.legacy_identity_keys ?? []),
  ].filter((key): key is string => typeof key === "string" && key.length > 0);

  return [...new Set(keys.map(identity_fingerprint))];
}

function string_list(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === "string")
    : [];
}

function read_fingerprints(key: string): string[] {
  try {
    return string_list(JSON.parse(localStorage.getItem(key) ?? "[]"));
  } catch {
    return [];
  }
}

function read_lineage(user_id: string): string[] {
  return read_fingerprints(lineage_key(user_id));
}

function read_lineage_strictly(user_id: string): string[] | null {
  try {
    const stored = localStorage.getItem(lineage_key(user_id));

    if (stored === null) return [];

    const parsed: unknown = JSON.parse(stored);

    return Array.isArray(parsed) &&
      parsed.every((entry) => typeof entry === "string")
      ? parsed
      : null;
  } catch {
    return null;
  }
}

function facts_of(vault: GenerationVault): VaultFacts {
  return {
    identity: vault.identity_key
      ? identity_fingerprint(vault.identity_key)
      : "",
    fingerprints: vault_fingerprints(vault),
    retired: string_list(vault.retired_identity_fingerprints),
    generation: vault_generation(vault),
    ready: vault.vault_generation_ready === true,
  };
}

function recorded_facts_of(
  user_id: string,
  vault: GenerationVault,
): VaultFacts {
  const facts = facts_of(vault);

  if (facts.generation >= read_vault_generation_pin(user_id)) {
    return { ...facts, key_record: vault_key_record(user_id, vault) };
  }

  const markers = saved_markers(user_id, vault);

  return markers
    ? {
        ...facts,
        key_record: vault_key_record(
          user_id,
          with_vault_markers(vault, markers),
        ),
      }
    : facts;
}

function saved_markers(
  user_id: string,
  vault: GenerationVault,
): VaultMarkers | null {
  try {
    return recorded_vault_markers(
      user_id,
      vault,
      localStorage.getItem(key_record_key(user_id)),
    );
  } catch {
    return null;
  }
}

export function with_saved_vault_markers<T extends GenerationVault>(
  user_id: string | null | undefined,
  vault: T,
): T {
  if (!user_id) return vault;
  if (vault_generation(vault) >= read_vault_generation_pin(user_id)) {
    return vault;
  }

  const markers = saved_markers(user_id, vault);

  return markers ? with_vault_markers(vault, markers) : vault;
}

export function with_readable_vault_markers<T extends GenerationVault>(
  user_id: string,
  vault: T,
): T {
  try {
    const markers = readable_vault_markers(
      user_id,
      vault,
      localStorage.getItem(key_record_key(user_id)),
    );

    return markers ? with_vault_markers(vault, markers) : vault;
  } catch {
    return vault;
  }
}

export function vault_ownership(
  user_id: string,
  vault: GenerationVault,
): VaultOwnership {
  return facts_ownership(user_id, facts_of(vault));
}

function facts_ownership(user_id: string, facts: VaultFacts): VaultOwnership {
  const lineage = read_lineage_strictly(user_id);

  if (lineage === null) return "unproven";
  const retired = read_retired(user_id);

  if (
    facts.fingerprints.some(
      (id) => lineage.includes(id) && !retired.includes(id),
    )
  ) {
    return "lineage";
  }
  if (lineage.length === 0 && !has_kept_contact_keys(user_id)) return "fresh";

  return "unproven";
}

function is_proven_owner(user_id: string, facts: VaultFacts): boolean {
  const proven = proven_owners.get(user_id);

  if (proven !== undefined && proven === facts.identity) return true;

  return facts_ownership(user_id, facts) !== "unproven";
}

function note_ownership(user_id: string, facts: VaultFacts): boolean {
  const proven = is_proven_owner(user_id, facts);

  if (proven) {
    history_blocked.delete(user_id);
    unproven_vaults.delete(user_id);
  } else {
    history_blocked.add(user_id);
    unproven_vaults.set(user_id, facts);
  }

  return proven;
}

export function vault_history_writable(
  user_id: string | null | undefined,
): boolean {
  return !user_id || !history_blocked.has(user_id);
}

export function has_pending_recovery(user_id: string): boolean {
  return pending_recoveries.has(user_id);
}

export function can_start_over_contact_keys(user_id: string): boolean {
  if (pending_recoveries.has(user_id)) return true;

  const facts = unproven_vaults.get(user_id) ?? last_vaults.get(user_id);

  return !!facts && facts_ownership(user_id, facts) === "lineage";
}

function read_retired(user_id: string): string[] {
  return read_fingerprints(retired_key(user_id));
}

function union(...lists: string[][]): string[] {
  return [...new Set(lists.flat())].slice(-MAX_LINEAGE_ENTRIES);
}

function is_retired_identity(user_id: string, facts: VaultFacts): boolean {
  return !!facts.identity && read_retired(user_id).includes(facts.identity);
}

function is_new_lineage(user_id: string, facts: VaultFacts): boolean {
  if (facts.generation > 0 || !facts.identity) return false;

  const seen = read_lineage(user_id);

  return seen.length > 0 && !seen.includes(facts.identity);
}

function is_untracked_same_lineage(
  user_id: string,
  facts: VaultFacts,
): boolean {
  if (facts.generation > 0) return false;
  if (facts.ready) return false;
  if (read_generation_ready(user_id)) return false;

  try {
    const current = localStorage.getItem(current_key(user_id));

    return current === null || (!!facts.identity && current === facts.identity);
  } catch {
    return false;
  }
}

function write_store(entries: Record<string, string | null>): boolean {
  try {
    for (const [key, value] of Object.entries(entries)) {
      if (value === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, value);
      }
    }

    return Object.entries(entries).every(
      ([key, value]) => localStorage.getItem(key) === value,
    );
  } catch (caught) {
    ignore_error("services/crypto/vault_generation:pin", caught);

    return false;
  }
}

export function pin_vault_generation(
  user_id: string,
  vault: GenerationVault,
): void {
  const facts = recorded_facts_of(user_id, vault);

  open_generations.set(user_id, facts.generation);
  pin_facts(user_id, facts);

  if (
    vault_ownership(user_id, vault) === "lineage" &&
    facts.generation >= read_vault_generation_pin(user_id)
  ) {
    raise_recovery_backup_floor(user_id, vault.recovery_backup_generation ?? 0);
  }
}

export function forget_open_generation(user_id: string): void {
  open_generations.delete(user_id);
}

export function forget_open_generations(): void {
  open_generations.clear();
}

function holds_every_seen_key(
  user_id: string,
  vault: GenerationVault,
): boolean {
  if (vault_generation(vault) < (open_generations.get(user_id) ?? 0)) {
    return false;
  }

  return saved_markers(user_id, vault) !== null;
}

function pin_facts(user_id: string, facts: VaultFacts): void {
  const { fingerprints, retired: carried } = facts;

  last_vaults.set(user_id, facts);
  if (!note_ownership(user_id, facts)) return;
  if (is_retired_identity(user_id, facts)) return;

  const retired = [...new Set([...read_retired(user_id), ...carried])];
  const ready = facts.ready || read_generation_ready(user_id);
  const store: Record<string, string | null> = {
    [retired_key(user_id)]: JSON.stringify(retired),
    [ready_key(user_id)]: ready ? "1" : null,
    [current_key(user_id)]: facts.identity || null,
    ...(facts.key_record === undefined
      ? {}
      : { [key_record_key(user_id)]: facts.key_record }),
  };

  if (is_new_lineage(user_id, facts)) {
    const replaced = read_lineage(user_id).filter(
      (id) => !fingerprints.includes(id),
    );

    write_store({
      ...store,
      [lineage_key(user_id)]: JSON.stringify(fingerprints),
      [retired_key(user_id)]: JSON.stringify([
        ...new Set([...retired, ...replaced]),
      ]),
    });

    return;
  }

  const generation = Math.max(
    facts.generation,
    read_vault_generation_pin(user_id),
  );

  write_store({
    ...store,
    [pin_key(user_id)]: generation > 0 ? String(generation) : null,
    [lineage_key(user_id)]: JSON.stringify(
      union(read_lineage(user_id), fingerprints).filter(
        (id) => !retired.includes(id),
      ),
    ),
  });
}

function is_pending_reset(user_id: string, facts: VaultFacts): boolean {
  const pending = pending_recoveries.get(user_id);

  return (
    !!pending?.is_reset &&
    pending.vault.identity === facts.identity &&
    facts.generation >= pending.vault.generation
  );
}

function ids_with_current_identity(identity: string): string[] {
  const prefix = HISTORY_KEY_PREFIXES.current;
  const ids: string[] = [];

  try {
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index) ?? "";

      if (key.startsWith(prefix) && localStorage.getItem(key) === identity) {
        ids.push(key.slice(prefix.length));
      }
    }
  } catch {
    return ids;
  }

  return ids;
}

export function unlinked_earlier_ids(
  user_id: string,
  vault: GenerationVault,
): string[] {
  if (!vault.identity_key) return [];

  const linked = read_earlier_ids(user_id);

  return ids_with_current_identity(
    identity_fingerprint(vault.identity_key),
  ).filter((id) => id !== user_id && !linked.includes(id));
}

export function join_vault_history(
  user_id: string,
  earlier_id: string,
  vault: GenerationVault,
): boolean {
  if (is_older_than_seen(earlier_id, vault)) return false;

  const retired = [
    ...new Set([...read_retired(user_id), ...read_retired(earlier_id)]),
  ];
  const earlier_generation = read_vault_generation_pin(earlier_id);
  const own_generation = read_vault_generation_pin(user_id);
  const generation = Math.max(own_generation, earlier_generation);
  const marked = with_saved_vault_markers(
    user_id,
    with_saved_vault_markers(earlier_id, vault),
  );

  return write_store({
    ...(vault_generation(vault) >= own_generation
      ? { [key_record_key(user_id)]: vault_key_record(user_id, marked) }
      : {}),
    [lineage_key(user_id)]: JSON.stringify(
      union(
        read_lineage(earlier_id),
        read_lineage(user_id),
        vault_fingerprints(vault),
      ).filter((id) => !retired.includes(id)),
    ),
    [retired_key(user_id)]: JSON.stringify(retired),
    ...(read_generation_ready(earlier_id) ? { [ready_key(user_id)]: "1" } : {}),
    [pin_key(user_id)]: generation > 0 ? String(generation) : null,
  });
}

export function is_rolled_back_vault(
  user_id: string,
  vault: GenerationVault,
): boolean {
  return (
    is_older_than_seen(user_id, vault) ||
    unlinked_earlier_ids(user_id, vault).some((id) =>
      is_older_than_seen(id, vault),
    )
  );
}

function is_older_than_seen(user_id: string, vault: GenerationVault): boolean {
  const facts = facts_of(vault);

  if (is_retired_identity(user_id, facts)) return true;
  if (is_pending_reset(user_id, facts)) return false;

  if (facts.generation >= read_vault_generation_pin(user_id)) {
    return false;
  }

  if (is_new_lineage(user_id, facts)) return false;

  if (is_untracked_same_lineage(user_id, facts)) return false;

  return !holds_every_seen_key(user_id, vault);
}

export const VAULT_ROLLED_BACK = "vault_rolled_back";

export function needs_higher_vault_generation(
  user_id: string | null | undefined,
): boolean {
  if (!user_id || !vault_history_writable(user_id)) return false;

  const open = open_generations.get(user_id);

  return open !== undefined && open < read_vault_generation_pin(user_id);
}

export class VaultRolledBackError extends Error {
  constructor() {
    super(VAULT_ROLLED_BACK);
    this.name = "VaultRolledBackError";
  }
}

export function refuse_rolled_back_vault(
  user_id: string | null | undefined,
  vault: GenerationVault,
): void {
  if (user_id && is_rolled_back_vault(user_id, vault)) {
    throw new VaultRolledBackError();
  }
}

export function apply_generation_markers(
  user_id: string,
  merged: EncryptedVault,
  ...sources: GenerationVault[]
): void {
  const retired = [
    ...new Set([
      ...read_retired(user_id),
      ...string_list(merged.retired_identity_fingerprints),
      ...sources.flatMap((source) =>
        string_list(source.retired_identity_fingerprints),
      ),
    ]),
  ];

  if (retired.length > 0) {
    merged.retired_identity_fingerprints = retired;
  } else {
    delete merged.retired_identity_fingerprints;
  }

  if (
    read_generation_ready(user_id) ||
    sources.some((source) => source.vault_generation_ready === true)
  ) {
    merged.vault_generation_ready = true;
  }
}

export function next_vault_generation(
  user_id: string,
  ...vaults: GenerationVault[]
): number {
  return (
    Math.max(
      read_vault_generation_pin(user_id),
      ...vaults.map((vault) => vault_generation(vault)),
    ) + 1
  );
}

function trusted_generation_floor(value: unknown): number {
  return typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value > 0 &&
    value <= MAX_SERVER_WRITE_COUNT
    ? value
    : 0;
}

function read_recovery_seen(user_id: string): number {
  try {
    return trusted_generation_floor(
      Number(localStorage.getItem(recovery_seen_key(user_id))),
    );
  } catch {
    return 0;
  }
}

function is_reported_write_count(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value >= 0 &&
    value <= MAX_SERVER_WRITE_COUNT
  );
}

function read_recovery_reported(user_id: string): boolean {
  try {
    return localStorage.getItem(recovery_reported_key(user_id)) === "1";
  } catch {
    return true;
  }
}

export function server_reports_new_recovery(
  user_id: string | null | undefined,
  server_recovered_write_count: unknown,
): boolean {
  if (!user_id) return false;
  if (!is_reported_write_count(server_recovered_write_count)) return false;

  const reported = trusted_generation_floor(server_recovered_write_count);

  if (reported === 0) return false;
  if (!read_recovery_reported(user_id)) return true;

  return reported > read_recovery_seen(user_id);
}

function is_reported_reset(
  user_id: string,
  facts: VaultFacts,
  server_recovered_write_count: unknown,
): boolean {
  const lineage = read_lineage_strictly(user_id);

  return (
    !!facts.identity &&
    !!lineage?.length &&
    !facts.fingerprints.some((id) => lineage.includes(id)) &&
    server_reports_new_recovery(user_id, server_recovered_write_count)
  );
}

export function accept_recovered_vault(
  user_id: string | null | undefined,
  vault: GenerationVault,
  server_recovered_write_count: unknown,
): boolean {
  if (!user_id) return false;
  if (!is_reported_write_count(server_recovered_write_count)) return false;

  const facts = facts_of(vault);

  if (is_retired_identity(user_id, facts)) return false;

  if (facts.generation < read_vault_generation_pin(user_id)) {
    if (!is_reported_reset(user_id, facts, server_recovered_write_count)) {
      return false;
    }
    pending_recoveries.set(user_id, {
      vault: recorded_facts_of(user_id, vault),
      count: trusted_generation_floor(server_recovered_write_count),
      is_reset: true,
    });
    note_ownership(user_id, facts);

    return false;
  }

  if (!note_ownership(user_id, facts)) {
    if (!server_reports_new_recovery(user_id, server_recovered_write_count)) {
      return false;
    }

    pending_recoveries.set(user_id, {
      vault: recorded_facts_of(user_id, vault),
      count: trusted_generation_floor(server_recovered_write_count),
    });

    return false;
  }

  const first_report = !read_recovery_reported(user_id);
  const seen = read_recovery_seen(user_id);
  const marker = Math.max(
    trusted_generation_floor(server_recovered_write_count),
    seen,
  );

  if (!first_report && marker <= seen) return false;

  const recorded = {
    [recovery_reported_key(user_id)]: "1",
    [recovery_seen_key(user_id)]: marker > 0 ? String(marker) : null,
  };

  write_store(recorded);

  return (
    marker > seen &&
    facts_ownership(user_id, facts) === "lineage" &&
    facts.generation > read_vault_generation_pin(user_id)
  );
}

export function rebaseline_recovery_seen(
  user_id: string | null | undefined,
  server_recovered_write_count: unknown,
  vault?: GenerationVault,
): void {
  if (!user_id) return;
  if (
    vault
      ? !is_proven_owner(user_id, facts_of(vault))
      : !vault_history_writable(user_id)
  ) {
    return;
  }
  if (!is_reported_write_count(server_recovered_write_count)) return;
  if (!read_recovery_reported(user_id)) return;
  const current = trusted_generation_floor(server_recovered_write_count);

  if (read_recovery_seen(user_id) >= current) return;
  write_store({ [recovery_seen_key(user_id)]: String(current) });
}

export function recovered_vault_generation(
  server_write_count: unknown,
  device_pin: unknown,
  ...vaults: GenerationVault[]
): number {
  const highest = Math.max(
    trusted_generation_floor(server_write_count),
    trusted_generation_floor(device_pin),
    ...vaults.map((vault) => vault_generation(vault)),
  );
  const raised = highest + RESET_GENERATION_STEP;

  return raised <= MAX_SERVER_WRITE_COUNT ? raised : highest + 1;
}

function retire_replaced_lineage(user_id: string, facts: VaultFacts): void {
  const replaced = union(read_retired(user_id), read_lineage(user_id)).filter(
    (id) => !facts.fingerprints.includes(id),
  );

  write_store({
    [retired_key(user_id)]: JSON.stringify(replaced),
    [lineage_key(user_id)]: JSON.stringify(facts.fingerprints),
    [pin_key(user_id)]: facts.generation > 0 ? String(facts.generation) : null,
  });
}

export function apply_pending_recovery(user_id: string): boolean {
  const pending = pending_recoveries.get(user_id);

  if (!pending) return false;

  pending_recoveries.delete(user_id);
  if (is_retired_identity(user_id, pending.vault)) return false;
  if (pending.is_reset) {
    retire_replaced_lineage(user_id, pending.vault);
  } else if (pending.vault.generation < read_vault_generation_pin(user_id)) {
    return false;
  }

  const marker = Math.max(pending.count, read_recovery_seen(user_id));

  write_store({
    [recovery_reported_key(user_id)]: "1",
    [recovery_seen_key(user_id)]: String(marker),
  });
  confirm_facts(user_id, pending.vault);

  return true;
}

export function confirm_vault_owner(
  user_id: string,
  vault?: GenerationVault,
): void {
  const owned = vault
    ? recorded_facts_of(user_id, vault)
    : (unproven_vaults.get(user_id) ?? last_vaults.get(user_id));

  if (owned) confirm_facts(user_id, owned);
}

function confirm_facts(user_id: string, facts: VaultFacts): void {
  proven_owners.set(user_id, facts.identity);
  pin_facts(user_id, facts);
}

export function forget_vault_ownership(): void {
  proven_owners.clear();
  unproven_vaults.clear();
  pending_recoveries.clear();
  history_blocked.clear();
  last_vaults.clear();
  open_generations.clear();
}

export function vault_owner_proven(user_id: string): boolean {
  return last_vaults.has(user_id) && !history_blocked.has(user_id);
}

export function forget_vault_history(user_id: string): void {
  for (const prefix of VAULT_HISTORY_KEY_PREFIXES) {
    try {
      localStorage.removeItem(`${prefix}${user_id}`);
    } catch {
      return;
    }
  }
  proven_owners.delete(user_id);
  unproven_vaults.delete(user_id);
  pending_recoveries.delete(user_id);
  history_blocked.delete(user_id);
  last_vaults.delete(user_id);
  open_generations.delete(user_id);
}

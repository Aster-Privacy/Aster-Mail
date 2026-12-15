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
  own_address_form,
  own_custom_domain,
  own_domain_form,
} from "./own_address_form";
import {
  begin_own_address_release,
  held_own_address_forms,
  release_own_address_forms,
  rows_proving_own_address,
  type OwnAddressReleaseStart,
} from "./own_address_lookup";
import {
  forget_own_forms,
  remember_created_own_address,
  was_own_address,
} from "./own_address_memory";
import {
  load_own_address_proof_keys,
  proves_own_alias,
  proves_own_domain_address,
} from "./own_address_proof";
import { type OwnAddressTombstone } from "./own_address_tombstones";

export interface DeletedAliasRow {
  id: string;
  local_part: string;
  domain: string;
  full_address: string;
  alias_address_hash?: string;
  decryption_failed?: boolean;
  local_part_from_server?: boolean;
}

export interface DeletedDomainRow {
  id: string;
  domain_name: string;
}

export interface DeletedDomainAddressRow {
  id?: string;
  domain_id: string;
  local_part: string;
  local_part_hash?: string;
}

export interface RestoredAliasRow {
  local_part: string;
  domain: string;
  alias_address_hash?: string;
}

export type { OwnAddressReleaseStart };

const HELD_IN_VAULT = "vault";

export function begin_address_release(): OwnAddressReleaseStart {
  return begin_own_address_release();
}

async function proven_only_where(
  form: string,
  allowed: (row: string) => boolean,
  start: OwnAddressReleaseStart,
): Promise<boolean> {
  const proving = await rows_proving_own_address(form, start);

  return proving.complete && [...proving.rows].every(allowed);
}

function proven_only_by(
  form: string,
  row_key: string,
  start: OwnAddressReleaseStart,
): Promise<boolean> {
  return proven_only_where(form, (row) => row === row_key, start);
}

function proven_only_within(
  form: string,
  row_prefix: string,
  start: OwnAddressReleaseStart,
): Promise<boolean> {
  return proven_only_where(form, (row) => row.startsWith(row_prefix), start);
}

async function release_forms(
  tombstones: OwnAddressTombstone[],
  start: OwnAddressReleaseStart,
): Promise<void> {
  if (tombstones.length === 0) return;

  const forms = await release_own_address_forms(tombstones, start);

  if (forms.length) await forget_own_forms(forms);
}

async function on_ghost_domain(row: DeletedAliasRow): Promise<boolean> {
  const { GHOST_DOMAIN } = await import("@/services/api/ghost_aliases");

  return own_domain_form(row.domain) === own_domain_form(GHOST_DOMAIN);
}

async function ghost_shaped(row: RestoredAliasRow): Promise<boolean> {
  const { GHOST_DOMAIN, LEGACY_GHOST_DOMAINS, is_ghost_local_part } =
    await import("@/services/api/ghost_aliases");
  const domain = own_domain_form(row.domain);

  return (
    domain === own_domain_form(GHOST_DOMAIN) ||
    (LEGACY_GHOST_DOMAINS.some(
      (legacy) => own_domain_form(legacy) === domain,
    ) &&
      is_ghost_local_part(row.local_part))
  );
}

function proof_keys_unless(duplicated: boolean) {
  return duplicated
    ? Promise.resolve(null)
    : load_own_address_proof_keys().catch(() => null);
}

function shares_domain_name(
  domain: DeletedDomainRow,
  listed: DeletedDomainRow[],
): boolean {
  const name = own_domain_form(domain.domain_name);

  return listed.some(
    (other) =>
      other.id !== domain.id && own_domain_form(other.domain_name) === name,
  );
}

async function release_listed_alias(
  start: OwnAddressReleaseStart,
  row: DeletedAliasRow,
  listed: DeletedAliasRow[],
  kind: string,
): Promise<void> {
  const form = own_address_form(row.full_address);

  if (
    !form ||
    row.decryption_failed ||
    row.local_part_from_server ||
    !row.alias_address_hash ||
    own_address_form(`${row.local_part}@${row.domain}`) !== form ||
    (await ghost_shaped(row)) !== (kind === "ghost") ||
    (kind === "ghost" && !(await on_ghost_domain(row)))
  ) {
    return;
  }

  const keys = await proof_keys_unless(
    listed.some(
      (other) =>
        other.id !== row.id && own_address_form(other.full_address) === form,
    ),
  );

  if (
    !keys ||
    !(await proves_own_alias(
      keys,
      row.local_part,
      row.domain,
      row.alias_address_hash,
    )) ||
    !(await proven_only_by(form, `${kind}:${row.id}`, start))
  ) {
    return;
  }

  await release_forms(
    [{ form, row_key: `${kind}:${row.id}`, proof: row.alias_address_hash }],
    start,
  );
}

export function release_deleted_alias(
  start: OwnAddressReleaseStart,
  row: DeletedAliasRow,
  listed: DeletedAliasRow[] = [],
): Promise<void> {
  return release_listed_alias(start, row, listed, "alias");
}

export function release_deleted_ghost_alias(
  start: OwnAddressReleaseStart,
  row: DeletedAliasRow,
  listed: DeletedAliasRow[] = [],
): Promise<void> {
  return release_listed_alias(start, row, listed, "ghost");
}

export async function remember_restored_alias(
  row: RestoredAliasRow,
): Promise<void> {
  const address = `${row.local_part}@${row.domain}`;

  if (!own_address_form(address) || !(await was_own_address(address))) return;

  await remember_created_own_address(address);
}

export async function remember_extended_ghost_alias(
  row: RestoredAliasRow,
): Promise<void> {
  if (!(await ghost_shaped(row))) return;

  await remember_restored_alias(row);
}

export async function release_deleted_domain_address(
  start: OwnAddressReleaseStart,
  address: DeletedDomainAddressRow & { id: string },
  domain: DeletedDomainRow,
  listed_addresses: DeletedDomainAddressRow[] = [],
  listed_domains: DeletedDomainRow[] = [],
): Promise<void> {
  const form = own_address_form(`${address.local_part}@${domain.domain_name}`);
  const row_key = `domain:${domain.id}:${address.id}`;

  if (!form || address.domain_id !== domain.id || !address.local_part_hash) {
    return;
  }

  const keys = await proof_keys_unless(
    shares_domain_name(domain, listed_domains) ||
      listed_addresses.some(
        (other) =>
          other.id !== address.id &&
          other.domain_id === domain.id &&
          own_address_form(`${other.local_part}@${domain.domain_name}`) ===
            form,
      ),
  );

  if (
    !keys ||
    !(await proves_own_domain_address(
      keys,
      address.local_part,
      domain.domain_name,
      address.local_part_hash,
    )) ||
    !(await proven_only_by(form, row_key, start))
  ) {
    return;
  }

  await release_forms(
    [{ form, row_key, proof: address.local_part_hash }],
    start,
  );
}

export async function release_deleted_domain(
  start: OwnAddressReleaseStart,
  domain: DeletedDomainRow,
  addresses: DeletedDomainAddressRow[],
  listed: DeletedDomainRow[] = [],
): Promise<void> {
  const name = own_domain_form(domain.domain_name);

  if (!name) return;

  const keys = await proof_keys_unless(shares_domain_name(domain, listed));

  if (!keys) return;

  const row_prefix = `domain:${domain.id}:`;
  const candidates = new Map<string, OwnAddressTombstone>();

  for (const address of addresses) {
    if (address.domain_id !== domain.id) continue;

    const form = own_address_form(
      `${address.local_part}@${domain.domain_name}`,
    );

    if (
      form &&
      address.local_part_hash &&
      (await proves_own_domain_address(
        keys,
        address.local_part,
        domain.domain_name,
        address.local_part_hash,
      ))
    ) {
      candidates.set(form, {
        form,
        row_key: `${row_prefix}${address.id ?? ""}`,
        proof: address.local_part_hash,
      });
    }
  }

  const custom_name = own_custom_domain(domain.domain_name);

  if (custom_name) {
    for (const form of await held_own_address_forms()) {
      if (domain_of_form(form) === custom_name && !candidates.has(form)) {
        candidates.set(form, {
          form,
          row_key: `domain:${domain.id}`,
          proof: HELD_IN_VAULT,
        });
      }
    }
  }

  const tombstones: OwnAddressTombstone[] = [];

  for (const [form, tombstone] of candidates) {
    if (await proven_only_within(form, row_prefix, start)) {
      tombstones.push(tombstone);
    }
  }

  await release_forms(tombstones, start);
}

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
import { canonical_address_form } from "./crypto/address_identity_entry";

export interface OwnAddressLists {
  forms: Set<string>;
  catch_all_domains: Set<string>;
}

const lists_by_viewer = new Map<string, Promise<OwnAddressLists>>();
let generation = 0;

function require_complete<T>(rows: T[] | undefined, expected: number): T[] {
  if (!rows || rows.length < expected) {
    throw new Error("own address list incomplete");
  }

  return rows;
}

async function alias_addresses(): Promise<string[]> {
  const { list_all_aliases, decrypt_aliases } = await import(
    "@/services/api/aliases"
  );
  const listed = await list_all_aliases();

  if ("error" in listed) throw new Error("own address list unavailable");

  const rows = require_complete(listed.aliases, listed.total);
  const readable = (await decrypt_aliases(rows)).filter(
    (alias) => !alias.decryption_failed,
  );

  return require_complete(readable, rows.length).map(
    (alias) => alias.full_address,
  );
}

async function domain_lists(): Promise<{
  addresses: string[];
  catch_all_domains: string[];
}> {
  const { list_domains, list_domain_addresses, decrypt_domain_addresses } =
    await import("@/services/api/domains");
  const listed = await list_domains();
  const domains = require_complete(
    listed.data?.domains,
    listed.data?.total ?? 0,
  );
  const addresses: string[] = [];
  const catch_all_domains: string[] = [];

  for (const domain of domains) {
    const name = domain.domain_name.toLowerCase();

    if (domain.status !== "active") continue;
    if (domain.catch_all_enabled) {
      catch_all_domains.push(name);
      continue;
    }

    const response = await list_domain_addresses(domain.id);
    const rows = require_complete(
      response.data?.addresses,
      response.data?.total ?? 0,
    );
    const readable = require_complete(
      await decrypt_domain_addresses(rows),
      rows.length,
    );

    addresses.push(
      ...readable.map((address) => `${address.local_part}@${name}`),
    );
  }

  return { addresses, catch_all_domains };
}

async function load_lists(): Promise<OwnAddressLists> {
  const [aliases, domains] = await Promise.all([
    alias_addresses(),
    domain_lists(),
  ]);

  return {
    forms: new Set(
      [...aliases, ...domains.addresses]
        .map((address) => canonical_address_form(address))
        .filter(Boolean),
    ),
    catch_all_domains: new Set(domains.catch_all_domains),
  };
}

export function own_address_lists_generation(): number {
  return generation;
}

export function own_address_lists(
  viewer: string,
  started_generation: number,
): Promise<OwnAddressLists> {
  const known = lists_by_viewer.get(viewer);

  if (known) return known;

  const loading = load_lists();

  if (started_generation !== generation) return loading;

  lists_by_viewer.set(viewer, loading);
  loading.catch(() => {
    if (lists_by_viewer.get(viewer) === loading) lists_by_viewer.delete(viewer);
  });

  return loading;
}

export function is_listed_own_address(
  lists: OwnAddressLists,
  address: string,
): boolean {
  const form = canonical_address_form(address);

  return (
    lists.forms.has(form) ||
    lists.catch_all_domains.has(form.slice(form.lastIndexOf("@") + 1))
  );
}

export function forget_own_address_lists(viewer: string): void {
  generation += 1;
  lists_by_viewer.delete(viewer);
}

export function clear_own_address_lists(): void {
  generation += 1;
  lists_by_viewer.clear();
}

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
export const PRIMARY_ADDRESS_ID = "primary";

export interface AddressedSignature {
  alias_id: string | null;
  address_ids?: string[];
  is_default?: boolean;
}

export interface NamedSignature extends AddressedSignature {
  id: string;
  name: string;
}

export interface AddressCandidate {
  id: string;
  email: string;
  type: string;
  is_enabled: boolean;
  is_catch_all?: boolean;
}

export interface PickerAddress {
  id: string;
  email: string;
  is_primary: boolean;
  is_off: boolean;
}

export interface AddressGroup {
  domain: string;
  addresses: PickerAddress[];
}

const PICKER_TYPES = new Set(["primary", "alias", "domain", "ghost"]);

export function bare_address_id(id: string): string {
  return id.replace(/^(domain|ghost)-/, "");
}

export function signature_addresses(signature: AddressedSignature): string[] {
  if (signature.address_ids) return signature.address_ids;

  return signature.alias_id ? [signature.alias_id] : [];
}

export function includes_address(ids: string[], id: string): boolean {
  const target = bare_address_id(id);

  return ids.some((entry) => bare_address_id(entry) === target);
}

export function signature_has_address(
  signature: AddressedSignature,
  id: string,
): boolean {
  return includes_address(signature_addresses(signature), id);
}

export function same_addresses(left: string[], right: string[]): boolean {
  return (
    left.every((id) => includes_address(right, id)) &&
    right.every((id) => includes_address(left, id))
  );
}

export function without_address(ids: string[], id: string): string[] {
  const target = bare_address_id(id);

  return ids.filter((entry) => bare_address_id(entry) !== target);
}

export function toggle_address(
  selected: string[],
  id: string,
  multiple: boolean,
): string[] {
  if (includes_address(selected, id)) return without_address(selected, id);

  return multiple ? [...selected, id] : [id];
}

export function toggle_address_group(
  selected: string[],
  group: AddressGroup,
): string[] {
  const ids = group.addresses.map((address) => address.id);

  if (ids.every((id) => includes_address(selected, id))) {
    return selected.filter((id) => !includes_address(ids, id));
  }

  return [...selected, ...ids.filter((id) => !includes_address(selected, id))];
}

export function legacy_alias_id(selected: string[]): string | null {
  return selected.find((id) => id !== PRIMARY_ADDRESS_ID) ?? null;
}

export function address_owner<T extends NamedSignature>(
  signatures: T[],
  id: string,
  editing_id: string | null,
): T | null {
  return (
    signatures.find(
      (signature) =>
        signature.id !== editing_id && signature_has_address(signature, id),
    ) ?? null
  );
}

function domain_of(email: string): string {
  return email.slice(email.lastIndexOf("@") + 1).toLowerCase();
}

export function build_address_groups(
  options: AddressCandidate[],
  assigned: string[],
  multiple: boolean,
): AddressGroup[] {
  const seen = new Set<string>();
  const groups = new Map<string, PickerAddress[]>();
  let primary_domain = "";

  for (const option of options) {
    if (!PICKER_TYPES.has(option.type) || option.is_catch_all) continue;

    const is_primary = option.type === PRIMARY_ADDRESS_ID;

    if (is_primary) primary_domain = domain_of(option.email);
    if (is_primary && !multiple) continue;
    if (!option.is_enabled && !includes_address(assigned, option.id)) continue;

    const key = option.email.toLowerCase();

    if (seen.has(key)) continue;
    seen.add(key);

    const domain = domain_of(option.email);

    groups.set(domain, [
      ...(groups.get(domain) ?? []),
      {
        id: option.id,
        email: option.email,
        is_primary,
        is_off: !option.is_enabled,
      },
    ]);
  }

  return [...groups.entries()]
    .sort(([left], [right]) => {
      if (left === primary_domain) return -1;
      if (right === primary_domain) return 1;

      return left.localeCompare(right);
    })
    .map(([domain, addresses]) => ({
      domain,
      addresses: addresses.sort((left, right) => {
        if (left.is_primary !== right.is_primary) {
          return left.is_primary ? -1 : 1;
        }

        return left.email.localeCompare(right.email);
      }),
    }));
}

export function used_addresses(
  signature: AddressedSignature,
  options: AddressCandidate[],
): string[] {
  const emails = signature_addresses(signature).flatMap((id) => {
    const match = options.find(
      (option) => bare_address_id(option.id) === bare_address_id(id),
    );

    return match ? [match.email] : [];
  });

  return emails.sort((left, right) => left.localeCompare(right));
}

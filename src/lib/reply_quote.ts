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
export type quote_basis =
  | { kind: "open" }
  | { kind: "pgp"; signed_by: string | null }
  | { kind: "unproven" };

export interface quote_rule_input {
  basis: quote_basis;
  body_shown: boolean;
  recipients: string[];
  own_addresses: string[];
}

export interface quote_send_input extends quote_rule_input {
  confirmed_for: string[] | null;
}

export function normalize_quote_address(address: string): string {
  return address.trim().toLowerCase();
}

export function quote_recipient_set(
  recipients: string[],
  own_addresses: string[],
): string[] {
  const own = new Set(own_addresses.map(normalize_quote_address));
  const others = recipients
    .map(normalize_quote_address)
    .filter((address) => address.length > 0 && !own.has(address));

  return Array.from(new Set(others)).sort();
}

export function quote_allowed_by_default({
  basis,
  body_shown,
  recipients,
  own_addresses,
}: quote_rule_input): boolean {
  if (basis.kind === "open") return true;
  if (basis.kind !== "pgp" || !basis.signed_by || !body_shown) return false;

  const signer = normalize_quote_address(basis.signed_by);
  const others = quote_recipient_set(recipients, own_addresses);

  return (
    recipients.some((address) => normalize_quote_address(address) === signer) &&
    others.every((address) => address === signer)
  );
}

export function confirmation_covers(
  confirmed_for: string[] | null,
  recipients: string[],
  own_addresses: string[],
): boolean {
  if (!confirmed_for) return false;

  const confirmed = new Set(confirmed_for);

  return quote_recipient_set(recipients, own_addresses).every((address) =>
    confirmed.has(address),
  );
}

export function quote_may_be_sent(input: quote_send_input): boolean {
  return (
    quote_allowed_by_default(input) ||
    confirmation_covers(
      input.confirmed_for,
      input.recipients,
      input.own_addresses,
    )
  );
}

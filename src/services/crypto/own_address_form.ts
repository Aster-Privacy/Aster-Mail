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
import { canonical_address_form } from "./address_identity_entry";
import { canonical_peer_address } from "./peer_address";

const BUILT_IN_DOMAINS = [
  "aster.me",
  "astermail.org",
  "aster.cx",
  "astermail.me",
  "astermail.net",
  "aster.me",
  "realiased.me",
];

export function own_domain_form(domain: string): string {
  const trimmed = domain.trim().toLowerCase().replace(/\.+$/, "");

  if (!trimmed || /[^\p{L}\p{N}.-]/u.test(trimmed)) return "";

  try {
    return new URL(`http://${trimmed}`).hostname.replace(/\.+$/, "");
  } catch {
    return "";
  }
}

export function is_built_in_domain(domain: string): boolean {
  return BUILT_IN_DOMAINS.some(
    (built_in) => domain === built_in || domain.endsWith(`.${built_in}`),
  );
}

export function is_system_alias_domain(domain: string): boolean {
  const form = own_domain_form(domain);

  return !!form && BUILT_IN_DOMAINS.includes(form);
}

export function own_custom_domain(domain: string): string {
  const form = own_domain_form(domain);

  return form && !is_built_in_domain(form) ? form : "";
}

function plain_address_form(trimmed: string): string {
  const at = trimmed.lastIndexOf("@");

  if (at <= 0) return "";

  const domain = own_domain_form(trimmed.slice(at + 1));

  return domain
    ? canonical_address_form(`${trimmed.slice(0, at)}@${domain}`)
    : "";
}

export function own_address_form(address: string): string {
  return plain_address_form(canonical_peer_address(address) ?? address.trim());
}

export function is_respelled_address(address: string): boolean {
  return !plain_address_form(address.trim()) && !!own_address_form(address);
}

export function is_unreadable_address(address: string): boolean {
  return (
    address.normalize("NFKC").includes("@") &&
    canonical_peer_address(address) === null
  );
}

export function domain_of_form(form: string): string {
  return form.slice(form.lastIndexOf("@") + 1);
}

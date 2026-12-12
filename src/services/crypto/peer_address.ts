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
import { unicode_domain } from "./punycode_label";

import { has_at_sign_lookalike } from "@/lib/at_sign_lookalikes";

const MAX_ADDRESS_LENGTH = 254;
const MAX_DOMAIN_LENGTH = 253;
const HIDDEN_OR_SPACE = /[\p{C}\p{Z}\s]/u;
const LOCAL_FORBIDDEN = /["(),:;<>[\]\\@]/;
const DOMAIN_ASCII_ALLOWED = /^[a-z0-9._-]$/;
const DOMAIN_LABEL = /^[a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9_])?$/;
const NUMERIC_LABEL = /^[0-9]+$/;

export interface PeerAddressParts {
  local: string;
  domain: string;
}

function unwrap_brackets(trimmed: string): string | null {
  const open = trimmed.lastIndexOf("<");

  if (open === -1) return trimmed.includes(">") ? null : trimmed;
  if (!trimmed.endsWith(">")) return null;

  const inner = trimmed.slice(open + 1, -1).trim();

  return inner.includes("<") || inner.includes(">") ? null : inner;
}

function has_only_domain_characters(domain: string): boolean {
  for (const character of domain) {
    if (
      character.charCodeAt(0) < 0x80 &&
      !DOMAIN_ASCII_ALLOWED.test(character)
    ) {
      return false;
    }
  }

  return true;
}

function ascii_domain(domain: string): string | null {
  if (!domain || HIDDEN_OR_SPACE.test(domain)) return null;
  if (!has_only_domain_characters(domain)) return null;

  let host: string;

  try {
    host = new URL(`http://${domain}/`).hostname;
  } catch {
    return null;
  }

  const bare = host.endsWith(".") ? host.slice(0, -1) : host;
  const labels = bare.split(".");

  if (!bare || bare.length > MAX_DOMAIN_LENGTH) return null;
  if (NUMERIC_LABEL.test(labels[labels.length - 1])) return null;
  if (!labels.every((label) => DOMAIN_LABEL.test(label))) return null;

  return bare;
}

function canonical_local(local: string): string | null {
  if (!local || HIDDEN_OR_SPACE.test(local) || LOCAL_FORBIDDEN.test(local)) {
    return null;
  }

  return local.toLowerCase().normalize("NFC");
}

export function parse_peer_address(raw: string): PeerAddressParts | null {
  if (has_at_sign_lookalike(raw)) return null;

  const inner = unwrap_brackets(raw.trim());

  if (!inner) return null;

  const at = inner.indexOf("@");

  if (at === -1 || at !== inner.lastIndexOf("@")) return null;

  const local = canonical_local(inner.slice(0, at));
  const domain = ascii_domain(inner.slice(at + 1).toLowerCase());

  if (!local || !domain) return null;
  if (local.length + domain.length + 1 > MAX_ADDRESS_LENGTH) return null;

  return { local, domain };
}

export function canonical_peer_address(raw: string): string | null {
  const parts = parse_peer_address(raw);

  return parts ? `${parts.local}@${parts.domain}` : null;
}

export function unicode_address_form(address: string): string | null {
  const at = address.lastIndexOf("@");

  if (at === -1) return null;

  const domain = unicode_domain(address.slice(at + 1));

  return domain === null ? null : `${address.slice(0, at)}@${domain}`;
}

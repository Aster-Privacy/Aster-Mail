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
export interface BlockTarget {
  value: string;
  is_domain: boolean;
  domain: string;
}

const MAX_DOMAIN_LENGTH = 253;
const MAX_ADDRESS_LENGTH = 320;
const FORBIDDEN_DOMAIN_CHARS = /[\s/\?#:@<>,;"'()[\]]/;
const ASCII_ONLY = /^[\x21-\x7e]*$/;

const UNBLOCKABLE_DOMAINS = new Set(["astermail.org", "aster.cx", "aster.me"]);
const UNBLOCKABLE_LOCAL_PARTS = new Set([
  "noreply",
  "no-reply",
  "updates",
  "mailer-daemon",
  "postmaster",
  "hello",
  "support",
  "security",
  "privacy",
  "billing",
  "abuse",
  "legal",
  "press",
  "team",
]);

function to_ascii_domain(domain: string): string | null {
  if (ASCII_ONLY.test(domain)) return domain;

  try {
    const hostname = new URL(`http://${domain}/`).hostname;

    if (!hostname || !ASCII_ONLY.test(hostname)) return null;

    return hostname.toLowerCase();
  } catch {
    return null;
  }
}

function clean_domain(raw: string): string | null {
  const stripped = raw.replace(/\.+$/, "");

  if (!stripped || FORBIDDEN_DOMAIN_CHARS.test(stripped)) return null;

  const ascii = to_ascii_domain(stripped);

  if (!ascii) return null;
  if (!ascii.includes(".")) return null;
  if (ascii.startsWith(".") || ascii.includes("..")) return null;
  if (ascii.length > MAX_DOMAIN_LENGTH) return null;

  return ascii;
}

export function normalize_block_target(input: string): BlockTarget | null {
  let text = input.trim();

  if (text.startsWith("<") && text.endsWith(">")) {
    text = text.slice(1, -1).trim();
  }

  text = text.toLowerCase();

  if (!text) return null;

  const at_index = text.lastIndexOf("@");

  if (text.startsWith("@") || at_index < 0) {
    const domain = clean_domain(text.startsWith("@") ? text.slice(1) : text);

    if (!domain) return null;

    return { value: domain, is_domain: true, domain };
  }

  const local_part = text.slice(0, at_index);
  const domain = clean_domain(text.slice(at_index + 1));

  if (!local_part || !domain) return null;
  if (/\s/.test(local_part)) return null;

  const value = `${local_part}@${domain}`;

  if (value.length > MAX_ADDRESS_LENGTH) return null;

  return { value, is_domain: false, domain };
}

export function normalize_block_input(
  input: string,
  as_domain: boolean,
): BlockTarget | null {
  const trimmed = input.trim();

  if (!as_domain) {
    const target = normalize_block_target(trimmed);

    return target && !target.is_domain ? target : null;
  }

  const without_scheme = trimmed
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");
  const bare = without_scheme.startsWith("@")
    ? without_scheme
    : `@${without_scheme}`;

  return normalize_block_target(bare);
}

export async function sha256_hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function is_unblockable_target(target: BlockTarget): boolean {
  if (target.is_domain) return false;
  if (!UNBLOCKABLE_DOMAINS.has(target.domain)) return false;

  const local_part = target.value.slice(0, target.value.lastIndexOf("@"));

  return UNBLOCKABLE_LOCAL_PARTS.has(local_part);
}

export function domain_covers(block_domain: string, domain: string): boolean {
  return domain === block_domain || domain.endsWith(`.${block_domain}`);
}

export function target_matches_sender(
  target: BlockTarget,
  sender_email: string,
): boolean {
  const sender = normalize_block_target(sender_email);

  if (!sender || sender.is_domain) return false;
  if (target.is_domain) return domain_covers(target.value, sender.domain);

  if (sender.value === target.value) return true;

  const target_local = target.value.slice(0, target.value.lastIndexOf("@"));

  if (target_local.includes("+") || sender.domain !== target.domain) {
    return false;
  }

  const sender_local = sender.value.slice(0, sender.value.lastIndexOf("@"));
  const plus_index = sender_local.indexOf("+");

  return plus_index > 0 && sender_local.slice(0, plus_index) === target_local;
}

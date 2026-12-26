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
import type { SenderVerificationStatus } from "@/types/email";

import {
  parse_original_sender,
  resolve_forwarding_display,
} from "@/utils/forwarding_alias";

const ADDRESS = /^[^\s<>,;:"]+@[^\s<>,;:"]+$/;

function from_address(value: string): string | null {
  const trimmed = value.trim();
  const bracketed = /<([^<>]*)>\s*$/.exec(trimmed);
  const address = (bracketed ? bracketed[1] : trimmed).trim();

  return ADDRESS.test(address) ? address.toLowerCase() : null;
}

function signed_from_values(entity: string): string[] {
  const end = entity.search(/\r?\n\r?\n/);
  const headers = (end < 0 ? entity : entity.slice(0, end)).replace(
    /\r?\n[ \t]+/g,
    " ",
  );

  if (!/^content-type\s*:/im.test(headers)) return [];

  return Array.from(
    headers.matchAll(/^from[ \t]*:(.*)$/gim),
    (match) => match[1],
  );
}

export function signed_from_differs(
  entity: string,
  sender_email: string,
): boolean {
  const expected = sender_email.trim().toLowerCase();

  return signed_from_values(entity).some((value) => {
    const address = from_address(value);

    return address !== null && address !== expected;
  });
}

export function signed_from_name(entity: string): string | undefined {
  const [value] = signed_from_values(entity);

  return value ? parse_original_sender(value.trim())?.name : undefined;
}

function comparable_name(name: string | undefined): string {
  return (name ?? "")
    .normalize("NFC")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^"(.*)"$/, "$1")
    .trim();
}

export function shown_sender_verification(
  signature: {
    sender_verification?: SenderVerificationStatus;
    signed_from_name?: string;
  },
  shown: {
    from?: { name?: string; email: string };
    raw_headers?: { name: string; value: string }[];
  },
): SenderVerificationStatus | undefined {
  if (signature.sender_verification !== "verified") {
    return signature.sender_verification;
  }

  const forwarded = resolve_forwarding_display(shown.from, shown.raw_headers, {
    sender_aligned: true,
  });

  if (forwarded) return "signed";

  const signed_name = comparable_name(signature.signed_from_name);
  const shown_name = comparable_name(shown.from?.name);

  return signed_name && shown_name && signed_name !== shown_name
    ? "signed"
    : "verified";
}

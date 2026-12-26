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
import type { MemberConsentRequest } from "@/services/api/family_org";

import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

const encoder = new TextEncoder();

function compare_keys(left: string, right: string): number {
  const left_bytes = encoder.encode(left);
  const right_bytes = encoder.encode(right);

  if (left_bytes.length !== right_bytes.length) {
    return left_bytes.length - right_bytes.length;
  }

  const index = left_bytes.findIndex((byte, at) => byte !== right_bytes[at]);

  return index < 0 ? 0 : left_bytes[index] - right_bytes[index];
}

export function jsonb_text(value: unknown): string | null {
  if (value === null || typeof value === "boolean") return String(value);
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "number") {
    const text = String(value);

    return Number.isFinite(value) && !text.includes("e") ? text : null;
  }
  if (Array.isArray(value)) {
    const items = value.map(jsonb_text);

    return items.includes(null) ? null : `[${items.join(", ")}]`;
  }
  if (typeof value !== "object") return null;

  const fields = value as Record<string, unknown>;
  const entries = Object.keys(fields)
    .sort(compare_keys)
    .map((key) => {
      const text = jsonb_text(fields[key]);

      return text === null ? null : `${JSON.stringify(key)}: ${text}`;
    });

  return entries.includes(null) ? null : `{${entries.join(", ")}}`;
}

export function consent_payload_hash(
  request: MemberConsentRequest,
): string | null {
  const { kind, description, payload, change } = request;

  if (
    typeof payload !== "object" ||
    payload === null ||
    Array.isArray(payload)
  ) {
    return null;
  }

  const text = jsonb_text({
    kind,
    description,
    payload: change ? { ...payload, change } : payload,
  });

  return text === null ? null : bytesToHex(sha256(encoder.encode(text)));
}

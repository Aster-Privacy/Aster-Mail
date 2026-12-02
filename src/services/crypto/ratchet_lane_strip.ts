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
import { get_vault_from_memory } from "./memory_key_store";
import { upload_to_escrow } from "./message_escrow";
import { parse_ratchet_envelope } from "./ratchet_types";

export function without_recovery_lanes(
  data: Record<string, unknown>,
): Record<string, unknown> | null {
  let changed = false;
  const next: Record<string, unknown> = { ...data };

  for (const [field, value] of Object.entries(data)) {
    const envelope =
      typeof value === "string" ? parse_ratchet_envelope(value) : null;

    if (!envelope) continue;

    const recipients = Object.values(envelope.recipients);

    if (!recipients.some((recipient) => recipient.recovery)) continue;

    recipients.forEach((recipient) => delete recipient.recovery);
    next[field] = JSON.stringify(envelope);
    changed = true;
  }

  return changed ? next : null;
}

export async function strip_recovery_lanes(item_id: string): Promise<boolean> {
  const { get_mail_item, rewrap_mail_item_envelope } =
    await import("@/services/api/mail");
  const { open_resealed_text, reseal_stored_envelope, safe_sha256_hex } =
    await import("./mail_legacy_migration");
  const vault = get_vault_from_memory();
  const item = await get_mail_item(item_id);

  if (!vault || item.error || !item.data?.encrypted_envelope) return false;

  const { encrypted_envelope, envelope_nonce } = item.data;
  const text = await open_resealed_text(
    { encrypted: encrypted_envelope, nonce: envelope_nonce },
    vault,
    item_id,
  );
  const parsed: unknown = text ? JSON.parse(text) : null;

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return false;
  }

  const stripped = without_recovery_lanes(parsed as Record<string, unknown>);
  const expected_envelope_sha256 = await safe_sha256_hex(encrypted_envelope);

  if (!stripped || !expected_envelope_sha256) return false;

  const sealed = await reseal_stored_envelope(stripped, vault, item_id);

  if (!sealed) return false;

  const response = await rewrap_mail_item_envelope(item_id, {
    encrypted_envelope: sealed.encrypted,
    envelope_nonce: sealed.nonce,
    expected_envelope_sha256,
  });

  return !response.error;
}

export async function escrow_and_strip_lanes(
  item_id: string | undefined,
  ...escrow: Parameters<typeof upload_to_escrow>
): Promise<boolean> {
  const durable = await upload_to_escrow(...escrow);

  return durable && item_id ? strip_recovery_lanes(item_id) : false;
}

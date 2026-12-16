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
import type { AttachmentMeta } from "./attachment_crypto";

import { base64_to_array, decrypt_envelope_with_bytes } from "./envelope";
import {
  get_passphrase_bytes,
  get_vault_from_memory,
} from "./memory_key_store";
import {
  decrypt_message_verified_with_any_key,
  derive_public_keys_from_private,
} from "./key_manager_pgp_messages";
import { zero_uint8_array } from "./secure_memory";
import { open_attachment_meta_kek_text } from "./attachment_meta_v2";
import { is_sealed_meta_nonce } from "./attachment_crypto";

import { get_attachment_entry } from "@/services/crypto/inbound_attachment_keys";
import { decrypt_legacy_ios_mail_envelope } from "@/services/crypto/legacy_ios_envelope";
import { is_bound_own_meta } from "@/services/crypto/own_attachment_binding";

export interface OwnSealedAttachmentRow {
  encrypted_meta: string;
  meta_nonce?: string;
  mail_item_id: string;
  seq_num: number;
}

const PGP_ARMOR = "-----BEGIN PGP MESSAGE-----";

function as_meta(value: unknown): AttachmentMeta | null {
  if (!value || typeof value !== "object") return null;

  const meta = value as Partial<AttachmentMeta>;

  return typeof meta.filename === "string" &&
    typeof meta.session_key === "string" &&
    meta.session_key.length > 0
    ? (meta as AttachmentMeta)
    : null;
}

function parse_meta(text: string | null): AttachmentMeta | null {
  if (text === null) return null;

  try {
    return as_meta(JSON.parse(text));
  } catch {
    return null;
  }
}

async function open_self_signed_pgp_meta(
  armored: string,
): Promise<AttachmentMeta | null> {
  const vault = get_vault_from_memory();
  const passphrase_bytes = get_passphrase_bytes();

  if (!vault?.identity_key || !passphrase_bytes) return null;

  try {
    const own_secret_keys = [
      vault.identity_key,
      ...(vault.previous_keys ?? []),
    ];
    const own_public_keys =
      await derive_public_keys_from_private(own_secret_keys);

    if (own_public_keys.length === 0) return null;

    const opened = await decrypt_message_verified_with_any_key(
      armored,
      own_secret_keys,
      new TextDecoder().decode(passphrase_bytes),
      own_public_keys,
    );

    return opened.verification === "verified"
      ? parse_meta(opened.plaintext)
      : null;
  } catch {
    return null;
  } finally {
    zero_uint8_array(passphrase_bytes);
  }
}

async function open_passphrase_meta(
  encrypted_meta: string,
): Promise<AttachmentMeta | null> {
  const passphrase_bytes = get_passphrase_bytes();

  if (!passphrase_bytes) return null;

  try {
    return as_meta(
      await decrypt_envelope_with_bytes(encrypted_meta, passphrase_bytes, {
        allow_legacy_keys: false,
      }),
    );
  } finally {
    zero_uint8_array(passphrase_bytes);
  }
}

async function open_storage_key_meta(
  encrypted_meta: string,
  meta_nonce: string,
): Promise<AttachmentMeta | null> {
  const plaintext = await decrypt_legacy_ios_mail_envelope(
    base64_to_array(encrypted_meta),
    base64_to_array(meta_nonce),
    { allow_legacy_keys: false },
  ).catch(() => null);

  return plaintext ? parse_meta(new TextDecoder().decode(plaintext)) : null;
}

export async function open_own_sealed_attachment_meta(
  row: OwnSealedAttachmentRow,
): Promise<AttachmentMeta | null> {
  const { encrypted_meta, meta_nonce } = row;

  if (!encrypted_meta) return null;
  if (get_attachment_entry(row.mail_item_id, row.seq_num)) return null;

  const kek_meta = parse_meta(
    await open_attachment_meta_kek_text(
      encrypted_meta,
      meta_nonce,
      get_vault_from_memory(),
    ).catch(() => null),
  );

  if (kek_meta) return kek_meta;

  let meta_text: string;

  try {
    meta_text = new TextDecoder().decode(base64_to_array(encrypted_meta));
  } catch {
    return null;
  }

  if (meta_text.startsWith(PGP_ARMOR)) {
    return open_self_signed_pgp_meta(meta_text);
  }

  if (is_sealed_meta_nonce(meta_nonce)) {
    const storage_meta = await open_storage_key_meta(
      encrypted_meta,
      meta_nonce as string,
    );

    if (storage_meta) return storage_meta;
  }

  return open_passphrase_meta(encrypted_meta).catch(() => null);
}

export async function is_own_sealed_attachment(
  row: OwnSealedAttachmentRow,
  session_key: string,
  shown_item_id: string,
): Promise<boolean> {
  if (!session_key || row.mail_item_id !== shown_item_id) return false;

  const sealed = await open_own_sealed_attachment_meta(row);

  return (
    sealed !== null &&
    sealed.session_key === session_key &&
    is_bound_own_meta(sealed, shown_item_id)
  );
}

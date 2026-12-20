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
import { open_resealed_or_legacy, reseal_write, encrypt_resealed_field } from "./reseal_mark";
import { field_aad } from "./field_format";
import { decrypt_aes_gcm_with_fallback, get_legacy_crypto_keys } from "./legacy_keks";
import { get_vault_owner_id, get_vault_account_epoch } from "./memory_key_store";

export type AccountField = "local_part" | "display_name" | "data";

export function account_row_aad(owner: string, id: string, field: AccountField): Uint8Array {
  if (!owner || !id || /[/|]/.test(owner) || /[/|]/.test(id)) {
    throw new Error("Missing account or record");
  }

  return field_aad({
    kind: field === "data" ? "contact" : "alias",
    field,
    record_id: owner + "/" + id,
  });
}

export async function open_account_record(
  key: CryptoKey,
  iv: Uint8Array,
  ciphertext: Uint8Array,
  additional_data?: Uint8Array,
): Promise<{ plaintext: Uint8Array; additional_data?: Uint8Array }> {
  try {
    const opened = await open_resealed_or_legacy(key, iv, ciphertext);

    return { plaintext: new Uint8Array(opened) };
  } catch (error) {
    if (!additional_data) throw error;

    const opened = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv, additionalData: additional_data },
      key,
      ciphertext,
    );

    return { plaintext: new Uint8Array(opened), additional_data };
  }
}

export async function rotate_account_record(
  key: CryptoKey,
  opened: Awaited<ReturnType<typeof open_account_record>>,
  mark = true,
): Promise<{ ciphertext: ArrayBuffer; nonce: Uint8Array }> {
  const { nonce, params } = await reseal_write(
    key, opened.plaintext, mark && !opened.additional_data,
  );

  if (opened.additional_data) params.additionalData = opened.additional_data;

  const ciphertext = await encrypt_resealed_field(params, key, opened.plaintext);

  return { ciphertext, nonce };
}

export function snapshot_account_field() {
  const owner = get_vault_owner_id();
  const epoch = get_vault_account_epoch();

  function current(): boolean {
    return epoch === get_vault_account_epoch() && owner === get_vault_owner_id();
  }

  function checked(bytes: ArrayBuffer): ArrayBuffer {
    if (current()) return bytes;
    new Uint8Array(bytes).fill(0);
    throw new Error("Account changed");
  }

  return { owner, current, checked };
}

export async function read_account_field(
  key: CryptoKey,
  ciphertext: Uint8Array,
  iv: Uint8Array,
  id: string,
  field: AccountField,
  snapshot = snapshot_account_field(),
): Promise<ArrayBuffer> {
  const { owner, current, checked } = snapshot;

  if (!current()) throw new Error("Account changed");

  try {
    return checked(await decrypt_aes_gcm_with_fallback(key, ciphertext, iv));
  } catch (error) {
    if (!current() || !owner || !id) throw error;

    const additionalData = account_row_aad(owner, id, field);

    for (const candidate of [key, ...get_legacy_crypto_keys()]) {
      try {
        const result = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv, additionalData },
          candidate,
          ciphertext,
        );

        return checked(result);
      } catch (failure) {
        if (!current()) throw failure;

        continue;
      }
    }

    throw error;
  }
}

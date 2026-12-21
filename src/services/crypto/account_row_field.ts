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
import {
  open_resealed_or_legacy,
  reseal_write,
  encrypt_resealed_field,
  reseal_params,
  has_reseal_prefix,
} from "./reseal_mark";
import { field_aad } from "./field_format";
import {
  decrypt_aes_gcm_with_fallback,
  get_legacy_crypto_keys,
} from "./legacy_keks";
import {
  get_vault_owner_id,
  get_vault_account_epoch,
  on_vault_cleared,
} from "./memory_key_store";

export type AccountField = "local_part" | "display_name" | "data";

export function account_row_aad(
  owner: string,
  id: string,
  field: AccountField,
): Uint8Array {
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
    key,
    opened.plaintext,
    mark && !opened.additional_data,
  );

  if (opened.additional_data) params.additionalData = opened.additional_data;

  const ciphertext = await encrypt_resealed_field(
    params,
    key,
    opened.plaintext,
  );

  return { ciphertext, nonce };
}

export function snapshot_account_field() {
  const owner = get_vault_owner_id();
  const epoch = get_vault_account_epoch();

  function current(): boolean {
    return (
      epoch === get_vault_account_epoch() && owner === get_vault_owner_id()
    );
  }

  function checked(bytes: ArrayBuffer): ArrayBuffer {
    if (current()) return bytes;
    new Uint8Array(bytes).fill(0);
    throw new Error("Account changed");
  }

  return { owner, current, checked };
}

type FieldFormat = "bound" | "framed";

const formats = new Map<string, FieldFormat>();
let format_owner: string | null = null;
let format_epoch = -1;
let listening = false;

function forget_formats() {
  formats.clear();
  format_owner = null;
}

function remember_format(id: string, field: AccountField, format: FieldFormat) {
  const owner = get_vault_owner_id();
  const epoch = get_vault_account_epoch();

  if (!owner || !id) return;
  if (!listening) {
    on_vault_cleared((event) => {
      if (!event.same_owner) forget_formats();
    });
    listening = true;
  }
  if (format_owner !== owner || format_epoch !== epoch) {
    formats.clear();
    format_owner = owner;
    format_epoch = epoch;
  }
  const name = field + "/" + id;

  if (formats.get(name) !== "bound") formats.set(name, format);
}

function remembered_format(
  id: string | undefined,
  field: AccountField,
): FieldFormat | undefined {
  if (
    !id ||
    !formats.size ||
    !format_owner ||
    format_owner !== get_vault_owner_id() ||
    format_epoch !== get_vault_account_epoch()
  )
    return undefined;

  return formats.get(field + "/" + id);
}

export function has_bound_account_field(
  id: string,
  field: AccountField,
): boolean {
  return remembered_format(id, field) === "bound";
}

export async function write_account_field(
  key: CryptoKey,
  plaintext: Uint8Array,
  id: string | undefined,
  field: AccountField,
  snapshot: ReturnType<typeof snapshot_account_field> | undefined,
  mark = false,
) {
  if (id && !snapshot?.current()) throw new Error("Account changed");
  const owner = snapshot?.owner;
  const format = () => remembered_format(id, field);
  const known = format();
  const { nonce, params } = await reseal_write(key, plaintext, mark && !known);

  if (known === "bound" && owner && id) {
    params.additionalData = account_row_aad(owner, id, field);
  }
  const ciphertext = await encrypt_resealed_field(
    known === "framed" ? reseal_params(nonce) : params,
    key,
    plaintext,
  );

  if ((snapshot && !snapshot.current()) || known !== format()) {
    throw new Error("Account changed");
  }

  return { ciphertext, nonce };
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

  let failure: unknown;

  if (!has_bound_account_field(id, field)) {
    try {
      const opened = checked(
        await decrypt_aes_gcm_with_fallback(key, ciphertext, iv),
      );

      if (has_bound_account_field(id, field)) {
        new Uint8Array(opened).fill(0);
        throw new Error("Record format changed");
      }
      if (has_reseal_prefix(ciphertext)) remember_format(id, field, "framed");

      return opened;
    } catch (error) {
      if (!current() || !owner || !id) throw error;

      failure = error;
    }
  }
  if (!owner || !id) throw new Error("Missing account or record");
  const additionalData = account_row_aad(owner, id, field);

  for (const candidate of [key, ...get_legacy_crypto_keys()]) {
    try {
      const result = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv, additionalData },
        candidate,
        ciphertext,
      );

      const opened = checked(result);

      remember_format(id, field, "bound");

      return opened;
    } catch (error) {
      if (!current()) throw error;
      failure ??= error;
    }
  }

  throw failure;
}

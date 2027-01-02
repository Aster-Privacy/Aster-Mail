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
import { describe, expect, it, vi } from "vitest";

import { account_row_aad, open_account_record, read_account_field, rotate_account_record } from "./account_row_field";

const state = vi.hoisted(() => ({ epoch: 0 }));

vi.mock("./memory_key_store", () => ({
  on_vault_cleared: () => () => undefined,
  get_vault_owner_id: () => "owner",
  get_vault_account_epoch: () => state.epoch,
}));
vi.mock("./legacy_keks", () => ({
  open_aes_gcm_with_fallback: async (key: CryptoKey, ciphertext: BufferSource, iv: BufferSource) => ({
    plaintext: await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext),
    fallback_key: null,
  }),
  open_with_stored_data_fallback: async () => null,
  get_legacy_crypto_keys: () => [],
}));

describe("account row binding", () => {
  it("retains the original row and purpose through recovery", async () => {
    const generate = () => crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"],
    );
    const old_key = await generate();
    const new_key = await generate();

    for (const field of ["data", "local_part", "display_name"] as const) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const additionalData = account_row_aad("owner", "record", field);
      const bytes = new TextEncoder().encode("sample");
      const ciphertext = new Uint8Array(await crypto.subtle.encrypt(
        { name: "AES-GCM", iv, additionalData }, old_key, bytes,
      ));
      const opened = await open_account_record(old_key, iv, ciphertext, additionalData);
      const rotated = await rotate_account_record(new_key, opened);
      const next = new Uint8Array(rotated.ciphertext);

      expect(new Uint8Array(await read_account_field(
        new_key, next, rotated.nonce, "record", field,
      ))).toEqual(bytes);
      await expect(read_account_field(new_key, next, rotated.nonce, "other", field)).rejects.toThrow();
      await expect(open_account_record(new_key, rotated.nonce, next)).rejects.toThrow();
    }
  });

  it("discards plaintext when the account changes during either read", async () => {
    const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);

    for (const additionalData of [undefined, account_row_aad("owner", "row", "data")]) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ciphertext = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv, additionalData }, key, new TextEncoder().encode("text"),
      );
      const reading = read_account_field(key, new Uint8Array(ciphertext), iv, "row", "data");

      state.epoch += 1;
      await expect(reading).rejects.toThrow();
    }
  });

  it("reads a bound field only in its original row and purpose", async () => {
    const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    const bytes = new TextEncoder().encode("work");
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const seal = async (owner: string, nonce: Uint8Array) => new Uint8Array(await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce, additionalData: account_row_aad(owner, "row", "local_part") },
      key,
      bytes,
    ));
    const encrypted = await seal("owner", iv);

    const opened = await read_account_field(key, encrypted, iv, "row", "local_part");

    expect(new Uint8Array(opened)).toEqual(bytes);
    await expect(read_account_field(key, encrypted, iv, "other", "local_part")).rejects.toThrow();
    await expect(read_account_field(key, encrypted, iv, "row", "display_name")).rejects.toThrow();
    const other_iv = crypto.getRandomValues(new Uint8Array(12));

    await expect(read_account_field(key, await seal("elsewhere", other_iv), other_iv, "row", "local_part")).rejects.toThrow();
  });
});

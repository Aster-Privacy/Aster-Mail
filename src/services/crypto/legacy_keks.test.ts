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
import { afterEach, describe, expect, it } from "vitest";

import {
  MAX_LEGACY_KEKS,
  append_keks_to_list,
  clear_legacy_keks_from_memory,
  decrypt_account_context_with_fallback,
  keep_password_change_keks,
  load_legacy_keks_into_memory,
  prepend_kek_to_list,
  serialize_kek_for_vault,
} from "./legacy_keks";

function raw_key(seed: number): Uint8Array {
  return new Uint8Array(32).fill(seed % 256).map((byte, i) => byte ^ i);
}

describe("keep_password_change_keks", () => {
  it("keeps every existing key past the list cap", () => {
    const existing = Array.from({ length: MAX_LEGACY_KEKS + 6 }, (_, i) =>
      serialize_kek_for_vault(raw_key(i)),
    );
    const fresh = [raw_key(200), raw_key(201)];
    const list = keep_password_change_keks(existing, fresh);

    expect(list).toHaveLength(existing.length + fresh.length);
    for (const entry of existing) {
      expect(list.some((held) => held.k === entry.k)).toBe(true);
    }
    expect(list[0].k).toBe(serialize_kek_for_vault(fresh[0]).k);
  });

  it("adds a repeated key only once", () => {
    const existing = [raw_key(1), raw_key(2)].map((raw) =>
      serialize_kek_for_vault(raw),
    );
    const list = keep_password_change_keks(existing, [
      raw_key(2),
      raw_key(3),
      raw_key(3),
    ]);
    const keys = list.map((entry) => entry.k);

    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toHaveLength(3);
    expect(keys[0]).toBe(serialize_kek_for_vault(raw_key(2)).k);
  });

  it("is stable when the same change repeats", () => {
    const fresh = [raw_key(9), raw_key(10)];
    const once = keep_password_change_keks(undefined, fresh);
    const twice = keep_password_change_keks(once, fresh);

    expect(twice.map((entry) => entry.k)).toEqual(once.map((entry) => entry.k));
  });
});

describe("key list limit", () => {
  const list_of = (count: number) =>
    Array.from({ length: count }, (_, i) =>
      serialize_kek_for_vault(raw_key(i)),
    );
  const fresh = serialize_kek_for_vault(raw_key(200));

  it.each([
    [0, 1],
    [63, 64],
    [64, 64],
    [80, 80],
  ])(
    "puts a key first in a list of %i without shortening it",
    (count, size) => {
      const existing = list_of(count);
      const list = prepend_kek_to_list(existing, fresh);

      expect(list).toHaveLength(size);
      expect(list).toEqual([fresh, ...existing].slice(0, size));
    },
  );

  it.each([
    [0, 2, 0],
    [63, 64, 1],
    [64, 64, 2],
    [80, 80, 2],
  ])(
    "reports recovered keys that do not fit a list of %i",
    (count, size, dropped) => {
      const existing = list_of(count);
      const result = append_keks_to_list(existing, [
        fresh,
        serialize_kek_for_vault(raw_key(201)),
      ]);

      expect(result.list).toHaveLength(size);
      expect(result.list.slice(0, count)).toEqual(existing);
      expect(result.dropped).toBe(dropped);
    },
  );
});

describe("decrypt_account_context_with_fallback without a primary key", () => {
  const plaintext = new TextEncoder().encode("legacy scheduled body");

  async function sealed_under_retired_scheduled_key() {
    const raw = new Uint8Array(
      await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode("undefinedastermail-scheduled-v1"),
      ),
    );
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
      "encrypt",
    ]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = new Uint8Array(
      await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plaintext),
    );

    return { raw, iv, ciphertext };
  }

  afterEach(() => {
    clear_legacy_keks_from_memory();
  });

  it("opens legacy data through the remembered retired key", async () => {
    const { raw, iv, ciphertext } = await sealed_under_retired_scheduled_key();

    await load_legacy_keks_into_memory([serialize_kek_for_vault(raw)]);

    const opened = await decrypt_account_context_with_fallback(
      "astermail-scheduled-v1",
      null,
      ciphertext,
      iv,
    );

    expect(new Uint8Array(opened)).toEqual(plaintext);
  });

  it("refuses when no retired key is remembered", async () => {
    const { iv, ciphertext } = await sealed_under_retired_scheduled_key();

    await expect(
      decrypt_account_context_with_fallback(
        "astermail-scheduled-v1",
        null,
        ciphertext,
        iv,
      ),
    ).rejects.toThrow();
  });
});

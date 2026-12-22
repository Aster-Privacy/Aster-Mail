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
import { describe, it, expect, vi } from "vitest";

const readiness = vi.hoisted(() => ({ fields: false }));

vi.mock("@/services/api/stored_key_readiness", () => ({
  get_stored_field_readiness: async () => readiness.fields,
}));

import { carries_reseal_mark, derive_reseal_mark_key, open_resealed_or_legacy, reseal_params, register_reseal_mark, reseal_write, encrypt_resealed_field } from "./reseal_mark";

function key(seed: number): Uint8Array {
  return Uint8Array.from({ length: 32 }, (_, i) => (seed + i) & 0xff);
}

function from_hex(hex: string): Uint8Array {
  return Uint8Array.from(hex.match(/../g)!.map((pair) => parseInt(pair, 16)));
}

describe("reseal mark format", () => {
  it("writes legacy markers until readers have rolled out", async () => {
    const raw = key(45);
    const aes = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
    const plaintext = new TextEncoder().encode("work");

    await register_reseal_mark(aes, raw);
    try {
      vi.stubEnv("VITE_RESEAL_FIELD_V2", "false");
      const legacy = await reseal_write(aes, plaintext);

      expect(legacy.params.additionalData).toBeUndefined();
      expect(await carries_reseal_mark(await derive_reseal_mark_key(raw), plaintext, legacy.nonce)).toBe(true);
      vi.stubEnv("VITE_RESEAL_FIELD_V2", "true");
      const next = await reseal_write(aes, plaintext);

      expect(next.nonce).toHaveLength(12);
      expect(next.params.additionalData).toEqual(new TextEncoder().encode("aster-resealed-field-v2:ASTERR02"));
      for (const { params, nonce } of [legacy, next]) {
        const sealed = await encrypt_resealed_field(params, aes, plaintext);

        expect(new Uint8Array(await open_resealed_or_legacy(aes, nonce, sealed))).toEqual(plaintext);
      }
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("writes the current format once every client on the account reads it", async () => {
    const raw = key(46);
    const aes = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
    const plaintext = new TextEncoder().encode("work");

    await register_reseal_mark(aes, raw);
    expect((await reseal_write(aes, plaintext)).params.additionalData).toBeUndefined();
    readiness.fields = true;
    try {
      const next = await reseal_write(aes, plaintext);

      expect(next.params.additionalData).toEqual(new TextEncoder().encode("aster-resealed-field-v2:ASTERR02"));
    } finally {
      readiness.fields = false;
    }
  });

  it("authenticates the reseal separately from a full-length random IV", async () => {
    const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const params = reseal_params(iv);
    const bytes = new TextEncoder().encode("work");
    const sealed = await encrypt_resealed_field(params, key, bytes);

    expect(params.iv).toEqual(iv);
    expect(new TextDecoder().decode(sealed.slice(0, 8))).toBe("ASTERR02");
    await expect(open_resealed_or_legacy(key, iv, sealed.slice(8))).rejects.toThrow();
    const changed = new Uint8Array(sealed.slice(0));

    changed[0] ^= 1;
    await expect(open_resealed_or_legacy(key, iv, changed)).rejects.toThrow();
    await expect(crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, sealed.slice(8))).rejects.toThrow();
    expect(new Uint8Array(await open_resealed_or_legacy(key, iv, sealed))).toEqual(bytes);
  });

  it("reads the mark the phone apps write", async () => {
    const mark_key = await derive_reseal_mark_key(key(130));
    const nonce = from_hex("c5bf7c60e8f0010203040506");

    expect(
      await carries_reseal_mark(
        mark_key,
        new TextEncoder().encode("shop"),
        nonce,
      ),
    ).toBe(true);
    expect(
      await carries_reseal_mark(
        mark_key,
        new TextEncoder().encode("shoq"),
        nonce,
      ),
    ).toBe(false);
  });
});

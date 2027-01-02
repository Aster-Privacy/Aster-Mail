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

const work = vi.hoisted(() => ({ derived: 0, validated: 0 }));

vi.mock("@noble/post-quantum/ml-kem.js", async (import_original) => {
  const original =
    await import_original<typeof import("@noble/post-quantum/ml-kem.js")>();

  return {
    ...original,
    ml_kem768: {
      ...original.ml_kem768,
      keygen: (seed?: Uint8Array) => {
        work.derived += 1;

        return original.ml_kem768.keygen(seed);
      },
      decapsulate: (sealed: Uint8Array, secret: Uint8Array) => {
        work.validated += 1;

        return original.ml_kem768.decapsulate(sealed, secret);
      },
    },
  };
});

import { array_to_base64, base64_to_array } from "./base64";
import {
  RATCHET_HISTORY_MAX_BYTES,
  RATCHET_PREVIOUS_KEYS_LIMIT,
  cap_ratchet_history,
  merge_previous_ratchet_keys,
  ratchet_history_bytes,
  type RatchetKeySet,
} from "./key_manager_core";
import { merge_ratchet_key_history } from "./ratchet_key_continuity";
import { generate_pq_identity_keys } from "./ratchet_keys";

const pair = await generate_pq_identity_keys();
const good = pair.pq_identity_secret;
const damaged_bytes = base64_to_array(good);

damaged_bytes[7] ^= 1;
const damaged = array_to_base64(damaged_bytes);
const other_bytes = base64_to_array(good);

other_bytes[9] ^= 1;
const also_damaged = array_to_base64(other_bytes);

function key_set(name: string, secret?: string): RatchetKeySet {
  return {
    ratchet_identity_key: `${name}-key`,
    ratchet_identity_public: name,
    ratchet_signed_prekey: "prekey",
    ratchet_signed_prekey_public: "prekey-public",
    ...(secret
      ? {
          ratchet_pq_identity_key: secret,
          ratchet_pq_identity_public: pair.pq_identity_public,
        }
      : {}),
  };
}

function secrets(sets: RatchetKeySet[]): string[] {
  return sets
    .map((set) => set.ratchet_pq_identity_key)
    .filter((secret): secret is string => !!secret);
}

describe("keeping copies of a post-quantum secret", () => {
  function capped(first: string, last: string): string[] {
    const filler = Array.from({ length: RATCHET_PREVIOUS_KEYS_LIMIT }, (_, i) =>
      key_set(`filler-${i}`),
    );

    return secrets(
      cap_ratchet_history(
        [key_set("account", first), ...filler, key_set("account", last)],
        RATCHET_PREVIOUS_KEYS_LIMIT,
      ),
    );
  }

  it("does not count a damaged secret as a copy when history is trimmed", () => {
    expect(capped(damaged, good)).toEqual([damaged, good]);
    expect(capped(damaged, also_damaged)).toEqual([damaged, also_damaged]);
  });

  it("drops a damaged or repeated secret when a good copy stays", () => {
    expect(capped(good, damaged)).toEqual([good]);
    expect(capped(good, good)).toEqual([good]);
  });

  const merges = [
    merge_previous_ratchet_keys,
    (...groups: RatchetKeySet[][]) =>
      merge_ratchet_key_history(null, ...groups),
  ];

  it("keeps every different secret when copies of one key set are merged", () => {
    for (const merge of merges) {
      for (const [first, second] of [
        [good, damaged],
        [damaged, good],
        [damaged, also_damaged],
      ]) {
        expect(
          secrets(
            merge([key_set("account", first)], [key_set("account", second)]),
          ),
        ).toEqual([first, second]);
      }
      expect(
        merge([key_set("account", good)], [key_set("account", good)]),
      ).toHaveLength(1);
    }
  });

  it("keeps a working seed apart from a damaged key in either order", () => {
    const seed_only = {
      ...key_set("account"),
      ratchet_pq_identity_public: pair.pq_identity_public,
      ratchet_pq_identity_seed: pair.pq_identity_seed,
    };
    const broken = key_set("account", damaged);

    for (const merge of merges) {
      for (const sets of [
        [seed_only, broken],
        [broken, seed_only],
      ]) {
        const merged = merge(sets);

        expect(merged).toHaveLength(2);
        expect(
          merged.find((set) => set.ratchet_pq_identity_seed)
            ?.ratchet_pq_identity_key,
        ).toBeFalsy();
      }
    }
  });

  it("joins a seed with the key it gives and with nothing else", () => {
    const seed_only = {
      ...key_set("account"),
      ratchet_pq_identity_public: pair.pq_identity_public,
      ratchet_pq_identity_seed: pair.pq_identity_seed,
    };
    const with_key = (secret: string) => ({
      ...seed_only,
      ratchet_pq_identity_key: secret,
    });

    for (const merge of merges) {
      expect(merge([seed_only, with_key(good)])).toEqual([with_key(good)]);
      expect(merge([with_key(good), seed_only])).toEqual([with_key(good)]);
      expect(merge([seed_only, key_set("account", good)])).toHaveLength(1);
      expect(merge([seed_only, with_key(damaged)])).toHaveLength(2);
      expect(merge([with_key(damaged), seed_only])).toHaveLength(2);
    }
  });

  it("keeps an entry without a prekey that holds the only working seed", () => {
    const without_prekey = {
      ...key_set("account", damaged),
      ratchet_signed_prekey: "",
      ratchet_signed_prekey_public: "",
      ratchet_pq_identity_seed: pair.pq_identity_seed,
    };

    expect(
      merge_ratchet_key_history(null, [
        key_set("account", damaged),
        without_prekey,
      ]).some((set) => set.ratchet_pq_identity_seed === pair.pq_identity_seed),
    ).toBe(true);
  });

  it("keeps a good secret when the current set holds a damaged one", () => {
    expect(
      secrets(
        merge_ratchet_key_history(key_set("account", damaged), [
          key_set("account", good),
        ]),
      ),
    ).toEqual([good]);
    expect(
      merge_ratchet_key_history(key_set("account", good), [
        key_set("account", good),
      ]),
    ).toEqual([]);
  });

  it("derives no keys for a long history of different secrets", () => {
    const template = base64_to_array(good);
    const sets = Array.from({ length: 200 }, (_, i) => {
      const bytes = template.slice();

      bytes.set([i, 1], 1152);

      return {
        ...key_set(i % 2 ? `id-${i}` : "account"),
        ratchet_signed_prekey_public: `prekey-${i}`,
        ratchet_pq_identity_key: array_to_base64(bytes),
        ratchet_pq_identity_seed: array_to_base64(
          new Uint8Array(64).fill(i + 1),
        ),
      };
    });

    expect(ratchet_history_bytes(sets)).toBeGreaterThan(
      RATCHET_HISTORY_MAX_BYTES,
    );

    work.derived = 0;
    work.validated = 0;

    const [capped, combined] = merges.map((merge) => merge(sets, sets).length);

    expect(capped).toBeGreaterThanOrEqual(100);
    expect(capped).toBeLessThan(200);
    expect(combined).toBe(200);

    expect(work).toEqual({ derived: 0, validated: 0 });
  });

  it("derives each seed once when many entries claim one key", () => {
    const seeds = Array.from({ length: 40 }, (_, i) =>
      array_to_base64(new Uint8Array(64).fill(i + 1)),
    );
    const sets = Array.from({ length: 240 }, (_, i) => ({
      ...key_set("account", i % 2 ? good : damaged),
      ratchet_signed_prekey_public: `prekey-${i}`,
      ratchet_pq_identity_seed: seeds[i % 40],
    }));

    work.derived = 0;
    work.validated = 0;
    merge_previous_ratchet_keys(sets);

    expect(work.derived).toBeLessThanOrEqual(40);
    expect(work.validated).toBeLessThanOrEqual(2);
  });
});

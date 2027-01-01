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
import { describe, expect, it } from "vitest";

import { array_to_base64, base64_to_array } from "./base64";
import {
  RATCHET_PREVIOUS_KEYS_LIMIT,
  cap_ratchet_history,
  merge_previous_ratchet_keys,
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

  it("keeps the good secret when copies of one key set are merged", () => {
    const sets = {
      good: [key_set("account", good)],
      damaged: [key_set("account", damaged)],
      also_damaged: [key_set("account", also_damaged)],
    };

    for (const merge of [
      merge_previous_ratchet_keys,
      (...groups: RatchetKeySet[][]) =>
        merge_ratchet_key_history(null, ...groups),
    ]) {
      expect(secrets(merge(sets.damaged, sets.good))).toEqual([good]);
      expect(secrets(merge(sets.good, sets.damaged))).toEqual([good]);
      expect(secrets(merge(sets.damaged, sets.also_damaged))).toEqual([
        damaged,
        also_damaged,
      ]);
    }
  });

  it("keeps a good secret when the current set holds a damaged one", () => {
    const [current] = [key_set("account", damaged)];

    expect(
      secrets(merge_ratchet_key_history(current, [key_set("account", good)])),
    ).toEqual([good]);
    expect(
      merge_ratchet_key_history(key_set("account", good), [
        key_set("account", damaged),
      ]),
    ).toEqual([]);
  });
});

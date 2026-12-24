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
import type { SkippedMessageKey } from "./double_ratchet";

import { describe, expect, it } from "vitest";

import {
  MESSAGE_SKIP_BUDGET,
  PAYLOAD_SKIP_BUDGET,
  SKIPPED_KEY_RETENTION_MS,
  capped_key_ids,
  clamp_skipped_timestamps,
  consume_skip_budget,
  keep_existing_skipped_keys,
  order_skipped_keys,
  prune_skipped_keys,
  skipped_key_id,
} from "./ratchet_skipped_keys";

const NOW = 1_800_000_000_000;

function key(
  dh_public: string,
  message_number: number,
  timestamp = NOW,
): SkippedMessageKey {
  return { dh_public, message_number, message_key: "k", timestamp };
}

const STATE = {
  dh_remote_public: "current",
  received_chains: [
    { dh_public: "oldest", next: 5 },
    { dh_public: "older", next: 5 },
  ],
};

function ids(keys: SkippedMessageKey[]): string[] {
  return keys.map((entry) => `${entry.dh_public}:${entry.message_number}`);
}

describe("skipped key times", () => {
  it("brings a time from the future back to now", () => {
    const [clamped] = clamp_skipped_timestamps([key("a", 1, NOW + 9_999)], NOW);

    expect(clamped.timestamp).toBe(NOW);
  });

  it("keeps past times", () => {
    const [kept] = clamp_skipped_timestamps([key("a", 1, NOW - 5)], NOW);

    expect(kept.timestamp).toBe(NOW - 5);
  });
});

describe("skipped key order", () => {
  it("orders keys by chain age, then by message number", () => {
    const ordered = order_skipped_keys(
      [key("current", 2), key("older", 1), key("current", 1), key("oldest", 3)],
      STATE,
    );

    expect(ids(ordered)).toEqual([
      "oldest:3",
      "older:1",
      "current:1",
      "current:2",
    ]);
  });
});

describe("skipped key pruning", () => {
  it("drops keys past the retention time", () => {
    const pruned = prune_skipped_keys(
      [
        key("current", 1, NOW - SKIPPED_KEY_RETENTION_MS - 1),
        key("current", 2),
      ],
      STATE,
      NOW,
    );

    expect(ids(pruned)).toEqual(["current:2"]);
  });

  it("keeps a key with a future time instead of keeping it forever", () => {
    const pruned = prune_skipped_keys(
      [key("current", 1, NOW + SKIPPED_KEY_RETENTION_MS * 10)],
      STATE,
      NOW,
    );

    expect(pruned[0].timestamp).toBe(NOW);
  });

  it("drops keys from the oldest chain first when over the cap", () => {
    const pruned = prune_skipped_keys(
      [key("current", 1), key("oldest", 9), key("older", 1)],
      STATE,
      NOW,
      2,
    );

    expect(ids(pruned)).toEqual(["older:1", "current:1"]);
  });
});

describe("keeping existing skipped keys", () => {
  it("never drops a key that was already stored", () => {
    const before = [key("oldest", 1), key("older", 1)];
    const after = [key("current", 1), key("current", 2)];

    const kept = keep_existing_skipped_keys(before, after, STATE, 3);

    expect(ids(kept)).toEqual(["oldest:1", "older:1", "current:1"]);
  });

  it("adds nothing when the stored keys already fill the cap", () => {
    const before = [key("oldest", 1), key("older", 1)];

    const kept = keep_existing_skipped_keys(
      before,
      [...before, key("current", 1)],
      STATE,
      2,
    );

    expect(ids(kept)).toEqual(["oldest:1", "older:1"]);
  });
});

describe("telling a key without room from a used one", () => {
  const full = [key("older", 2), key("current", 1)];
  const state = { ...STATE, skipped_message_keys: full };

  it("names the keys that sort before every kept key of a full state", () => {
    const before = [key("oldest", 1), key("older", 1), ...full];

    expect(capped_key_ids(before, state, 2)).toEqual(
      new Set([key("oldest", 1), key("older", 1)].map(skipped_key_id)),
    );
  });

  it("names no key that sorts after a kept one", () => {
    expect(capped_key_ids([...full, key("older", 3)], state, 2)).toEqual(
      new Set(),
    );
  });

  it("names no key while the state has room", () => {
    expect(capped_key_ids([key("oldest", 1), ...full], state, 3)).toEqual(
      new Set(),
    );
  });
});

describe("skip budget per message", () => {
  it("counts every attempt on the same message", () => {
    const message = { nonce: "n-same", ciphertext: "c-same" };

    expect(consume_skip_budget(message, MESSAGE_SKIP_BUDGET - 10)).toBe(true);
    expect(consume_skip_budget(message, 10)).toBe(true);
    expect(consume_skip_budget(message, 1)).toBe(false);
  });

  it("shares the budget between copies of the same message", () => {
    expect(
      consume_skip_budget(
        { nonce: "n-copy", ciphertext: "c-copy" },
        MESSAGE_SKIP_BUDGET,
      ),
    ).toBe(true);
    expect(
      consume_skip_budget({ nonce: "n-copy", ciphertext: "c-copy" }, 1),
    ).toBe(false);
  });

  it("keeps a separate budget for each message", () => {
    expect(
      consume_skip_budget(
        { nonce: "n-first", ciphertext: "c-first" },
        MESSAGE_SKIP_BUDGET,
      ),
    ).toBe(true);
    expect(
      consume_skip_budget(
        { nonce: "n-second", ciphertext: "c-second" },
        MESSAGE_SKIP_BUDGET,
      ),
    ).toBe(true);
  });

  it("keeps the budget of the original apart from a copy with other fields", () => {
    const header = {
      dh_public: "dh",
      previous_chain_length: 0,
      message_number: 1,
      v: 3,
      sb: "binding",
    };
    const original = { nonce: "n-kc", ciphertext: "c-kc", header, kc: "kc" };
    const copies = [
      { ...original, kc: "other" },
      { ...original, header: { ...header, previous_chain_length: 9 } },
      { ...original, header: { ...header, sb: "other" } },
    ];

    for (const copy of copies) {
      expect(consume_skip_budget(copy, MESSAGE_SKIP_BUDGET)).toBe(true);
      expect(consume_skip_budget(copy, 1)).toBe(false);
    }
    expect(consume_skip_budget(original, MESSAGE_SKIP_BUDGET)).toBe(true);
  });

  it("limits the work for all copies of one ciphertext together", () => {
    const attempt = (index: number) =>
      consume_skip_budget(
        { nonce: "n-all", ciphertext: "c-all", kc: `kc-${index}` },
        MESSAGE_SKIP_BUDGET,
      );
    const allowed = PAYLOAD_SKIP_BUDGET / MESSAGE_SKIP_BUDGET;

    for (let index = 0; index < allowed; index++) {
      expect(attempt(index)).toBe(true);
    }
    expect(attempt(allowed)).toBe(false);
  });

  it("refuses a negative cost", () => {
    expect(
      consume_skip_budget({ nonce: "n-neg", ciphertext: "c-neg" }, -1),
    ).toBe(false);
  });
});

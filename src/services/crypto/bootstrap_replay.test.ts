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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  claim_bootstrap_record,
  claim_synced_bootstrap_record,
  bootstrap_record_keys,
  legacy_bootstrap_record_key,
  merge_bootstrap_seen,
  opening_record_key,
  other_form_record_keys,
} from "./bootstrap_replay";
import { MAX_LANE_REPLAY_ENTRIES } from "./lane_replay";
import {
  evicted_filters_have,
  evicted_pair,
  read_evicted_filters,
} from "./bootstrap_evicted_filter";

const NOW = 1_800_000_000_000;
const IDENTITY =
  "BAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE=";
const EPHEMERAL =
  "BAICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgI=";
const DH =
  "BAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwM=";
const OTHER_POINT =
  "BAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQ=";

type OpeningData = Parameters<typeof opening_record_key>[1];

function opening(overrides: Partial<OpeningData> = {}): OpeningData {
  return {
    ephemeral_key: EPHEMERAL,
    header: { dh_public: DH, message_number: 7 },
    nonce: "BQUFBQUFBQUFBQUF",
    ciphertext: "BgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY=",
    ...overrides,
  };
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW + 10_000);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("bootstrap record", () => {
  it("accepts a bootstrap once and remembers the message that used it", () => {
    const first = claim_bootstrap_record(null, "k1", "m1", NOW);

    expect(first.claim).toBe("first");
    expect(first.changed).toBe(true);

    expect(claim_bootstrap_record(first.record, "k1", "m1", NOW + 1).claim).toBe(
      "same_message",
    );
    expect(claim_bootstrap_record(first.record, "k1", "m2", NOW + 1).claim).toBe(
      "replayed",
    );
  });

  it("keeps entries however old they are", () => {
    const first = claim_bootstrap_record(null, "k1", "m1", NOW);
    const later = NOW + 3 * 365 * 24 * 60 * 60 * 1000;
    const again = claim_bootstrap_record(first.record, "k1", "m2", later);

    expect(again.claim).toBe("replayed");
    expect(again.record.e.map((entry) => entry.k)).toEqual(["k1"]);
  });

  it("never calls an unrecorded start first once older entries were trimmed", () => {
    let record: unknown = null;

    for (let i = 0; i < MAX_LANE_REPLAY_ENTRIES; i++) {
      const outcome = claim_bootstrap_record(record, `k${i}`, `m${i}`, NOW + i);

      expect(outcome.claim).toBe("first");
      record = outcome.record;
    }

    const overflow = claim_bootstrap_record(record, "k-new", "m-new", NOW + 5000);

    expect(overflow.claim).toBe("first");
    expect(overflow.record.f).toBe(NOW);
    expect(overflow.record.e.some((entry) => entry.k === "k0")).toBe(false);

    const evicted = claim_bootstrap_record(
      overflow.record,
      "k0",
      "m-again",
      NOW + 6000,
    );

    expect(evicted.claim).toBe("unknown");
    expect(
      claim_bootstrap_record(evicted.record, "k0", "m-third", NOW + 7000).claim,
    ).toBe("unknown");
    expect(
      claim_bootstrap_record({ f: 5, e: [] }, "other", "m", NOW).claim,
    ).toBe("unknown");
  });

  it("does not let an unverified start push out recorded ones", () => {
    let record: unknown = null;

    for (let i = 0; i < MAX_LANE_REPLAY_ENTRIES; i++) {
      record = claim_bootstrap_record(record, `k${i}`, `m${i}`, NOW + i).record;
    }

    const unverified = claim_bootstrap_record(
      record,
      "k-forged",
      "m-forged",
      NOW + 5000,
      false,
    );

    expect(unverified.claim).toBe("unknown");
    expect(unverified.changed).toBe(false);
    expect(
      claim_bootstrap_record(unverified.record, "k0", "m-other", NOW + 6000)
        .claim,
    ).toBe("replayed");

    const roomy = claim_bootstrap_record(null, "k1", "m1", NOW, false);

    expect(roomy.claim).toBe("first");
    expect(roomy.changed).toBe(true);
  });

  it("keeps the record within its size limit", () => {
    let record: unknown = null;

    for (let i = 0; i < MAX_LANE_REPLAY_ENTRIES + 10; i++) {
      record = claim_bootstrap_record(record, `k${i}`, `m${i}`, NOW + i).record;
    }

    const kept = claim_bootstrap_record(record, "k-last", "m-last", NOW + 5000);

    expect(kept.record.e.length).toBeLessThanOrEqual(MAX_LANE_REPLAY_ENTRIES);
  });

  it("tells bootstraps apart by sender, ephemeral key, nonce, and ciphertext", async () => {
    const base = await opening_record_key(IDENTITY, opening());

    expect(await opening_record_key(IDENTITY, opening())).toBe(base);
    expect(await opening_record_key(OTHER_POINT, opening())).not.toBe(base);
    expect(
      await opening_record_key(IDENTITY, opening({ ephemeral_key: OTHER_POINT })),
    ).not.toBe(base);
    expect(
      await opening_record_key(IDENTITY, opening({ nonce: "BwcHBwcHBwcHBwcH" })),
    ).not.toBe(base);
    expect(
      await opening_record_key(IDENTITY, opening({ ciphertext: "CAgICAgI" })),
    ).not.toBe(base);
    expect(
      await opening_record_key(IDENTITY, opening({ pq_ciphertext: "CQkJ" })),
    ).toBe(base);
  });

  it("treats later messages that repeat the session start as new", async () => {
    const first = await opening_record_key(IDENTITY, opening());
    const second = await opening_record_key(
      IDENTITY,
      opening({ header: { dh_public: DH, message_number: 1 } }),
    );
    const next_chain = await opening_record_key(
      IDENTITY,
      opening({ header: { dh_public: OTHER_POINT, message_number: 7 } }),
    );

    expect(first).not.toBeNull();
    expect(second).not.toBe(first);
    expect(next_chain).not.toBe(first);

    const opened = claim_bootstrap_record(null, first!, "m1", NOW);

    expect(
      claim_bootstrap_record(opened.record, second!, "m2", NOW + 1).claim,
    ).toBe("first");
    expect(
      claim_bootstrap_record(opened.record, first!, "m2", NOW + 1).claim,
    ).toBe("replayed");
  });
});

describe("session start respelled by the server", () => {
  it("keys on the bytes Bridge keys on", async () => {
    expect(await opening_record_key(IDENTITY, opening())).toBe(
      "LhkFz+P0Q69CJrNhpYmcIw==",
    );
  });

  it("ignores whitespace around the ephemeral key", async () => {
    expect(
      await opening_record_key(
        IDENTITY,
        opening({ ephemeral_key: ` ${EPHEMERAL}\n` }),
      ),
    ).toBe(await opening_record_key(IDENTITY, opening()));
  });

  it("ignores spare bits in the ephemeral key and the ciphertext", async () => {
    const base = await opening_record_key(IDENTITY, opening());

    expect(
      await opening_record_key(
        IDENTITY,
        opening({ ephemeral_key: EPHEMERAL.replace(/gI=$/, "gJ=") }),
      ),
    ).toBe(base);
    expect(
      await opening_record_key(
        IDENTITY,
        opening({ ciphertext: opening().ciphertext.replace(/gY=$/, "gZ=") }),
      ),
    ).toBe(base);
  });

  it("reads the message number as a 32-bit counter", async () => {
    expect(
      await opening_record_key(
        IDENTITY,
        opening({ header: { dh_public: DH, message_number: 7 + 2 ** 32 } }),
      ),
    ).toBe(await opening_record_key(IDENTITY, opening()));
  });

  it("ignores a post-quantum ciphertext the opening never uses", async () => {
    expect(
      await opening_record_key(IDENTITY, opening({ pq_ciphertext: "!" })),
    ).toBe(await opening_record_key(IDENTITY, opening()));
  });

  it("refuses each respelling once the opening was used", async () => {
    const keys = await bootstrap_record_keys(IDENTITY, opening());
    const opened = claim_bootstrap_record(null, keys!, "m1", NOW);
    const respelled: OpeningData[] = [
      opening({ ephemeral_key: ` ${EPHEMERAL}\n` }),
      opening({ ephemeral_key: EPHEMERAL.replace(/gI=$/, "gJ=") }),
      opening({ header: { dh_public: DH, message_number: 7 + 2 ** 32 } }),
      opening({ pq_ciphertext: "!" }),
    ];

    for (const data of respelled) {
      const again = await bootstrap_record_keys(IDENTITY, data);

      expect(
        claim_bootstrap_record(opened.record, again!, "m2", NOW + 1).claim,
      ).toBe("replayed");
    }
  });

  it("gives no key for an opening it cannot decode", async () => {
    expect(
      await opening_record_key(IDENTITY, opening({ ephemeral_key: "!!" })),
    ).toBeNull();
    expect(
      await bootstrap_record_keys(
        IDENTITY,
        opening({ header: { dh_public: DH, message_number: -1 } }),
      ),
    ).toBeNull();
  });
});

describe("session start recorded by an older client", () => {
  async function legacy_record(data: OpeningData) {
    const old = await legacy_bootstrap_record_key(IDENTITY, data);

    return { f: 0, e: [{ k: old, m: "m1", t: NOW }] };
  }

  it("refuses a different message for an opening recorded under the old key", async () => {
    const stored = await legacy_record(opening());
    const keys = await bootstrap_record_keys(IDENTITY, opening());

    expect(claim_bootstrap_record(stored, keys!, "m2", NOW + 1).claim).toBe(
      "replayed",
    );
  });

  it("refuses a respelled copy of an opening recorded under the old key", async () => {
    const stored = await legacy_record(opening());
    const keys = await bootstrap_record_keys(
      IDENTITY,
      opening({
        ephemeral_key: ` ${EPHEMERAL}\n`,
        header: { dh_public: DH, message_number: 7 + 2 ** 32 },
      }),
    );

    expect(claim_bootstrap_record(stored, keys!, "m2", NOW + 1).claim).toBe(
      "replayed",
    );
  });

  it("still opens the message the older client recorded", async () => {
    const stored = await legacy_record(opening());
    const keys = await bootstrap_record_keys(IDENTITY, opening());

    expect(claim_bootstrap_record(stored, keys!, "m1", NOW + 1).claim).toBe(
      "same_message",
    );
  });

  it("records the new key next to the old one", async () => {
    const stored = await legacy_record(opening());
    const keys = await bootstrap_record_keys(IDENTITY, opening());
    const outcome = claim_bootstrap_record(stored, keys!, "m1", NOW + 1);

    expect(outcome.changed).toBe(true);
    expect(outcome.record.e).toContainEqual({ k: keys![0], m: "m1", t: NOW });

    const later = await bootstrap_record_keys(
      IDENTITY,
      opening({ pq_ciphertext: "!" }),
    );

    expect(
      claim_bootstrap_record(outcome.record, later!, "m2", NOW + 2).claim,
    ).toBe("replayed");
  });

  it("refuses an opening another device recorded under the old key", async () => {
    const synced = await legacy_record(opening());
    const keys = await bootstrap_record_keys(IDENTITY, opening());
    const outcome = claim_synced_bootstrap_record(
      null,
      synced,
      keys!,
      "m2",
      NOW + 1,
    );

    expect(outcome.claim).toBe("replayed");
    expect(outcome.shared).toBe("m1");
  });

  async function split_record() {
    const genuine = await legacy_bootstrap_record_key(IDENTITY, opening());
    const respelled = await legacy_bootstrap_record_key(
      IDENTITY,
      opening({ header: { dh_public: ` ${DH}\n`, message_number: 7 } }),
    );

    return {
      f: 0,
      e: [
        { k: genuine, m: "m1", t: NOW },
        { k: respelled, m: "m2", t: NOW + 1 },
      ],
    };
  }

  it("does not let a respelled copy recorded by an older client take the opening", async () => {
    const keys = await bootstrap_record_keys(
      IDENTITY,
      opening({ header: { dh_public: ` ${DH}\n`, message_number: 7 } }),
    );
    const outcome = claim_bootstrap_record(
      await split_record(),
      keys!,
      "m2",
      NOW + 2,
    );

    expect(outcome.claim).toBe("replayed");
    expect(outcome.changed).toBe(false);
  });

  it("still opens the original once a respelled copy was recorded", async () => {
    const stored = await split_record();
    const respelled = await bootstrap_record_keys(
      IDENTITY,
      opening({ header: { dh_public: ` ${DH}\n`, message_number: 7 } }),
    );
    const first_try = claim_bootstrap_record(stored, respelled!, "m2", NOW + 2);
    const keys = await bootstrap_record_keys(IDENTITY, opening());
    const outcome = claim_bootstrap_record(
      first_try.record,
      keys!,
      "m1",
      NOW + 3,
    );

    expect(outcome.claim).toBe("same_message");
    expect(
      claim_bootstrap_record(outcome.record, respelled!, "m2", NOW + 4).claim,
    ).toBe("replayed");
  });

  it("does not let a respelled copy another device recorded take the opening", async () => {
    const keys = await bootstrap_record_keys(
      IDENTITY,
      opening({ header: { dh_public: ` ${DH}\n`, message_number: 7 } }),
    );
    const outcome = claim_synced_bootstrap_record(
      null,
      await split_record(),
      keys!,
      "m2",
      NOW + 2,
    );

    expect(outcome.claim).toBe("replayed");
    expect(outcome.shared).toBeNull();
  });

  async function respelled_share() {
    const respelled = await legacy_bootstrap_record_key(
      IDENTITY,
      opening({ header: { dh_public: ` ${DH}\n`, message_number: 7 } }),
    );

    return { f: 0, e: [{ k: respelled, m: "m2", t: NOW + 1 }] };
  }

  it("starts no session when the shared record names a different owner than this device", async () => {
    const keys = await bootstrap_record_keys(
      IDENTITY,
      opening({ header: { dh_public: ` ${DH}\n`, message_number: 7 } }),
    );
    const outcome = claim_synced_bootstrap_record(
      await legacy_record(opening()),
      await respelled_share(),
      keys!,
      "m2",
      NOW + 2,
    );

    expect(outcome.claim).toBe("disputed");
    expect(outcome.changed).toBe(false);
    expect(outcome.shared).toBeNull();
  });

  it("starts no session for the original when the shared record already names another owner", async () => {
    const keys = await bootstrap_record_keys(IDENTITY, opening());
    const outcome = claim_synced_bootstrap_record(
      await legacy_record(opening()),
      { f: 0, e: [{ k: keys![0], m: "m2", t: NOW + 1 }] },
      keys!,
      "m1",
      NOW + 2,
    );

    expect(outcome.claim).toBe("disputed");
    expect(outcome.shared).toBeNull();
  });

  it("shares this device's owner when the shared record has none", async () => {
    const keys = await bootstrap_record_keys(IDENTITY, opening());
    const outcome = claim_synced_bootstrap_record(
      await legacy_record(opening()),
      await respelled_share(),
      keys!,
      "m1",
      NOW + 2,
    );

    expect(outcome.claim).toBe("same_message");
    expect(outcome.shared).toBe("m1");
  });
});

describe("bootstrap record after eviction", () => {
  function fill(count: number): unknown {
    let record: unknown = null;

    for (let i = 0; i < count; i++) {
      record = claim_bootstrap_record(record, `k${i}`, `m${i}`, NOW + i).record;
    }

    return record;
  }

  it("leaves a session start that was evicted by newer entries undecided", () => {
    const record = fill(MAX_LANE_REPLAY_ENTRIES + 10);

    expect(
      claim_bootstrap_record(record, "k0", "m-replay", NOW + 9000).claim,
    ).toBe("unknown");
  });

  it("leaves an evicted session start from an unverified sender undecided", () => {
    const record = fill(MAX_LANE_REPLAY_ENTRIES + 10);

    expect(
      claim_bootstrap_record(record, "k0", "m-replay", NOW + 9000, false)
        .claim,
    ).toBe("unknown");
  });

  it("leaves the evicted message itself undecided when it opens again", () => {
    const record = fill(MAX_LANE_REPLAY_ENTRIES + 10);

    expect(claim_bootstrap_record(record, "k0", "m0", NOW + 9000).claim).toBe(
      "unknown",
    );
  });

  it("does not refuse new session starts after eviction", () => {
    const record = fill(MAX_LANE_REPLAY_ENTRIES + 10);
    const claims = new Set<string>();

    for (let i = 0; i < 200; i++) {
      claims.add(
        claim_bootstrap_record(record, `fresh${i}`, `n${i}`, NOW + 9000).claim,
      );
    }

    expect([...claims]).toEqual(["unknown"]);
  });

  it("keeps evicted entries when two stored copies merge", () => {
    const evicted = fill(MAX_LANE_REPLAY_ENTRIES + 10);
    const merged = merge_bootstrap_seen(null, evicted);

    expect(
      evicted_filters_have(read_evicted_filters(merged), evicted_pair("k0", "m0")),
    ).toBe(true);
    expect(claim_bootstrap_record(merged, "k0", "m0", NOW + 9000).claim).toBe(
      "unknown",
    );
    expect(
      claim_bootstrap_record(merged, "k0", "m-replay", NOW + 9000).claim,
    ).toBe("unknown");
  });

  it("remembers entries that a merge drops over the size limit", () => {
    const left = fill(MAX_LANE_REPLAY_ENTRIES);
    let right: unknown = null;

    for (let i = 0; i < 20; i++) {
      right = claim_bootstrap_record(
        right,
        `r${i}`,
        `rm${i}`,
        NOW + 5000 + i,
      ).record;
    }

    const merged = merge_bootstrap_seen(left, right);

    expect(merged.e.length).toBe(MAX_LANE_REPLAY_ENTRIES);
    expect(
      evicted_filters_have(read_evicted_filters(merged), evicted_pair("k0", "m0")),
    ).toBe(true);
    expect(claim_bootstrap_record(merged, "k0", "m0", NOW + 9000).claim).toBe(
      "unknown",
    );
  });

  it("leaves a record without evictions in its old shape", () => {
    expect(claim_bootstrap_record(null, "k1", "m1", NOW).record).toEqual({
      f: 0,
      e: [{ k: "k1", m: "m1", t: NOW }],
    });
  });
});

describe("bootstrap record shared across devices", () => {
  it("refuses a session start another device already used for a different message", () => {
    const synced = { f: 0, e: [{ k: "k1", m: "m1", t: NOW }] };
    const outcome = claim_synced_bootstrap_record(null, synced, "k1", "m2", NOW + 1);

    expect(outcome.claim).toBe("replayed");
    expect(outcome.changed).toBe(false);
    expect(outcome.shared).toBeNull();
  });

  it("accepts the same message that another device already opened", () => {
    const synced = { f: 0, e: [{ k: "k1", m: "m1", t: NOW }] };
    const outcome = claim_synced_bootstrap_record(null, synced, "k1", "m1", NOW + 1);

    expect(outcome.claim).toBe("same_message");
    expect(outcome.shared).toBeNull();
  });

  it("shares a new session start with the other devices", () => {
    const outcome = claim_synced_bootstrap_record(null, null, "k1", "m1", NOW);

    expect(outcome.claim).toBe("first");
    expect(outcome.shared).toBe("m1");
  });

  it("keeps refusing a shared session start however old it is", () => {
    const synced = { f: 0, e: [{ k: "k1", m: "m1", t: NOW }] };
    const later = NOW + 10 * 365 * 24 * 60 * 60 * 1000;
    const outcome = claim_synced_bootstrap_record(null, synced, "k1", "m2", later);

    expect(outcome.claim).toBe("replayed");
  });

  it("does not evict from a full record when the sender is unverified", () => {
    const full = {
      f: 0,
      e: Array.from({ length: MAX_LANE_REPLAY_ENTRIES }, (_, i) => ({
        k: `k${i}`,
        m: `m${i}`,
        t: NOW,
      })),
    };
    const outcome = claim_synced_bootstrap_record(
      full,
      null,
      "fresh",
      "m-fresh",
      NOW + 1,
      false,
    );

    expect(outcome.claim).toBe("unknown");
    expect(outcome.changed).toBe(false);
    expect(outcome.shared).toBeNull();
  });

  it("still uses the device record when nothing is shared", () => {
    const first = claim_bootstrap_record(null, "k1", "m1", NOW);
    const outcome = claim_synced_bootstrap_record(first.record, null, "k1", "m2", NOW + 1);

    expect(outcome.claim).toBe("replayed");
    expect(outcome.shared).toBe("m1");
  });
});

describe("bootstrap record shared across devices after eviction", () => {
  function fill(count: number): unknown {
    let record: unknown = null;

    for (let i = 0; i < count; i++) {
      record = claim_bootstrap_record(record, `k${i}`, `m${i}`, NOW + i).record;
    }

    return record;
  }

  it("leaves a session start that another device only remembers as evicted undecided", () => {
    const synced = fill(MAX_LANE_REPLAY_ENTRIES + 10);
    const outcome = claim_synced_bootstrap_record(
      null,
      synced,
      "k0",
      "m-replay",
      NOW + 9000,
    );

    expect(outcome.claim).toBe("unknown");
    expect(outcome.changed).toBe(false);
    expect(outcome.shared).toBeNull();
  });

  it("leaves the evicted message itself undecided on another device", () => {
    const synced = fill(MAX_LANE_REPLAY_ENTRIES + 10);
    const outcome = claim_synced_bootstrap_record(
      null,
      synced,
      "k0",
      "m0",
      NOW + 9000,
    );

    expect(outcome.claim).toBe("unknown");
    expect(outcome.shared).toBeNull();
  });

  it("does not share a session start from an unverified sender", () => {
    const outcome = claim_synced_bootstrap_record(
      null,
      null,
      "k1",
      "m1",
      NOW,
      false,
    );

    expect(outcome.claim).toBe("first");
    expect(outcome.shared).toBeNull();
  });
});

describe("session start with a key in its other point form", () => {
  async function curve_point(): Promise<string> {
    const pair = (await crypto.subtle.generateKey(
      { name: "ECDH", namedCurve: "P-256" },
      true,
      ["deriveBits"],
    )) as CryptoKeyPair;
    const raw = new Uint8Array(
      await crypto.subtle.exportKey("raw", pair.publicKey),
    );

    return btoa(String.fromCharCode(...raw));
  }

  function flipped(point: string): string {
    const p =
      0xffffffff00000001000000000000000000000000ffffffffffffffffffffffffn;
    const raw = Uint8Array.from(atob(point), (c) => c.charCodeAt(0));
    const y = BigInt(
      "0x" +
        Array.from(raw.slice(33), (b) => b.toString(16).padStart(2, "0")).join(
          "",
        ),
    );
    const other = (p - y).toString(16).padStart(64, "0");

    for (let i = 0; i < 32; i++) {
      raw[33 + i] = parseInt(other.slice(i * 2, i * 2 + 2), 16);
    }

    return btoa(String.fromCharCode(...raw));
  }

  async function real_opening() {
    const identity = await curve_point();
    const data = opening({
      ephemeral_key: await curve_point(),
      header: { dh_public: await curve_point(), message_number: 0 },
    });

    return { identity, data };
  }

  it("refuses an ephemeral key sent in its other form under a new message", async () => {
    const { identity, data } = await real_opening();
    const keys = await bootstrap_record_keys(identity, data);
    const opened = claim_bootstrap_record(null, keys!, "m1", NOW);
    const copy = await bootstrap_record_keys(identity, {
      ...data,
      ephemeral_key: flipped(data.ephemeral_key!),
    });

    expect(opened.claim).toBe("first");
    expect(
      claim_bootstrap_record(opened.record, copy!, "m2", NOW + 1).claim,
    ).toBe("replayed");
  });

  it("refuses a ratchet key sent in its other form under a new message", async () => {
    const { identity, data } = await real_opening();
    const keys = await bootstrap_record_keys(identity, data);
    const opened = claim_bootstrap_record(null, keys!, "m1", NOW);
    const copy = await bootstrap_record_keys(identity, {
      ...data,
      header: { ...data.header, dh_public: flipped(data.header.dh_public) },
    });

    expect(
      claim_bootstrap_record(opened.record, copy!, "m2", NOW + 1).claim,
    ).toBe("replayed");
  });

  it("refuses a sender key and both opening keys sent in their other form", async () => {
    const { identity, data } = await real_opening();
    const keys = await bootstrap_record_keys(identity, data);
    const opened = claim_bootstrap_record(null, keys!, "m1", NOW);
    const copy = await bootstrap_record_keys(flipped(identity), {
      ...data,
      ephemeral_key: flipped(data.ephemeral_key!),
      header: { ...data.header, dh_public: flipped(data.header.dh_public) },
    });

    expect(
      claim_bootstrap_record(opened.record, copy!, "m2", NOW + 1).claim,
    ).toBe("replayed");
  });

  it("refuses a copy in the other form when another device recorded the opening", async () => {
    const { identity, data } = await real_opening();
    const keys = await bootstrap_record_keys(identity, data);
    const synced = claim_bootstrap_record(null, keys!, "m1", NOW).record;
    const copy = await bootstrap_record_keys(identity, {
      ...data,
      ephemeral_key: flipped(data.ephemeral_key!),
    });

    expect(
      claim_synced_bootstrap_record(null, synced, copy!, "m2", NOW + 1).claim,
    ).toBe("replayed");
  });

  it("refuses a copy in the other form when only the account record has the opening", async () => {
    const { identity, data } = await real_opening();
    const [primary] = (await bootstrap_record_keys(identity, data))!;
    const copy = await bootstrap_record_keys(identity, {
      ...data,
      header: { ...data.header, dh_public: flipped(data.header.dh_public) },
    });
    const lookup = (key: string, message: string) => ({
      prior:
        key !== primary
          ? ("absent" as const)
          : message === "m1"
            ? ("same_message" as const)
            : ("replayed" as const),
      complete: true,
    });

    expect(
      claim_synced_bootstrap_record(
        null,
        null,
        copy!,
        "m2",
        NOW + 1,
        true,
        lookup,
      ).claim,
    ).toBe("replayed");
  });

  it("refuses a copy in the other form of an opening recorded under the old key", async () => {
    const { identity, data } = await real_opening();
    const old = await legacy_bootstrap_record_key(identity, data);
    const stored = { f: 0, e: [{ k: old, m: "m1", t: NOW }] };
    const copy = await bootstrap_record_keys(identity, {
      ...data,
      ephemeral_key: flipped(data.ephemeral_key!),
      header: { ...data.header, dh_public: flipped(data.header.dh_public) },
    });

    expect(claim_bootstrap_record(stored, copy!, "m2", NOW + 1).claim).toBe(
      "replayed",
    );
  });

  it("leaves a copy in the other form of an evicted opening undecided", async () => {
    const { identity, data } = await real_opening();
    const keys = await bootstrap_record_keys(identity, data);
    const form = {
      ...data,
      ephemeral_key: flipped(data.ephemeral_key!),
      header: { ...data.header, dh_public: flipped(data.header.dh_public) },
    };
    const copy = await bootstrap_record_keys(identity, form);
    const others = await other_form_record_keys(identity, form);
    let record = claim_bootstrap_record(null, keys!, "m1", NOW).record;

    for (let i = 0; i < MAX_LANE_REPLAY_ENTRIES + 10; i++) {
      record = claim_bootstrap_record(record, `k${i}`, `m${i}`, NOW + i).record;
    }

    const local = claim_bootstrap_record(
      record,
      copy!,
      "m2",
      NOW + 9000,
      true,
      others,
    );
    const synced = claim_synced_bootstrap_record(
      null,
      record,
      copy!,
      "m2",
      NOW + 9000,
      true,
      undefined,
      others,
    );

    expect(others).toContain(keys![0]);
    expect(local.claim).toBe("unknown");
    expect(local.changed).toBe(false);
    expect(synced.claim).toBe("unknown");
    expect(synced.changed).toBe(false);
  });

  it("still opens the recorded message and accepts a new opening", async () => {
    const { identity, data } = await real_opening();
    const keys = await bootstrap_record_keys(identity, data);
    const opened = claim_bootstrap_record(null, keys!, "m1", NOW);
    const fresh = await real_opening();
    const fresh_keys = await bootstrap_record_keys(fresh.identity, fresh.data);

    expect(keys![0]).toBe(await opening_record_key(identity, data));
    expect(
      claim_bootstrap_record(opened.record, keys!, "m1", NOW + 1).claim,
    ).toBe("same_message");
    expect(
      claim_bootstrap_record(opened.record, fresh_keys!, "m3", NOW + 2).claim,
    ).toBe("first");
  });
});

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

import {
  DELIVERY_LOG_LOCAL_LIMIT,
  DELIVERY_LOG_SENDER_FLOOR,
  DELIVERY_LOG_UNATTRIBUTED,
  DELIVERY_LOG_VAULT_LIMIT,
  cap_delivery_log,
  claim_delivery_partner,
  delivery_item,
  delivery_key,
  delivery_sender_tag,
  judge_delivery,
  merge_delivery_logs,
  pack_delivery_entry,
  position_key,
  read_delivery_log,
  unpack_delivery_entry,
  unsynced_delivery_entries,
  write_delivery_log,
  type DeliveryEntry,
} from "./delivery_log";
import { other_point_form } from "./p256_point_form";

const NONCE = btoa("nonce-of-12b");
const CIPHERTEXT = btoa("sealed body and its tag, sixteen bytes or more");

function sealed(extra: Record<string, unknown> = {}) {
  return {
    header: {
      dh_public: btoa("dh"),
      previous_chain_length: 0,
      message_number: 3,
    },
    nonce: NONCE,
    ciphertext: CIPHERTEXT,
    ...extra,
  };
}

function label(prefix: string, index: number): string {
  return `${prefix}${String(index).padStart(22 - prefix.length, "0")}`;
}

function tag(index: number): string {
  return `s${String(index).padStart(7, "0")}`;
}

function entry(index: number, sender: number, time: number): DeliveryEntry {
  return {
    k: label("k", index),
    m: label("m", index),
    s: tag(sender),
    t: time,
  };
}

function log_of(entries: DeliveryEntry[]): Map<string, DeliveryEntry> {
  return new Map(entries.map((made) => [made.k, made]));
}

function open(
  entries: Map<string, DeliveryEntry>,
  key: string,
  item: string,
  siblings: string[] = [],
  record = true,
) {
  return judge_delivery({
    entries,
    key,
    item,
    sender: tag(1),
    now: 1000,
    record,
    siblings,
  });
}

function view(
  entries: Map<string, DeliveryEntry>,
  primary: string,
  others: string[],
  item: string,
): string {
  const alone = open(entries, primary, item);

  if (alone.verdict !== "repeat" || others.length === 0) return alone.verdict;

  const judged = open(entries, primary, item, others);

  if (judged.verdict !== "repeat") return judged.verdict;

  for (const candidate of judged.candidates) {
    const outcome = claim_delivery_partner({
      entries,
      partner: candidate,
      item,
      sender: tag(1),
      now: 1000,
    });

    if (outcome.claimed) return "partner";
  }

  return "repeat";
}

const ITEMS = [1, 2, 3, 4, 5].map((index) => label("m", 900 + index));

const POINT_ONE =
  "BGsX0fLhLEJH+Lzm5WOkQPJ3A32BLeszoPShOUXYmMKWT+NC4v4af5uO5+tKfA+eFivOM1drMV7Oy7ZAaDe/UfU=";
const POINT_TWO =
  "BHzyexiNA09+ilI4AwS1GsPAiWnid/IbNaYLSPxHZpl4B3dVENuO0EApPZrGn3Qw27p9reY86YIpngS3nSJ4c9E=";

function placed(header: Record<string, unknown> = {}, nonce?: string) {
  return {
    header: { dh_public: POINT_TWO, message_number: 7, ...header },
    nonce: nonce ?? "AAECAwQFBgcICQoL",
  };
}

describe("position key", () => {
  it("matches the shared vector", async () => {
    expect(await position_key(POINT_ONE, placed())).toBe(
      "LIZkcw6ZQlsiAJ3wjwY5pw",
    );
  });

  it("is the same for the other form of a point", async () => {
    const base = await position_key(POINT_ONE, placed());

    expect(await position_key(other_point_form(POINT_ONE)!, placed())).toBe(
      base,
    );
    expect(
      await position_key(
        POINT_ONE,
        placed({ dh_public: other_point_form(POINT_TWO) }),
      ),
    ).toBe(base);
  });

  it("changes with every part and is absent for a malformed one", async () => {
    const base = await position_key(POINT_ONE, placed());

    for (const other of [
      await position_key(POINT_TWO, placed()),
      await position_key(POINT_ONE, placed({ dh_public: POINT_ONE })),
      await position_key(POINT_ONE, placed({ message_number: 8 })),
      await position_key(POINT_ONE, placed({}, "AAECAwQFBgcICQoM")),
    ]) {
      expect(other).toHaveLength(22);
      expect(other).not.toBe(base);
    }

    for (const missing of [
      await position_key(null, placed()),
      await position_key(btoa("short"), placed()),
      await position_key(POINT_ONE, placed({ message_number: -1 })),
      await position_key(POINT_ONE, placed({ message_number: 2 ** 32 })),
      await position_key(POINT_ONE, placed({ dh_public: "%%" })),
      await position_key(POINT_ONE, placed({}, btoa("short"))),
      await position_key(POINT_ONE, {}),
    ]) {
      expect(missing).toBeNull();
    }
  });
});

describe("positions in the log", () => {
  const K = label("k", 1);
  const OTHER = label("k", 2);
  const P = label("p", 1);
  const judge = (
    entries: Map<string, DeliveryEntry>,
    key: string,
    item: string,
    now: number,
    record = true,
    position: string | null = P,
  ) =>
    judge_delivery({
      entries,
      key,
      position,
      item,
      sender: tag(1),
      now,
      record,
      siblings: [],
    });

  it("finds a repeat by position and keeps it for its own sealed bytes", () => {
    const entries = new Map<string, DeliveryEntry>();

    expect(judge(entries, K, ITEMS[0], 10, false).verdict).toBe("first");
    expect(judge(entries, OTHER, ITEMS[1], 20).verdict).toBe("repeat");
    expect(judge(entries, OTHER, ITEMS[1], 30, false, null).verdict).toBe(
      "repeat",
    );
    expect(judge(entries, OTHER, ITEMS[0], 40).verdict).toBe("same_item");
  });

  it("gives an older entry its position with the time it already had", () => {
    const entries = new Map<string, DeliveryEntry>();

    judge(entries, K, ITEMS[0], 10, true, null);
    judge(entries, OTHER, ITEMS[1], 20, false);

    expect(judge(entries, K, ITEMS[0], 30)).toEqual({
      verdict: "same_item",
      changed: [{ k: P, m: ITEMS[0], s: tag(1), t: 10 }],
      candidates: [],
    });
    expect(judge(entries, OTHER, ITEMS[1], 40, false).verdict).toBe("repeat");
  });
});

describe("delivery key", () => {
  it("has a fixed short length and depends on the nonce and the sealed body", async () => {
    const base = await delivery_key(sealed());

    expect(base).toHaveLength(22);
    expect(await delivery_key(sealed())).toBe(base);
    expect(
      await delivery_key(sealed({ nonce: btoa("nonce-of-12c") })),
    ).not.toBe(base);
    expect(
      await delivery_key(sealed({ ciphertext: btoa("another sealed body") })),
    ).not.toBe(base);
  });

  it("ignores every field that does not change what opens", async () => {
    const base = await delivery_key(sealed());
    const variants = [
      sealed({
        header: {
          dh_public: btoa("other"),
          previous_chain_length: 9,
          message_number: 77,
        },
      }),
      sealed({ recovery: { v: 2, nonce: "changed", ciphertext: "changed" } }),
      sealed({ kc: "changed", ephemeral_key: "changed", opk_id: 5 }),
    ];

    for (const variant of variants) {
      expect(await delivery_key(variant)).toBe(base);
    }
  });

  it("gives one key to every spelling that decodes to the same bytes", async () => {
    const base = await delivery_key(sealed());
    const spaced = (value: string) =>
      ` ${value.slice(0, 4)}\n${value.slice(4)} `;

    for (const variant of [
      sealed({ ciphertext: CIPHERTEXT.replace(/=+$/, "") }),
      sealed({ ciphertext: spaced(CIPHERTEXT) }),
      sealed({ nonce: spaced(NONCE) }),
      sealed({ nonce: spaced(NONCE), ciphertext: spaced(CIPHERTEXT) }),
    ]) {
      expect(await delivery_key(variant)).toBe(base);
    }
  });

  it("gives no key when a part is missing or does not decode", async () => {
    expect(await delivery_key(sealed({ nonce: undefined }))).toBeNull();
    expect(await delivery_key(sealed({ nonce: 12 }))).toBeNull();
    expect(await delivery_key(sealed({ nonce: "" }))).toBeNull();
    expect(await delivery_key(sealed({ ciphertext: "" }))).toBeNull();
    expect(await delivery_key(sealed({ ciphertext: "***" }))).toBeNull();
  });

  it("tags senders and items with fixed lengths", async () => {
    expect(await delivery_item("item-1")).toHaveLength(22);
    expect(await delivery_item("item-1")).not.toBe(
      await delivery_item("item-2"),
    );
    expect(await delivery_sender_tag("key-a")).toHaveLength(8);
    expect(await delivery_sender_tag("key-a")).not.toBe(
      await delivery_sender_tag("key-b"),
    );
    expect(await delivery_sender_tag(null)).toBe(await delivery_sender_tag(""));
  });
});

describe("delivery log records", () => {
  it("packs an entry into a fixed length string and reads it back", () => {
    const plain = entry(1, 1, 1_797_000_000);

    expect(pack_delivery_entry(plain)).toHaveLength(58);
    expect(unpack_delivery_entry(pack_delivery_entry(plain))).toEqual(plain);
  });

  it("drops records that are not well formed", () => {
    const good = pack_delivery_entry(entry(1, 1, 5));

    expect([
      ...read_delivery_log([
        good,
        good.slice(1),
        `${good}=`,
        7,
        null,
        { k: 1 },
      ]).keys(),
    ]).toEqual([label("k", 1)]);
    expect(read_delivery_log({ e: [good] }).size).toBe(0);
    expect(read_delivery_log(null).size).toBe(0);
  });

  it("keeps the vault copy under 150 KB at its limit", () => {
    const stored = write_delivery_log(
      log_of(
        Array.from({ length: DELIVERY_LOG_VAULT_LIMIT + 500 }, (_, index) =>
          entry(index, index % 40, 1_797_000_000 + index),
        ),
      ),
      DELIVERY_LOG_VAULT_LIMIT,
    );
    const encoded_size = Math.ceil((JSON.stringify(stored).length * 4) / 3);

    expect(stored).toHaveLength(DELIVERY_LOG_VAULT_LIMIT);
    expect(encoded_size).toBeLessThan(150 * 1024);
  });

  it("settles two claims of one entry the same way in either order", () => {
    const early = pack_delivery_entry({ ...entry(1, 1, 10), m: label("m", 8) });
    const late = pack_delivery_entry({ ...entry(1, 1, 11), m: label("m", 2) });
    const tie = pack_delivery_entry({ ...entry(1, 1, 10), m: label("m", 9) });

    expect(merge_delivery_logs([early], [late])).toEqual([early]);
    expect(merge_delivery_logs([late], [early])).toEqual([early]);
    expect(merge_delivery_logs([tie], [early])).toEqual([early]);
    expect(merge_delivery_logs([early], [tie])).toEqual([early]);
  });
});

describe("delivery log limit", () => {
  it("drops the oldest entries of the sender holding the most", () => {
    const quiet = Array.from({ length: 20 }, (_, index) =>
      entry(index, 1, index),
    );
    const loud = Array.from({ length: 200 }, (_, index) =>
      entry(1000 + index, 2, 5000 + index),
    );
    const kept = cap_delivery_log(log_of([...quiet, ...loud]), 100);

    expect(kept).toHaveLength(100);
    expect(kept.filter((made) => made.s === tag(1))).toHaveLength(20);

    const loud_kept = kept.filter((made) => made.s === tag(2));

    expect(loud_kept).toHaveLength(80);
    expect(Math.min(...loud_kept.map((made) => made.t))).toBe(5120);
  });

  it("does not let one sender push out the entries of another", () => {
    const victim = Array.from({ length: 300 }, (_, index) =>
      entry(index, 1, index),
    );
    const flood = Array.from({ length: 50_000 }, (_, index) =>
      entry(100_000 + index, 2, 100_000 + index),
    );
    const kept = cap_delivery_log(
      log_of([...victim, ...flood]),
      DELIVERY_LOG_LOCAL_LIMIT,
    );

    expect(kept).toHaveLength(DELIVERY_LOG_LOCAL_LIMIT);
    expect(kept.filter((made) => made.s === tag(1))).toHaveLength(300);
  });

  it("leaves a sender its floor until more senders than the limit allows join in", () => {
    const share = (senders: number, limit: number): number => {
      const victim = Array.from({ length: 300 }, (_, index) =>
        entry(index, 0, index),
      );
      const others = Array.from({ length: senders * 400 }, (_, index) =>
        entry(10_000 + index, 1 + (index % senders), 10_000 + index),
      );

      return cap_delivery_log(log_of([...victim, ...others]), limit).filter(
        (made) => made.s === tag(0),
      ).length;
    };

    expect(share(1, DELIVERY_LOG_VAULT_LIMIT)).toBe(300);
    expect(share(10, DELIVERY_LOG_VAULT_LIMIT)).toBeGreaterThanOrEqual(122);
    expect(share(100, DELIVERY_LOG_VAULT_LIMIT)).toBeGreaterThanOrEqual(13);
    expect(
      share(
        DELIVERY_LOG_VAULT_LIMIT / DELIVERY_LOG_SENDER_FLOOR - 1,
        DELIVERY_LOG_VAULT_LIMIT,
      ),
    ).toBeGreaterThanOrEqual(DELIVERY_LOG_SENDER_FLOOR);
    expect(
      share(
        DELIVERY_LOG_LOCAL_LIMIT / DELIVERY_LOG_SENDER_FLOOR - 1,
        DELIVERY_LOG_LOCAL_LIMIT,
      ),
    ).toBeGreaterThanOrEqual(DELIVERY_LOG_SENDER_FLOOR);
  });
});

describe("delivery log entries the vault lacks", () => {
  it("lists entries the vault lacks or holds a later claim for", () => {
    const vault = log_of([entry(1, 1, 100), entry(2, 1, 900)]);
    const local = log_of([
      entry(1, 1, 100),
      entry(2, 1, 400),
      entry(3, 1, 500),
    ]);

    expect(unsynced_delivery_entries(local, vault).sort()).toEqual(
      [entry(2, 1, 400), entry(3, 1, 500)].map(pack_delivery_entry).sort(),
    );
    expect(unsynced_delivery_entries(vault, vault)).toEqual([]);
  });

  it("leaves out entries the vault limit would drop at once", () => {
    const vault = log_of(
      Array.from({ length: 10 }, (_, index) => entry(index, 1, 1000 + index)),
    );
    const local = log_of([entry(50, 1, 5), entry(51, 1, 5000)]);

    expect(unsynced_delivery_entries(local, vault, 10)).toEqual([
      pack_delivery_entry(entry(51, 1, 5000)),
    ]);
  });
});

describe("delivery verdict", () => {
  const X = label("k", 1);
  const Y = label("k", 2);
  const Z = label("k", 3);

  it("claims a first opening and keeps the same item clean", () => {
    const entries = new Map<string, DeliveryEntry>();
    const first = open(entries, X, ITEMS[0]);

    expect(first.verdict).toBe("first");
    expect(first.changed).toEqual([{ k: X, m: ITEMS[0], s: tag(1), t: 1000 }]);
    expect(open(entries, X, ITEMS[0]).verdict).toBe("same_item");
    expect(open(entries, X, ITEMS[0]).changed).toEqual([]);
  });

  it("marks the same entry under another item", () => {
    const entries = new Map<string, DeliveryEntry>();

    open(entries, X, ITEMS[0]);

    expect(open(entries, X, ITEMS[1]).verdict).toBe("repeat");
    expect(open(entries, X, ITEMS[0]).verdict).toBe("same_item");
    expect(entries.size).toBe(1);
  });

  it("does not claim an opening that is not confirmed", () => {
    const entries = new Map<string, DeliveryEntry>();

    expect(open(entries, X, ITEMS[0], [], false)).toEqual({
      verdict: "first",
      changed: [],
      candidates: [],
    });
    expect(entries.size).toBe(0);
  });

  it("offers only unclaimed entries of the same envelope as partners", () => {
    const entries = new Map<string, DeliveryEntry>();

    open(entries, X, ITEMS[0]);
    open(entries, Z, ITEMS[2]);

    const second = open(entries, X, ITEMS[1], [Y, Z]);

    expect(second.verdict).toBe("repeat");
    expect(second.candidates).toEqual([Y]);
    expect(
      claim_delivery_partner({
        entries,
        partner: Y,
        item: ITEMS[1],
        sender: tag(1),
        now: 1001,
      }),
    ).toEqual({
      claimed: true,
      changed: [{ k: Y, m: ITEMS[1], s: tag(1), t: 1001 }],
    });
    expect(open(entries, X, ITEMS[1], [Y]).verdict).toBe("partner");
    expect(open(entries, X, ITEMS[3], [Y]).verdict).toBe("repeat");
    expect(open(entries, X, ITEMS[3], [Y]).candidates).toEqual([]);
    expect(
      claim_delivery_partner({
        entries,
        partner: Y,
        item: ITEMS[3],
        sender: tag(1),
        now: 1002,
      }),
    ).toEqual({ claimed: false, changed: [] });
  });

  it("does not pair entries of different senders", () => {
    const entries = new Map<string, DeliveryEntry>();

    open(entries, X, ITEMS[0]);
    entries.set(Y, { k: Y, m: ITEMS[1], s: tag(2), t: 1000 });

    expect(open(entries, X, ITEMS[1], [Y]).verdict).toBe("repeat");
  });

  it("pairs an entry recorded without a sender", () => {
    const entries = new Map<string, DeliveryEntry>();

    open(entries, X, ITEMS[0]);
    entries.set(Y, {
      k: Y,
      m: ITEMS[1],
      s: DELIVERY_LOG_UNATTRIBUTED,
      t: 1000,
    });

    expect(open(entries, X, ITEMS[1], [Y]).verdict).toBe("partner");
  });

  it("never leaves more unmarked items than sealed entries", () => {
    let seed = 7;
    const next = (bound: number): number => {
      seed = (seed * 1103515245 + 12345) % 2147483648;

      return seed % bound;
    };

    for (let round = 0; round < 400; round++) {
      const sealed_entries = [X, Y, Z].slice(0, 1 + next(3));
      const [primary, ...others] = sealed_entries;
      const devices = [
        new Map<string, DeliveryEntry>(),
        new Map<string, DeliveryEntry>(),
      ];
      const merge_devices = () =>
        read_delivery_log(
          merge_delivery_logs(
            write_delivery_log(devices[0], 100),
            write_delivery_log(devices[1], 100),
          ),
        );

      for (let step = 0; step < 12; step++) {
        if (next(5) === 0) {
          const merged = merge_devices();

          devices[0] = new Map(merged);
          devices[1] = new Map(merged);
          continue;
        }

        view(devices[next(2)], primary, others, ITEMS[next(ITEMS.length)]);
      }

      const merged = merge_devices();

      for (let pass = 0; pass < 2; pass++) {
        for (const item of ITEMS) view(merged, primary, others, item);
      }

      const unmarked = ITEMS.filter(
        (item) => view(merged, primary, others, item) !== "repeat",
      );

      expect(unmarked.length).toBeLessThanOrEqual(sealed_entries.length);
    }
  });

  it("judges against several thousand stored entries quickly", () => {
    const stored = write_delivery_log(
      log_of(
        Array.from({ length: DELIVERY_LOG_LOCAL_LIMIT }, (_, index) =>
          entry(index, index % 300, 1_797_000_000 + index),
        ),
      ),
      DELIVERY_LOG_LOCAL_LIMIT,
    );
    const started = performance.now();
    let repeats = 0;

    for (let index = 0; index < 200; index++) {
      const entries = read_delivery_log(JSON.parse(JSON.stringify(stored)));
      const judged = open(entries, label("k", 90_000 + index), `old-${index}`);

      if (judged.verdict === "repeat") repeats += 1;

      write_delivery_log(entries, DELIVERY_LOG_LOCAL_LIMIT);
    }

    expect(repeats).toBe(0);
    expect((performance.now() - started) / 200).toBeLessThan(50);
  });
});

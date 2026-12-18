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

import { claim_synced_bootstrap_record } from "./bootstrap_replay";
import {
  add_bootstrap_seen,
  BOOTSTRAP_SEEN_ENTRIES,
  bootstrap_seen_count,
  bootstrap_seen_provisional,
  bootstrap_seen_secret,
  bootstrap_seen_tag,
  bootstrap_seen_view,
  fold_legacy_bootstrap_replay,
  merge_bootstrap_seen_maps,
  pack_bootstrap_seen_entry,
  shrink_bootstrap_seen,
} from "./bootstrap_seen_map";

const NOW = 1_800_000_000_000;
const SENDER = "sender@example.com";
const EVICTED = "evicted@example.org";

function bytes_digest(bytes: number[]): string {
  return btoa(String.fromCharCode(...bytes));
}

function series(start: number, length = 16): number[] {
  return Array.from({ length }, (_, index) => (start + index) & 0xff);
}

const KEY = bytes_digest(series(1));
const OTHER_KEY = bytes_digest(series(40));
const THIRD_KEY = bytes_digest(series(80));
const FIRST = bytes_digest(series(100));
const SECOND = bytes_digest(series(160));
const NEAR = bytes_digest([...series(100, 7), ...series(220, 9)]);
const PREKEY_OLD = bytes_digest(series(10, 32));
const PREKEY_NEW = bytes_digest(series(70, 32));
const PREKEY_NEWEST = bytes_digest(series(130, 32));

function older_format(sender: string, key: string, message: string) {
  const tag = bootstrap_seen_tag(sender);
  const entry = [
    tag >>> 8,
    tag & 0xff,
    ...[...atob(key)].slice(0, 7).map((char) => char.charCodeAt(0)),
    ...[...atob(message)].slice(0, 7).map((char) => char.charCodeAt(0)),
  ];

  return { v: 1, e: bytes_digest(entry) };
}

function crowded(evicted = [KEY]) {
  return add_bootstrap_seen(null, [
    ...evicted.map((key) => pack_bootstrap_seen_entry(EVICTED, key, FIRST)!),
    ...Array.from(
      { length: BOOTSTRAP_SEEN_ENTRIES + 1 - evicted.length },
      (_, index) =>
        pack_bootstrap_seen_entry(
          `filler${index}@example.net`,
          bytes_digest([index >>> 8, index & 0xff, 0xee, ...series(0, 13)]),
          FIRST,
        )!,
    ),
  ]);
}

function history(...prekeys: string[]) {
  return { current: prekeys[0], history: prekeys, opened: prekeys[0] };
}

describe("keyed session start record", () => {
  it("does not confirm a message that only shares a short digest prefix", () => {
    const seen = add_bootstrap_seen(null, [
      pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
    ]);

    expect(bootstrap_seen_view(seen, SENDER, KEY, FIRST)).toEqual({
      prior: "same_message",
      complete: true,
    });
    expect(bootstrap_seen_view(seen, SENDER, KEY, NEAR).prior).toBe("replayed");
  });

  it("keeps the secret for the message digests inside the record", () => {
    const seen = add_bootstrap_seen(null, [
      pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
    ]) as unknown as Record<string, unknown>;

    expect(typeof seen.s).toBe("string");
    expect(atob(seen.s as string)).toHaveLength(32);
  });

  it("leaves entries from the older record format undecided", () => {
    const view = bootstrap_seen_view(
      older_format(SENDER, KEY, FIRST),
      SENDER,
      KEY,
      FIRST,
    );

    expect(view).toEqual({ prior: "absent", complete: false });
    expect(
      claim_synced_bootstrap_record(null, null, KEY, FIRST, NOW, true, view)
        .claim,
    ).toBe("unknown");
  });

  it("keys new entries once an older record is upgraded", () => {
    const seen = add_bootstrap_seen(older_format(SENDER, KEY, FIRST), [
      pack_bootstrap_seen_entry(SENDER, OTHER_KEY, SECOND)!,
    ]);

    expect(bootstrap_seen_view(seen, SENDER, KEY, FIRST)).toEqual({
      prior: "absent",
      complete: false,
    });
    expect(bootstrap_seen_view(seen, SENDER, OTHER_KEY, SECOND)).toEqual({
      prior: "same_message",
      complete: true,
    });
  });

  it("leaves entries keyed with another copy's secret undecided", () => {
    const left = add_bootstrap_seen(null, [
      pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
    ]);
    const right = add_bootstrap_seen(null, [
      pack_bootstrap_seen_entry(SENDER, OTHER_KEY, SECOND)!,
    ]);
    const merged = merge_bootstrap_seen_maps(left, right);
    const current = bootstrap_seen_secret(merged)!.secret;
    const [kept_key, kept_message, older_key, older_message] =
      current === bootstrap_seen_secret(left)!.secret
        ? [KEY, FIRST, OTHER_KEY, SECOND]
        : [OTHER_KEY, SECOND, KEY, FIRST];

    expect(
      bootstrap_seen_view(merged, SENDER, kept_key, kept_message),
    ).toEqual({ prior: "same_message", complete: true });
    expect(
      bootstrap_seen_view(merged, SENDER, older_key, older_message),
    ).toEqual({ prior: "same_message", complete: false });
    expect(
      claim_synced_bootstrap_record(
        null,
        null,
        older_key,
        older_message,
        NOW,
        true,
        (key, message) => bootstrap_seen_view(merged, SENDER, key, message),
      ).claim,
    ).toBe("unknown");
    expect(bootstrap_seen_count(merged)).toBe(2);
  });

  it("disputes one key recorded with different messages under two secrets", () => {
    const merged = merge_bootstrap_seen_maps(
      add_bootstrap_seen(null, [pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!]),
      add_bootstrap_seen(null, [
        pack_bootstrap_seen_entry(SENDER, KEY, SECOND)!,
      ]),
    );

    for (const message of [FIRST, SECOND]) {
      expect(bootstrap_seen_view(merged, SENDER, KEY, message).prior).toBe(
        "replayed",
      );
      expect(
        claim_synced_bootstrap_record(
          null,
          null,
          KEY,
          message,
          NOW,
          true,
          (key, text) => bootstrap_seen_view(merged, SENDER, key, text),
        ).claim,
      ).not.toBe("same_message");
    }
  });

  it("disputes a key recorded keyed and unkeyed with different messages", () => {
    const seen = add_bootstrap_seen(older_format(SENDER, KEY, SECOND), [
      pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
    ]);

    expect(bootstrap_seen_view(seen, SENDER, KEY, FIRST).prior).toBe(
      "replayed",
    );
    expect(bootstrap_seen_view(seen, SENDER, KEY, SECOND).prior).toBe(
      "replayed",
    );
  });

  it("does not settle a key recorded keyed and unkeyed with one message", () => {
    const seen = add_bootstrap_seen(older_format(SENDER, KEY, FIRST), [
      pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
    ]);

    expect(bootstrap_seen_view(seen, SENDER, KEY, FIRST)).toEqual({
      prior: "same_message",
      complete: false,
    });
  });

  it("picks the same secret whichever copy merges first", () => {
    const left = add_bootstrap_seen(null, [
      pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
    ]);
    const right = add_bootstrap_seen(null, [
      pack_bootstrap_seen_entry(SENDER, OTHER_KEY, SECOND)!,
    ]);

    expect(bootstrap_seen_secret(merge_bootstrap_seen_maps(left, right))).toEqual(
      bootstrap_seen_secret(merge_bootstrap_seen_maps(right, left)),
    );
  });

  it("prefers the newer secret generation and keeps the older history", () => {
    const older = add_bootstrap_seen(null, [
      pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
    ]);
    const newer: Record<string, unknown> = {
      ...(add_bootstrap_seen(null, [
        pack_bootstrap_seen_entry(SENDER, OTHER_KEY, SECOND)!,
      ]) as unknown as Record<string, unknown>),
      n: 1,
    };

    for (const merged of [
      merge_bootstrap_seen_maps(older, newer),
      merge_bootstrap_seen_maps(newer, older),
    ]) {
      expect(bootstrap_seen_secret(merged)).toEqual({
        secret: newer.s,
        generation: 1,
      });
      expect(bootstrap_seen_view(merged, SENDER, OTHER_KEY, SECOND)).toEqual({
        prior: "same_message",
        complete: true,
      });
      expect(bootstrap_seen_view(merged, SENDER, KEY, FIRST)).toEqual({
        prior: "same_message",
        complete: false,
      });
      expect(bootstrap_seen_view(merged, SENDER, KEY, SECOND).prior).toBe(
        "replayed",
      );
    }
  });

  it("reuses a remembered secret instead of minting one", () => {
    const remembered = bootstrap_seen_secret(
      add_bootstrap_seen(null, [pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!]),
    )!;
    const rolled_back = older_format(SENDER, KEY, FIRST);
    const seen = add_bootstrap_seen(
      rolled_back,
      [pack_bootstrap_seen_entry(SENDER, OTHER_KEY, SECOND)!],
      [],
      remembered,
    );

    expect(bootstrap_seen_secret(seen)).toEqual(remembered);
    expect(
      bootstrap_seen_secret(add_bootstrap_seen(rolled_back, [])),
    ).not.toEqual(remembered);
  });

  it("never lets a freshly made secret outrank one already written", () => {
    for (let round = 0; round < 24; round++) {
      const existing = add_bootstrap_seen(
        add_bootstrap_seen(null, [
          pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
        ]),
        [],
      );
      const fresh = add_bootstrap_seen(null, [
        pack_bootstrap_seen_entry(SENDER, OTHER_KEY, SECOND)!,
      ]);

      expect(bootstrap_seen_provisional(existing)).toBe(false);
      expect(bootstrap_seen_provisional(fresh)).toBe(true);

      for (const merged of [
        merge_bootstrap_seen_maps(existing, fresh),
        merge_bootstrap_seen_maps(fresh, existing),
      ]) {
        expect(bootstrap_seen_secret(merged)).toEqual(
          bootstrap_seen_secret(existing),
        );
        expect(bootstrap_seen_provisional(merged)).toBe(false);
        expect(bootstrap_seen_view(merged, SENDER, KEY, FIRST)).toEqual({
          prior: "same_message",
          complete: true,
        });
      }
    }
  });

  it("marks senders lost once more than three older secrets pile up", () => {
    const copies = [0, 1, 2, 3, 4].map(
      (generation) =>
        ({
          ...(add_bootstrap_seen(null, [
            pack_bootstrap_seen_entry(
              generation === 0 ? SENDER : `copy${generation}@example.net`,
              KEY,
              FIRST,
            )!,
          ]) as unknown as Record<string, unknown>),
          n: generation,
        }) as unknown,
    );
    const merged = copies.reduce((left, right) =>
      merge_bootstrap_seen_maps(left, right),
    );

    expect(bootstrap_seen_secret(merged)?.generation).toBe(4);
    expect(
      bootstrap_seen_view(merged, SENDER, OTHER_KEY, SECOND).complete,
    ).toBe(false);
    expect(
      bootstrap_seen_view(merged, "copy1@example.net", KEY, SECOND).prior,
    ).toBe("replayed");
    expect(
      bootstrap_seen_view(merged, "copy4@example.net", OTHER_KEY, SECOND),
    ).toEqual({ prior: "absent", complete: true });
  });

  it("merges three or more copies the same way in any order", () => {
    const copies = [
      [SENDER, KEY, FIRST],
      [EVICTED, OTHER_KEY, SECOND],
      ["third@example.net", THIRD_KEY, SECOND],
    ].map(([sender, key, message]) =>
      add_bootstrap_seen(null, [
        pack_bootstrap_seen_entry(sender, key, message)!,
      ]),
    );
    const orders = [
      [0, 1, 2],
      [0, 2, 1],
      [1, 0, 2],
      [1, 2, 0],
      [2, 0, 1],
      [2, 1, 0],
    ];
    const results = orders.map((order) =>
      order
        .map((index) => copies[index] as unknown)
        .reduce((left, right) => merge_bootstrap_seen_maps(left, right)),
    );
    const nested = merge_bootstrap_seen_maps(
      copies[0],
      merge_bootstrap_seen_maps(copies[1], copies[2]),
    );

    for (const merged of [...results, nested]) {
      expect(bootstrap_seen_secret(merged)).toEqual(
        bootstrap_seen_secret(results[0]),
      );

      for (const [sender, key, message] of [
        [SENDER, KEY, FIRST],
        [EVICTED, OTHER_KEY, SECOND],
        ["third@example.net", THIRD_KEY, SECOND],
      ]) {
        expect(bootstrap_seen_view(merged, sender, key, message)).toEqual(
          bootstrap_seen_view(results[0], sender, key, message),
        );
        expect(bootstrap_seen_view(merged, sender, key, message).prior).toBe(
          "same_message",
        );
      }
    }
  });
});

describe("missing session start record", () => {
  it("treats a missing or unreadable record as incomplete", () => {
    for (const stored of [undefined, null, "", 7, []]) {
      expect(bootstrap_seen_view(stored, SENDER, KEY, FIRST)).toEqual({
        prior: "absent",
        complete: false,
      });
    }
  });

  it("takes the other copy when one side has no record", () => {
    const seen = add_bootstrap_seen(null, [
      pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
    ]);

    expect(
      bootstrap_seen_view(
        merge_bootstrap_seen_maps(undefined, seen),
        SENDER,
        KEY,
        FIRST,
      ),
    ).toEqual({ prior: "same_message", complete: true });
  });
});

describe("conflicting owners for one session start", () => {
  it("keeps both owners and disputes the start", () => {
    const base = add_bootstrap_seen(null, []);
    const merged = merge_bootstrap_seen_maps(
      add_bootstrap_seen(base, [pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!]),
      add_bootstrap_seen(base, [pack_bootstrap_seen_entry(SENDER, KEY, SECOND)!]),
    );

    expect(bootstrap_seen_view(merged, SENDER, KEY, FIRST).prior).toBe(
      "replayed",
    );
    expect(bootstrap_seen_view(merged, SENDER, KEY, SECOND).prior).toBe(
      "replayed",
    );
    expect(
      claim_synced_bootstrap_record(
        { f: 0, e: [{ k: KEY, m: FIRST, t: NOW }] },
        null,
        KEY,
        FIRST,
        NOW,
        true,
        (key, message) => bootstrap_seen_view(merged, SENDER, key, message),
      ).claim,
    ).toBe("disputed");
  });
});

describe("cut sender buckets", () => {
  it("checks openings under a signed prekey newer than the cut", () => {
    const seen = shrink_bootstrap_seen(
      crowded(),
      BOOTSTRAP_SEEN_ENTRIES,
      PREKEY_OLD,
    );

    expect(
      bootstrap_seen_view(
        seen,
        EVICTED,
        OTHER_KEY,
        SECOND,
        history(PREKEY_NEW, PREKEY_OLD),
      ),
    ).toEqual({ prior: "absent", complete: true });
    expect(
      bootstrap_seen_view(seen, EVICTED, OTHER_KEY, SECOND, {
        current: PREKEY_NEW,
        history: [PREKEY_NEW, PREKEY_OLD],
        opened: PREKEY_OLD,
      }).complete,
    ).toBe(false);
    expect(
      bootstrap_seen_view(seen, EVICTED, OTHER_KEY, SECOND).complete,
    ).toBe(false);
    expect(
      bootstrap_seen_view(seen, EVICTED, OTHER_KEY, SECOND, history(PREKEY_NEW))
        .complete,
    ).toBe(true);
    expect(
      bootstrap_seen_view(seen, EVICTED, OTHER_KEY, SECOND, {
        current: PREKEY_NEWEST,
        history: [PREKEY_NEWEST],
        opened: PREKEY_NEW,
      }).complete,
    ).toBe(false);
  });

  it("reads the prekey history as a set", () => {
    const seen = shrink_bootstrap_seen(
      crowded(),
      BOOTSTRAP_SEEN_ENTRIES,
      PREKEY_OLD,
    );
    const view = (history: string[], opened: string) =>
      bootstrap_seen_view(seen, EVICTED, OTHER_KEY, SECOND, {
        current: PREKEY_NEWEST,
        history,
        opened,
      }).complete;

    for (const order of [
      [PREKEY_NEWEST, PREKEY_NEW, PREKEY_OLD],
      [PREKEY_OLD, PREKEY_NEW, PREKEY_NEWEST],
      [PREKEY_NEW, PREKEY_OLD, PREKEY_NEWEST],
    ]) {
      expect(view(order, PREKEY_NEWEST)).toBe(true);
      expect(view(order, PREKEY_NEW)).toBe(false);
      expect(view(order, PREKEY_OLD)).toBe(false);
    }
  });

  it("uses the newer cut when copies disagree", () => {
    const merged = merge_bootstrap_seen_maps(
      shrink_bootstrap_seen(crowded(), BOOTSTRAP_SEEN_ENTRIES, PREKEY_OLD),
      shrink_bootstrap_seen(crowded(), BOOTSTRAP_SEEN_ENTRIES, PREKEY_NEW),
    );
    const view = (opened: string) =>
      bootstrap_seen_view(merged, EVICTED, OTHER_KEY, SECOND, {
        current: PREKEY_NEWEST,
        history: [PREKEY_NEWEST, PREKEY_NEW, PREKEY_OLD],
        opened,
      });

    expect(view(PREKEY_NEWEST).complete).toBe(true);
    expect(view(PREKEY_NEW).complete).toBe(false);
  });

  it("keeps only the newest cut once the history is known", () => {
    const first_cut = shrink_bootstrap_seen(
      crowded([KEY, bytes_digest(series(200))]),
      BOOTSTRAP_SEEN_ENTRIES,
      PREKEY_OLD,
    );
    const cut = atob(
      (
        shrink_bootstrap_seen(
          first_cut,
          BOOTSTRAP_SEEN_ENTRIES - 1,
          PREKEY_NEW,
        ) as unknown as Record<string, string>
      ).c,
    );

    expect(cut).toHaveLength(10);
  });

  it("leaves the bucket undecided when it was cut without a prekey", () => {
    const seen = shrink_bootstrap_seen(crowded(), BOOTSTRAP_SEEN_ENTRIES);

    expect(
      bootstrap_seen_view(
        seen,
        EVICTED,
        OTHER_KEY,
        SECOND,
        history(PREKEY_NEW, PREKEY_OLD),
      ).complete,
    ).toBe(false);
  });

  it("folds an old replay list under a secret that a written one outranks", () => {
    const existing = add_bootstrap_seen(
      add_bootstrap_seen(null, [
        pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!,
      ]),
      [],
    );
    const folded = fold_legacy_bootstrap_replay(null, {
      [SENDER]: { e: [{ k: OTHER_KEY, m: SECOND, t: NOW }], f: 0 },
    });

    expect(bootstrap_seen_provisional(folded)).toBe(true);
    expect(
      bootstrap_seen_provisional(fold_legacy_bootstrap_replay(existing, {})),
    ).toBe(false);

    for (const merged of [
      merge_bootstrap_seen_maps(existing, folded),
      merge_bootstrap_seen_maps(folded, existing),
    ]) {
      expect(bootstrap_seen_secret(merged)).toEqual(
        bootstrap_seen_secret(existing),
      );
      expect(bootstrap_seen_provisional(merged)).toBe(false);
    }
  });
});

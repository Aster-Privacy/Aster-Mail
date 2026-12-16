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
  bootstrap_seen_tag,
  bootstrap_seen_view,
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
  return { history: prekeys, opened: prekeys[0] };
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
    const merged = merge_bootstrap_seen_maps(
      add_bootstrap_seen(null, [pack_bootstrap_seen_entry(SENDER, KEY, FIRST)!]),
      add_bootstrap_seen(null, [
        pack_bootstrap_seen_entry(SENDER, OTHER_KEY, SECOND)!,
      ]),
    );

    expect(bootstrap_seen_view(merged, SENDER, KEY, FIRST)).toEqual({
      prior: "same_message",
      complete: true,
    });
    expect(bootstrap_seen_view(merged, SENDER, OTHER_KEY, SECOND)).toEqual({
      prior: "absent",
      complete: false,
    });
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
    ).toBe(false);
  });

  it("uses the newer cut when copies disagree", () => {
    const merged = merge_bootstrap_seen_maps(
      shrink_bootstrap_seen(crowded(), BOOTSTRAP_SEEN_ENTRIES, PREKEY_OLD),
      shrink_bootstrap_seen(crowded(), BOOTSTRAP_SEEN_ENTRIES, PREKEY_NEW),
    );
    const view = (opened: string) =>
      bootstrap_seen_view(merged, EVICTED, OTHER_KEY, SECOND, {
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
    const cut_with = (history: string[]) =>
      atob(
        (
          shrink_bootstrap_seen(
            first_cut,
            BOOTSTRAP_SEEN_ENTRIES - 1,
            PREKEY_NEW,
            history,
          ) as unknown as Record<string, string>
        ).c,
      );

    expect(cut_with([PREKEY_NEW, PREKEY_OLD])).toHaveLength(10);
    expect(cut_with([])).toHaveLength(20);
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
});

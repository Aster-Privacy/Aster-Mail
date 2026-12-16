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
  claim_bootstrap_record,
  claim_synced_bootstrap_record,
} from "./bootstrap_replay";
import {
  bootstrap_seen_view,
  BOOTSTRAP_SEEN_ENTRIES,
  merge_bootstrap_seen_maps,
  pack_bootstrap_seen_entry,
  add_bootstrap_seen,
  read_bootstrap_seen,
  shrink_bootstrap_seen,
} from "./bootstrap_seen_map";
import {
  empty_evicted_filter,
  remember_evicted_entries,
  write_evicted_filters,
} from "./bootstrap_evicted_filter";
import { json_bytes } from "./vault_size_fit";

const NOW = 1_800_000_000_000;
const SENDER = "sender@example.com";

function digest(label: string): string {
  return btoa(label.padEnd(16, "#").slice(-16));
}

function filtered(key: string, message: string) {
  return {
    f: 0,
    e: [],
    ...write_evicted_filters(
      remember_evicted_entries(
        { current: empty_evicted_filter(), previous: empty_evicted_filter() },
        [{ k: key, m: message }],
      ),
    ),
  };
}

function seen_with(count: number, sender = SENDER) {
  const entries = Array.from(
    { length: count },
    (_, index) =>
      pack_bootstrap_seen_entry(
        `${sender}${index % 7}`,
        digest(`k${index}`),
        digest(`m${index}`),
      )!,
  );

  return add_bootstrap_seen(null, entries);
}

describe("session start matched only by a filter", () => {
  it("leaves a follow-up the local filter remembers undecided", () => {
    const stored = filtered(digest("k1"), digest("m1"));

    expect(
      claim_bootstrap_record(stored, digest("k1"), digest("m1"), NOW).claim,
    ).toBe("unknown");
    expect(
      claim_bootstrap_record(stored, digest("k1"), digest("m9"), NOW).claim,
    ).toBe("unknown");
  });

  it("leaves a follow-up the synced filter remembers undecided", () => {
    const synced = filtered(digest("k1"), digest("m1"));

    for (const message of [digest("m1"), digest("m2"), digest("m3")]) {
      const outcome = claim_synced_bootstrap_record(
        null,
        synced,
        digest("k1"),
        message,
        NOW,
      );

      expect(outcome.claim).toBe("unknown");
      expect(outcome.shared).toBeNull();
    }
  });

  it("never calls a filter match the same message after many resends", () => {
    const synced = filtered(digest("k1"), digest("m1"));
    const claims = new Set<string>();

    for (let i = 0; i < 500; i++) {
      claims.add(
        claim_synced_bootstrap_record(
          null,
          synced,
          digest("k1"),
          digest(`resend${i}`),
          NOW,
        ).claim,
      );
    }

    expect([...claims]).toEqual(["unknown"]);
  });

  it("checks the device record before the synced filter", () => {
    const local = claim_bootstrap_record(null, digest("k1"), digest("m1"), NOW);
    const synced = filtered(digest("k1"), digest("m1"));

    expect(
      claim_synced_bootstrap_record(
        local.record,
        synced,
        digest("k1"),
        digest("m2"),
        NOW,
      ).claim,
    ).toBe("replayed");
    expect(
      claim_synced_bootstrap_record(
        local.record,
        synced,
        digest("k1"),
        digest("m1"),
        NOW,
      ).claim,
    ).toBe("same_message");
  });

  it("refuses a different message for an exact synced entry even with a filter match", () => {
    const seen = seen_with(1);
    const view = bootstrap_seen_view(seen, `${SENDER}0`, digest("k0"), digest("other"));

    expect(
      claim_synced_bootstrap_record(
        null,
        filtered(digest("k0"), digest("m0")),
        digest("k0"),
        digest("other"),
        NOW,
        true,
        view,
      ).claim,
    ).toBe("replayed");
  });
});

describe("session start left undecided on this device", () => {
  it("keeps a reopened undecided start undecided", () => {
    const incomplete = { prior: "absent", complete: false } as const;
    const first = claim_synced_bootstrap_record(
      null,
      null,
      digest("k1"),
      digest("m1"),
      NOW,
      true,
      incomplete,
    );

    expect(first.claim).toBe("unknown");
    expect(first.shared).toBeNull();

    const again = claim_synced_bootstrap_record(
      first.record,
      null,
      digest("k1"),
      digest("m1"),
      NOW + 1,
    );

    expect(again.claim).toBe("unknown");
    expect(
      claim_synced_bootstrap_record(
        first.record,
        null,
        digest("k1"),
        digest("m2"),
        NOW + 1,
      ).claim,
    ).toBe("replayed");
  });

  it("accepts a reopened undecided start once another device recorded that message", () => {
    const first = claim_synced_bootstrap_record(
      null,
      null,
      digest("k1"),
      digest("m1"),
      NOW,
      true,
      { prior: "absent", complete: false },
    );

    expect(
      claim_synced_bootstrap_record(
        first.record,
        null,
        digest("k1"),
        digest("m1"),
        NOW + 1,
        true,
        { prior: "same_message", complete: true },
      ).claim,
    ).toBe("same_message");
  });
});

describe("account-wide session start record", () => {
  it("keeps at least 4096 exact entries in a compact form", () => {
    const seen = seen_with(BOOTSTRAP_SEEN_ENTRIES);

    expect(read_bootstrap_seen(seen).entries).toHaveLength(BOOTSTRAP_SEEN_ENTRIES);
    expect(json_bytes(seen)).toBeLessThanOrEqual(100 * 1024);
    expect(JSON.stringify(seen)).not.toContain("example.com");
    expect(
      bootstrap_seen_view(seen, `${SENDER}0`, digest("k0"), digest("m0")),
    ).toEqual({ prior: "same_message", complete: true });
  });

  it("leaves a start undecided once its sender lost entries to the size limit", () => {
    const seen = shrink_bootstrap_seen(
      add_bootstrap_seen(seen_with(BOOTSTRAP_SEEN_ENTRIES), [
        pack_bootstrap_seen_entry("late@example.org", digest("late"), digest("lm"))!,
      ]),
      BOOTSTRAP_SEEN_ENTRIES,
    );
    const view = bootstrap_seen_view(seen, `${SENDER}0`, digest("k0"), digest("x"));

    expect(view).toEqual({ prior: "absent", complete: false });
    expect(
      claim_synced_bootstrap_record(
        null,
        null,
        digest("k0"),
        digest("x"),
        NOW,
        true,
        view,
      ).claim,
    ).toBe("unknown");
    expect(
      bootstrap_seen_view(seen, "late@example.org", digest("new"), digest("n"))
        .complete,
    ).toBe(true);
  });

  it("keeps lost senders and the global mark when copies merge", () => {
    const crowded = shrink_bootstrap_seen(
      add_bootstrap_seen(seen_with(BOOTSTRAP_SEEN_ENTRIES), [
        pack_bootstrap_seen_entry("late@example.org", digest("late"), digest("lm"))!,
      ]),
      BOOTSTRAP_SEEN_ENTRIES,
    );
    const merged = merge_bootstrap_seen_maps(seen_with(3), crowded);

    expect(
      bootstrap_seen_view(merged, `${SENDER}0`, digest("q"), digest("r")).complete,
    ).toBe(false);
    expect(
      bootstrap_seen_view(
        merge_bootstrap_seen_maps({ v: 1, e: "", g: 1 }, seen_with(3)),
        "late@example.org",
        digest("q"),
        digest("r"),
      ).complete,
    ).toBe(false);
  });

  it("treats an unreadable record as incomplete", () => {
    expect(
      bootstrap_seen_view({ v: 9, e: "" }, SENDER, digest("k"), digest("m"))
        .complete,
    ).toBe(false);
  });
});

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
import type { EncryptedVault } from "./key_manager_core";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  fit_lane_replay,
  fit_vault_sections,
  json_bytes,
  LANE_REPLAY_VAULT_BYTES,
  sealed_upload_bytes,
  VAULT_UPLOAD_HEADROOM_BYTES,
  VAULT_UPLOAD_LIMIT_BYTES,
} from "./vault_size_fit";
import {
  add_bootstrap_seen,
  BOOTSTRAP_SEEN_ENTRIES,
  bootstrap_seen_count,
  bootstrap_seen_view,
  pack_bootstrap_seen_entry,
} from "./bootstrap_seen_map";
import { ROTATION_VAULT_MAX_BYTES } from "./rotation_history";
import {
  LANE_REPLAY_GLOBAL_FLOOR_KEY,
  lane_replay_for_sender,
  lane_replay_global_floor,
} from "./lane_replay";

const NOW = 1_800_000_000_000;
const EVICTED = "evicted@example.org";
const PREKEY_OLD = btoa("old".padEnd(32, "#"));
const PREKEY_NEW = btoa("new".padEnd(32, "#"));

function digest(label: string): string {
  return btoa(label.padEnd(16, "#").slice(-16));
}

function long_sender(index: number): string {
  const local = `sender${index}`.padEnd(64, "x");
  const domain = `${"d".repeat(60)}.${"e".repeat(60)}.${"f".repeat(60)}.org`;

  return `${local}@${domain}`.slice(0, 254);
}

function crowded_map(senders: number, per_sender: number) {
  const map: Record<string, unknown> = {};

  for (let sender = 0; sender < senders; sender++) {
    map[long_sender(sender)] = {
      f: 0,
      e: Array.from({ length: per_sender }, (_, index) => ({
        k: digest(`k${sender}.${index}`),
        m: digest(`m${sender}.${index}`),
        t: NOW - 100_000 + sender * per_sender + index,
      })),
    };
  }

  return map;
}

function full_seen() {
  return add_bootstrap_seen(
    null,
    Array.from(
      { length: BOOTSTRAP_SEEN_ENTRIES },
      (_, index) =>
        pack_bootstrap_seen_entry(
          long_sender(index % 256),
          digest(`s${index}`),
          digest(`t${index}`),
        )!,
    ),
  );
}

function filler(bytes: number): string {
  return "A".repeat(bytes);
}

function worst_case_vault(): EncryptedVault {
  return {
    identity_key: filler(4096),
    previous_keys: [filler(ROTATION_VAULT_MAX_BYTES - 4096 - 64)],
    delivery_log: filler(109 * 1024),
    lane_replay: crowded_map(256, 16),
    bootstrap_replay: crowded_map(256, 16),
    bootstrap_seen: full_seen(),
  } as unknown as EncryptedVault;
}

describe("vault upload size", () => {
  it("stays under the upload limit with every section full", () => {
    const vault = worst_case_vault();

    expect(sealed_upload_bytes(vault)).toBeGreaterThan(VAULT_UPLOAD_LIMIT_BYTES);

    const fitted = fit_vault_sections(vault);

    expect(sealed_upload_bytes(fitted)).toBeLessThanOrEqual(
      VAULT_UPLOAD_LIMIT_BYTES - VAULT_UPLOAD_HEADROOM_BYTES / 2,
    );
    expect(fitted.previous_keys).toBe(vault.previous_keys);
    expect(fitted.identity_key).toBe(vault.identity_key);
    expect(
      (fitted as unknown as Record<string, unknown>).delivery_log,
    ).toBe((vault as unknown as Record<string, unknown>).delivery_log);
  });

  it("leaves every sender undecided rather than first once the record is cut to fit", () => {
    const fitted = fit_vault_sections(worst_case_vault());

    expect(
      bootstrap_seen_view(
        fitted.bootstrap_seen,
        long_sender(3),
        digest("fresh"),
        digest("fresh-m"),
      ).complete,
    ).toBe(false);
  });

  it("bounds the lane record to its budget and keeps a floor for what it drops", () => {
    const lane = crowded_map(256, 16);
    const fitted = fit_vault_sections({
      identity_key: "id",
      lane_replay: lane,
    } as unknown as EncryptedVault);

    expect(json_bytes(lane)).toBeGreaterThan(300 * 1024);
    expect(json_bytes(fitted.lane_replay)).toBeLessThanOrEqual(
      LANE_REPLAY_VAULT_BYTES,
    );
    expect(lane_replay_for_sender(fitted.lane_replay, long_sender(0)).f).toBeGreaterThan(0);
  });

  it("keeps small sections as they are", () => {
    const vault = {
      identity_key: "id",
      lane_replay: crowded_map(2, 3),
      bootstrap_replay: crowded_map(2, 3),
      bootstrap_seen: full_seen(),
    } as unknown as EncryptedVault;

    expect(fit_vault_sections(vault)).toEqual(vault);
  });
  it("keeps the newest senders when long addresses crowd the lane record", () => {
    const fitted = fit_vault_sections({
      identity_key: "id",
      lane_replay: crowded_map(256, 1),
    } as unknown as EncryptedVault);
    const newest = lane_replay_for_sender(fitted.lane_replay, long_sender(255));

    expect(json_bytes(fitted.lane_replay)).toBeLessThanOrEqual(
      LANE_REPLAY_VAULT_BYTES,
    );
    expect(newest.f).toBeLessThan(NOW - 100_000 + 255);
    expect(newest.e).toHaveLength(1);
    expect(
      lane_replay_for_sender(fitted.lane_replay, long_sender(0)).f,
    ).toBeGreaterThan(0);
  });

  it("records the current signed prekey when the session start record is cut", () => {
    const seen = add_bootstrap_seen(null, [
      pack_bootstrap_seen_entry(EVICTED, digest("gone"), digest("gone-m"))!,
      ...Array.from(
        { length: BOOTSTRAP_SEEN_ENTRIES },
        (_, index) =>
          pack_bootstrap_seen_entry(
            long_sender(index % 256),
            digest(`s${index}`),
            digest(`t${index}`),
          )!,
      ),
    ]);
    const fitted = fit_vault_sections({
      identity_key: "id",
      ratchet_signed_prekey_public: PREKEY_OLD,
      bootstrap_seen: seen,
    } as unknown as EncryptedVault);
    const view = (opened: string) =>
      bootstrap_seen_view(
        fitted.bootstrap_seen,
        EVICTED,
        digest("fresh"),
        digest("fresh-m"),
        { current: PREKEY_NEW, history: [PREKEY_NEW, PREKEY_OLD], opened },
      );

    expect(bootstrap_seen_count(fitted.bootstrap_seen)).toBe(
      BOOTSTRAP_SEEN_ENTRIES,
    );
    expect(view(PREKEY_NEW).complete).toBe(true);
    expect(view(PREKEY_OLD).complete).toBe(false);
  });
});

describe("shared floor of a lane record cut to fit", () => {
  const SENDERS = 8;
  const DAY_MS = 24 * 60 * 60 * 1000;

  function dated_map(first_sent_at: number): Record<string, unknown> {
    return Object.fromEntries(
      Array.from({ length: SENDERS }, (_, index) => [
        long_sender(index),
        {
          f: 0,
          e: [
            {
              k: digest(`k${index}`),
              m: digest(`m${index}`),
              t: first_sent_at + index,
            },
          ],
        },
      ]),
    );
  }

  function kept_senders(map: unknown): string[] {
    return Object.keys(map as Record<string, unknown>).filter(
      (key) => key !== LANE_REPLAY_GLOBAL_FLOOR_KEY,
    );
  }

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("stays at the present when dropped senders are dated ahead", () => {
    const fitted = fit_lane_replay(dated_map(NOW + DAY_MS - 1000), 1200);
    const kept = kept_senders(fitted);

    expect(json_bytes(fitted)).toBeLessThanOrEqual(1200);
    expect(kept.length).toBeGreaterThan(0);
    expect(kept.length).toBeLessThan(SENDERS);
    expect(lane_replay_global_floor(fitted)).toBe(NOW);
  });

  it("stays at the present when no sender fits", () => {
    const fitted = fit_lane_replay(dated_map(NOW + DAY_MS - 1000), 100);

    expect(kept_senders(fitted)).toEqual([]);
    expect(lane_replay_global_floor(fitted)).toBe(NOW);
  });

  it("covers the latest dropped sender when every entry is in the past", () => {
    const first_sent_at = NOW - 100_000;
    const fitted = fit_lane_replay(dated_map(first_sent_at), 1200);
    const kept = kept_senders(fitted);
    const latest_dropped = SENDERS - kept.length - 1;

    expect(kept.length).toBeGreaterThan(0);
    expect(kept.length).toBeLessThan(SENDERS);
    expect(kept).not.toContain(long_sender(latest_dropped));
    expect(lane_replay_global_floor(fitted)).toBe(
      first_sent_at + latest_dropped,
    );
  });
});

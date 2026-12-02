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
import { describe, it, expect, beforeEach, vi } from "vitest";

import { check_envelope_coverage } from "./envelope_coverage";
import {
  request_undecryptable_recovery,
  reset_undecryptable_recovery,
} from "./undecryptable_recovery";
import {
  note_undecryptable_signal,
  read_undecryptable_signals,
  reset_undecryptable_signals,
} from "./undecryptable_signals";

const reset_refresh = vi.hoisted(() => vi.fn());
const reset_skips = vi.hoisted(() => vi.fn());

vi.mock("./vault_refresh", () => ({
  reset_vault_refresh_state: reset_refresh,
}));
vi.mock("./ratchet_decrypt", () => ({
  reset_skip_limited_messages: reset_skips,
}));

function envelope(recipients: Record<string, unknown>): string {
  return JSON.stringify({
    type: "double_ratchet_v2",
    sender_identity_key: "k",
    recipients,
  });
}

const complete = { ciphertext: "c", nonce: "n", header: { message_number: 0 } };

describe("envelope coverage", () => {
  it("accepts an envelope with an entry for every recipient, ignoring case", () => {
    const result = check_envelope_coverage(
      envelope({ "hello@astermail.org": complete }),
      ["Hello@AsterMail.org"],
    );

    expect(result).toEqual({ covered: true, missing: [] });
  });

  it("reports a recipient with no entry", () => {
    const result = check_envelope_coverage(
      envelope({ "other@astermail.org": complete }),
      ["hello@astermail.org"],
    );

    expect(result.covered).toBe(false);
    expect(result.missing).toEqual(["hello@astermail.org"]);
  });

  it("reports an entry with an empty ciphertext", () => {
    const result = check_envelope_coverage(
      envelope({ "hello@astermail.org": { ...complete, ciphertext: "" } }),
      ["hello@astermail.org"],
    );

    expect(result.covered).toBe(false);
  });

  it("reports every recipient when the envelope cannot be parsed", () => {
    const result = check_envelope_coverage("{broken", ["a@astermail.org"]);

    expect(result.covered).toBe(false);
    expect(result.missing).toEqual(["a@astermail.org"]);
  });
});

describe("undecryptable recovery", () => {
  beforeEach(() => {
    reset_undecryptable_recovery();
    reset_refresh.mockClear();
    reset_skips.mockClear();
  });

  it("clears the refresh cooldown and skip memos once", () => {
    expect(request_undecryptable_recovery(100_000)).toBe("started");
    expect(reset_refresh).toHaveBeenCalledTimes(1);
    expect(reset_skips).toHaveBeenCalledTimes(1);
  });

  it("throttles a second request inside the interval", () => {
    request_undecryptable_recovery(100_000);

    expect(request_undecryptable_recovery(101_000)).toBe("throttled");
    expect(reset_refresh).toHaveBeenCalledTimes(1);
  });

  it("allows another request after the interval and caps the session total", () => {
    let now = 100_000;

    for (let i = 0; i < 20; i++) {
      expect(request_undecryptable_recovery(now)).toBe("started");
      now += 16_000;
    }

    expect(request_undecryptable_recovery(now)).toBe("throttled");
  });
});

describe("undecryptable signals", () => {
  beforeEach(reset_undecryptable_signals);

  it("counts reasons without recording any identifier", () => {
    note_undecryptable_signal("no_matching_key");
    note_undecryptable_signal("no_matching_key");
    note_undecryptable_signal("send_coverage_gap");

    expect(read_undecryptable_signals()).toEqual({
      no_matching_key: 2,
      send_coverage_gap: 1,
    });
  });
});

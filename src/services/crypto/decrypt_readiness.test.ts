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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

type ReadinessModule = typeof import("@/services/crypto/decrypt_readiness");

let readiness: ReadinessModule;
let keys_settled = true;

beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  keys_settled = true;
  readiness = await import("@/services/crypto/decrypt_readiness");
  readiness.register_keys_settled_probe(() => keys_settled);
});

afterEach(() => {
  vi.useRealTimers();
});

function collect_retries(): string[][] {
  const seen: string[][] = [];

  readiness.on_pending_decrypt_retry((ids) => {
    seen.push([...ids].sort());
  });

  return seen;
}

describe("decrypt readiness", () => {
  it("treats a failure with settled keys and no transient error as final", () => {
    const before = readiness.capture_decrypt_readiness();

    expect(readiness.settle_decrypt_failure("m1", before)).toBe("failed");
    expect(readiness.is_decrypt_pending("m1")).toBe(false);
  });

  it("keeps an attempt pending while the keys are not settled", () => {
    keys_settled = false;
    const before = readiness.capture_decrypt_readiness();

    expect(readiness.settle_decrypt_failure("m1", before)).toBe("pending");
    expect(readiness.is_decrypt_pending("m1")).toBe(true);
  });

  it("keeps an attempt pending when the keys changed during it", () => {
    const before = readiness.capture_decrypt_readiness();

    readiness.note_decrypt_key_change();

    expect(readiness.settle_decrypt_failure("m1", before)).toBe("pending");
  });

  it("keeps an attempt pending when a transient error happened during it", () => {
    const before = readiness.capture_decrypt_readiness();

    readiness.note_transient_failure();

    expect(readiness.settle_decrypt_failure("m1", before)).toBe("pending");
  });

  it("classifies a session owner mismatch as transient", () => {
    const mismatch = Object.assign(new Error("RatchetSessionOwnerError"), {
      name: "RatchetSessionOwnerError",
    });

    expect(readiness.is_transient_decrypt_error(mismatch)).toBe(true);
  });

  it("classifies abort, timeout, network and escrow errors as transient", () => {
    const named = (name: string) => Object.assign(new Error(name), { name });

    expect(readiness.is_transient_decrypt_error(named("AbortError"))).toBe(
      true,
    );
    expect(readiness.is_transient_decrypt_error(named("TimeoutError"))).toBe(
      true,
    );
    expect(
      readiness.is_transient_decrypt_error(named("EscrowUnavailableError")),
    ).toBe(true);
    expect(
      readiness.is_transient_decrypt_error(new TypeError("Failed to fetch")),
    ).toBe(true);
    expect(
      readiness.is_transient_decrypt_error(
        named("PrekeyConsumedLogUnreadableError"),
      ),
    ).toBe(true);
    expect(readiness.is_transient_decrypt_error(named("OperationError"))).toBe(
      false,
    );
    expect(readiness.is_transient_decrypt_error(new Error("bad tag"))).toBe(
      false,
    );
  });

  it("retries pending items once the keys become ready", async () => {
    const seen = collect_retries();

    keys_settled = false;
    readiness.settle_decrypt_failure(
      "m1",
      readiness.capture_decrypt_readiness(),
    );
    await vi.advanceTimersByTimeAsync(120_000);
    expect(seen).toEqual([]);

    keys_settled = true;
    readiness.note_decrypt_key_change();
    await vi.advanceTimersByTimeAsync(0);

    expect(seen).toEqual([["m1"]]);
  });

  it("backs off between retries after transient failures", async () => {
    const seen = collect_retries();
    const fail_transiently = () => {
      const before = readiness.capture_decrypt_readiness();

      readiness.note_transient_failure();
      readiness.settle_decrypt_failure("m1", before);
    };
    const fired_at: number[] = [];

    readiness.on_pending_decrypt_retry(() => {
      fired_at.push(Date.now());
      fail_transiently();
    });

    const start = Date.now();

    fail_transiently();
    await vi.advanceTimersByTimeAsync(
      400 + 2000 + 6000 + 15000 + 30000 + 60000 + 60000,
    );

    expect(fired_at.map((at) => at - start)).toEqual([
      400, 2400, 8400, 23400, 53400, 113400, 173400,
    ]);
    expect(seen.length).toBe(fired_at.length);
  });

  it("stops retrying once the pending item decrypts", async () => {
    const seen = collect_retries();
    const before = readiness.capture_decrypt_readiness();

    readiness.note_transient_failure();
    readiness.settle_decrypt_failure("m1", before);
    readiness.settle_decrypt_success("m1");
    await vi.advanceTimersByTimeAsync(120_000);

    expect(seen).toEqual([]);
    expect(readiness.is_decrypt_pending("m1")).toBe(false);
  });

  it("keeps an unrelated failure in the batch final while the prekey log is unreadable", () => {
    const log_error = Object.assign(new Error("log"), {
      name: "PrekeyConsumedLogUnreadableError",
    });
    const before_a = readiness.capture_decrypt_readiness();
    const before_b = readiness.capture_decrypt_readiness();

    readiness.note_if_transient_error(log_error);

    expect(readiness.settle_decrypt_failure("a", before_a, log_error)).toBe(
      "pending",
    );
    expect(readiness.settle_decrypt_failure("b", before_b)).toBe("failed");
    expect(readiness.is_decrypt_pending("b")).toBe(false);
  });

  it("gives up on an unreadable prekey log after five attempts", async () => {
    const log_error = Object.assign(new Error("log"), {
      name: "PrekeyConsumedLogUnreadableError",
    });
    const outcomes: string[] = [];
    const attempt = () => {
      outcomes.push(
        readiness.settle_decrypt_failure(
          "m1",
          readiness.capture_decrypt_readiness(),
          log_error,
        ),
      );
    };

    readiness.on_pending_decrypt_retry(attempt);
    attempt();
    await vi.advanceTimersByTimeAsync(600_000);

    expect(outcomes).toEqual([
      "pending",
      "pending",
      "pending",
      "pending",
      "failed",
    ]);
    expect(readiness.is_decrypt_pending("m1")).toBe(false);
  });

  it("counts one attempt per retry round however often the message is opened", async () => {
    const log_error = Object.assign(new Error("log"), {
      name: "PrekeyConsumedLogUnreadableError",
    });
    const outcomes: string[] = [];
    const open_three_views = () => {
      for (let view = 0; view < 3; view += 1) {
        outcomes.push(
          readiness.settle_decrypt_failure(
            "m1",
            readiness.capture_decrypt_readiness(),
            log_error,
          ),
        );
      }
    };

    readiness.on_pending_decrypt_retry(open_three_views);
    open_three_views();
    await vi.advanceTimersByTimeAsync(2_400);

    expect(outcomes).toHaveLength(9);
    expect(outcomes.every((outcome) => outcome === "pending")).toBe(true);
  });

  it("starts the attempt count again after the message decrypts or the vault clears", async () => {
    const log_error = Object.assign(new Error("log"), {
      name: "PrekeyConsumedLogUnreadableError",
    });
    const fail = () =>
      readiness.settle_decrypt_failure(
        "m1",
        readiness.capture_decrypt_readiness(),
        log_error,
      );
    const outcomes: string[] = [];

    readiness.on_pending_decrypt_retry(() => outcomes.push(fail()));
    fail();
    await vi.advanceTimersByTimeAsync(8_400);
    readiness.forget_decrypt_attempts();
    await vi.advanceTimersByTimeAsync(165_000);
    readiness.settle_decrypt_success("m1");
    outcomes.push(fail());
    await vi.advanceTimersByTimeAsync(400);

    expect(outcomes).toEqual(Array(9).fill("pending"));
  });
});

describe("transient retry limit", () => {
  const fail_transiently = (id: string) => {
    const before = readiness.capture_decrypt_readiness();

    readiness.note_transient_failure();

    return readiness.settle_decrypt_failure(id, before);
  };

  async function exhaust_retries(id: string): Promise<string[][]> {
    const seen = collect_retries();

    readiness.on_pending_decrypt_retry(() => fail_transiently(id));
    fail_transiently(id);
    await vi.advanceTimersByTimeAsync(600_000);

    return seen;
  }

  it("slows down after 12 attempts and keeps trying", async () => {
    const seen = await exhaust_retries("m1");

    expect(seen).toHaveLength(11);
    expect(readiness.is_decrypt_pending("m1")).toBe(true);

    readiness.keep_decrypt_pending(["m1"]);
    await vi.advanceTimersByTimeAsync(300_000);

    expect(seen).toHaveLength(12);
    expect(seen[11]).toEqual(["m1"]);
  });

  it("leaves an exhausted message out of the retries of others", async () => {
    const seen = await exhaust_retries("m1");

    fail_transiently("m2");
    await vi.advanceTimersByTimeAsync(60_000);

    expect(seen[seen.length - 1]).toEqual(["m2"]);
    expect(readiness.is_decrypt_pending("m1")).toBe(true);
  });

  it("retries again after a key change", async () => {
    const seen = await exhaust_retries("m1");

    readiness.note_decrypt_key_change();
    await vi.advanceTimersByTimeAsync(0);

    expect(seen).toHaveLength(12);
    expect(seen[11]).toEqual(["m1"]);
  });

  it("opens an exhausted message once a later attempt succeeds", async () => {
    await exhaust_retries("m1");

    readiness.settle_decrypt_success("m1");

    expect(readiness.is_decrypt_pending("m1")).toBe(false);
  });
});

describe("messages that could not be opened yet", () => {
  function fail_with_ready_keys(id: string) {
    return readiness.settle_unconfirmed_failure(
      id,
      readiness.capture_decrypt_readiness(),
    );
  }

  it("does not report a message as failed while its retry runs", async () => {
    let failed_during_retry: boolean | null = null;

    readiness.on_pending_decrypt_retry(() => {
      failed_during_retry = readiness.is_decrypt_failed("m1");
    });
    keys_settled = false;
    readiness.settle_decrypt_failure(
      "m1",
      readiness.capture_decrypt_readiness(),
    );
    keys_settled = true;
    readiness.note_decrypt_key_change();
    await vi.advanceTimersByTimeAsync(0);

    expect(failed_during_retry).toBe(false);
  });

  it("confirms a failure over three rounds before reporting it", async () => {
    const outcomes = [fail_with_ready_keys("m1")];

    readiness.on_pending_decrypt_retry(() => {
      outcomes.push(fail_with_ready_keys("m1"));
    });
    expect(readiness.is_decrypt_failed("m1")).toBe(false);
    await vi.advanceTimersByTimeAsync(60_000);

    expect(outcomes).toEqual(["pending", "pending", "failed"]);
    expect(readiness.is_decrypt_failed("m1")).toBe(true);
    expect(readiness.is_decrypt_pending("m1")).toBe(false);
  });

  it("keeps a confirmed failure when a later check fails again", async () => {
    readiness.note_decrypt_failed("m1");

    expect(fail_with_ready_keys("m1")).toBe("failed");
    expect(readiness.is_decrypt_failed("m1")).toBe(true);
  });

  it("clears a confirmed failure once the message opens", () => {
    readiness.note_decrypt_failed("m1");
    readiness.settle_decrypt_success("m1");

    expect(readiness.is_decrypt_failed("m1")).toBe(false);
  });

  it("clears confirmed failures when the keys change", () => {
    readiness.note_decrypt_failed("m1");
    readiness.note_decrypt_key_change();

    expect(readiness.is_decrypt_failed("m1")).toBe(false);
  });

  it.each([
    "RatchetLookupUnavailableError",
    "RatchetStateLookupUnavailableError",
    "LaneKeyLookupUnavailableError",
    "KeyPinUnavailableError",
    "StorageNamesUnavailableError",
  ])("retries after %s", (name) => {
    const error = new Error("unavailable");

    error.name = name;

    expect(
      readiness.settle_decrypt_failure(
        "m1",
        readiness.capture_decrypt_readiness(),
        error,
      ),
    ).toBe("pending");
  });
});

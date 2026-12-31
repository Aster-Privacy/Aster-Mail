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
import { describe, it, expect, vi, beforeEach } from "vitest";

const entries = new Map<string, unknown>();
const policy = vi.hoisted(() => ({ required: false }));
const session = vi.hoisted(() => ({
  identity_key: "account-a",
  next_identity_key: null as string | null,
}));

vi.mock("./memory_key_store", async (import_original) => ({
  ...(await import_original<typeof import("./memory_key_store")>()),
  get_vault_from_memory: () => ({ identity_key: session.identity_key }),
}));

vi.mock("./contact_entries", () => ({
  open_contact: vi.fn(async (email: string) =>
    email === "broken@example.com" ? null : { contact: { id: email } },
  ),
  read_contact_entry: vi.fn(
    async (prefix: string, slot: { contact: { id: string } }) => {
      const key = `${prefix}${slot.contact.id}`;

      return entries.has(key)
        ? { state: "found", value: entries.get(key) }
        : { state: "absent" };
    },
  ),
  write_contact_entry: vi.fn(
    async (
      prefix: string,
      slot: { contact: { id: string } },
      value: unknown,
    ) => {
      entries.set(`${prefix}${slot.contact.id}`, value);
      session.identity_key = session.next_identity_key ?? session.identity_key;
    },
  ),
  with_contact_lock: vi.fn(async (_slot: unknown, task: () => unknown) =>
    task(),
  ),
}));

vi.mock("./lane_replay_sync", () => ({
  lane_replay_other_owner: vi.fn(() => false),
  queue_lane_replay: vi.fn(),
  restore_lane_replay: vi.fn(async () => undefined),
  vault_lane_replay: vi.fn(() => null),
}));

vi.mock("./crypto_enforcement_policy", () => ({
  is_ratchet_key_commitment_required: () => policy.required,
}));

import { lane_commitment, settle_lane_pin } from "./ratchet_lane_commitment";
import { queue_lane_replay } from "./lane_replay_sync";
import {
  claim_lane_nonce,
  lookup_lane_commit_pin,
  lookup_lane_sender_pin,
  pin_lane_sender,
} from "./ratchet_lane_sender_pin";
import {
  recovery_lane_verdict,
  type RecoveryLaneEvidence,
} from "./recovery_lane_trust";

const SENDER = "peer@example.com";

const confirmed_transcript: RecoveryLaneEvidence = {
  binding: "transcript",
  freshness: "fresh",
  continuity: "known",
  user_confirmed: false,
  sender_pin: "pinned",
};

beforeEach(() => {
  entries.clear();
  policy.required = false;
  session.identity_key = "account-a";
  session.next_identity_key = null;
});

describe("lane replay records", () => {
  it("queues a record only while the account that opened it is active", async () => {
    vi.mocked(queue_lane_replay).mockClear();

    const claim = (nonce: string) =>
      claim_lane_nonce(SENDER, "conversation", nonce, nonce, Date.now());

    expect(await claim("bm9uY2UtMQ==")).toBe("fresh");
    expect(queue_lane_replay).toHaveBeenCalledTimes(1);

    session.next_identity_key = "account-b";

    expect(await claim("bm9uY2UtMg==")).toBe("fresh");
    expect(queue_lane_replay).toHaveBeenCalledTimes(1);
  });
});

describe("lane sender commitment pin", () => {
  it("records commitment on a new pin and on an existing one", async () => {
    await pin_lane_sender(SENDER);

    expect(await lookup_lane_sender_pin(SENDER)).toBe("pinned");
    expect(await lookup_lane_commit_pin(SENDER)).toBe("unpinned");

    await pin_lane_sender(SENDER, true);

    expect(await lookup_lane_commit_pin(SENDER)).toBe("pinned");

    await pin_lane_sender(SENDER, false);

    expect(await lookup_lane_commit_pin(SENDER)).toBe("pinned");
  });

  it("keeps the first pin time when commitment is added", async () => {
    await pin_lane_sender(SENDER);

    const [key] = [...entries.keys()];
    const first = entries.get(key) as { pinned_at: number };

    first.pinned_at = 5;
    await pin_lane_sender(SENDER, true);

    expect(entries.get(key)).toMatchObject({ pinned_at: 5 });
  });

  it("reads pins stored before commitment was tracked", async () => {
    await pin_lane_sender(SENDER);
    entries.set([...entries.keys()][0], { pinned_at: 1 });

    expect(await lookup_lane_sender_pin(SENDER)).toBe("pinned");
    expect(await lookup_lane_commit_pin(SENDER)).toBe("unpinned");
  });
});

describe("lane commitment", () => {
  it("accepts a committed lane", async () => {
    expect(
      await lane_commitment(
        SENDER,
        { binding: "transcript", committed: true },
        true,
      ),
    ).toBe("committed");
  });

  it("opens lanes from clients that never sent a commitment", async () => {
    await pin_lane_sender(SENDER);

    for (const binding of ["transcript", "legacy", "none"] as const) {
      expect(
        await lane_commitment(SENDER, { binding, committed: false }, false),
      ).toBe("uncommitted");
    }
  });

  it("flags a transcript lane without a commitment from a committed sender", async () => {
    await pin_lane_sender(SENDER, true);

    expect(
      await lane_commitment(
        SENDER,
        { binding: "transcript", committed: false },
        false,
      ),
    ).toBe("missing");
  });

  it("flags a lane without a commitment on a committed session", async () => {
    expect(
      await lane_commitment(
        SENDER,
        { binding: "legacy", committed: false },
        true,
      ),
    ).toBe("missing");
  });

  it("requires a commitment on the first transcript lane", async () => {
    policy.required = true;
    expect(
      await lane_commitment(SENDER, { binding: "transcript", committed: false }, false),
    ).toBe("refused");
  });

  it("refuses a lane without a commitment once commitment is required", async () => {
    policy.required = true;

    expect(
      await lane_commitment(
        SENDER,
        { binding: "transcript", committed: false },
        true,
      ),
    ).toBe("refused");
  });

  it("treats an unreadable sender record as a missing commitment", async () => {
    expect(
      await lane_commitment(
        "broken@example.com",
        { binding: "transcript", committed: false },
        false,
      ),
    ).toBe("missing");
  });
});

describe("lane verdict with commitment", () => {
  it("confirms committed and uncommitted lanes as before", () => {
    expect(recovery_lane_verdict(confirmed_transcript)).toBe("confirmed");
    expect(
      recovery_lane_verdict({
        ...confirmed_transcript,
        commitment: "committed",
      }),
    ).toBe("confirmed");
    expect(
      recovery_lane_verdict({
        ...confirmed_transcript,
        commitment: "uncommitted",
      }),
    ).toBe("confirmed");
  });

  it("shows a lane with a missing commitment as unconfirmed", () => {
    expect(
      recovery_lane_verdict({ ...confirmed_transcript, commitment: "missing" }),
    ).toBe("unconfirmed");
  });

  it("refuses a lane whose commitment is refused", () => {
    expect(
      recovery_lane_verdict({ ...confirmed_transcript, commitment: "refused" }),
    ).toBe("refused");
  });

  it("keeps refusing an unbound lane from a pinned sender", () => {
    expect(
      recovery_lane_verdict({
        ...confirmed_transcript,
        binding: "none",
        commitment: "uncommitted",
      }),
    ).toBe("refused");
  });
});

describe("settle_lane_pin", () => {
  it("pins the sender of a transcript lane with its commitment", async () => {
    await settle_lane_pin(SENDER, { binding: "transcript", committed: true });

    expect(await lookup_lane_sender_pin(SENDER)).toBe("pinned");
    expect(await lookup_lane_commit_pin(SENDER)).toBe("pinned");
  });

  it("pins a transcript lane without commitment as uncommitted", async () => {
    await settle_lane_pin(SENDER, { binding: "transcript", committed: false });

    expect(await lookup_lane_sender_pin(SENDER)).toBe("pinned");
    expect(await lookup_lane_commit_pin(SENDER)).toBe("unpinned");
  });

  it("does not pin a sender from a lane without a transcript", async () => {
    await settle_lane_pin(SENDER, { binding: "none", committed: true });

    expect(await lookup_lane_sender_pin(SENDER)).toBe("unpinned");
  });
});

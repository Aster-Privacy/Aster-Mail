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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ authenticate: vi.fn() }));

vi.mock("./sender_identity_authentication", () => ({
  authenticate_sender_identity: h.authenticate,
}));

import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  record_message_sender_identity,
} from "./ratchet_verification_status";
import {
  opened_sender_identity,
  settle_reopened_sender,
} from "./sender_evidence";

const ordinary = {
  downgraded: false,
  disputed: false,
  continuity: "first" as const,
  key_standing: undefined,
  sender_status: "verified" as const,
  settled: false,
};

function reopen(
  overrides: Partial<Parameters<typeof settle_reopened_sender>[0]> = {},
) {
  return settle_reopened_sender({
    item: "m1",
    sender_email: "davidw@astermail.org",
    identity_key: "key",
    sent_at: undefined,
    refuted: false,
    continuity: async () => "first",
    ...overrides,
  });
}

describe("opened sender identity", () => {
  it("reports no evidence for an ordinary first message", () => {
    expect(opened_sender_identity(ordinary)).toBe("unknown");
  });

  it("keeps the result of a settled check", () => {
    expect(opened_sender_identity({ ...ordinary, settled: true })).toBe(
      "verified",
    );
  });

  it.each([
    { downgraded: true },
    { disputed: true },
    { continuity: "changed" as const },
    { key_standing: "retired" as const },
    { key_standing: "unlisted" as const },
    { sender_status: "unverified" as const },
    { sender_status: "mismatch" as const },
  ])("warns when a check failed: %o", (failure) => {
    expect(opened_sender_identity({ ...ordinary, ...failure })).toBe(
      "unverified",
    );
  });
});

describe("reopened sender", () => {
  beforeEach(() => {
    clear_ratchet_verification_status();
    h.authenticate.mockReset();
    h.authenticate.mockResolvedValue("verified");
  });

  it("never reports a reopened copy as verified", async () => {
    await reopen();
    expect(get_message_sender_identity("m1")).toBe("unknown");
  });

  it("reports no evidence when the key check cannot finish", async () => {
    h.authenticate.mockRejectedValue(new Error("offline"));
    await reopen();
    expect(get_message_sender_identity("m1")).toBe("unknown");
  });

  it("warns when the copy was already refuted", async () => {
    await reopen({ refuted: true });
    expect(get_message_sender_identity("m1")).toBe("unverified");
  });

  it("warns when the sender key changed", async () => {
    await reopen({ continuity: async () => "changed" });
    expect(get_message_sender_identity("m1")).toBe("unverified");
  });

  it.each(["unverified", "mismatch"])(
    "warns when the key check returns %s",
    async (status) => {
      h.authenticate.mockResolvedValue(status);
      await reopen();
      expect(get_message_sender_identity("m1")).toBe("unverified");
    },
  );

  it.each(["unverified", "mismatch"] as const)(
    "keeps an earlier %s result",
    async (status) => {
      record_message_sender_identity("m1", status);
      await reopen();
      expect(get_message_sender_identity("m1")).toBe(status);
    },
  );
});

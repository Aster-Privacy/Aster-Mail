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
import { beforeEach, describe, expect, it } from "vitest";

import {
  carried_sender_identity,
  invite_sender_proof,
  settle_envelope_binding,
  stronger_sender_identity,
} from "./sender_identity_carry";

import {
  clear_ratchet_verification_status,
  record_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";

describe("carried sender identity", () => {
  beforeEach(() => clear_ratchet_verification_status());

  it("carries a message without evidence as unknown", () => {
    record_message_sender_identity("mail-1", "unknown");
    expect(carried_sender_identity({}, "mail-1", true)).toBe("unknown");
  });

  it("keeps a failed check over missing evidence", () => {
    record_message_sender_identity("mail-1", "unverified");
    expect(carried_sender_identity({}, "mail-1", true)).toBe("unverified");
    expect(stronger_sender_identity("unknown", "unverified")).toBe(
      "unverified",
    );
    expect(stronger_sender_identity("unknown", "mismatch")).toBe("mismatch");
  });

  it("warns for an envelope that is not bound to its message", () => {
    record_message_sender_identity("mail-1", "unknown");
    expect(
      carried_sender_identity(
        settle_envelope_binding({}, true),
        "mail-1",
        true,
      ),
    ).toBe("unverified");
  });

  it("warns for an untrusted body that no check recorded", () => {
    expect(carried_sender_identity({}, "mail-1", true)).toBe("unverified");
  });
});

describe("invite sender proof", () => {
  it("takes the binding of the opened message", () => {
    expect(
      invite_sender_proof([{ id: "mail-1", e2e_sender_bound: false }], {
        id: "mail-1",
        e2e_sender_bound: true,
      }).e2e_sender_bound,
    ).toBe(false);
  });

  it("falls back to the email when the message is not in the thread", () => {
    expect(
      invite_sender_proof([], { id: "mail-1", e2e_sender_bound: true })
        .e2e_sender_bound,
    ).toBe(true);
  });
});
